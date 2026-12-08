(()=>{var nl="160";var pu=0,Ql=1,mu=2;var Th=1,gu=2,Zn=3,fi=0,un=1,Cn=2;var On=0,hs=1,dn=2,jl=3,tc=4,xu=5,Ai=100,_u=101,vu=102,ec=103,nc=104,yu=200,Mu=201,bu=202,wu=203,ua=204,da=205,Su=206,Eu=207,Tu=208,Au=209,Ru=210,Cu=211,Pu=212,Lu=213,Iu=214,Du=0,Uu=1,Nu=2,Fr=3,Fu=4,Ou=5,zu=6,Bu=7,Ah=0,ku=1,Hu=2,ui=0,il=1,sl=2,rl=3,Qs=4,Vu=5,ol=6;var Rh=300,fs=301,ps=302,fa=303,pa=304,fo=306,ma=1e3,Pn=1001,ga=1002,an=1003,ic=1004;var Lo=1005;var yn=1006,Gu=1007;var Vs=1008;var di=1009,Wu=1010,Xu=1011,al=1012,Ch=1013,ci=1014,hi=1015,gn=1016,Ph=1017,Lh=1018,Ci=1020,qu=1021,Ln=1023,Yu=1024,Zu=1025,Pi=1026,ms=1027,Ku=1028,Ih=1029,Ju=1030,Dh=1031,Uh=1033,Io=33776,Do=33777,Uo=33778,No=33779,sc=35840,rc=35841,oc=35842,ac=35843,Nh=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,bc=37820,wc=37821,Fo=36492,Sc=36494,Ec=36495,$u=36283,Tc=36284,Ac=36285,Rc=36286;var Or=2300,zr=2301,Oo=2302,Cc=2400,Pc=2401,Lc=2402;var Fh=3e3,Li=3001,Qu=3200,ju=3201,td=0,ed=1,Mn="",je="srgb",$n="srgb-linear",ll="display-p3",po="display-p3-linear",Br="linear",Ae="srgb",kr="rec709",Hr="p3";var Wi=7680;var Ic=519,nd=512,id=513,sd=514,Oh=515,rd=516,od=517,ad=518,ld=519,Dc=35044;var Uc="300 es",xa=1035,Jn=2e3,Vr=2001,pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,_a=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function nn(n,t,e){return Math.max(t,Math.min(e,n))}function cd(n,t){return(n%t+t)%t}function Bo(n,t,e){return(1-e)*n+e*t}function Nc(n){return(n&n-1)===0&&n!==0}function va(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Is(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],m=i[7],u=i[2],g=i[5],x=i[8],_=s[0],f=s[3],p=s[6],y=s[1],v=s[4],b=s[7],M=s[2],w=s[5],E=s[8];return r[0]=a*_+o*y+l*M,r[3]=a*f+o*v+l*w,r[6]=a*p+o*b+l*E,r[1]=c*_+h*y+m*M,r[4]=c*f+h*v+m*w,r[7]=c*p+h*b+m*E,r[2]=u*_+g*y+x*M,r[5]=u*f+g*v+x*w,r[8]=u*p+g*b+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,x=e*m+i*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=m*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=g*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ko.makeScale(t,e)),this}rotate(t){return this.premultiply(ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ko=new he;function zh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){let n=Gr("canvas");return n.style.display="block",n}var Fc={};function Os(n){n in Fc||(Fc[n]=!0,console.warn(n))}var Oc=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zc=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lr={[$n]:{transfer:Br,primaries:kr,toReference:n=>n,fromReference:n=>n},[je]:{transfer:Ae,primaries:kr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[po]:{transfer:Br,primaries:Hr,toReference:n=>n.applyMatrix3(zc),fromReference:n=>n.applyMatrix3(Oc)},[ll]:{transfer:Ae,primaries:Hr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(zc),fromReference:n=>n.applyMatrix3(Oc).convertLinearToSRGB()}},ud=new Set([$n,po]),ye={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ud.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=lr[t].toReference,s=lr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return lr[n].primaries},getTransfer:function(n){return n===Mn?Br:lr[n].transfer}};function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xi,Wr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=Gr("canvas")),Xi.width=t.width,Xi.height=t.height;let i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ys(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vo(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Wr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fd=0,In=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pn,s=Pn,r=yn,a=Vs,o=Ln,l=di,c=n.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ys(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Li?je:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ma:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ma:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===je?Li:Fh}set encoding(t){Os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Li?je:Mn}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Rh;In.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],x=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-_)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+_)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(g+1)/2,M=(p+1)/2,w=(h+u)/4,E=(m+_)/4,z=(x+f)/4;return v>b&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=E/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=z/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=z/r),this.set(i,s,r,e),this}let y=Math.sqrt((f-x)*(f-x)+(m-_)*(m-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-x)/y,this.y=(m-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+g+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Os("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Li?je:Mn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new In(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends ya{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qr=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ma=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],u=r[a+0],g=r[a+1],x=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m;return}if(o===1){t[e+0]=u,t[e+1]=g,t[e+2]=x,t[e+3]=_;return}if(m!==_||l!==u||c!==g||h!==x){let f=1-o,p=l*u+c*g+h*x+m*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),w=Math.atan2(M,p*y);f=Math.sin(f*w)/M,o=Math.sin(o*w)/M}let b=o*y;if(l=l*f+u*b,c=c*f+g*b,h=h*f+x*b,m=m*f+_*b,f===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=M,c*=M,h*=M,m*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[a],u=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+h*m+l*g-c*u,t[e+1]=l*x+h*u+c*m-o*g,t[e+2]=c*x+h*g+o*u-l*m,t[e+3]=h*x-o*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),m=o(r/2),u=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"YXZ":this._x=u*h*m+c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"ZXY":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m-u*g*x;break;case"ZYX":this._x=u*h*m-c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m+u*g*x;break;case"YZX":this._x=u*h*m+c*g*x,this._y=c*g*m+u*h*x,this._z=c*h*x-u*g*m,this._w=c*h*m-u*g*x;break;case"XZY":this._x=u*h*m-c*g*x,this._y=c*g*m-u*h*x,this._z=c*h*x+u*g*m,this._w=c*h*m+u*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=i+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>m){let g=2*Math.sqrt(1+i-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-i-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*i+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),m=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*m+this._w*u,this._x=i*m+this._x*u,this._y=s*m+this._y*u,this._z=r*m+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),m=2*(r*i-a*e);return this.x=e+l*c+a*m-o*h,this.y=i+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new V,Bc=new mi,Ii=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),hr.subVectors(this.max,Ds),qi.subVectors(t.a,Ds),Yi.subVectors(t.b,Ds),Zi.subVectors(t.c,Ds),si.subVectors(Yi,qi),ri.subVectors(Zi,Yi),bi.subVectors(qi,Zi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-bi.z,bi.y,si.z,0,-si.x,ri.z,0,-ri.x,bi.z,0,-bi.x,-si.y,si.x,0,-ri.y,ri.x,0,-bi.y,bi.x,0];return!Wo(e,qi,Yi,Zi,hr)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,qi,Yi,Zi,hr))?!1:(ur.crossVectors(si,ri),e=[ur.x,ur.y,ur.z],Wo(e,qi,Yi,Zi,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new V,new V,new V,new V,new V,new V,new V,new V],Tn=new V,cr=new Ii,qi=new V,Yi=new V,Zi=new V,si=new V,ri=new V,bi=new V,Ds=new V,hr=new V,ur=new V,wi=new V;function Wo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){wi.fromArray(n,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=i.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pd=new Ii,Us=new V,Xo=new V,gs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Xo)),this.expandByPoint(Us.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new V,qo=new V,dr=new V,oi=new V,Yo=new V,fr=new V,Zo=new V,Yr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qo.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=oi.dot(this.direction),l=-oi.dot(dr),c=oi.lengthSq(),h=Math.abs(1-a*a),m,u,g,x;if(h>0)if(m=a*l-o,u=a*o-l,x=r*h,m>=0)if(u>=-x)if(u<=x){let _=1/h;m*=_,u*=_,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(qo).addScaledVector(dr,u),g}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){Yo.subVectors(e,t),fr.subVectors(i,t),Zo.crossVectors(Yo,fr);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);let l=o*this.direction.dot(fr.crossVectors(oi,fr));if(l<0)return null;let c=o*this.direction.dot(Yo.cross(oi));if(c<0||l+c>a)return null;let h=-o*oi.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class n{constructor(t,e,i,s,r,a,o,l,c,h,m,u,g,x,_,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,m,u,g,x,_,f)}set(t,e,i,s,r,a,o,l,c,h,m,u,g,x,_,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=u,p[3]=g,p[7]=x,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,x=o*h,_=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,x=c*h,_=c*m;e[0]=u+_*o,e[4]=x*o-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=g*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,x=c*h,_=c*m;e[0]=u-_*o,e[4]=-a*m,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*m,x=o*h,_=o*m;e[0]=l*h,e[4]=x*c-g,e[8]=u*c+_,e[1]=l*m,e[5]=_*c+u,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*m,e[8]=x*m+g,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*m+x,e[10]=u-_*m}else if(t.order==="XZY"){let u=a*l,g=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+_,e[5]=a*h,e[9]=g*m-x,e[2]=x*m-g,e[6]=o*h,e[10]=_*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,i){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ai.crossVectors(i,pn),ai.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ai.crossVectors(i,pn)),ai.normalize(),pr.crossVectors(pn,ai),s[0]=ai.x,s[4]=pr.x,s[8]=pn.x,s[1]=ai.y,s[5]=pr.y,s[9]=pn.y,s[2]=ai.z,s[6]=pr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],m=i[5],u=i[9],g=i[13],x=i[2],_=i[6],f=i[10],p=i[14],y=i[3],v=i[7],b=i[11],M=i[15],w=s[0],E=s[4],z=s[8],S=s[12],R=s[1],G=s[5],Q=s[9],F=s[13],I=s[2],T=s[6],D=s[10],C=s[14],U=s[3],B=s[7],H=s[11],j=s[15];return r[0]=a*w+o*R+l*I+c*U,r[4]=a*E+o*G+l*T+c*B,r[8]=a*z+o*Q+l*D+c*H,r[12]=a*S+o*F+l*C+c*j,r[1]=h*w+m*R+u*I+g*U,r[5]=h*E+m*G+u*T+g*B,r[9]=h*z+m*Q+u*D+g*H,r[13]=h*S+m*F+u*C+g*j,r[2]=x*w+_*R+f*I+p*U,r[6]=x*E+_*G+f*T+p*B,r[10]=x*z+_*Q+f*D+p*H,r[14]=x*S+_*F+f*C+p*j,r[3]=y*w+v*R+b*I+M*U,r[7]=y*E+v*G+b*T+M*B,r[11]=y*z+v*Q+b*D+M*H,r[15]=y*S+v*F+b*C+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],x=t[3],_=t[7],f=t[11],p=t[15];return x*(+r*l*m-s*c*m-r*o*u+i*c*u+s*o*g-i*l*g)+_*(+e*l*g-e*c*u+r*a*u-s*a*g+s*c*h-r*l*h)+f*(+e*c*m-e*o*g-r*a*m+i*a*g+r*o*h-i*c*h)+p*(-s*o*h-e*l*m+e*o*u+s*a*m-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],x=t[12],_=t[13],f=t[14],p=t[15],y=m*f*c-_*u*c+_*l*g-o*f*g-m*l*p+o*u*p,v=x*u*c-h*f*c-x*l*g+a*f*g+h*l*p-a*u*p,b=h*_*c-x*m*c+x*o*g-a*_*g-h*o*p+a*m*p,M=x*m*l-h*_*l-x*o*u+a*_*u+h*o*f-a*m*f,w=e*y+i*v+s*b+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(_*u*r-m*f*r-_*s*g+i*f*g+m*s*p-i*u*p)*E,t[2]=(o*f*r-_*l*r+_*s*c-i*f*c-o*s*p+i*l*p)*E,t[3]=(m*l*r-o*u*r-m*s*c+i*u*c+o*s*g-i*l*g)*E,t[4]=v*E,t[5]=(h*f*r-x*u*r+x*s*g-e*f*g-h*s*p+e*u*p)*E,t[6]=(x*l*r-a*f*r-x*s*c+e*f*c+a*s*p-e*l*p)*E,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*g+e*l*g)*E,t[8]=b*E,t[9]=(x*m*r-h*_*r-x*i*g+e*_*g+h*i*p-e*m*p)*E,t[10]=(a*_*r-x*o*r+x*i*c-e*_*c-a*i*p+e*o*p)*E,t[11]=(h*o*r-a*m*r-h*i*c+e*m*c+a*i*g-e*o*g)*E,t[12]=M*E,t[13]=(h*_*s-x*m*s+x*i*u-e*_*u-h*i*f+e*m*f)*E,t[14]=(x*o*s-a*_*s-x*i*l+e*_*l+a*i*f-e*o*f)*E,t[15]=(a*m*s-h*o*s+h*i*l-e*m*l-a*i*u+e*o*u)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,x=r*m,_=a*h,f=a*m,p=o*m,y=l*c,v=l*h,b=l*m,M=i.x,w=i.y,E=i.z;return s[0]=(1-(_+p))*M,s[1]=(g+b)*M,s[2]=(x-v)*M,s[3]=0,s[4]=(g-b)*w,s[5]=(1-(u+p))*w,s[6]=(f+y)*w,s[7]=0,s[8]=(x+v)*E,s[9]=(f-y)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let c=1/r,h=1/a,m=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=m,An.elements[9]*=m,An.elements[10]*=m,e.setFromRotationMatrix(An),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Jn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),m=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(o===Jn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Jn){let l=this.elements,c=1/(e-t),h=1/(i-s),m=1/(a-r),u=(e+t)*c,g=(i+s)*h,x,_;if(o===Jn)x=(a+r)*m,_=-2*m;else if(o===Vr)x=r*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ki=new V,An=new Fe,md=new V(0,0,0),gd=new V(1,1,1),ai=new V,pr=new V,pn=new V,kc=new Fe,Hc=new mi,Zr=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zr.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0,Vc=new V,Ji=new mi,Xn=new Fe,mr=new V,Ns=new V,_d=new V,vd=new mi,Gc=new V(1,0,0),Wc=new V(0,1,0),Xc=new V(0,0,1),yd={type:"added"},Md={type:"removed"},fn=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Zr,i=new mi,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new he}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mr.copy(t):mr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ns,mr,this.up):Xn.lookAt(mr,Ns,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(yd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new V(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new V,qn=new V,Ko=new V,Yn=new V,$i=new V,Qi=new V,qc=new V,Jo=new V,$o=new V,Qo=new V,gr=!1,os=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),qn.subVectors(i,e),Ko.subVectors(t,e);let a=Rn.dot(Rn),o=Rn.dot(qn),l=Rn.dot(Ko),c=qn.dot(qn),h=qn.dot(Ko),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(t,e,i,s,r,a,o,l){return gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gr=!0),this.getInterpolation(t,e,i,s,r,a,o,l)}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),qn.subVectors(t,e),Rn.cross(qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Rn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),gr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$i.subVectors(s,i),Qi.subVectors(r,i),Jo.subVectors(t,i);let l=$i.dot(Jo),c=Qi.dot(Jo);if(l<=0&&c<=0)return e.copy(i);$o.subVectors(t,s);let h=$i.dot($o),m=Qi.dot($o);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector($i,a);Qo.subVectors(t,r);let g=$i.dot(Qo),x=Qi.dot(Qo);if(x>=0&&g<=x)return e.copy(r);let _=g*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Qi,o);let f=h*x-g*m;if(f<=0&&m-h>=0&&g-x>=0)return qc.subVectors(r,s),o=(m-h)/(m-h+(g-x)),e.copy(s).addScaledVector(qc,o);let p=1/(f+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector($i,a).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},xr={h:0,s:0,l:0};function jo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=cd(t,1),e=nn(e,0,1),i=nn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=jo(a,r,t+1/3),this.g=jo(a,r,t),this.b=jo(a,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Bh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Ho(t.r),this.g=Ho(t.g),this.b=Ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ye.fromWorkingColorSpace(en.copy(this),t),Math.round(nn(en.r*255,0,255))*65536+Math.round(nn(en.g*255,0,255))*256+Math.round(nn(en.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=je){ye.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(xr);let i=Bo(li.h,xr.h,e),s=Bo(li.s,xr.s,e),r=Bo(li.l,xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new re;re.NAMES=Bh;var bd=0,Di=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=hs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==da&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zn=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new V,_r=new ft,me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}};var Jr=class extends me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends me{constructor(t,e,i){super(new Float32Array(t),e,i)}};var wd=0,vn=new Fe,ta=new fn,ji=new V,mn=new Ii,Fs=new Ii,Ke=new V,De=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?$r:Jr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(mn.min,Fs.min),mn.expandByPoint(Ke),Ke.addVectors(mn.max,Fs.max),mn.expandByPoint(Ke)):(mn.expandByPoint(Fs.min),mn.expandByPoint(Fs.max))}mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Ke.add(ji)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let R=0;R<o;R++)c[R]=new V,h[R]=new V;let m=new V,u=new V,g=new V,x=new ft,_=new ft,f=new ft,p=new V,y=new V;function v(R,G,Q){m.fromArray(s,R*3),u.fromArray(s,G*3),g.fromArray(s,Q*3),x.fromArray(a,R*2),_.fromArray(a,G*2),f.fromArray(a,Q*2),u.sub(m),g.sub(m),_.sub(x),f.sub(x);let F=1/(_.x*f.y-f.x*_.y);isFinite(F)&&(p.copy(u).multiplyScalar(f.y).addScaledVector(g,-_.y).multiplyScalar(F),y.copy(g).multiplyScalar(_.x).addScaledVector(u,-f.x).multiplyScalar(F),c[R].add(p),c[G].add(p),c[Q].add(p),h[R].add(y),h[G].add(y),h[Q].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let R=0,G=b.length;R<G;++R){let Q=b[R],F=Q.start,I=Q.count;for(let T=F,D=F+I;T<D;T+=3)v(i[T+0],i[T+1],i[T+2])}let M=new V,w=new V,E=new V,z=new V;function S(R){E.fromArray(r,R*3),z.copy(E);let G=c[R];M.copy(G),M.sub(E.multiplyScalar(E.dot(G))).normalize(),w.crossVectors(z,G);let F=w.dot(h[R])<0?-1:1;l[R*4]=M.x,l[R*4+1]=M.y,l[R*4+2]=M.z,l[R*4+3]=F}for(let R=0,G=b.length;R<G;++R){let Q=b[R],F=Q.start,I=Q.count;for(let T=F,D=F+I;T<D;T+=3)S(i[T+0]),S(i[T+1]),S(i[T+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,m=new V;if(t)for(let u=0,g=t.count;u<g;u+=3){let x=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,x=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*h;for(let p=0;p<h;p++)u[x++]=c[g++]}return new me(u,h,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new Fe,Si=new Yr,vr=new gs,Zc=new V,ts=new V,es=new V,ns=new V,ea=new V,yr=new V,Mr=new ft,br=new ft,wr=new ft,Kc=new V,Jc=new V,$c=new V,Sr=new V,Er=new V,Je=class extends fn{constructor(t=new De,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(ea.fromBufferAttribute(m,t),a?yr.addScaledVector(ea,h):yr.addScaledVector(ea.sub(e),h))}e.add(yr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(vr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(vr,Zc)===null||Si.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),Si.copy(t.ray).applyMatrix4(Yc),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let f=u[x],p=a[f.materialIndex],y=Math.max(f.start,g.start),v=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let b=y,M=v;b<M;b+=3){let w=o.getX(b),E=o.getX(b+1),z=o.getX(b+2);s=Tr(this,p,t,i,c,h,m,w,E,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let f=x,p=_;f<p;f+=3){let y=o.getX(f),v=o.getX(f+1),b=o.getX(f+2);s=Tr(this,a,t,i,c,h,m,y,v,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let f=u[x],p=a[f.materialIndex],y=Math.max(f.start,g.start),v=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let b=y,M=v;b<M;b+=3){let w=b,E=b+1,z=b+2;s=Tr(this,p,t,i,c,h,m,w,E,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let f=x,p=_;f<p;f+=3){let y=f,v=f+1,b=f+2;s=Tr(this,a,t,i,c,h,m,y,v,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Sd(n,t,e,i,s,r,a,o){let l;if(t.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Er.copy(o),Er.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:n}}function Tr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ts),n.getVertexPosition(l,es),n.getVertexPosition(c,ns);let h=Sd(n,t,e,i,ts,es,ns,Sr);if(h){s&&(Mr.fromBufferAttribute(s,o),br.fromBufferAttribute(s,l),wr.fromBufferAttribute(s,c),h.uv=os.getInterpolation(Sr,ts,es,ns,Mr,br,wr,new ft)),r&&(Mr.fromBufferAttribute(r,o),br.fromBufferAttribute(r,l),wr.fromBufferAttribute(r,c),h.uv1=os.getInterpolation(Sr,ts,es,ns,Mr,br,wr,new ft),h.uv2=h.uv1),a&&(Kc.fromBufferAttribute(a,o),Jc.fromBufferAttribute(a,l),$c.fromBufferAttribute(a,c),h.normal=os.getInterpolation(Sr,ts,es,ns,Kc,Jc,$c,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new V,materialIndex:0};os.getNormal(ts,es,ns,m.normal),h.face=m}return h}var Gs=class n extends De{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(m,2));function x(_,f,p,y,v,b,M,w,E,z,S){let R=b/E,G=M/z,Q=b/2,F=M/2,I=w/2,T=E+1,D=z+1,C=0,U=0,B=new V;for(let H=0;H<D;H++){let j=H*G-F;for(let st=0;st<T;st++){let Z=st*R-Q;B[_]=Z*y,B[f]=j*v,B[p]=I,c.push(B.x,B.y,B.z),B[_]=0,B[f]=0,B[p]=w>0?1:-1,h.push(B.x,B.y,B.z),m.push(st/E),m.push(1-H/z),C+=1}}for(let H=0;H<z;H++)for(let j=0;j<E;j++){let st=u+j+T*H,Z=u+j+T*(H+1),tt=u+(j+1)+T*(H+1),ot=u+(j+1)+T*H;l.push(st,Z,ot),l.push(Z,tt,ot),U+=6}o.addGroup(g,U,S),g+=U,u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ed(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kh(n){return n.getRenderTarget()===null?n.outputColorSpace:ye.workingColorSpace}var gi={clone:xs,merge:on},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Qr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ln=class extends Qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},is=-90,ss=1,ba=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new ln(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new ln(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new ln(is,ss,t,e);o.layers=this.layers,this.add(o);let l=new ln(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new ln(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},jr=class extends In{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Os("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Li?je:Mn),this.texture=new jr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gs(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:On});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Vs&&(e.minFilter=yn),new ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},na=new V,Rd=new V,Cd=new he,Kn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=na.subVectors(i,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(na),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(na).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new gs,Ar=new V,to=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],m=s[6],u=s[7],g=s[8],x=s[9],_=s[10],f=s[11],p=s[12],y=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,u-c,f-g,b-p).normalize(),i[1].setComponents(l+r,u+c,f+g,b+p).normalize(),i[2].setComponents(l+a,u+h,f+x,b+y).normalize(),i[3].setComponents(l-a,u-h,f-x,b-y).normalize(),i[4].setComponents(l-o,u-m,f-_,b-v).normalize(),e===Jn)i[5].setComponents(l+o,u+m,f+_,b+v).normalize();else if(e===Vr)i[5].setComponents(o,m,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pd(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let m=c.array,u=c.usage,g=m.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,m,u),c.onUploadCallback();let _;if(m instanceof Float32Array)_=n.FLOAT;else if(m instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(m instanceof Int16Array)_=n.SHORT;else if(m instanceof Uint32Array)_=n.UNSIGNED_INT;else if(m instanceof Int32Array)_=n.INT;else if(m instanceof Int8Array)_=n.BYTE;else if(m instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:_,bytesPerElement:m.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,h,m){let u=h.array,g=h._updateRange,x=h.updateRanges;if(n.bindBuffer(m,c),g.count===-1&&x.length===0&&n.bufferSubData(m,0,u),x.length!==0){for(let _=0,f=x.length;_<f;_++){let p=x[_];e?n.bufferSubData(m,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(m,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}g.count!==-1&&(e?n.bufferSubData(m,g.offset*u.BYTES_PER_ELEMENT,u,g.offset,g.count):n.bufferSubData(m,g.offset*u.BYTES_PER_ELEMENT,u.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let m=i.get(c);if(m===void 0)i.set(c,s(c,h));else if(m.version<c.version){if(m.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,c,h),m.version=c.version}}return{get:a,remove:o,update:l}}var Ws=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,g=[],x=[],_=[],f=[];for(let p=0;p<h;p++){let y=p*u-a;for(let v=0;v<c;v++){let b=v*m-r;x.push(b,-y,0),_.push(0,0,1),f.push(v/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+c*p,b=y+c*(p+1),M=y+1+c*(p+1),w=y+1+c*p;g.push(v,b,w),g.push(b,M,w)}this.setIndex(g),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,kd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,t0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,c0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,S0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,L0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,q0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,of=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_f=`#ifdef USE_SKINNING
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
#endif`,vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sf=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ef=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tf=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,If=`uniform sampler2D t2D;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ff=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`#include <common>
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
}`,zf=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Bf=`#define DISTANCE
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
}`,kf=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Yf=`#define LAMBERT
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
}`,Zf=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kf=`#define MATCAP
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
}`,Jf=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$f=`#define NORMAL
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
}`,Qf=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jf=`#define PHONG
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
}`,tp=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ep=`#define STANDARD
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
}`,np=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ip=`#define TOON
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
}`,sp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rp=`uniform float size;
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
}`,op=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ap=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,lp=`uniform vec3 color;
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
}`,cp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,hp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,le={alphahash_fragment:Ld,alphahash_pars_fragment:Id,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:zd,batching_pars_vertex:Bd,batching_vertex:kd,begin_vertex:Hd,beginnormal_vertex:Vd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Kd,color_fragment:Jd,color_pars_fragment:$d,color_pars_vertex:Qd,color_vertex:jd,common:t0,cube_uv_reflection_fragment:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:_0,lightmap_fragment:v0,lightmap_pars_fragment:y0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:b0,lights_pars_begin:w0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:I0,lights_fragment_end:D0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:z0,map_pars_fragment:B0,map_particle_fragment:k0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:K0,normal_pars_fragment:J0,normal_pars_vertex:$0,normal_vertex:Q0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:tf,clearcoat_normal_fragment_maps:ef,clearcoat_pars_fragment:nf,iridescence_pars_fragment:sf,opaque_fragment:rf,packing:of,premultiplied_alpha_fragment:af,project_vertex:lf,dithering_fragment:cf,dithering_pars_fragment:hf,roughnessmap_fragment:uf,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:ff,shadowmap_pars_vertex:pf,shadowmap_vertex:mf,shadowmask_pars_fragment:gf,skinbase_vertex:xf,skinning_pars_vertex:_f,skinning_vertex:vf,skinnormal_vertex:yf,specularmap_fragment:Mf,specularmap_pars_fragment:bf,tonemapping_fragment:wf,tonemapping_pars_fragment:Sf,transmission_fragment:Ef,transmission_pars_fragment:Tf,uv_pars_fragment:Af,uv_pars_vertex:Rf,uv_vertex:Cf,worldpos_vertex:Pf,background_vert:Lf,background_frag:If,backgroundCube_vert:Df,backgroundCube_frag:Uf,cube_vert:Nf,cube_frag:Ff,depth_vert:Of,depth_frag:zf,distanceRGBA_vert:Bf,distanceRGBA_frag:kf,equirect_vert:Hf,equirect_frag:Vf,linedashed_vert:Gf,linedashed_frag:Wf,meshbasic_vert:Xf,meshbasic_frag:qf,meshlambert_vert:Yf,meshlambert_frag:Zf,meshmatcap_vert:Kf,meshmatcap_frag:Jf,meshnormal_vert:$f,meshnormal_frag:Qf,meshphong_vert:jf,meshphong_frag:tp,meshphysical_vert:ep,meshphysical_frag:np,meshtoon_vert:ip,meshtoon_frag:sp,points_vert:rp,points_frag:op,shadow_vert:ap,shadow_frag:lp,sprite_vert:cp,sprite_frag:hp},gt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Fn={basic:{uniforms:on([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:on([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new re(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:on([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:on([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:on([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new re(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:on([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:on([gt.points,gt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:on([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:on([gt.common,gt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:on([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:on([gt.sprite,gt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:on([gt.common,gt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:on([gt.lights,gt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Fn.physical={uniforms:on([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Rr={r:0,b:0,g:0};function up(n,t,e,i,s,r,a){let o=new re(0),l=r===!0?0:1,c,h,m=null,u=0,g=null;function x(f,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===fo)?(h===void 0&&(h=new Je(new Gs(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:xs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ae,(m!==v||u!==v.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,m=v,u=v.version,g=n.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Je(new Ws(2,2),new be({name:"BackgroundMaterial",uniforms:xs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(m!==v||u!==v.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,m=v,u=v.version,g=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function _(f,p){f.getRGB(Rr,kh(n)),i.buffers.color.setClear(Rr.r,Rr.g,Rr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(f,p=1){o.set(f),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,_(o,l)},render:x}}function dp(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=f(null),c=l,h=!1;function m(I,T,D,C,U){let B=!1;if(a){let H=_(C,D,T);c!==H&&(c=H,g(c.object)),B=p(I,C,D,U),B&&y(I,C,D,U)}else{let H=T.wireframe===!0;(c.geometry!==C.id||c.program!==D.id||c.wireframe!==H)&&(c.geometry=C.id,c.program=D.id,c.wireframe=H,B=!0)}U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,z(I,T,D,C),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function x(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,T,D){let C=D.wireframe===!0,U=o[I.id];U===void 0&&(U={},o[I.id]=U);let B=U[T.id];B===void 0&&(B={},U[T.id]=B);let H=B[C];return H===void 0&&(H=f(u()),B[C]=H),H}function f(I){let T=[],D=[],C=[];for(let U=0;U<s;U++)T[U]=0,D[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:C,object:I,attributes:{},index:null}}function p(I,T,D,C){let U=c.attributes,B=T.attributes,H=0,j=D.getAttributes();for(let st in j)if(j[st].location>=0){let tt=U[st],ot=B[st];if(ot===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;H++}return c.attributesNum!==H||c.index!==C}function y(I,T,D,C){let U={},B=T.attributes,H=0,j=D.getAttributes();for(let st in j)if(j[st].location>=0){let tt=B[st];tt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),U[st]=ot,H++}c.attributes=U,c.attributesNum=H,c.index=C}function v(){let I=c.newAttributes;for(let T=0,D=I.length;T<D;T++)I[T]=0}function b(I){M(I,0)}function M(I,T){let D=c.newAttributes,C=c.enabledAttributes,U=c.attributeDivisors;D[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),U[I]!==T&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,T),U[I]=T)}function w(){let I=c.newAttributes,T=c.enabledAttributes;for(let D=0,C=T.length;D<C;D++)T[D]!==I[D]&&(n.disableVertexAttribArray(D),T[D]=0)}function E(I,T,D,C,U,B,H){H===!0?n.vertexAttribIPointer(I,T,D,U,B):n.vertexAttribPointer(I,T,D,C,U,B)}function z(I,T,D,C){if(i.isWebGL2===!1&&(I.isInstancedMesh||C.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let U=C.attributes,B=D.getAttributes(),H=T.defaultAttributeValues;for(let j in B){let st=B[j];if(st.location>=0){let Z=U[j];if(Z===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let tt=Z.normalized,ot=Z.itemSize,wt=e.get(Z);if(wt===void 0)continue;let St=wt.buffer,kt=wt.type,Xt=wt.bytesPerElement,Lt=i.isWebGL2===!0&&(kt===n.INT||kt===n.UNSIGNED_INT||Z.gpuType===Ch);if(Z.isInterleavedBufferAttribute){let Gt=Z.data,O=Gt.stride,dt=Z.offset;if(Gt.isInstancedInterleavedBuffer){for(let nt=0;nt<st.locationSize;nt++)M(st.location+nt,Gt.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Gt.meshPerAttribute*Gt.count)}else for(let nt=0;nt<st.locationSize;nt++)b(st.location+nt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let nt=0;nt<st.locationSize;nt++)E(st.location+nt,ot/st.locationSize,kt,tt,O*Xt,(dt+ot/st.locationSize*nt)*Xt,Lt)}else{if(Z.isInstancedBufferAttribute){for(let Gt=0;Gt<st.locationSize;Gt++)M(st.location+Gt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Gt=0;Gt<st.locationSize;Gt++)b(st.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let Gt=0;Gt<st.locationSize;Gt++)E(st.location+Gt,ot/st.locationSize,kt,tt,ot*Xt,ot/st.locationSize*Gt*Xt,Lt)}}else if(H!==void 0){let tt=H[j];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(st.location,tt);break;case 3:n.vertexAttrib3fv(st.location,tt);break;case 4:n.vertexAttrib4fv(st.location,tt);break;default:n.vertexAttrib1fv(st.location,tt)}}}}w()}function S(){Q();for(let I in o){let T=o[I];for(let D in T){let C=T[D];for(let U in C)x(C[U].object),delete C[U];delete T[D]}delete o[I]}}function R(I){if(o[I.id]===void 0)return;let T=o[I.id];for(let D in T){let C=T[D];for(let U in C)x(C[U].object),delete C[U];delete T[D]}delete o[I.id]}function G(I){for(let T in o){let D=o[T];if(D[I.id]===void 0)continue;let C=D[I.id];for(let U in C)x(C[U].object),delete C[U];delete D[I.id]}}function Q(){F(),h=!0,c!==l&&(c=l,g(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:Q,resetDefaultState:F,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfProgram:G,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function fp(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,m){n.drawArrays(r,h,m),e.update(m,r,1)}function l(h,m,u){if(u===0)return;let g,x;if(s)g=n,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,m,u),e.update(m,r,u)}function c(h,m,u){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<u;x++)this.render(h[x],m[x]);else{g.multiDrawArraysWEBGL(r,h,0,m,0,u);let x=0;for(let _=0;_<u;_++)x+=m[_];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function pp(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),f=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,b=a||t.has("OES_texture_float"),M=v&&b,w=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:m,maxVertexTextures:u,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:f,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:M,maxSamples:w}}function mp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Kn,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||i!==0||s;return s=u,i=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,_=m.clipIntersection,f=m.clipShadows,p=n.get(m);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let y=r?0:i,v=y*4,b=p.clippingState||null;l.value=b,b=h(x,u,v,g);for(let M=0;M!==v;++M)b[M]=e[M];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(m,u,g,x){let _=m!==null?m.length:0,f=null;if(_!==0){if(f=l.value,x!==!0||f===null){let p=g+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,b=g;v!==_;++v,b+=4)a.copy(m[v]).applyMatrix4(y,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function gp(n){let t=new WeakMap;function e(a,o){return o===fa?a.mapping=fs:o===pa&&(a.mapping=ps),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===fa||o===pa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wa(l.height/2);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ui=class extends Qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},as=4,Qc=[.125,.215,.35,.446,.526,.582],Ri=20,ia=new Ui,jc=new re,sa=null,ra=0,oa=0,Ti=(1+Math.sqrt(5))/2,rs=1/Ti,th=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Ti,rs),new V(0,Ti,-rs),new V(rs,0,Ti),new V(-rs,0,Ti),new V(Ti,rs,0),new V(-Ti,rs,0)],eo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),t.scissorTest=!1,Cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:gn,format:Ln,colorSpace:$n,depthBuffer:!1},s=eh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xp(r)),this._blurMaterial=_p(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,i,s){let o=new ln(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,u=h.toneMapping;h.getClearColor(jc),h.toneMapping=ui,h.autoClear=!1;let g=new zn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new Je(new Gs,g),_=!1,f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,_=!0):(g.color.copy(jc),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Cr(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=m,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===fs||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Cr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ia)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=th[(s-1)%th.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,m=new Je(this._lodPlanes[s],c),u=c.uniforms,g=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ri-1),_=r/x,f=isFinite(r)?1+Math.floor(h*_):Ri;f>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ri}`);let p=[],y=0;for(let E=0;E<Ri;++E){let z=E/_,S=Math.exp(-z*z/2);p.push(S),E===0?y+=S:E<f&&(y+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-i;let b=this._sizeLods[s],M=3*b*(s>v-as?s-v+as:0),w=4*(this._cubeSize-b);Cr(e,M,w,3*b,2*b),l.setRenderTarget(e),l.render(m,ia)}};function xp(n){let t=[],e=[],i=[],s=n,r=n-as+1+Qc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-as?l=Qc[a-n+as-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,m=1+c,u=[h,h,m,h,m,m,h,h,m,m,h,m],g=6,x=6,_=3,f=2,p=1,y=new Float32Array(_*x*g),v=new Float32Array(f*x*g),b=new Float32Array(p*x*g);for(let w=0;w<g;w++){let E=w%3*2/3-1,z=w>2?0:-1,S=[E,z,0,E+2/3,z,0,E+2/3,z+1,0,E,z,0,E+2/3,z+1,0,E,z+1,0];y.set(S,_*x*w),v.set(u,f*x*w);let R=[w,w,w,w,w,w];b.set(R,p*x*w)}let M=new De;M.setAttribute("position",new me(y,_)),M.setAttribute("uv",new me(v,f)),M.setAttribute("faceIndex",new me(b,p)),t.push(M),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function eh(n,t,e){let i=new $e(n,t,e);return i.texture.mapping=fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function _p(n,t,e){let i=new Float32Array(Ri),s=new V(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function nh(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function ih(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function vp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===fa||l===pa,h=l===fs||l===ps;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let m=t.get(o);return e===null&&(e=new eo(n)),m=c?e.fromEquirectangular(o,m):e.fromCubemap(o,m),t.set(o,m),m.texture}else{if(t.has(o))return t.get(o).texture;{let m=o.image;if(c&&m&&m.height>0||h&&m&&s(m)){e===null&&(e=new eo(n));let u=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function yp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Mp(n,t,e,i){let s={},r=new WeakMap;function a(m){let u=m.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let f=0,p=_.length;f<p;f++)t.remove(_[f])}u.removeEventListener("dispose",a),delete s[u.id];let g=r.get(u);g&&(t.remove(g),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(m,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(m){let u=m.attributes;for(let x in u)t.update(u[x],n.ARRAY_BUFFER);let g=m.morphAttributes;for(let x in g){let _=g[x];for(let f=0,p=_.length;f<p;f++)t.update(_[f],n.ARRAY_BUFFER)}}function c(m){let u=[],g=m.index,x=m.attributes.position,_=0;if(g!==null){let y=g.array;_=g.version;for(let v=0,b=y.length;v<b;v+=3){let M=y[v+0],w=y[v+1],E=y[v+2];u.push(M,w,w,E,E,M)}}else if(x!==void 0){let y=x.array;_=x.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let M=v+0,w=v+1,E=v+2;u.push(M,w,w,E,E,M)}}else return;let f=new(zh(u)?$r:Jr)(u,1);f.version=_;let p=r.get(m);p&&t.remove(p),r.set(m,f)}function h(m){let u=r.get(m);if(u){let g=m.index;g!==null&&u.version<g.version&&c(m)}else c(m);return r.get(m)}return{get:o,update:l,getWireframeAttribute:h}}function bp(n,t,e,i){let s=i.isWebGL2,r;function a(g){r=g}let o,l;function c(g){o=g.type,l=g.bytesPerElement}function h(g,x){n.drawElements(r,x,o,g*l),e.update(x,r,1)}function m(g,x,_){if(_===0)return;let f,p;if(s)f=n,p="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,x,o,g*l,_),e.update(x,r,_)}function u(g,x,_){if(_===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<_;p++)this.render(g[p]/l,x[p]);else{f.multiDrawElementsWEBGL(r,x,0,o,g,0,_);let p=0;for(let y=0;y<_;y++)p+=x[y];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=m,this.renderMultiDraw=u}function wp(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sp(n,t){return n[0]-t[0]}function Ep(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Tp(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new We,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,m){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,_=r.get(h);if(_===void 0||_.count!==x){let I=function(){Q.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],z=0;y===!0&&(z=1),v===!0&&(z=2),b===!0&&(z=3);let S=h.attributes.position.count*z,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let G=new Float32Array(S*R*4*x),Q=new qr(G,S,R,x);Q.type=hi,Q.needsUpdate=!0;let F=z*4;for(let T=0;T<x;T++){let D=M[T],C=w[T],U=E[T],B=S*R*4*T;for(let H=0;H<D.count;H++){let j=H*F;y===!0&&(a.fromBufferAttribute(D,H),G[B+j+0]=a.x,G[B+j+1]=a.y,G[B+j+2]=a.z,G[B+j+3]=0),v===!0&&(a.fromBufferAttribute(C,H),G[B+j+4]=a.x,G[B+j+5]=a.y,G[B+j+6]=a.z,G[B+j+7]=0),b===!0&&(a.fromBufferAttribute(U,H),G[B+j+8]=a.x,G[B+j+9]=a.y,G[B+j+10]=a.z,G[B+j+11]=U.itemSize===4?a.w:1)}}_={count:x,texture:Q,size:new ft(S,R)},r.set(h,_),h.addEventListener("dispose",I)}let f=0;for(let y=0;y<u.length;y++)f+=u[y];let p=h.morphTargetsRelative?1:1-f;m.getUniforms().setValue(n,"morphTargetBaseInfluence",p),m.getUniforms().setValue(n,"morphTargetInfluences",u),m.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),m.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let g=u===void 0?0:u.length,x=i[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];i[h.id]=x}for(let v=0;v<g;v++){let b=x[v];b[0]=v,b[1]=u[v]}x.sort(Ep);for(let v=0;v<8;v++)v<g&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Sp);let _=h.morphAttributes.position,f=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let b=o[v],M=b[0],w=b[1];M!==Number.MAX_SAFE_INTEGER&&w?(_&&h.getAttribute("morphTarget"+v)!==_[M]&&h.setAttribute("morphTarget"+v,_[M]),f&&h.getAttribute("morphNormal"+v)!==f[M]&&h.setAttribute("morphNormal"+v,f[M]),s[v]=w,p+=w):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),f&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let y=h.morphTargetsRelative?1:1-p;m.getUniforms().setValue(n,"morphTargetBaseInfluence",y),m.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Ap(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,m=t.get(l,h);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return m}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var no=class extends In{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Pi,h!==Pi&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Pi&&(i=ci),i===void 0&&h===ms&&(i=Ci),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vh=new In,Gh=new no(1,1);Gh.compareFunction=Oh;var Wh=new qr,Xh=new Ma,qh=new jr,sh=[],rh=[],oh=new Float32Array(16),ah=new Float32Array(9),lh=new Float32Array(4);function Ms(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mo(n,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function Pp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function Lp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function Ip(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;lh.set(i),n.uniformMatrix2fv(this.addr,!1,lh),qe(e,i)}}function Dp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;ah.set(i),n.uniformMatrix3fv(this.addr,!1,ah),qe(e,i)}}function Up(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;oh.set(i),n.uniformMatrix4fv(this.addr,!1,oh),qe(e,i)}}function Np(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Op(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function zp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function Bp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function Hp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Vp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Gp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Gh:Vh;e.setTexture2D(t||r,s)}function Wp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xh,s)}function Xp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||qh,s)}function qp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wh,s)}function Yp(n){switch(n){case 5126:return Rp;case 35664:return Cp;case 35665:return Pp;case 35666:return Lp;case 35674:return Ip;case 35675:return Dp;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return zp;case 5125:return Bp;case 36294:return kp;case 36295:return Hp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}function Zp(n,t){n.uniform1fv(this.addr,t)}function Kp(n,t){let e=Ms(t,this.size,2);n.uniform2fv(this.addr,e)}function Jp(n,t){let e=Ms(t,this.size,3);n.uniform3fv(this.addr,e)}function $p(n,t){let e=Ms(t,this.size,4);n.uniform4fv(this.addr,e)}function Qp(n,t){let e=Ms(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jp(n,t){let e=Ms(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t1(n,t){let e=Ms(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e1(n,t){n.uniform1iv(this.addr,t)}function n1(n,t){n.uniform2iv(this.addr,t)}function i1(n,t){n.uniform3iv(this.addr,t)}function s1(n,t){n.uniform4iv(this.addr,t)}function r1(n,t){n.uniform1uiv(this.addr,t)}function o1(n,t){n.uniform2uiv(this.addr,t)}function a1(n,t){n.uniform3uiv(this.addr,t)}function l1(n,t){n.uniform4uiv(this.addr,t)}function c1(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vh,r[a])}function h1(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xh,r[a])}function u1(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||qh,r[a])}function d1(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wh,r[a])}function f1(n){switch(n){case 5126:return Zp;case 35664:return Kp;case 35665:return Jp;case 35666:return $p;case 35674:return Qp;case 35675:return jp;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}var Sa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yp(e.type)}},Ea=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f1(e.type)}},Ta=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},aa=/(\w+)(\])?(\[|\.)?/g;function ch(n,t){n.seq.push(t),n.map[t.id]=t}function p1(n,t,e){let i=n.name,s=i.length;for(aa.lastIndex=0;;){let r=aa.exec(i),a=aa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ch(e,c===void 0?new Sa(o,n,t):new Ea(o,n,t));break}else{let m=e.map[o];m===void 0&&(m=new Ta(o),ch(e,m)),e=m}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);p1(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function hh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m1=37297,g1=0;function x1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function _1(n){let t=ye.getPrimaries(ye.workingColorSpace),e=ye.getPrimaries(n),i;switch(t===e?i="":t===Hr&&e===kr?i="LinearDisplayP3ToLinearSRGB":t===kr&&e===Hr&&(i="LinearSRGBToLinearDisplayP3"),n){case $n:case po:return[i,"LinearTransferOETF"];case je:case ll:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function uh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+x1(n.getShaderSource(t),a)}else return s}function v1(n,t){let e=_1(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function y1(n,t){let e;switch(t){case il:e="Linear";break;case sl:e="Reinhard";break;case rl:e="OptimizedCineon";break;case Qs:e="ACESFilmic";break;case ol:e="AgX";break;case Vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function M1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ls).join(`
`)}function b1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ls).join(`
`)}function w1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ls(n){return n!==""}function dh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(n){return n.replace(E1,A1)}var T1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function A1(n,t){let e=le[t];if(e===void 0){let i=T1.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Aa(e)}var R1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(n){return n.replace(R1,C1)}function C1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function L1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function D1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function U1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function N1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P1(e),c=L1(e),h=I1(e),m=D1(e),u=U1(e),g=e.isWebGL2?"":M1(e),x=b1(e),_=w1(r),f=s.createProgram(),p,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ls).join(`
`),p.length>0&&(p+=`
`),y=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ls).join(`
`),y.length>0&&(y+=`
`)):(p=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),y=[g,mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?le.tonemapping_pars_fragment:"",e.toneMapping!==ui?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,v1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),a=Aa(a),a=dh(a,e),a=fh(a,e),o=Aa(o),o=dh(o,e),o=fh(o,e),a=ph(a),o=ph(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+p+a,M=v+y+o,w=hh(s,s.VERTEX_SHADER,b),E=hh(s,s.FRAGMENT_SHADER,M);s.attachShader(f,w),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function z(Q){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(f).trim(),I=s.getShaderInfoLog(w).trim(),T=s.getShaderInfoLog(E).trim(),D=!0,C=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,w,E);else{let U=uh(s,w,"vertex"),B=uh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+F+`
`+U+`
`+B)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||T==="")&&(C=!1);C&&(Q.diagnostics={runnable:D,programLog:F,vertexShader:{log:I,prefix:p},fragmentShader:{log:T,prefix:y}})}s.deleteShader(w),s.deleteShader(E),S=new ds(s,f),R=S1(s,f)}let S;this.getUniforms=function(){return S===void 0&&z(this),S};let R;this.getAttributes=function(){return R===void 0&&z(this),R};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(f,m1)),G},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g1++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=E,this}var F1=0,Ra=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ca(t),e.set(t,i)),i}},Ca=class{constructor(t){this.id=F1++,this.code=t,this.usedTimes=0}};function O1(n,t,e,i,s,r,a){let o=new Kr,l=new Ra,c=[],h=s.isWebGL2,m=s.logarithmicDepthBuffer,u=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function f(S,R,G,Q,F){let I=Q.fog,T=F.geometry,D=S.isMeshStandardMaterial?Q.environment:null,C=(S.isMeshStandardMaterial?e:t).get(S.envMap||D),U=C&&C.mapping===fo?C.image.height:null,B=x[S.type];S.precision!==null&&(g=s.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let H=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,j=H!==void 0?H.length:0,st=0;T.morphAttributes.position!==void 0&&(st=1),T.morphAttributes.normal!==void 0&&(st=2),T.morphAttributes.color!==void 0&&(st=3);let Z,tt,ot,wt;if(B){let Te=Fn[B];Z=Te.vertexShader,tt=Te.fragmentShader}else Z=S.vertexShader,tt=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),wt=l.getFragmentShaderID(S);let St=n.getRenderTarget(),kt=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,Lt=!!S.map,Gt=!!S.matcap,O=!!C,dt=!!S.aoMap,nt=!!S.lightMap,ut=!!S.bumpMap,et=!!S.normalMap,Pt=!!S.displacementMap,xt=!!S.emissiveMap,P=!!S.metalnessMap,A=!!S.roughnessMap,Y=S.anisotropy>0,at=S.clearcoat>0,ct=S.iridescence>0,lt=S.sheen>0,Nt=S.transmission>0,_t=Y&&!!S.anisotropyMap,Ct=at&&!!S.clearcoatMap,qt=at&&!!S.clearcoatNormalMap,ie=at&&!!S.clearcoatRoughnessMap,ht=ct&&!!S.iridescenceMap,pe=ct&&!!S.iridescenceThicknessMap,ce=lt&&!!S.sheenColorMap,$t=lt&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,It=!!S.specularColorMap,Wt=!!S.specularIntensityMap,xe=Nt&&!!S.transmissionMap,Ce=Nt&&!!S.thicknessMap,oe=!!S.gradientMap,pt=!!S.alphaMap,k=S.alphaTest>0,mt=!!S.alphaHash,yt=!!S.extensions,bt=!!T.attributes.uv1,vt=!!T.attributes.uv2,fe=!!T.attributes.uv3,Qt=ui;return S.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Qt=n.toneMapping),{isWebGL2:h,shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:Z,fragmentShader:tt,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:Xt,instancing:kt,instancingColor:kt&&F.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:$n,map:Lt,matcap:Gt,envMap:O,envMapMode:O&&C.mapping,envMapCubeUVHeight:U,aoMap:dt,lightMap:nt,bumpMap:ut,normalMap:et,displacementMap:u&&Pt,emissiveMap:xt,normalMapObjectSpace:et&&S.normalMapType===ed,normalMapTangentSpace:et&&S.normalMapType===td,metalnessMap:P,roughnessMap:A,anisotropy:Y,anisotropyMap:_t,clearcoat:at,clearcoatMap:Ct,clearcoatNormalMap:qt,clearcoatRoughnessMap:ie,iridescence:ct,iridescenceMap:ht,iridescenceThicknessMap:pe,sheen:lt,sheenColorMap:ce,sheenRoughnessMap:$t,specularMap:Ot,specularColorMap:It,specularIntensityMap:Wt,transmission:Nt,transmissionMap:xe,thicknessMap:Ce,gradientMap:oe,opaque:S.transparent===!1&&S.blending===hs,alphaMap:pt,alphaTest:k,alphaHash:mt,combine:S.combine,mapUv:Lt&&_(S.map.channel),aoMapUv:dt&&_(S.aoMap.channel),lightMapUv:nt&&_(S.lightMap.channel),bumpMapUv:ut&&_(S.bumpMap.channel),normalMapUv:et&&_(S.normalMap.channel),displacementMapUv:Pt&&_(S.displacementMap.channel),emissiveMapUv:xt&&_(S.emissiveMap.channel),metalnessMapUv:P&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:_t&&_(S.anisotropyMap.channel),clearcoatMapUv:Ct&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:$t&&_(S.sheenRoughnessMap.channel),specularMapUv:Ot&&_(S.specularMap.channel),specularColorMapUv:It&&_(S.specularColorMap.channel),specularIntensityMapUv:Wt&&_(S.specularIntensityMap.channel),transmissionMapUv:xe&&_(S.transmissionMap.channel),thicknessMapUv:Ce&&_(S.thicknessMap.channel),alphaMapUv:pt&&_(S.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(et||Y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,vertexUv1s:bt,vertexUv2s:vt,vertexUv3s:fe,pointsUvs:F.isPoints===!0&&!!T.attributes.uv&&(Lt||pt),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:F.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:st,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Lt&&S.map.isVideoTexture===!0&&ye.getTransfer(S.map.colorSpace)===Ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Cn,flipSided:S.side===un,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:yt&&S.extensions.derivatives===!0,extensionFragDepth:yt&&S.extensions.fragDepth===!0,extensionDrawBuffers:yt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let G in S.defines)R.push(G),R.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(y(R,S),v(R,S),R.push(n.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function y(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function v(S,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),S.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function b(S){let R=x[S.type],G;if(R){let Q=Fn[R];G=gi.clone(Q.uniforms)}else G=S.uniforms;return G}function M(S,R){let G;for(let Q=0,F=c.length;Q<F;Q++){let I=c[Q];if(I.cacheKey===R){G=I,++G.usedTimes;break}}return G===void 0&&(G=new N1(n,R,S,r),c.push(G)),G}function w(S){if(--S.usedTimes===0){let R=c.indexOf(S);c[R]=c[c.length-1],c.pop(),S.destroy()}}function E(S){l.remove(S)}function z(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:z}}function z1(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function B1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function gh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(m,u,g,x,_,f){let p=n[t];return p===void 0?(p={id:m.id,object:m,geometry:u,material:g,groupOrder:x,renderOrder:m.renderOrder,z:_,group:f},n[t]=p):(p.id=m.id,p.object=m,p.geometry=u,p.material=g,p.groupOrder=x,p.renderOrder=m.renderOrder,p.z=_,p.group=f),t++,p}function o(m,u,g,x,_,f){let p=a(m,u,g,x,_,f);g.transmission>0?i.push(p):g.transparent===!0?s.push(p):e.push(p)}function l(m,u,g,x,_,f){let p=a(m,u,g,x,_,f);g.transmission>0?i.unshift(p):g.transparent===!0?s.unshift(p):e.unshift(p)}function c(m,u){e.length>1&&e.sort(m||B1),i.length>1&&i.sort(u||gh),s.length>1&&s.sort(u||gh)}function h(){for(let m=t,u=n.length;m<u;m++){let g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function k1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new xh,n.set(i,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function H1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new re};break;case"SpotLight":e={position:new V,direction:new V,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function V1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var G1=0;function W1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function X1(n,t){let e=new H1,i=V1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new V);let r=new V,a=new Fe,o=new Fe;function l(h,m){let u=0,g=0,x=0;for(let Q=0;Q<9;Q++)s.probe[Q].set(0,0,0);let _=0,f=0,p=0,y=0,v=0,b=0,M=0,w=0,E=0,z=0,S=0;h.sort(W1);let R=m===!0?Math.PI:1;for(let Q=0,F=h.length;Q<F;Q++){let I=h[Q],T=I.color,D=I.intensity,C=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=T.r*D*R,g+=T.g*D*R,x+=T.b*D*R;else if(I.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(I.sh.coefficients[B],D);S++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity*R),I.castShadow){let H=I.shadow,j=i.get(I);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,s.directionalShadow[_]=j,s.directionalShadowMap[_]=U,s.directionalShadowMatrix[_]=I.shadow.matrix,b++}s.directional[_]=B,_++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(T).multiplyScalar(D*R),B.distance=C,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,s.spot[p]=B;let H=I.shadow;if(I.map&&(s.spotLightMap[E]=I.map,E++,H.updateMatrices(I),I.castShadow&&z++),s.spotLightMatrix[p]=H.matrix,I.castShadow){let j=i.get(I);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,s.spotShadow[p]=j,s.spotShadowMap[p]=U,w++}p++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(T).multiplyScalar(D),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),s.rectArea[y]=B,y++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity*R),B.distance=I.distance,B.decay=I.decay,I.castShadow){let H=I.shadow,j=i.get(I);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,s.pointShadow[f]=j,s.pointShadowMap[f]=U,s.pointShadowMatrix[f]=I.shadow.matrix,M++}s.point[f]=B,f++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(D*R),B.groundColor.copy(I.groundColor).multiplyScalar(D*R),s.hemi[v]=B,v++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=g,s.ambient[2]=x;let G=s.hash;(G.directionalLength!==_||G.pointLength!==f||G.spotLength!==p||G.rectAreaLength!==y||G.hemiLength!==v||G.numDirectionalShadows!==b||G.numPointShadows!==M||G.numSpotShadows!==w||G.numSpotMaps!==E||G.numLightProbes!==S)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=y,s.point.length=f,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=M,s.pointShadowMap.length=M,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=M,s.spotLightMatrix.length=w+E-z,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=S,G.directionalLength=_,G.pointLength=f,G.spotLength=p,G.rectAreaLength=y,G.hemiLength=v,G.numDirectionalShadows=b,G.numPointShadows=M,G.numSpotShadows=w,G.numSpotMaps=E,G.numLightProbes=S,s.version=G1++)}function c(h,m){let u=0,g=0,x=0,_=0,f=0,p=m.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let b=h[y];if(b.isDirectionalLight){let M=s.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),u++}else if(b.isSpotLight){let M=s.spot[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let M=s.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let M=s.point[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){let M=s.hemi[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(p),f++}}}return{setup:l,setupView:c,state:s}}function _h(n,t){let e=new X1(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(m){i.push(m)}function o(m){s.push(m)}function l(m){e.setup(i,m)}function c(m){e.setupView(i,m)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function q1(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new _h(n,t),e.set(r,[l])):a>=o.length?(l=new _h(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Pa=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z1=`uniform sampler2D shadow_pass;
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
}`;function K1(n,t,e){let i=new to,s=new ft,r=new ft,a=new We,o=new Pa({depthPacking:ju}),l=new La,c={},h=e.maxTextureSize,m={[fi]:un,[un]:fi,[Cn]:Cn},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Y1,fragmentShader:Z1}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new De;x.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Th;let p=this.type;this.render=function(w,E,z){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),R=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(On),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let F=p!==Zn&&this.type===Zn,I=p===Zn&&this.type!==Zn;for(let T=0,D=w.length;T<D;T++){let C=w[T],U=C.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let B=U.getFrameExtents();if(s.multiply(B),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,U.mapSize.y=r.y)),U.map===null||F===!0||I===!0){let j=this.type!==Zn?{minFilter:an,magFilter:an}:{};U.map!==null&&U.map.dispose(),U.map=new $e(s.x,s.y,j),U.map.texture.name=C.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let H=U.getViewportCount();for(let j=0;j<H;j++){let st=U.getViewport(j);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),Q.viewport(a),U.updateMatrices(C,j),i=U.getFrustum(),b(E,z,U.camera,C,this.type)}U.isPointLightShadow!==!0&&this.type===Zn&&y(U,z),U.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(S,R,G)};function y(w,E){let z=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $e(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,z,u,_,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value=w.mapSize,g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,z,g,_,null)}function v(w,E,z,S){let R=null,G=z.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(G!==void 0)R=G;else if(R=z.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let Q=R.uuid,F=E.uuid,I=c[Q];I===void 0&&(I={},c[Q]=I);let T=I[F];T===void 0&&(T=R.clone(),I[F]=T,E.addEventListener("dispose",M)),R=T}if(R.visible=E.visible,R.wireframe=E.wireframe,S===Zn?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:m[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,z.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Q=n.properties.get(R);Q.light=z}return R}function b(w,E,z,S,R){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Zn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld);let F=t.update(w),I=w.material;if(Array.isArray(I)){let T=F.groups;for(let D=0,C=T.length;D<C;D++){let U=T[D],B=I[U.materialIndex];if(B&&B.visible){let H=v(w,B,S,R);w.onBeforeShadow(n,w,E,z,F,H,U),n.renderBufferDirect(z,null,F,H,w,U),w.onAfterShadow(n,w,E,z,F,H,U)}}}else if(I.visible){let T=v(w,I,S,R);w.onBeforeShadow(n,w,E,z,F,T,null),n.renderBufferDirect(z,null,F,T,w,null),w.onAfterShadow(n,w,E,z,F,T,null)}}let Q=w.children;for(let F=0,I=Q.length;F<I;F++)b(Q[F],E,z,S,R)}function M(w){w.target.removeEventListener("dispose",M);for(let z in c){let S=c[z],R=w.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function J1(n,t,e){let i=e.isWebGL2;function s(){let k=!1,mt=new We,yt=null,bt=new We(0,0,0,0);return{setMask:function(vt){yt!==vt&&!k&&(n.colorMask(vt,vt,vt,vt),yt=vt)},setLocked:function(vt){k=vt},setClear:function(vt,fe,Qt,Pe,Te){Te===!0&&(vt*=Pe,fe*=Pe,Qt*=Pe),mt.set(vt,fe,Qt,Pe),bt.equals(mt)===!1&&(n.clearColor(vt,fe,Qt,Pe),bt.copy(mt))},reset:function(){k=!1,yt=null,bt.set(-1,0,0,0)}}}function r(){let k=!1,mt=null,yt=null,bt=null;return{setTest:function(vt){vt?Xt(n.DEPTH_TEST):Lt(n.DEPTH_TEST)},setMask:function(vt){mt!==vt&&!k&&(n.depthMask(vt),mt=vt)},setFunc:function(vt){if(yt!==vt){switch(vt){case Du:n.depthFunc(n.NEVER);break;case Uu:n.depthFunc(n.ALWAYS);break;case Nu:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case Fu:n.depthFunc(n.EQUAL);break;case Ou:n.depthFunc(n.GEQUAL);break;case zu:n.depthFunc(n.GREATER);break;case Bu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=vt}},setLocked:function(vt){k=vt},setClear:function(vt){bt!==vt&&(n.clearDepth(vt),bt=vt)},reset:function(){k=!1,mt=null,yt=null,bt=null}}}function a(){let k=!1,mt=null,yt=null,bt=null,vt=null,fe=null,Qt=null,Pe=null,Te=null;return{setTest:function(_e){k||(_e?Xt(n.STENCIL_TEST):Lt(n.STENCIL_TEST))},setMask:function(_e){mt!==_e&&!k&&(n.stencilMask(_e),mt=_e)},setFunc:function(_e,Ze,sn){(yt!==_e||bt!==Ze||vt!==sn)&&(n.stencilFunc(_e,Ze,sn),yt=_e,bt=Ze,vt=sn)},setOp:function(_e,Ze,sn){(fe!==_e||Qt!==Ze||Pe!==sn)&&(n.stencilOp(_e,Ze,sn),fe=_e,Qt=Ze,Pe=sn)},setLocked:function(_e){k=_e},setClear:function(_e){Te!==_e&&(n.clearStencil(_e),Te=_e)},reset:function(){k=!1,mt=null,yt=null,bt=null,vt=null,fe=null,Qt=null,Pe=null,Te=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,m=new WeakMap,u={},g={},x=new WeakMap,_=[],f=null,p=!1,y=null,v=null,b=null,M=null,w=null,E=null,z=null,S=new re(0,0,0),R=0,G=!1,Q=null,F=null,I=null,T=null,D=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=B>=2);let j=null,st={},Z=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),ot=new We().fromArray(Z),wt=new We().fromArray(tt);function St(k,mt,yt,bt){let vt=new Uint8Array(4),fe=n.createTexture();n.bindTexture(k,fe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<yt;Qt++)i&&(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)?n.texImage3D(mt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(mt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return fe}let kt={};kt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(kt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Xt(n.DEPTH_TEST),l.setFunc(Fr),xt(!1),P(Ql),Xt(n.CULL_FACE),et(On);function Xt(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Lt(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Gt(k,mt){return g[k]!==mt?(n.bindFramebuffer(k,mt),g[k]=mt,i&&(k===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=mt),k===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=mt)),!0):!1}function O(k,mt){let yt=_,bt=!1;if(k)if(yt=x.get(mt),yt===void 0&&(yt=[],x.set(mt,yt)),k.isWebGLMultipleRenderTargets){let vt=k.texture;if(yt.length!==vt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Qt=vt.length;fe<Qt;fe++)yt[fe]=n.COLOR_ATTACHMENT0+fe;yt.length=vt.length,bt=!0}}else yt[0]!==n.COLOR_ATTACHMENT0&&(yt[0]=n.COLOR_ATTACHMENT0,bt=!0);else yt[0]!==n.BACK&&(yt[0]=n.BACK,bt=!0);bt&&(e.isWebGL2?n.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function dt(k){return f!==k?(n.useProgram(k),f=k,!0):!1}let nt={[Ai]:n.FUNC_ADD,[_u]:n.FUNC_SUBTRACT,[vu]:n.FUNC_REVERSE_SUBTRACT};if(i)nt[ec]=n.MIN,nt[nc]=n.MAX;else{let k=t.get("EXT_blend_minmax");k!==null&&(nt[ec]=k.MIN_EXT,nt[nc]=k.MAX_EXT)}let ut={[yu]:n.ZERO,[Mu]:n.ONE,[bu]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[Ru]:n.SRC_ALPHA_SATURATE,[Tu]:n.DST_COLOR,[Su]:n.DST_ALPHA,[wu]:n.ONE_MINUS_SRC_COLOR,[da]:n.ONE_MINUS_SRC_ALPHA,[Au]:n.ONE_MINUS_DST_COLOR,[Eu]:n.ONE_MINUS_DST_ALPHA,[Cu]:n.CONSTANT_COLOR,[Pu]:n.ONE_MINUS_CONSTANT_COLOR,[Lu]:n.CONSTANT_ALPHA,[Iu]:n.ONE_MINUS_CONSTANT_ALPHA};function et(k,mt,yt,bt,vt,fe,Qt,Pe,Te,_e){if(k===On){p===!0&&(Lt(n.BLEND),p=!1);return}if(p===!1&&(Xt(n.BLEND),p=!0),k!==xu){if(k!==y||_e!==G){if((v!==Ai||w!==Ai)&&(n.blendEquation(n.FUNC_ADD),v=Ai,w=Ai),_e)switch(k){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.ONE,n.ONE);break;case jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,M=null,E=null,z=null,S.set(0,0,0),R=0,y=k,G=_e}return}vt=vt||mt,fe=fe||yt,Qt=Qt||bt,(mt!==v||vt!==w)&&(n.blendEquationSeparate(nt[mt],nt[vt]),v=mt,w=vt),(yt!==b||bt!==M||fe!==E||Qt!==z)&&(n.blendFuncSeparate(ut[yt],ut[bt],ut[fe],ut[Qt]),b=yt,M=bt,E=fe,z=Qt),(Pe.equals(S)===!1||Te!==R)&&(n.blendColor(Pe.r,Pe.g,Pe.b,Te),S.copy(Pe),R=Te),y=k,G=!1}function Pt(k,mt){k.side===Cn?Lt(n.CULL_FACE):Xt(n.CULL_FACE);let yt=k.side===un;mt&&(yt=!yt),xt(yt),k.blending===hs&&k.transparent===!1?et(On):et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),o.setMask(k.colorWrite);let bt=k.stencilWrite;c.setTest(bt),bt&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Y(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Xt(n.SAMPLE_ALPHA_TO_COVERAGE):Lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(k){Q!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),Q=k)}function P(k){k!==pu?(Xt(n.CULL_FACE),k!==F&&(k===Ql?n.cullFace(n.BACK):k===mu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Lt(n.CULL_FACE),F=k}function A(k){k!==I&&(U&&n.lineWidth(k),I=k)}function Y(k,mt,yt){k?(Xt(n.POLYGON_OFFSET_FILL),(T!==mt||D!==yt)&&(n.polygonOffset(mt,yt),T=mt,D=yt)):Lt(n.POLYGON_OFFSET_FILL)}function at(k){k?Xt(n.SCISSOR_TEST):Lt(n.SCISSOR_TEST)}function ct(k){k===void 0&&(k=n.TEXTURE0+C-1),j!==k&&(n.activeTexture(k),j=k)}function lt(k,mt,yt){yt===void 0&&(j===null?yt=n.TEXTURE0+C-1:yt=j);let bt=st[yt];bt===void 0&&(bt={type:void 0,texture:void 0},st[yt]=bt),(bt.type!==k||bt.texture!==mt)&&(j!==yt&&(n.activeTexture(yt),j=yt),n.bindTexture(k,mt||kt[k]),bt.type=k,bt.texture=mt)}function Nt(){let k=st[j];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function _t(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(k){ot.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ot.copy(k))}function xe(k){wt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),wt.copy(k))}function Ce(k,mt){let yt=m.get(mt);yt===void 0&&(yt=new WeakMap,m.set(mt,yt));let bt=yt.get(k);bt===void 0&&(bt=n.getUniformBlockIndex(mt,k.name),yt.set(k,bt))}function oe(k,mt){let bt=m.get(mt).get(k);h.get(mt)!==bt&&(n.uniformBlockBinding(mt,bt,k.__bindingPointIndex),h.set(mt,bt))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,st={},g={},x=new WeakMap,_=[],f=null,p=!1,y=null,v=null,b=null,M=null,w=null,E=null,z=null,S=new re(0,0,0),R=0,G=!1,Q=null,F=null,I=null,T=null,D=null,ot.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Xt,disable:Lt,bindFramebuffer:Gt,drawBuffers:O,useProgram:dt,setBlending:et,setMaterial:Pt,setFlipSided:xt,setCullFace:P,setLineWidth:A,setPolygonOffset:Y,setScissorTest:at,activeTexture:ct,bindTexture:lt,unbindTexture:Nt,compressedTexImage2D:_t,compressedTexImage3D:Ct,texImage2D:Ot,texImage3D:It,updateUBOMapping:Ce,uniformBlockBinding:oe,texStorage2D:ce,texStorage3D:$t,texSubImage2D:qt,texSubImage3D:ie,compressedTexSubImage2D:ht,compressedTexSubImage3D:pe,scissor:Wt,viewport:xe,reset:pt}}function $1(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,m,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,A){return g?new OffscreenCanvas(P,A):Gr("canvas")}function _(P,A,Y,at){let ct=1;if((P.width>at||P.height>at)&&(ct=at/Math.max(P.width,P.height)),ct<1||A===!0)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap){let lt=A?va:Math.floor,Nt=lt(ct*P.width),_t=lt(ct*P.height);m===void 0&&(m=x(Nt,_t));let Ct=Y?x(Nt,_t):m;return Ct.width=Nt,Ct.height=_t,Ct.getContext("2d").drawImage(P,0,0,Nt,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Nt+"x"+_t+")."),Ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function f(P){return Nc(P.width)&&Nc(P.height)}function p(P){return o?!1:P.wrapS!==Pn||P.wrapT!==Pn||P.minFilter!==an&&P.minFilter!==yn}function y(P,A){return P.generateMipmaps&&A&&P.minFilter!==an&&P.minFilter!==yn}function v(P){n.generateMipmap(P)}function b(P,A,Y,at,ct=!1){if(o===!1)return A;if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=A;if(A===n.RED&&(Y===n.FLOAT&&(lt=n.R32F),Y===n.HALF_FLOAT&&(lt=n.R16F),Y===n.UNSIGNED_BYTE&&(lt=n.R8)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(lt=n.R8UI),Y===n.UNSIGNED_SHORT&&(lt=n.R16UI),Y===n.UNSIGNED_INT&&(lt=n.R32UI),Y===n.BYTE&&(lt=n.R8I),Y===n.SHORT&&(lt=n.R16I),Y===n.INT&&(lt=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(lt=n.RG32F),Y===n.HALF_FLOAT&&(lt=n.RG16F),Y===n.UNSIGNED_BYTE&&(lt=n.RG8)),A===n.RGBA){let Nt=ct?Br:ye.getTransfer(at);Y===n.FLOAT&&(lt=n.RGBA32F),Y===n.HALF_FLOAT&&(lt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(lt=Nt===Ae?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(P,A,Y){return y(P,Y)===!0||P.isFramebufferTexture&&P.minFilter!==an&&P.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function w(P){return P===an||P===ic||P===Lo?n.NEAREST:n.LINEAR}function E(P){let A=P.target;A.removeEventListener("dispose",E),S(A),A.isVideoTexture&&h.delete(A)}function z(P){let A=P.target;A.removeEventListener("dispose",z),G(A)}function S(P){let A=i.get(P);if(A.__webglInit===void 0)return;let Y=P.source,at=u.get(Y);if(at){let ct=at[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&R(P),Object.keys(at).length===0&&u.delete(Y)}i.remove(P)}function R(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let Y=P.source,at=u.get(Y);delete at[A.__cacheKey],a.memory.textures--}function G(P){let A=P.texture,Y=i.get(P),at=i.get(A);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(Y.__webglFramebuffer[ct]))for(let lt=0;lt<Y.__webglFramebuffer[ct].length;lt++)n.deleteFramebuffer(Y.__webglFramebuffer[ct][lt]);else n.deleteFramebuffer(Y.__webglFramebuffer[ct]);Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer[ct])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ct=0;ct<Y.__webglFramebuffer.length;ct++)n.deleteFramebuffer(Y.__webglFramebuffer[ct]);else n.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&n.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ct=0;ct<Y.__webglColorRenderbuffer.length;ct++)Y.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(Y.__webglColorRenderbuffer[ct]);Y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ct=0,lt=A.length;ct<lt;ct++){let Nt=i.get(A[ct]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),a.memory.textures--),i.remove(A[ct])}i.remove(A),i.remove(P)}let Q=0;function F(){Q=0}function I(){let P=Q;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),Q+=1,P}function T(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function D(P,A){let Y=i.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let at=P.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(Y,P,A);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function C(P,A){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){ot(Y,P,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function U(P,A){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){ot(Y,P,A);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function B(P,A){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){wt(Y,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}let H={[ma]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[ga]:n.MIRRORED_REPEAT},j={[an]:n.NEAREST,[ic]:n.NEAREST_MIPMAP_NEAREST,[Lo]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Gu]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},st={[nd]:n.NEVER,[ld]:n.ALWAYS,[id]:n.LESS,[Oh]:n.LEQUAL,[sd]:n.EQUAL,[ad]:n.GEQUAL,[rd]:n.GREATER,[od]:n.NOTEQUAL};function Z(P,A,Y){if(Y?(n.texParameteri(P,n.TEXTURE_WRAP_S,H[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,H[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,H[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,j[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,j[A.minFilter])):(n.texParameteri(P,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(P,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==Pn||A.wrapT!==Pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(P,n.TEXTURE_MAG_FILTER,w(A.magFilter)),n.texParameteri(P,n.TEXTURE_MIN_FILTER,w(A.minFilter)),A.minFilter!==an&&A.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,st[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===an||A.minFilter!==Lo&&A.minFilter!==Vs||A.type===hi&&t.has("OES_texture_float_linear")===!1||o===!1&&A.type===gn&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(n.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function tt(P,A){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E));let at=A.source,ct=u.get(at);ct===void 0&&(ct={},u.set(at,ct));let lt=T(A);if(lt!==P.__cacheKey){ct[lt]===void 0&&(ct[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[lt].usedTimes++;let Nt=ct[P.__cacheKey];Nt!==void 0&&(ct[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&R(A)),P.__cacheKey=lt,P.__webglTexture=ct[lt].texture}return Y}function ot(P,A,Y){let at=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=n.TEXTURE_3D);let ct=tt(P,A),lt=A.source;e.bindTexture(at,P.__webglTexture,n.TEXTURE0+Y);let Nt=i.get(lt);if(lt.version!==Nt.__version||ct===!0){e.activeTexture(n.TEXTURE0+Y);let _t=ye.getPrimaries(ye.workingColorSpace),Ct=A.colorSpace===Mn?null:ye.getPrimaries(A.colorSpace),qt=A.colorSpace===Mn||_t===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ie=p(A)&&f(A.image)===!1,ht=_(A.image,ie,!1,s.maxTextureSize);ht=xt(A,ht);let pe=f(ht)||o,ce=r.convert(A.format,A.colorSpace),$t=r.convert(A.type),Ot=b(A.internalFormat,ce,$t,A.colorSpace,A.isVideoTexture);Z(at,A,pe);let It,Wt=A.mipmaps,xe=o&&A.isVideoTexture!==!0&&Ot!==Nh,Ce=Nt.__version===void 0||ct===!0,oe=M(A,ht,pe);if(A.isDepthTexture)Ot=n.DEPTH_COMPONENT,o?A.type===hi?Ot=n.DEPTH_COMPONENT32F:A.type===ci?Ot=n.DEPTH_COMPONENT24:A.type===Ci?Ot=n.DEPTH24_STENCIL8:Ot=n.DEPTH_COMPONENT16:A.type===hi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Pi&&Ot===n.DEPTH_COMPONENT&&A.type!==al&&A.type!==ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ci,$t=r.convert(A.type)),A.format===ms&&Ot===n.DEPTH_COMPONENT&&(Ot=n.DEPTH_STENCIL,A.type!==Ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ci,$t=r.convert(A.type))),Ce&&(xe?e.texStorage2D(n.TEXTURE_2D,1,Ot,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Ot,ht.width,ht.height,0,ce,$t,null));else if(A.isDataTexture)if(Wt.length>0&&pe){xe&&Ce&&e.texStorage2D(n.TEXTURE_2D,oe,Ot,Wt[0].width,Wt[0].height);for(let pt=0,k=Wt.length;pt<k;pt++)It=Wt[pt],xe?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,It.width,It.height,ce,$t,It.data):e.texImage2D(n.TEXTURE_2D,pt,Ot,It.width,It.height,0,ce,$t,It.data);A.generateMipmaps=!1}else xe?(Ce&&e.texStorage2D(n.TEXTURE_2D,oe,Ot,ht.width,ht.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,ce,$t,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Ot,ht.width,ht.height,0,ce,$t,ht.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Ot,Wt[0].width,Wt[0].height,ht.depth);for(let pt=0,k=Wt.length;pt<k;pt++)It=Wt[pt],A.format!==Ln?ce!==null?xe?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,It.width,It.height,ht.depth,ce,It.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Ot,It.width,It.height,ht.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,It.width,It.height,ht.depth,ce,$t,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Ot,It.width,It.height,ht.depth,0,ce,$t,It.data)}else{xe&&Ce&&e.texStorage2D(n.TEXTURE_2D,oe,Ot,Wt[0].width,Wt[0].height);for(let pt=0,k=Wt.length;pt<k;pt++)It=Wt[pt],A.format!==Ln?ce!==null?xe?e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,It.width,It.height,ce,It.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Ot,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,It.width,It.height,ce,$t,It.data):e.texImage2D(n.TEXTURE_2D,pt,Ot,It.width,It.height,0,ce,$t,It.data)}else if(A.isDataArrayTexture)xe?(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Ot,ht.width,ht.height,ht.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,ce,$t,ht.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,ht.width,ht.height,ht.depth,0,ce,$t,ht.data);else if(A.isData3DTexture)xe?(Ce&&e.texStorage3D(n.TEXTURE_3D,oe,Ot,ht.width,ht.height,ht.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,ce,$t,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,ht.width,ht.height,ht.depth,0,ce,$t,ht.data);else if(A.isFramebufferTexture){if(Ce)if(xe)e.texStorage2D(n.TEXTURE_2D,oe,Ot,ht.width,ht.height);else{let pt=ht.width,k=ht.height;for(let mt=0;mt<oe;mt++)e.texImage2D(n.TEXTURE_2D,mt,Ot,pt,k,0,ce,$t,null),pt>>=1,k>>=1}}else if(Wt.length>0&&pe){xe&&Ce&&e.texStorage2D(n.TEXTURE_2D,oe,Ot,Wt[0].width,Wt[0].height);for(let pt=0,k=Wt.length;pt<k;pt++)It=Wt[pt],xe?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,ce,$t,It):e.texImage2D(n.TEXTURE_2D,pt,Ot,ce,$t,It);A.generateMipmaps=!1}else xe?(Ce&&e.texStorage2D(n.TEXTURE_2D,oe,Ot,ht.width,ht.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,$t,ht)):e.texImage2D(n.TEXTURE_2D,0,Ot,ce,$t,ht);y(A,pe)&&v(at),Nt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function wt(P,A,Y){if(A.image.length!==6)return;let at=tt(P,A),ct=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let lt=i.get(ct);if(ct.version!==lt.__version||at===!0){e.activeTexture(n.TEXTURE0+Y);let Nt=ye.getPrimaries(ye.workingColorSpace),_t=A.colorSpace===Mn?null:ye.getPrimaries(A.colorSpace),Ct=A.colorSpace===Mn||Nt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let qt=A.isCompressedTexture||A.image[0].isCompressedTexture,ie=A.image[0]&&A.image[0].isDataTexture,ht=[];for(let pt=0;pt<6;pt++)!qt&&!ie?ht[pt]=_(A.image[pt],!1,!0,s.maxCubemapSize):ht[pt]=ie?A.image[pt].image:A.image[pt],ht[pt]=xt(A,ht[pt]);let pe=ht[0],ce=f(pe)||o,$t=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),It=b(A.internalFormat,$t,Ot,A.colorSpace),Wt=o&&A.isVideoTexture!==!0,xe=lt.__version===void 0||at===!0,Ce=M(A,pe,ce);Z(n.TEXTURE_CUBE_MAP,A,ce);let oe;if(qt){Wt&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,It,pe.width,pe.height);for(let pt=0;pt<6;pt++){oe=ht[pt].mipmaps;for(let k=0;k<oe.length;k++){let mt=oe[k];A.format!==Ln?$t!==null?Wt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k,0,0,mt.width,mt.height,$t,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k,It,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k,0,0,mt.width,mt.height,$t,Ot,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k,It,mt.width,mt.height,0,$t,Ot,mt.data)}}}else{oe=A.mipmaps,Wt&&xe&&(oe.length>0&&Ce++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,It,ht[0].width,ht[0].height));for(let pt=0;pt<6;pt++)if(ie){Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ht[pt].width,ht[pt].height,$t,Ot,ht[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,It,ht[pt].width,ht[pt].height,0,$t,Ot,ht[pt].data);for(let k=0;k<oe.length;k++){let yt=oe[k].image[pt].image;Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k+1,0,0,yt.width,yt.height,$t,Ot,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k+1,It,yt.width,yt.height,0,$t,Ot,yt.data)}}else{Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,$t,Ot,ht[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,It,$t,Ot,ht[pt]);for(let k=0;k<oe.length;k++){let mt=oe[k];Wt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k+1,0,0,$t,Ot,mt.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,k+1,It,$t,Ot,mt.image[pt])}}}y(A,ce)&&v(n.TEXTURE_CUBE_MAP),lt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function St(P,A,Y,at,ct,lt){let Nt=r.convert(Y.format,Y.colorSpace),_t=r.convert(Y.type),Ct=b(Y.internalFormat,Nt,_t,Y.colorSpace);if(!i.get(A).__hasExternalTextures){let ie=Math.max(1,A.width>>lt),ht=Math.max(1,A.height>>lt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,lt,Ct,ie,ht,A.depth,0,Nt,_t,null):e.texImage2D(ct,lt,Ct,ie,ht,0,Nt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),et(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,ct,i.get(Y).__webglTexture,0,ut(A)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,ct,i.get(Y).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(P,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let at=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Y||et(A)){let ct=A.depthTexture;ct&&ct.isDepthTexture&&(ct.type===hi?at=n.DEPTH_COMPONENT32F:ct.type===ci&&(at=n.DEPTH_COMPONENT24));let lt=ut(A);et(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,at,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,at,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){let at=ut(A);Y&&et(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,A.width,A.height):et(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,P)}else{let at=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ct=0;ct<at.length;ct++){let lt=at[ct],Nt=r.convert(lt.format,lt.colorSpace),_t=r.convert(lt.type),Ct=b(lt.internalFormat,Nt,_t,lt.colorSpace),qt=ut(A);Y&&et(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Ct,A.width,A.height):et(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,Ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);let at=i.get(A.depthTexture).__webglTexture,ct=ut(A);if(A.depthTexture.format===Pi)et(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(A.depthTexture.format===ms)et(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Lt(P){let A=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Xt(A.__webglFramebuffer,P)}else if(Y){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]=n.createRenderbuffer(),kt(A.__webglDepthbuffer[at],P,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),kt(A.__webglDepthbuffer,P,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(P,A,Y){let at=i.get(P);A!==void 0&&St(at.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Lt(P)}function O(P){let A=P.texture,Y=i.get(P),at=i.get(A);P.addEventListener("dispose",z),P.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=A.version,a.memory.textures++);let ct=P.isWebGLCubeRenderTarget===!0,lt=P.isWebGLMultipleRenderTargets===!0,Nt=f(P)||o;if(ct){Y.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(o&&A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[_t]=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)Y.__webglFramebuffer[_t][Ct]=n.createFramebuffer()}else Y.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let _t=0;_t<A.mipmaps.length;_t++)Y.__webglFramebuffer[_t]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(lt)if(s.drawBuffers){let _t=P.texture;for(let Ct=0,qt=_t.length;Ct<qt;Ct++){let ie=i.get(_t[Ct]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&et(P)===!1){let _t=lt?A:[A];Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ct=0;Ct<_t.length;Ct++){let qt=_t[Ct];Y.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ct]);let ie=r.convert(qt.format,qt.colorSpace),ht=r.convert(qt.type),pe=b(qt.internalFormat,ie,ht,qt.colorSpace,P.isXRRenderTarget===!0),ce=ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),Z(n.TEXTURE_CUBE_MAP,A,Nt);for(let _t=0;_t<6;_t++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let Ct=0;Ct<A.mipmaps.length;Ct++)St(Y.__webglFramebuffer[_t][Ct],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct);else St(Y.__webglFramebuffer[_t],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);y(A,Nt)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let _t=P.texture;for(let Ct=0,qt=_t.length;Ct<qt;Ct++){let ie=_t[Ct],ht=i.get(ie);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),Z(n.TEXTURE_2D,ie,Nt),St(Y.__webglFramebuffer,P,ie,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,0),y(ie,Nt)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?_t=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(_t,at.__webglTexture),Z(_t,A,Nt),o&&A.mipmaps&&A.mipmaps.length>0)for(let Ct=0;Ct<A.mipmaps.length;Ct++)St(Y.__webglFramebuffer[Ct],P,A,n.COLOR_ATTACHMENT0,_t,Ct);else St(Y.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,_t,0);y(A,Nt)&&v(_t),e.unbindTexture()}P.depthBuffer&&Lt(P)}function dt(P){let A=f(P)||o,Y=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let at=0,ct=Y.length;at<ct;at++){let lt=Y[at];if(y(lt,A)){let Nt=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_t=i.get(lt).__webglTexture;e.bindTexture(Nt,_t),v(Nt),e.unbindTexture()}}}function nt(P){if(o&&P.samples>0&&et(P)===!1){let A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],Y=P.width,at=P.height,ct=n.COLOR_BUFFER_BIT,lt=[],Nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(P),Ct=P.isWebGLMultipleRenderTargets===!0;if(Ct)for(let qt=0;qt<A.length;qt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let qt=0;qt<A.length;qt++){lt.push(n.COLOR_ATTACHMENT0+qt),P.depthBuffer&&lt.push(Nt);let ie=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(ie===!1&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),Ct&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[qt]),ie===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Nt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Nt])),Ct){let ht=i.get(A[qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,Y,at,0,0,Y,at,ct,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let qt=0;qt<A.length;qt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[qt]);let ie=i.get(A[qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function ut(P){return Math.min(s.maxSamples,P.samples)}function et(P){let A=i.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pt(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function xt(P,A){let Y=P.colorSpace,at=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===xa||Y!==$n&&Y!==Mn&&(ye.getTransfer(Y)===Ae?o===!1?t.has("EXT_sRGB")===!0&&at===Ln?(P.format=xa,P.minFilter=yn,P.generateMipmaps=!1):A=Wr.sRGBToLinear(A):(at!==Ln||ct!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=D,this.setTexture2DArray=C,this.setTexture3D=U,this.setTextureCube=B,this.rebindTextures=Gt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=et}function Q1(n,t,e){let i=e.isWebGL2;function s(r,a=Mn){let o,l=ye.getTransfer(a);if(r===di)return n.UNSIGNED_BYTE;if(r===Ph)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Wu)return n.BYTE;if(r===Xu)return n.SHORT;if(r===al)return n.UNSIGNED_SHORT;if(r===Ch)return n.INT;if(r===ci)return n.UNSIGNED_INT;if(r===hi)return n.FLOAT;if(r===gn)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===qu)return n.ALPHA;if(r===Ln)return n.RGBA;if(r===Yu)return n.LUMINANCE;if(r===Zu)return n.LUMINANCE_ALPHA;if(r===Pi)return n.DEPTH_COMPONENT;if(r===ms)return n.DEPTH_STENCIL;if(r===xa)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ku)return n.RED;if(r===Ih)return n.RED_INTEGER;if(r===Ju)return n.RG;if(r===Dh)return n.RG_INTEGER;if(r===Uh)return n.RGBA_INTEGER;if(r===Io||r===Do||r===Uo||r===No)if(l===Ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Io)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Do)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===No)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Io)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Do)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Uo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===No)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===sc||r===rc||r===oc||r===ac)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===sc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===rc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===oc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ac)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Nh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===lc||r===cc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===lc)return l===Ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===cc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===hc||r===uc||r===dc||r===fc||r===pc||r===mc||r===gc||r===xc||r===_c||r===vc||r===yc||r===Mc||r===bc||r===wc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===hc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===uc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===dc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===pc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===mc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_c)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wc)return l===Ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fo||r===Sc||r===Ec)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Fo)return l===Ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ec)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$u||r===Tc||r===Ac||r===Rc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Fo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Tc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ac)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ci?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ia=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},j1={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,i),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,x=.005;c.inputState.pinching&&u>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Da=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,x=null,_=e.getContextAttributes(),f=null,p=null,y=[],v=[],b=new ft,M=null,w=new ln;w.layers.enable(1),w.viewport=new We;let E=new ln;E.layers.enable(2),E.viewport=new We;let z=[w,E],S=new Ia;S.layers.enable(1),S.layers.enable(2);let R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=y[Z];return tt===void 0&&(tt=new zs,y[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=y[Z];return tt===void 0&&(tt=new zs,y[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=y[Z];return tt===void 0&&(tt=new zs,y[Z]=tt),tt.getHandSpace()};function Q(Z){let tt=v.indexOf(Z.inputSource);if(tt===-1)return;let ot=y[tt];ot!==void 0&&(ot.update(Z.inputSource,Z.frame,c||a),ot.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",I);for(let Z=0;Z<y.length;Z++){let tt=v[Z];tt!==null&&(v[Z]=null,y[Z].disconnect(tt))}R=null,G=null,t.setRenderTarget(f),g=null,u=null,m=null,s=null,p=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",F),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let tt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),p=new $e(g.framebufferWidth,g.framebufferHeight,{format:Ln,type:di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let tt=null,ot=null,wt=null;_.depth&&(wt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=_.stencil?ms:Pi,ot=_.stencil?Ci:ci);let St={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};m=new XRWebGLBinding(s,e),u=m.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),p=new $e(u.textureWidth,u.textureHeight,{format:Ln,type:di,depthTexture:new no(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let kt=t.properties.get(p);kt.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(Z){for(let tt=0;tt<Z.removed.length;tt++){let ot=Z.removed[tt],wt=v.indexOf(ot);wt>=0&&(v[wt]=null,y[wt].disconnect(ot))}for(let tt=0;tt<Z.added.length;tt++){let ot=Z.added[tt],wt=v.indexOf(ot);if(wt===-1){for(let kt=0;kt<y.length;kt++)if(kt>=v.length){v.push(ot),wt=kt;break}else if(v[kt]===null){v[kt]=ot,wt=kt;break}if(wt===-1)break}let St=y[wt];St&&St.connect(ot)}}let T=new V,D=new V;function C(Z,tt,ot){T.setFromMatrixPosition(tt.matrixWorld),D.setFromMatrixPosition(ot.matrixWorld);let wt=T.distanceTo(D),St=tt.projectionMatrix.elements,kt=ot.projectionMatrix.elements,Xt=St[14]/(St[10]-1),Lt=St[14]/(St[10]+1),Gt=(St[9]+1)/St[5],O=(St[9]-1)/St[5],dt=(St[8]-1)/St[0],nt=(kt[8]+1)/kt[0],ut=Xt*dt,et=Xt*nt,Pt=wt/(-dt+nt),xt=Pt*-dt;tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(xt),Z.translateZ(Pt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let P=Xt+Pt,A=Lt+Pt,Y=ut-xt,at=et+(wt-xt),ct=Gt*Lt/A*P,lt=O*Lt/A*P;Z.projectionMatrix.makePerspective(Y,at,ct,lt,P,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function U(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;S.near=E.near=w.near=Z.near,S.far=E.far=w.far=Z.far,(R!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,G=S.far);let tt=Z.parent,ot=S.cameras;U(S,tt);for(let wt=0;wt<ot.length;wt++)U(ot[wt],tt);ot.length===2?C(S,w,E):S.projectionMatrix.copy(w.projectionMatrix),B(Z,S,tt)};function B(Z,tt,ot){ot===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(ot.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=_a*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)};let H=null;function j(Z,tt){if(h=tt.getViewerPose(c||a),x=tt,h!==null){let ot=h.views;g!==null&&(t.setRenderTargetFramebuffer(p,g.framebuffer),t.setRenderTarget(p));let wt=!1;ot.length!==S.cameras.length&&(S.cameras.length=0,wt=!0);for(let St=0;St<ot.length;St++){let kt=ot[St],Xt=null;if(g!==null)Xt=g.getViewport(kt);else{let Gt=m.getViewSubImage(u,kt);Xt=Gt.viewport,St===0&&(t.setRenderTargetTextures(p,Gt.colorTexture,u.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(p))}let Lt=z[St];Lt===void 0&&(Lt=new ln,Lt.layers.enable(St),Lt.viewport=new We,z[St]=Lt),Lt.matrix.fromArray(kt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(kt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),St===0&&(S.matrix.copy(Lt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),wt===!0&&S.cameras.push(Lt)}}for(let ot=0;ot<y.length;ot++){let wt=v[ot],St=y[ot];wt!==null&&St!==void 0&&St.update(wt,tt,c||a)}H&&H(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),x=null}let st=new Hh;st.setAnimationLoop(j),this.setAnimationLoop=function(Z){H=Z},this.dispose=function(){}}};function t2(n,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,kh(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),m(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,b)):p.isMeshMatcapMaterial?(r(f,p),x(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),_(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,y,v):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===un&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===un&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(f.envMap.value=y,f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap){f.lightMap.value=p.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,f.lightMapTransform)}p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=v*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function m(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),t.get(p).envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,y){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&f.clearcoatNormalScale.value.negate())),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let y=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e2(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let b=v.program;i.uniformBlockBinding(y,b)}function c(y,v){let b=s[y.id];b===void 0&&(x(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",f));let M=v.program;i.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let v=m();y.__bindingPointIndex=v;let b=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function m(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=s[y.id],b=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let z=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,R=z.length;S<R;S++){let G=z[S];if(g(G,w,S,M)===!0){let Q=G.__offset,F=Array.isArray(G.value)?G.value:[G.value],I=0;for(let T=0;T<F.length;T++){let D=F[T],C=_(D);typeof D=="number"||typeof D=="boolean"?(G.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,Q+I,G.__data)):D.isMatrix3?(G.__data[0]=D.elements[0],G.__data[1]=D.elements[1],G.__data[2]=D.elements[2],G.__data[3]=0,G.__data[4]=D.elements[3],G.__data[5]=D.elements[4],G.__data[6]=D.elements[5],G.__data[7]=0,G.__data[8]=D.elements[6],G.__data[9]=D.elements[7],G.__data[10]=D.elements[8],G.__data[11]=0):(D.toArray(G.__data,I),I+=C.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,G.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(y,v,b,M){let w=y.value,E=v+"_"+b;if(M[E]===void 0)return typeof w=="number"||typeof w=="boolean"?M[E]=w:M[E]=w.clone(),!0;{let z=M[E];if(typeof w=="number"||typeof w=="boolean"){if(z!==w)return M[E]=w,!0}else if(z.equals(w)===!1)return z.copy(w),!0}return!1}function x(y){let v=y.uniforms,b=0,M=16;for(let E=0,z=v.length;E<z;E++){let S=Array.isArray(v[E])?v[E]:[v[E]];for(let R=0,G=S.length;R<G;R++){let Q=S[R],F=Array.isArray(Q.value)?Q.value:[Q.value];for(let I=0,T=F.length;I<T;I++){let D=F[I],C=_(D),U=b%M;U!==0&&M-U<C.boundary&&(b+=M-U),Q.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=b,b+=C.storage}}}let w=b%M;return w>0&&(b+=M-w),y.__size=b,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function f(y){let v=y.target;v.removeEventListener("dispose",f);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Xs=class{constructor(t={}){let{canvas:e=hd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let g=new Uint32Array(4),x=new Int32Array(4),_=null,f=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this._useLegacyLights=!1,this.toneMapping=ui,this.toneMappingExposure=1;let v=this,b=!1,M=0,w=0,E=null,z=-1,S=null,R=new We,G=new We,Q=null,F=new re(0),I=0,T=e.width,D=e.height,C=1,U=null,B=null,H=new We(0,0,T,D),j=new We(0,0,T,D),st=!1,Z=new to,tt=!1,ot=!1,wt=null,St=new Fe,kt=new ft,Xt=new V,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Gt(){return E===null?C:1}let O=i;function dt(L,q){for(let J=0;J<L.length;J++){let $=L[J],K=e.getContext($,q);if(K!==null)return K}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let q=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&q.shift(),O=dt(q,L),O===null)throw dt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let nt,ut,et,Pt,xt,P,A,Y,at,ct,lt,Nt,_t,Ct,qt,ie,ht,pe,ce,$t,Ot,It,Wt,xe;function Ce(){nt=new yp(O),ut=new pp(O,nt,t),nt.init(ut),It=new Q1(O,nt,ut),et=new J1(O,nt,ut),Pt=new wp(O),xt=new z1,P=new $1(O,nt,et,xt,ut,It,Pt),A=new gp(v),Y=new vp(v),at=new Pd(O,ut),Wt=new dp(O,nt,at,ut),ct=new Mp(O,at,Pt,Wt),lt=new Ap(O,ct,at,Pt),ce=new Tp(O,ut,P),ie=new mp(xt),Nt=new O1(v,A,Y,nt,ut,Wt,ie),_t=new t2(v,xt),Ct=new k1,qt=new q1(nt,ut),pe=new up(v,A,Y,et,lt,u,l),ht=new K1(v,lt,ut),xe=new e2(O,Pt,ut,et),$t=new fp(O,nt,Pt,ut),Ot=new bp(O,nt,Pt,ut),Pt.programs=Nt.programs,v.capabilities=ut,v.extensions=nt,v.properties=xt,v.renderLists=Ct,v.shadowMap=ht,v.state=et,v.info=Pt}Ce();let oe=new Da(v,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=nt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=nt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(L){L!==void 0&&(C=L,this.setSize(T,D,!1))},this.getSize=function(L){return L.set(T,D)},this.setSize=function(L,q,J=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=L,D=q,e.width=Math.floor(L*C),e.height=Math.floor(q*C),J===!0&&(e.style.width=L+"px",e.style.height=q+"px"),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(T*C,D*C).floor()},this.setDrawingBufferSize=function(L,q,J){T=L,D=q,C=J,e.width=Math.floor(L*J),e.height=Math.floor(q*J),this.setViewport(0,0,L,q)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(H)},this.setViewport=function(L,q,J,$){L.isVector4?H.set(L.x,L.y,L.z,L.w):H.set(L,q,J,$),et.viewport(R.copy(H).multiplyScalar(C).floor())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,q,J,$){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,q,J,$),et.scissor(G.copy(j).multiplyScalar(C).floor())},this.getScissorTest=function(){return st},this.setScissorTest=function(L){et.setScissorTest(st=L)},this.setOpaqueSort=function(L){U=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(L=!0,q=!0,J=!0){let $=0;if(L){let K=!1;if(E!==null){let Tt=E.texture.format;K=Tt===Uh||Tt===Dh||Tt===Ih}if(K){let Tt=E.texture.type,zt=Tt===di||Tt===ci||Tt===al||Tt===Ci||Tt===Ph||Tt===Lh,Yt=pe.getClearColor(),Zt=pe.getClearAlpha(),se=Yt.r,Jt=Yt.g,jt=Yt.b;zt?(g[0]=se,g[1]=Jt,g[2]=jt,g[3]=Zt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=se,x[1]=Jt,x[2]=jt,x[3]=Zt,O.clearBufferiv(O.COLOR,0,x))}else $|=O.COLOR_BUFFER_BIT}q&&($|=O.DEPTH_BUFFER_BIT),J&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ct.dispose(),qt.dispose(),xt.dispose(),A.dispose(),Y.dispose(),lt.dispose(),Wt.dispose(),xe.dispose(),Nt.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Te),oe.removeEventListener("sessionend",_e),wt&&(wt.dispose(),wt=null),Ze.stop()};function pt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=Pt.autoReset,q=ht.enabled,J=ht.autoUpdate,$=ht.needsUpdate,K=ht.type;Ce(),Pt.autoReset=L,ht.enabled=q,ht.autoUpdate=J,ht.needsUpdate=$,ht.type=K}function mt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function yt(L){let q=L.target;q.removeEventListener("dispose",yt),bt(q)}function bt(L){vt(L),xt.remove(L)}function vt(L){let q=xt.get(L).programs;q!==void 0&&(q.forEach(function(J){Nt.releaseProgram(J)}),L.isShaderMaterial&&Nt.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,J,$,K,Tt){q===null&&(q=Lt);let zt=K.isMesh&&K.matrixWorld.determinant()<0,Yt=Ls(L,q,J,$,K);et.setMaterial($,zt);let Zt=J.index,se=1;if($.wireframe===!0){if(Zt=ct.getWireframeAttribute(J),Zt===void 0)return;se=2}let Jt=J.drawRange,jt=J.attributes.position,we=Jt.start*se,rn=(Jt.start+Jt.count)*se;Tt!==null&&(we=Math.max(we,Tt.start*se),rn=Math.min(rn,(Tt.start+Tt.count)*se)),Zt!==null?(we=Math.max(we,0),rn=Math.min(rn,Zt.count)):jt!=null&&(we=Math.max(we,0),rn=Math.min(rn,jt.count));let ze=rn-we;if(ze<0||ze===1/0)return;Wt.setup(K,$,Yt,J,Zt);let _n,Se=$t;if(Zt!==null&&(_n=at.get(Zt),Se=Ot,Se.setIndex(_n)),K.isMesh)$.wireframe===!0?(et.setLineWidth($.wireframeLinewidth*Gt()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(K.isLine){let ae=$.linewidth;ae===void 0&&(ae=1),et.setLineWidth(ae*Gt()),K.isLineSegments?Se.setMode(O.LINES):K.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else K.isPoints?Se.setMode(O.POINTS):K.isSprite&&Se.setMode(O.TRIANGLES);if(K.isBatchedMesh)Se.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)Se.renderInstances(we,ze,K.count);else if(J.isInstancedBufferGeometry){let ae=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ii=Math.min(J.instanceCount,ae);Se.renderInstances(we,ze,ii)}else Se.render(we,ze)};function fe(L,q,J){L.transparent===!0&&L.side===Cn&&L.forceSinglePass===!1?(L.side=un,L.needsUpdate=!0,_i(L,q,J),L.side=fi,L.needsUpdate=!0,_i(L,q,J),L.side=Cn):_i(L,q,J)}this.compile=function(L,q,J=null){J===null&&(J=L),f=qt.get(J),f.init(),y.push(f),J.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),L!==J&&L.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),f.setupLights(v._useLegacyLights);let $=new Set;return L.traverse(function(K){let Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let zt=0;zt<Tt.length;zt++){let Yt=Tt[zt];fe(Yt,J,K),$.add(Yt)}else fe(Tt,J,K),$.add(Tt)}),y.pop(),f=null,$},this.compileAsync=function(L,q,J=null){let $=this.compile(L,q,J);return new Promise(K=>{function Tt(){if($.forEach(function(zt){xt.get(zt).currentProgram.isReady()&&$.delete(zt)}),$.size===0){K(L);return}setTimeout(Tt,10)}nt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Qt=null;function Pe(L){Qt&&Qt(L)}function Te(){Ze.stop()}function _e(){Ze.start()}let Ze=new Hh;Ze.setAnimationLoop(Pe),typeof self!="undefined"&&Ze.setContext(self),this.setAnimationLoop=function(L){Qt=L,oe.setAnimationLoop(L),L===null?Ze.stop():Ze.start()},oe.addEventListener("sessionstart",Te),oe.addEventListener("sessionend",_e),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(q),q=oe.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,q,E),f=qt.get(L,y.length),f.init(),y.push(f),St.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z.setFromProjectionMatrix(St),ot=this.localClippingEnabled,tt=ie.init(this.clippingPlanes,ot),_=Ct.get(L,p.length),_.init(),p.push(_),sn(L,q,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(U,B),this.info.render.frame++,tt===!0&&ie.beginShadows();let J=f.state.shadowsArray;if(ht.render(J,L,q),tt===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(_,L),f.setupLights(v._useLegacyLights),q.isArrayCamera){let $=q.cameras;for(let K=0,Tt=$.length;K<Tt;K++){let zt=$[K];Nn(_,L,zt,zt.viewport)}}else Nn(_,L,q);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(v,L,q),Wt.resetDefaultState(),z=-1,S=null,y.pop(),y.length>0?f=y[y.length-1]:f=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function sn(L,q,J,$){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)J=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Z.intersectsSprite(L)){$&&Xt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(St);let zt=lt.update(L),Yt=L.material;Yt.visible&&_.push(L,zt,Yt,J,Xt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Z.intersectsObject(L))){let zt=lt.update(L),Yt=L.material;if($&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Xt.copy(L.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Xt.copy(zt.boundingSphere.center)),Xt.applyMatrix4(L.matrixWorld).applyMatrix4(St)),Array.isArray(Yt)){let Zt=zt.groups;for(let se=0,Jt=Zt.length;se<Jt;se++){let jt=Zt[se],we=Yt[jt.materialIndex];we&&we.visible&&_.push(L,zt,we,J,Xt.z,jt)}}else Yt.visible&&_.push(L,zt,Yt,J,Xt.z,null)}}let Tt=L.children;for(let zt=0,Yt=Tt.length;zt<Yt;zt++)sn(Tt[zt],q,J,$)}function Nn(L,q,J,$){let K=L.opaque,Tt=L.transmissive,zt=L.transparent;f.setupLightsView(J),tt===!0&&ie.setGlobalState(v.clippingPlanes,J),Tt.length>0&&sr(K,Tt,q,J),$&&et.viewport(R.copy($)),K.length>0&&ei(K,q,J),Tt.length>0&&ei(Tt,q,J),zt.length>0&&ei(zt,q,J),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function sr(L,q,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Tt=ut.isWebGL2;wt===null&&(wt=new $e(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")?gn:di,minFilter:Vs,samples:Tt?4:0})),v.getDrawingBufferSize(kt),Tt?wt.setSize(kt.x,kt.y):wt.setSize(va(kt.x),va(kt.y));let zt=v.getRenderTarget();v.setRenderTarget(wt),v.getClearColor(F),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear();let Yt=v.toneMapping;v.toneMapping=ui,ei(L,J,$),P.updateMultisampleRenderTarget(wt),P.updateRenderTargetMipmap(wt);let Zt=!1;for(let se=0,Jt=q.length;se<Jt;se++){let jt=q[se],we=jt.object,rn=jt.geometry,ze=jt.material,_n=jt.group;if(ze.side===Cn&&we.layers.test($.layers)){let Se=ze.side;ze.side=un,ze.needsUpdate=!0,ni(we,J,$,rn,ze,_n),ze.side=Se,ze.needsUpdate=!0,Zt=!0}}Zt===!0&&(P.updateMultisampleRenderTarget(wt),P.updateRenderTargetMipmap(wt)),v.setRenderTarget(zt),v.setClearColor(F,I),v.toneMapping=Yt}function ei(L,q,J){let $=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Tt=L.length;K<Tt;K++){let zt=L[K],Yt=zt.object,Zt=zt.geometry,se=$===null?zt.material:$,Jt=zt.group;Yt.layers.test(J.layers)&&ni(Yt,q,J,Zt,se,Jt)}}function ni(L,q,J,$,K,Tt){L.onBeforeRender(v,q,J,$,K,Tt),L.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(v,q,J,$,L,Tt),K.transparent===!0&&K.side===Cn&&K.forceSinglePass===!1?(K.side=un,K.needsUpdate=!0,v.renderBufferDirect(J,q,$,K,L,Tt),K.side=fi,K.needsUpdate=!0,v.renderBufferDirect(J,q,$,K,L,Tt),K.side=Cn):v.renderBufferDirect(J,q,$,K,L,Tt),L.onAfterRender(v,q,J,$,K,Tt)}function _i(L,q,J){q.isScene!==!0&&(q=Lt);let $=xt.get(L),K=f.state.lights,Tt=f.state.shadowsArray,zt=K.state.version,Yt=Nt.getParameters(L,K.state,Tt,q,J),Zt=Nt.getProgramCacheKey(Yt),se=$.programs;$.environment=L.isMeshStandardMaterial?q.environment:null,$.fog=q.fog,$.envMap=(L.isMeshStandardMaterial?Y:A).get(L.envMap||$.environment),se===void 0&&(L.addEventListener("dispose",yt),se=new Map,$.programs=se);let Jt=se.get(Zt);if(Jt!==void 0){if($.currentProgram===Jt&&$.lightsStateVersion===zt)return rr(L,Yt),Jt}else Yt.uniforms=Nt.getUniforms(L),L.onBuild(J,Yt,v),L.onBeforeCompile(Yt,v),Jt=Nt.acquireProgram(Yt,Zt),se.set(Zt,Jt),$.uniforms=Yt.uniforms;let jt=$.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(jt.clippingPlanes=ie.uniform),rr(L,Yt),$.needsLights=Vi(L),$.lightsStateVersion=zt,$.needsLights&&(jt.ambientLightColor.value=K.state.ambient,jt.lightProbe.value=K.state.probe,jt.directionalLights.value=K.state.directional,jt.directionalLightShadows.value=K.state.directionalShadow,jt.spotLights.value=K.state.spot,jt.spotLightShadows.value=K.state.spotShadow,jt.rectAreaLights.value=K.state.rectArea,jt.ltc_1.value=K.state.rectAreaLTC1,jt.ltc_2.value=K.state.rectAreaLTC2,jt.pointLights.value=K.state.point,jt.pointLightShadows.value=K.state.pointShadow,jt.hemisphereLights.value=K.state.hemi,jt.directionalShadowMap.value=K.state.directionalShadowMap,jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,jt.spotShadowMap.value=K.state.spotShadowMap,jt.spotLightMatrix.value=K.state.spotLightMatrix,jt.spotLightMap.value=K.state.spotLightMap,jt.pointShadowMap.value=K.state.pointShadowMap,jt.pointShadowMatrix.value=K.state.pointShadowMatrix),$.currentProgram=Jt,$.uniformsList=null,Jt}function vi(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=ds.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function rr(L,q){let J=xt.get(L);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function Ls(L,q,J,$,K){q.isScene!==!0&&(q=Lt),P.resetTextureUnits();let Tt=q.fog,zt=$.isMeshStandardMaterial?q.environment:null,Yt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:$n,Zt=($.isMeshStandardMaterial?Y:A).get($.envMap||zt),se=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Jt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),jt=!!J.morphAttributes.position,we=!!J.morphAttributes.normal,rn=!!J.morphAttributes.color,ze=ui;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ze=v.toneMapping);let _n=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Se=_n!==void 0?_n.length:0,ae=xt.get($),ii=f.state.lights;if(tt===!0&&(ot===!0||L!==S)){let Dt=L===S&&$.id===z;ie.setState($,L,Dt)}let Me=!1;$.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==ii.state.version||ae.outputColorSpace!==Yt||K.isBatchedMesh&&ae.batching===!1||!K.isBatchedMesh&&ae.batching===!0||K.isInstancedMesh&&ae.instancing===!1||!K.isInstancedMesh&&ae.instancing===!0||K.isSkinnedMesh&&ae.skinning===!1||!K.isSkinnedMesh&&ae.skinning===!0||K.isInstancedMesh&&ae.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ae.instancingColor===!1&&K.instanceColor!==null||ae.envMap!==Zt||$.fog===!0&&ae.fog!==Tt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==ie.numPlanes||ae.numIntersection!==ie.numIntersection)||ae.vertexAlphas!==se||ae.vertexTangents!==Jt||ae.morphTargets!==jt||ae.morphNormals!==we||ae.morphColors!==rn||ae.toneMapping!==ze||ut.isWebGL2===!0&&ae.morphTargetsCount!==Se)&&(Me=!0):(Me=!0,ae.__version=$.version);let X=ae.currentProgram;Me===!0&&(X=_i($,q,K));let it=!1,rt=!1,Ht=!1,At=X.getUniforms(),Kt=ae.uniforms;if(et.useProgram(X.program)&&(it=!0,rt=!0,Ht=!0),$.id!==z&&(z=$.id,rt=!0),it||S!==L){At.setValue(O,"projectionMatrix",L.projectionMatrix),At.setValue(O,"viewMatrix",L.matrixWorldInverse);let Dt=At.map.cameraPosition;Dt!==void 0&&Dt.setValue(O,Xt.setFromMatrixPosition(L.matrixWorld)),ut.logarithmicDepthBuffer&&At.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&At.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,rt=!0,Ht=!0)}if(K.isSkinnedMesh){At.setOptional(O,K,"bindMatrix"),At.setOptional(O,K,"bindMatrixInverse");let Dt=K.skeleton;Dt&&(ut.floatVertexTextures?(Dt.boneTexture===null&&Dt.computeBoneTexture(),At.setValue(O,"boneTexture",Dt.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(At.setOptional(O,K,"batchingTexture"),At.setValue(O,"batchingTexture",K._matricesTexture,P));let ee=J.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0&&ut.isWebGL2===!0)&&ce.update(K,J,X),(rt||ae.receiveShadow!==K.receiveShadow)&&(ae.receiveShadow=K.receiveShadow,At.setValue(O,"receiveShadow",K.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Kt.envMap.value=Zt,Kt.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),rt&&(At.setValue(O,"toneMappingExposure",v.toneMappingExposure),ae.needsLights&&or(Kt,Ht),Tt&&$.fog===!0&&_t.refreshFogUniforms(Kt,Tt),_t.refreshMaterialUniforms(Kt,$,C,D,wt),ds.upload(O,vi(ae),Kt,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ds.upload(O,vi(ae),Kt,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&At.setValue(O,"center",K.center),At.setValue(O,"modelViewMatrix",K.modelViewMatrix),At.setValue(O,"normalMatrix",K.normalMatrix),At.setValue(O,"modelMatrix",K.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Dt=$.uniformsGroups;for(let Et=0,te=Dt.length;Et<te;Et++)if(ut.isWebGL2){let de=Dt[Et];xe.update(de,X),xe.bind(de,X)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return X}function or(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function Vi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,q,J){xt.get(L.texture).__webglTexture=q,xt.get(L.depthTexture).__webglTexture=J;let $=xt.get(L);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,q){let J=xt.get(L);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,J=0){E=L,M=q,w=J;let $=!0,K=null,Tt=!1,zt=!1;if(L){let Zt=xt.get(L);Zt.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(O.FRAMEBUFFER,null),$=!1):Zt.__webglFramebuffer===void 0?P.setupRenderTarget(L):Zt.__hasExternalTextures&&P.rebindTextures(L,xt.get(L.texture).__webglTexture,xt.get(L.depthTexture).__webglTexture);let se=L.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(zt=!0);let Jt=xt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?K=Jt[q][J]:K=Jt[q],Tt=!0):ut.isWebGL2&&L.samples>0&&P.useMultisampledRTT(L)===!1?K=xt.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?K=Jt[J]:K=Jt,R.copy(L.viewport),G.copy(L.scissor),Q=L.scissorTest}else R.copy(H).multiplyScalar(C).floor(),G.copy(j).multiplyScalar(C).floor(),Q=st;if(et.bindFramebuffer(O.FRAMEBUFFER,K)&&ut.drawBuffers&&$&&et.drawBuffers(L,K),et.viewport(R),et.scissor(G),et.setScissorTest(Q),Tt){let Zt=xt.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,Zt.__webglTexture,J)}else if(zt){let Zt=xt.get(L.texture),se=q||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,J||0,se)}z=-1},this.readRenderTargetPixels=function(L,q,J,$,K,Tt,zt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=xt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&zt!==void 0&&(Yt=Yt[zt]),Yt){et.bindFramebuffer(O.FRAMEBUFFER,Yt);try{let Zt=L.texture,se=Zt.format,Jt=Zt.type;if(se!==Ln&&It.convert(se)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Jt===gn&&(nt.has("EXT_color_buffer_half_float")||ut.isWebGL2&&nt.has("EXT_color_buffer_float"));if(Jt!==di&&It.convert(Jt)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===hi&&(ut.isWebGL2||nt.has("OES_texture_float")||nt.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-$&&J>=0&&J<=L.height-K&&O.readPixels(q,J,$,K,It.convert(se),It.convert(Jt),Tt)}finally{let Zt=E!==null?xt.get(E).__webglFramebuffer:null;et.bindFramebuffer(O.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(L,q,J=0){let $=Math.pow(2,-J),K=Math.floor(q.image.width*$),Tt=Math.floor(q.image.height*$);P.setTexture2D(q,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,L.x,L.y,K,Tt),et.unbindTexture()},this.copyTextureToTexture=function(L,q,J,$=0){let K=q.image.width,Tt=q.image.height,zt=It.convert(J.format),Yt=It.convert(J.type);P.setTexture2D(J,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment),q.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,$,L.x,L.y,K,Tt,zt,Yt,q.image.data):q.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,$,L.x,L.y,q.mipmaps[0].width,q.mipmaps[0].height,zt,q.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,$,L.x,L.y,zt,Yt,q.image),$===0&&J.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(L,q,J,$,K=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=L.max.x-L.min.x+1,zt=L.max.y-L.min.y+1,Yt=L.max.z-L.min.z+1,Zt=It.convert($.format),se=It.convert($.type),Jt;if($.isData3DTexture)P.setTexture3D($,0),Jt=O.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)P.setTexture2DArray($,0),Jt=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);let jt=O.getParameter(O.UNPACK_ROW_LENGTH),we=O.getParameter(O.UNPACK_IMAGE_HEIGHT),rn=O.getParameter(O.UNPACK_SKIP_PIXELS),ze=O.getParameter(O.UNPACK_SKIP_ROWS),_n=O.getParameter(O.UNPACK_SKIP_IMAGES),Se=J.isCompressedTexture?J.mipmaps[K]:J.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,L.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,L.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,L.min.z),J.isDataTexture||J.isData3DTexture?O.texSubImage3D(Jt,K,q.x,q.y,q.z,Tt,zt,Yt,Zt,se,Se.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Jt,K,q.x,q.y,q.z,Tt,zt,Yt,Zt,Se.data)):O.texSubImage3D(Jt,K,q.x,q.y,q.z,Tt,zt,Yt,Zt,se,Se),O.pixelStorei(O.UNPACK_ROW_LENGTH,jt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),O.pixelStorei(O.UNPACK_SKIP_PIXELS,rn),O.pixelStorei(O.UNPACK_SKIP_ROWS,ze),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_n),K===0&&$.generateMipmaps&&O.generateMipmap(Jt),et.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),et.unbindTexture()},this.resetState=function(){M=0,w=0,E=null,et.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ll?"display-p3":"srgb",e.unpackColorSpace=ye.workingColorSpace===po?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===je?Li:Fh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Li?je:$n}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ua=class extends Xs{};Ua.prototype.isWebGL1Renderer=!0;var Ni=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Na=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vh=new Fe,Fa=new Yr,Pr=new gs,Lr=new V,bn=class extends fn{constructor(t=new De,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;vh.copy(s).invert(),Fa.copy(t.ray).applyMatrix4(vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=u,_=g;x<_;x++){let f=c.getX(x);Lr.fromBufferAttribute(m,f),yh(Lr,f,l,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let x=u,_=g;x<_;x++)Lr.fromBufferAttribute(m,x),yh(Lr,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yh(n,t,e,i,s,r,a){let o=Fa.distanceSqToPoint(n);if(o<e){let l=new V;Fa.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,g=(a-h)/u;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new V,s=[],r=[],a=[],o=new V,l=new Fe;for(let g=0;g<=t;g++){let x=g/t;s[g]=this.getTangentAt(x,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(nn(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,x))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(nn(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends wn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let i=e||new ft,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=l-this.aX,g=c-this.aY;l=u*h-g*m+this.aX,c=u*m+g*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oa=class extends qs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hl(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+m)+(l-o)/m;u*=h,g*=h,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ir=new V,la=new hl,ca=new hl,ha=new hl,za=class extends wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),c=Ir);let m=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(m),g),_=Math.pow(m.distanceToSquared(u),g),f=Math.pow(u.distanceToSquared(h),g);_<1e-4&&(_=1),x<1e-4&&(x=_),f<1e-4&&(f=_),la.initNonuniformCatmullRom(c.x,m.x,u.x,h.x,x,_,f),ca.initNonuniformCatmullRom(c.y,m.y,u.y,h.y,x,_,f),ha.initNonuniformCatmullRom(c.z,m.z,u.z,h.z,x,_,f)}else this.curveType==="catmullrom"&&(la.initCatmullRom(c.x,m.x,u.x,h.x,this.tension),ca.initCatmullRom(c.y,m.y,u.y,h.y,this.tension),ha.initCatmullRom(c.z,m.z,u.z,h.z,this.tension));return i.set(la.calc(l),ca.calc(l),ha.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function n2(n,t){let e=1-n;return e*e*t}function i2(n,t){return 2*(1-n)*n*t}function s2(n,t){return n*n*t}function Bs(n,t,e,i){return n2(n,t)+i2(n,e)+s2(n,i)}function r2(n,t){let e=1-n;return e*e*e*t}function o2(n,t){let e=1-n;return 3*e*e*n*t}function a2(n,t){return 3*(1-n)*n*n*t}function l2(n,t){return n*n*n*t}function ks(n,t,e,i,s){return r2(n,t)+o2(n,e)+a2(n,i)+l2(n,s)}var io=class extends wn{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ks(t,s.x,r.x,a.x,o.x),ks(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends wn{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ks(t,s.x,r.x,a.x,o.x),ks(t,s.y,r.y,a.y,o.y),ks(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends wn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends wn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends wn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Bs(t,s.x,r.x,a.x),Bs(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends wn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Bs(t,s.x,r.x,a.x),Bs(t,s.y,r.y,a.y),Bs(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return i.set(Mh(o,l.x,c.x,h.x,m.x),Mh(o,l.y,c.y,h.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:za,CubicBezierCurve:io,CubicBezierCurve3:Ba,EllipseCurve:qs,LineCurve:so,LineCurve3:ka,QuadraticBezierCurve:ro,QuadraticBezierCurve3:Ha,SplineCurve:oo}),Ga=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Va[s.type]().fromJSON(s))}return this}},ao=class extends Ga{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new so(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ro(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new io(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new oo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new qs(t,e,i,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var lo=class n extends De{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=e;m++,u+=3){let g=i+m/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ys=class extends ao{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ao().fromJSON(s))}return this}},c2={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Yh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,m,u,g;if(i&&(r=p2(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let x=e;x<s;x+=e)m=n[x],u=n[x+1],m<o&&(o=m),u<l&&(l=u),m>c&&(c=m),u>h&&(h=u);g=Math.max(c-o,h-l),g=g!==0?32767/g:0}return Zs(r,a,e,o,l,g,0),a}};function Yh(n,t,e,i,s){let r,a;if(s===E2(n,t,e,i)>0)for(r=t;r<e;r+=i)a=bh(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=bh(r,n[r],n[r+1],a);return a&&go(a,a.next)&&(Js(a),a=a.next),a}function Fi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(go(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zs(n,t,e,i,s,r,a){if(!n)return;!a&&r&&v2(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?u2(n,i,s,r):h2(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Js(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=d2(Fi(n),t,e),Zs(n,t,e,i,s,r,2)):a===2&&f2(n,t,e,i,s,r):Zs(Fi(n),t,e,i,s,r,1);break}}}function h2(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,m=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,g=o>l?o>c?o:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=m&&x.y<=g&&cs(s,o,r,l,a,c,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function u2(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,u=a.y,g=o<l?o<c?o:c:l<c?l:c,x=h<m?h<u?h:u:m<u?m:u,_=o>l?o>c?o:c:l>c?l:c,f=h>m?h>u?h:u:m>u?m:u,p=Wa(g,x,t,e,i),y=Wa(_,f,t,e,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=p&&b&&b.z<=y;){if(v.x>=g&&v.x<=_&&v.y>=x&&v.y<=f&&v!==s&&v!==a&&cs(o,h,l,m,c,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=g&&b.x<=_&&b.y>=x&&b.y<=f&&b!==s&&b!==a&&cs(o,h,l,m,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=g&&v.x<=_&&v.y>=x&&v.y<=f&&v!==s&&v!==a&&cs(o,h,l,m,c,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=g&&b.x<=_&&b.y>=x&&b.y<=f&&b!==s&&b!==a&&cs(o,h,l,m,c,u,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function d2(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!go(s,r)&&Zh(s,i,i.next,r)&&Ks(s,r)&&Ks(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Js(i),Js(i.next),i=n=r),i=i.next}while(i!==n);return Fi(i)}function f2(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&b2(a,o)){let l=Kh(a,o);a=Fi(a,a.next),l=Fi(l,l.next),Zs(a,t,e,i,s,r,0),Zs(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function p2(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Yh(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(M2(c));for(s.sort(m2),r=0;r<s.length;r++)e=g2(s[r],e);return e}function m2(n,t){return n.x-t.x}function g2(n,t){let e=x2(n,t);if(!e)return t;let i=Kh(e,n);return Fi(i,i.next),Fi(e,e.next)}function x2(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,m;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&cs(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(m=Math.abs(a-e.y)/(r-e.x),Ks(e,n)&&(m<h||m===h&&(e.x>s.x||e.x===s.x&&_2(s,e)))&&(s=e,h=m)),e=e.next;while(e!==o);return s}function _2(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function v2(n,t,e,i){let s=n;do s.z===0&&(s.z=Wa(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y2(s)}function y2(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function Wa(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function M2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function b2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!w2(n,t)&&(Ks(n,t)&&Ks(t,n)&&S2(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||go(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function go(n,t){return n.x===t.x&&n.y===t.y}function Zh(n,t,e,i){let s=Ur(Ne(n,t,e)),r=Ur(Ne(n,t,i)),a=Ur(Ne(e,i,n)),o=Ur(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Dr(n,e,t)||r===0&&Dr(n,i,t)||a===0&&Dr(e,n,i)||o===0&&Dr(e,t,i))}function Dr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ur(n){return n>0?1:n<0?-1:0}function w2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Zh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ks(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function S2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Kh(n,t){let e=new Xa(n.i,n.x,n.y),i=new Xa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function bh(n,t,e,i){let s=new Xa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function E2(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Hs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wh(t),Sh(i,t);let a=t.length;e.forEach(wh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Sh(i,e[l]);let o=c2.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var co=class n extends De{constructor(t=new Ys([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:T2,v,b=!1,M,w,E,z;p&&(v=p.getSpacedPoints(h),b=!0,u=!1,M=p.computeFrenetFrames(h,!1),w=new V,E=new V,z=new V),u||(f=0,g=0,x=0,_=0);let S=o.extractPoints(c),R=S.shape,G=S.holes;if(!Hs.isClockWise(R)){R=R.reverse();for(let O=0,dt=G.length;O<dt;O++){let nt=G[O];Hs.isClockWise(nt)&&(G[O]=nt.reverse())}}let F=Hs.triangulateShape(R,G),I=R;for(let O=0,dt=G.length;O<dt;O++){let nt=G[O];R=R.concat(nt)}function T(O,dt,nt){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(dt,nt)}let D=R.length,C=F.length;function U(O,dt,nt){let ut,et,Pt,xt=O.x-dt.x,P=O.y-dt.y,A=nt.x-O.x,Y=nt.y-O.y,at=xt*xt+P*P,ct=xt*Y-P*A;if(Math.abs(ct)>Number.EPSILON){let lt=Math.sqrt(at),Nt=Math.sqrt(A*A+Y*Y),_t=dt.x-P/lt,Ct=dt.y+xt/lt,qt=nt.x-Y/Nt,ie=nt.y+A/Nt,ht=((qt-_t)*Y-(ie-Ct)*A)/(xt*Y-P*A);ut=_t+xt*ht-O.x,et=Ct+P*ht-O.y;let pe=ut*ut+et*et;if(pe<=2)return new ft(ut,et);Pt=Math.sqrt(pe/2)}else{let lt=!1;xt>Number.EPSILON?A>Number.EPSILON&&(lt=!0):xt<-Number.EPSILON?A<-Number.EPSILON&&(lt=!0):Math.sign(P)===Math.sign(Y)&&(lt=!0),lt?(ut=-P,et=xt,Pt=Math.sqrt(at)):(ut=xt,et=P,Pt=Math.sqrt(at/2))}return new ft(ut/Pt,et/Pt)}let B=[];for(let O=0,dt=I.length,nt=dt-1,ut=O+1;O<dt;O++,nt++,ut++)nt===dt&&(nt=0),ut===dt&&(ut=0),B[O]=U(I[O],I[nt],I[ut]);let H=[],j,st=B.concat();for(let O=0,dt=G.length;O<dt;O++){let nt=G[O];j=[];for(let ut=0,et=nt.length,Pt=et-1,xt=ut+1;ut<et;ut++,Pt++,xt++)Pt===et&&(Pt=0),xt===et&&(xt=0),j[ut]=U(nt[ut],nt[Pt],nt[xt]);H.push(j),st=st.concat(j)}for(let O=0;O<f;O++){let dt=O/f,nt=g*Math.cos(dt*Math.PI/2),ut=x*Math.sin(dt*Math.PI/2)+_;for(let et=0,Pt=I.length;et<Pt;et++){let xt=T(I[et],B[et],ut);St(xt.x,xt.y,-nt)}for(let et=0,Pt=G.length;et<Pt;et++){let xt=G[et];j=H[et];for(let P=0,A=xt.length;P<A;P++){let Y=T(xt[P],j[P],ut);St(Y.x,Y.y,-nt)}}}let Z=x+_;for(let O=0;O<D;O++){let dt=u?T(R[O],st[O],Z):R[O];b?(E.copy(M.normals[0]).multiplyScalar(dt.x),w.copy(M.binormals[0]).multiplyScalar(dt.y),z.copy(v[0]).add(E).add(w),St(z.x,z.y,z.z)):St(dt.x,dt.y,0)}for(let O=1;O<=h;O++)for(let dt=0;dt<D;dt++){let nt=u?T(R[dt],st[dt],Z):R[dt];b?(E.copy(M.normals[O]).multiplyScalar(nt.x),w.copy(M.binormals[O]).multiplyScalar(nt.y),z.copy(v[O]).add(E).add(w),St(z.x,z.y,z.z)):St(nt.x,nt.y,m/h*O)}for(let O=f-1;O>=0;O--){let dt=O/f,nt=g*Math.cos(dt*Math.PI/2),ut=x*Math.sin(dt*Math.PI/2)+_;for(let et=0,Pt=I.length;et<Pt;et++){let xt=T(I[et],B[et],ut);St(xt.x,xt.y,m+nt)}for(let et=0,Pt=G.length;et<Pt;et++){let xt=G[et];j=H[et];for(let P=0,A=xt.length;P<A;P++){let Y=T(xt[P],j[P],ut);b?St(Y.x,Y.y+v[h-1].y,v[h-1].x+nt):St(Y.x,Y.y,m+nt)}}}tt(),ot();function tt(){let O=s.length/3;if(u){let dt=0,nt=D*dt;for(let ut=0;ut<C;ut++){let et=F[ut];kt(et[2]+nt,et[1]+nt,et[0]+nt)}dt=h+f*2,nt=D*dt;for(let ut=0;ut<C;ut++){let et=F[ut];kt(et[0]+nt,et[1]+nt,et[2]+nt)}}else{for(let dt=0;dt<C;dt++){let nt=F[dt];kt(nt[2],nt[1],nt[0])}for(let dt=0;dt<C;dt++){let nt=F[dt];kt(nt[0]+D*h,nt[1]+D*h,nt[2]+D*h)}}i.addGroup(O,s.length/3-O,0)}function ot(){let O=s.length/3,dt=0;wt(I,dt),dt+=I.length;for(let nt=0,ut=G.length;nt<ut;nt++){let et=G[nt];wt(et,dt),dt+=et.length}i.addGroup(O,s.length/3-O,1)}function wt(O,dt){let nt=O.length;for(;--nt>=0;){let ut=nt,et=nt-1;et<0&&(et=O.length-1);for(let Pt=0,xt=h+f*2;Pt<xt;Pt++){let P=D*Pt,A=D*(Pt+1),Y=dt+ut+P,at=dt+et+P,ct=dt+et+A,lt=dt+ut+A;Xt(Y,at,ct,lt)}}}function St(O,dt,nt){l.push(O),l.push(dt),l.push(nt)}function kt(O,dt,nt){Lt(O),Lt(dt),Lt(nt);let ut=s.length/3,et=y.generateTopUV(i,s,ut-3,ut-2,ut-1);Gt(et[0]),Gt(et[1]),Gt(et[2])}function Xt(O,dt,nt,ut){Lt(O),Lt(dt),Lt(ut),Lt(dt),Lt(nt),Lt(ut);let et=s.length/3,Pt=y.generateSideWallUV(i,s,et-6,et-3,et-2,et-1);Gt(Pt[0]),Gt(Pt[1]),Gt(Pt[3]),Gt(Pt[1]),Gt(Pt[2]),Gt(Pt[3])}function Lt(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function Gt(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return A2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Va[s.type]().fromJSON(s)),new n(i,t.options)}},T2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],m=t[i*3+2],u=t[s*3],g=t[s*3+1],x=t[s*3+2],_=t[r*3],f=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-m),new ft(u,1-x),new ft(_,1-p)]:[new ft(o,1-l),new ft(h,1-m),new ft(g,1-x),new ft(f,1-p)]}};function A2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _s=class n extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new V,u=new V,g=[],x=[],_=[],f=[];for(let p=0;p<=i;p++){let y=[],v=p/i,b=0;p===0&&a===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let M=0;M<=e;M++){let w=M/e;m.x=-t*Math.cos(s+w*r)*Math.sin(a+v*o),m.y=t*Math.cos(a+v*o),m.z=t*Math.sin(s+w*r)*Math.sin(a+v*o),x.push(m.x,m.y,m.z),u.copy(m).normalize(),_.push(u.x,u.y,u.z),f.push(w+b,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],b=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&g.push(v,b,w),(p!==i-1||l<Math.PI)&&g.push(b,M,w)}this.setIndex(g),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ho=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function Nr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function R2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-i;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,l=2*i-e;break;case Lc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),_=x*x,f=_*x,p=-u*f+2*u*_-u*x,y=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*x+1,v=(-1-g)*f+(1.5+g)*_+.5*x,b=g*f-g*_;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+y*a[c+M]+v*a[l+M]+b*a[m+M];return r}},Ya=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},Za=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case zr:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&R2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*i,u=m-i,g=m+i;for(let x=0;x!==i;++x){let _=e[m+x];if(_!==e[u+x]||_!==e[g+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*i,u=a*i;for(let g=0;g!==i;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zr;var Oi=class extends Dn{};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Or;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Dn{};Ka.prototype.ValueTypeName="color";var Ja=class extends Dn{};Ja.prototype.ValueTypeName="number";var $a=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends Dn{InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.DefaultInterpolation=zr;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Dn{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Or;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Dn{};Qa.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],x=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},C2=new ja,tl=class{constructor(t){this.manager=t!==void 0?t:C2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Eh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Eh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Eh(){return(typeof performance=="undefined"?Date:performance).now()}var ul="\\[\\]\\.:\\/",P2=new RegExp("["+ul+"]","g"),dl="[^"+ul+"]",L2="[^"+ul.replace("\\.","")+"]",I2=/((?:WC+[\/:])*)/.source.replace("WC",dl),D2=/(WCOD+)?/.source.replace("WCOD",L2),U2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dl),N2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dl),F2=new RegExp("^"+I2+D2+U2+N2+"$"),O2=["material","materials","bones","map"],el=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P2,"")}static parseTrackName(t){let e=F2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);O2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=el;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $2=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);var xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},z2=new Ui(-1,1,1,-1,0,1),fl=class extends De{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},B2=new fl,xi=class{constructor(t){this._mesh=new Je(B2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var bs=class extends xn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=gi.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new xi(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var js=class extends xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_o=class extends xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ft);this._width=i.width,this._height=i.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bs(xo),this.copyPass.material.blending=On,this.clock=new uo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}js!==void 0&&(a instanceof js?i=!0:a instanceof _o&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ws=class extends xn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new re}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Jh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ss=class n extends xn{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new re(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(r,a,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let u=new $e(r,a,{type:gn});u.texture.name="UnrealBloomPass.h"+m,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let g=new $e(r,a,{type:gn});g.texture.name="UnrealBloomPass.v"+m,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),r=Math.round(r/2),a=Math.round(a/2)}let o=Jh;this.highPassUniforms=gi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new ft(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=xo;this.copyUniforms=gi.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new re,this.oldClearAlpha=1,this.basic=new zn,this.fsQuad=new xi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ss.BlurDirectionX=new ft(1,0);Ss.BlurDirectionY=new ft(0,1);var $h={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var yo=class extends xn{constructor(){super();let t=$h;this.uniforms=gi.clone(t.uniforms),this.material=new ho({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mo=[-71.2,-54.6,-68.8,-54.6,-66.4,-54.6,-72.5,-53.2,-73.6,-51.8,-71.3,-51.8,-69.1,-51.8,-60,-51.8,-74.6,-50.4,-72.4,-50.4,-70.2,-50.4,-75.4,-49,-73.3,-49,-71.2,-49,-69,-49,-74.1,-47.6,-72,-47.6,-70,-47.6,-67.9,-47.6,-74.8,-46.2,-72.8,-46.2,-70.8,-46.2,-68.8,-46.2,167.9,-46.2,-73.5,-44.8,-71.5,-44.8,-69.5,-44.8,-67.5,-44.8,167.3,-44.8,169.2,-44.8,-72.1,-43.4,-70.2,-43.4,-68.2,-43.4,-66.3,-43.4,170.7,-43.4,-72.6,-42,-70.7,-42,-68.9,-42,-67,-42,-65.1,-42,145.9,-42,147.8,-42,172.3,-42,-73.1,-40.6,-71.2,-40.6,-69.4,-40.6,-67.5,-40.6,-65.7,-40.6,-63.8,-40.6,172.2,-40.6,175.9,-40.6,-73.4,-39.2,-71.6,-39.2,-69.8,-39.2,-68,-39.2,-66.2,-39.2,-64.4,-39.2,-62.6,-39.2,174.1,-39.2,175.9,-39.2,-73.7,-37.8,-71.9,-37.8,-70.1,-37.8,-68.4,-37.8,-66.6,-37.8,-64.8,-37.8,-63.1,-37.8,-61.3,-37.8,-59.5,-37.8,140.7,-37.8,142.5,-37.8,144.2,-37.8,146,-37.8,147.8,-37.8,176.1,-37.8,177.9,-37.8,-72.2,-36.4,-70.4,-36.4,-68.7,-36.4,-66.9,-36.4,-65.2,-36.4,-63.5,-36.4,-61.7,-36.4,-60,-36.4,-58.2,-36.4,140,-36.4,141.8,-36.4,143.5,-36.4,145.3,-36.4,147,-36.4,148.7,-36.4,-72.3,-35,-70.6,-35,-68.9,-35,-67.2,-35,-65.5,-35,-63.8,-35,-62.1,-35,-60.4,-35,-58.7,-35,139.6,-35,141.3,-35,143,-35,144.7,-35,146.4,-35,148.1,-35,149.9,-35,173.8,-35,-70.7,-33.6,-69.1,-33.6,-67.4,-33.6,-65.7,-33.6,-64,-33.6,-62.3,-33.6,-60.7,-33.6,-59,-33.6,-57.3,-33.6,-55.6,-33.6,-53.9,-33.6,18.3,-33.6,20,-33.6,21.7,-33.6,23.4,-33.6,25.1,-33.6,26.7,-33.6,115.8,-33.6,117.5,-33.6,119.2,-33.6,120.9,-33.6,122.5,-33.6,136,-33.6,137.7,-33.6,139.4,-33.6,141,-33.6,142.7,-33.6,144.4,-33.6,146.1,-33.6,147.8,-33.6,149.4,-33.6,-70.8,-32.2,-69.2,-32.2,-67.5,-32.2,-65.8,-32.2,-64.2,-32.2,-62.5,-32.2,-60.9,-32.2,-59.2,-32.2,-57.6,-32.2,-55.9,-32.2,-54.3,-32.2,-52.6,-32.2,18.5,-32.2,20.2,-32.2,21.8,-32.2,23.5,-32.2,25.2,-32.2,26.8,-32.2,28.5,-32.2,116.1,-32.2,117.8,-32.2,119.5,-32.2,121.1,-32.2,122.8,-32.2,124.4,-32.2,134.3,-32.2,136,-32.2,137.7,-32.2,139.3,-32.2,141,-32.2,142.6,-32.2,144.3,-32.2,145.9,-32.2,147.6,-32.2,149.2,-32.2,150.9,-32.2,-70.8,-30.8,-69.2,-30.8,-67.5,-30.8,-65.9,-30.8,-64.3,-30.8,-62.6,-30.8,-61,-30.8,-59.4,-30.8,-57.8,-30.8,-56.1,-30.8,-54.5,-30.8,-52.9,-30.8,-51.2,-30.8,18.8,-30.8,20.5,-30.8,22.1,-30.8,23.7,-30.8,25.4,-30.8,27,-30.8,28.6,-30.8,115,-30.8,116.6,-30.8,118.3,-30.8,119.9,-30.8,121.5,-30.8,123.2,-30.8,124.8,-30.8,126.4,-30.8,128,-30.8,129.7,-30.8,131.3,-30.8,132.9,-30.8,134.6,-30.8,136.2,-30.8,137.8,-30.8,139.5,-30.8,141.1,-30.8,142.7,-30.8,144.3,-30.8,146,-30.8,147.6,-30.8,149.2,-30.8,150.9,-30.8,152.5,-30.8,-70.7,-29.4,-69.1,-29.4,-67.5,-29.4,-65.9,-29.4,-64.3,-29.4,-62.7,-29.4,-61.1,-29.4,-59.5,-29.4,-57.9,-29.4,-56.3,-29.4,-54.7,-29.4,-53.1,-29.4,-51.4,-29.4,17.7,-29.4,19.3,-29.4,20.9,-29.4,22.5,-29.4,24.1,-29.4,25.7,-29.4,27.3,-29.4,28.9,-29.4,30.5,-29.4,115.7,-29.4,117.3,-29.4,118.9,-29.4,120.5,-29.4,122.1,-29.4,123.7,-29.4,125.3,-29.4,126.9,-29.4,128.5,-29.4,130.1,-29.4,131.7,-29.4,133.4,-29.4,135,-29.4,136.6,-29.4,138.2,-29.4,139.8,-29.4,141.4,-29.4,143,-29.4,144.6,-29.4,146.2,-29.4,147.8,-29.4,149.4,-29.4,151,-29.4,152.6,-29.4,-70.6,-28,-69,-28,-67.4,-28,-65.8,-28,-64.3,-28,-62.7,-28,-61.1,-28,-59.5,-28,-57.9,-28,-56.3,-28,-54.7,-28,-53.2,-28,-51.6,-28,-50,-28,16.6,-28,18.2,-28,19.8,-28,21.4,-28,23,-28,24.5,-28,26.1,-28,27.7,-28,29.3,-28,30.9,-28,114.9,-28,116.5,-28,118.1,-28,119.7,-28,121.3,-28,122.8,-28,124.4,-28,126,-28,127.6,-28,129.2,-28,130.8,-28,132.4,-28,133.9,-28,135.5,-28,137.1,-28,138.7,-28,140.3,-28,141.9,-28,143.5,-28,145,-28,146.6,-28,148.2,-28,149.8,-28,151.4,-28,153,-28,-70.4,-26.6,-68.8,-26.6,-67.3,-26.6,-65.7,-26.6,-64.1,-26.6,-62.6,-26.6,-61,-26.6,-59.4,-26.6,-57.9,-26.6,-56.3,-26.6,-54.7,-26.6,-53.2,-26.6,-51.6,-26.6,-50,-26.6,15.7,-26.6,17.3,-26.6,18.8,-26.6,20.4,-26.6,22,-26.6,23.5,-26.6,25.1,-26.6,26.7,-26.6,28.2,-26.6,29.8,-26.6,31.4,-26.6,114.4,-26.6,115.9,-26.6,117.5,-26.6,119.1,-26.6,120.6,-26.6,122.2,-26.6,123.8,-26.6,125.3,-26.6,126.9,-26.6,128.4,-26.6,130,-26.6,131.6,-26.6,133.1,-26.6,134.7,-26.6,136.3,-26.6,137.8,-26.6,139.4,-26.6,141,-26.6,142.5,-26.6,144.1,-26.6,145.7,-26.6,147.2,-26.6,148.8,-26.6,150.4,-26.6,151.9,-26.6,-70.1,-25.2,-68.6,-25.2,-67.1,-25.2,-65.5,-25.2,-64,-25.2,-62.4,-25.2,-60.9,-25.2,-59.3,-25.2,-57.8,-25.2,-56.2,-25.2,-54.7,-25.2,-53.1,-25.2,-51.6,-25.2,-50,-25.2,-48.5,-25.2,15,-25.2,16.5,-25.2,18,-25.2,19.6,-25.2,21.1,-25.2,22.7,-25.2,24.2,-25.2,25.8,-25.2,27.3,-25.2,28.9,-25.2,30.4,-25.2,32,-25.2,44.4,-25.2,114,-25.2,115.5,-25.2,117.1,-25.2,118.6,-25.2,120.2,-25.2,121.7,-25.2,123.3,-25.2,124.8,-25.2,126.4,-25.2,127.9,-25.2,129.5,-25.2,131,-25.2,132.5,-25.2,134.1,-25.2,135.6,-25.2,137.2,-25.2,138.7,-25.2,140.3,-25.2,141.8,-25.2,143.4,-25.2,144.9,-25.2,146.5,-25.2,148,-25.2,149.6,-25.2,151.1,-25.2,152.7,-25.2,-69.8,-23.8,-68.3,-23.8,-66.8,-23.8,-65.2,-23.8,-63.7,-23.8,-62.2,-23.8,-60.7,-23.8,-59.1,-23.8,-57.6,-23.8,-56.1,-23.8,-54.5,-23.8,-53,-23.8,-51.5,-23.8,-49.9,-23.8,-48.4,-23.8,14.3,-23.8,15.9,-23.8,17.4,-23.8,18.9,-23.8,20.4,-23.8,22,-23.8,23.5,-23.8,25,-23.8,26.6,-23.8,28.1,-23.8,29.6,-23.8,31.2,-23.8,32.7,-23.8,34.2,-23.8,44.9,-23.8,46.5,-23.8,113.8,-23.8,115.3,-23.8,116.8,-23.8,118.4,-23.8,119.9,-23.8,121.4,-23.8,123,-23.8,124.5,-23.8,126,-23.8,127.6,-23.8,129.1,-23.8,130.6,-23.8,132.1,-23.8,133.7,-23.8,135.2,-23.8,136.7,-23.8,138.3,-23.8,139.8,-23.8,141.3,-23.8,142.9,-23.8,144.4,-23.8,145.9,-23.8,147.4,-23.8,149,-23.8,150.5,-23.8,-69.5,-22.4,-67.9,-22.4,-66.4,-22.4,-64.9,-22.4,-63.4,-22.4,-61.9,-22.4,-60.4,-22.4,-58.9,-22.4,-57.3,-22.4,-55.8,-22.4,-54.3,-22.4,-52.8,-22.4,-51.3,-22.4,-49.8,-22.4,-48.3,-22.4,-46.7,-22.4,-45.2,-22.4,-43.7,-22.4,-42.2,-22.4,15.3,-22.4,16.9,-22.4,18.4,-22.4,19.9,-22.4,21.4,-22.4,22.9,-22.4,24.4,-22.4,25.9,-22.4,27.5,-22.4,29,-22.4,30.5,-22.4,32,-22.4,33.5,-22.4,35,-22.4,44.1,-22.4,45.6,-22.4,47.1,-22.4,113.8,-22.4,115.3,-22.4,116.8,-22.4,118.3,-22.4,119.8,-22.4,121.3,-22.4,122.9,-22.4,124.4,-22.4,125.9,-22.4,127.4,-22.4,128.9,-22.4,130.4,-22.4,131.9,-22.4,133.5,-22.4,135,-22.4,136.5,-22.4,138,-22.4,139.5,-22.4,141,-22.4,142.5,-22.4,144.1,-22.4,145.6,-22.4,147.1,-22.4,148.6,-22.4,-69,-21,-67.5,-21,-66,-21,-64.5,-21,-63,-21,-61.5,-21,-60,-21,-58.5,-21,-57,-21,-55.5,-21,-54,-21,-52.5,-21,-51,-21,-49.5,-21,-48,-21,-46.5,-21,-45,-21,-43.5,-21,-42,-21,13.4,-21,14.9,-21,16.4,-21,17.9,-21,19.4,-21,20.9,-21,22.4,-21,23.9,-21,25.4,-21,26.9,-21,28.4,-21,29.9,-21,31.4,-21,32.9,-21,34.4,-21,43.4,-21,44.9,-21,46.4,-21,47.9,-21,55.4,-21,116.9,-21,118.4,-21,119.9,-21,121.4,-21,122.9,-21,124.4,-21,125.9,-21,127.4,-21,128.9,-21,130.4,-21,131.9,-21,133.4,-21,134.9,-21,136.4,-21,137.9,-21,139.4,-21,140.9,-21,142.4,-21,143.9,-21,145.4,-21,146.9,-21,148.4,-21,164.9,-21,-70,-19.6,-68.5,-19.6,-67.1,-19.6,-65.6,-19.6,-64.1,-19.6,-62.6,-19.6,-61.1,-19.6,-59.6,-19.6,-58.1,-19.6,-56.7,-19.6,-55.2,-19.6,-53.7,-19.6,-52.2,-19.6,-50.7,-19.6,-49.2,-19.6,-47.7,-19.6,-46.3,-19.6,-44.8,-19.6,-43.3,-19.6,-41.8,-19.6,-40.3,-19.6,13.2,-19.6,14.7,-19.6,16.2,-19.6,17.7,-19.6,19.1,-19.6,20.6,-19.6,22.1,-19.6,23.6,-19.6,25.1,-19.6,26.6,-19.6,28.1,-19.6,29.5,-19.6,31,-19.6,32.5,-19.6,34,-19.6,44.4,-19.6,45.9,-19.6,47.4,-19.6,120.2,-19.6,121.7,-19.6,123.2,-19.6,124.7,-19.6,126.1,-19.6,127.6,-19.6,129.1,-19.6,130.6,-19.6,132.1,-19.6,133.6,-19.6,135.1,-19.6,136.5,-19.6,138,-19.6,139.5,-19.6,141,-19.6,142.5,-19.6,144,-19.6,145.5,-19.6,146.9,-19.6,-69.5,-18.2,-68,-18.2,-66.5,-18.2,-65,-18.2,-63.6,-18.2,-62.1,-18.2,-60.6,-18.2,-59.2,-18.2,-57.7,-18.2,-56.2,-18.2,-54.7,-18.2,-53.3,-18.2,-51.8,-18.2,-50.3,-18.2,-48.8,-18.2,-47.4,-18.2,-45.9,-18.2,-44.4,-18.2,-42.9,-18.2,-41.5,-18.2,-40,-18.2,13.1,-18.2,14.5,-18.2,16,-18.2,17.5,-18.2,19,-18.2,20.4,-18.2,21.9,-18.2,23.4,-18.2,24.8,-18.2,26.3,-18.2,27.8,-18.2,29.3,-18.2,30.7,-18.2,32.2,-18.2,33.7,-18.2,35.2,-18.2,44,-18.2,45.5,-18.2,47,-18.2,48.4,-18.2,122.1,-18.2,123.6,-18.2,125.1,-18.2,126.5,-18.2,128,-18.2,129.5,-18.2,131,-18.2,132.4,-18.2,133.9,-18.2,135.4,-18.2,136.9,-18.2,138.3,-18.2,139.8,-18.2,141.3,-18.2,142.7,-18.2,144.2,-18.2,145.7,-18.2,-71.8,-16.8,-70.3,-16.8,-68.9,-16.8,-67.4,-16.8,-65.9,-16.8,-64.5,-16.8,-63,-16.8,-61.5,-16.8,-60.1,-16.8,-58.6,-16.8,-57.2,-16.8,-55.7,-16.8,-54.2,-16.8,-52.8,-16.8,-51.3,-16.8,-49.8,-16.8,-48.4,-16.8,-46.9,-16.8,-45.5,-16.8,-44,-16.8,-42.5,-16.8,-41.1,-16.8,-39.6,-16.8,11.6,-16.8,13,-16.8,14.5,-16.8,16,-16.8,17.4,-16.8,18.9,-16.8,20.4,-16.8,21.8,-16.8,23.3,-16.8,24.7,-16.8,26.2,-16.8,27.7,-16.8,29.1,-16.8,30.6,-16.8,32.1,-16.8,33.5,-16.8,35,-16.8,36.4,-16.8,37.9,-16.8,45.2,-16.8,46.7,-16.8,48.1,-16.8,122.7,-16.8,124.2,-16.8,125.6,-16.8,127.1,-16.8,128.6,-16.8,130,-16.8,131.5,-16.8,133,-16.8,134.4,-16.8,135.9,-16.8,137.3,-16.8,138.8,-16.8,141.7,-16.8,143.2,-16.8,144.7,-16.8,-74,-15.4,-72.5,-15.4,-71.1,-15.4,-69.6,-15.4,-68.2,-15.4,-66.7,-15.4,-65.3,-15.4,-63.8,-15.4,-62.4,-15.4,-60.9,-15.4,-59.5,-15.4,-58,-15.4,-56.6,-15.4,-55.1,-15.4,-53.7,-15.4,-52.2,-15.4,-50.8,-15.4,-49.3,-15.4,-47.9,-15.4,-46.4,-15.4,-45,-15.4,-43.5,-15.4,-42,-15.4,-40.6,-15.4,-39.1,-15.4,13.1,-15.4,14.6,-15.4,16,-15.4,17.5,-15.4,18.9,-15.4,20.4,-15.4,21.8,-15.4,23.3,-15.4,24.8,-15.4,26.2,-15.4,27.7,-15.4,29.1,-15.4,30.6,-15.4,32,-15.4,33.5,-15.4,34.9,-15.4,36.4,-15.4,37.8,-15.4,39.3,-15.4,46.5,-15.4,48,-15.4,49.4,-15.4,124.9,-15.4,126.4,-15.4,127.9,-15.4,129.3,-15.4,130.8,-15.4,132.2,-15.4,133.7,-15.4,135.1,-15.4,142.4,-15.4,143.8,-15.4,167.1,-15.4,-76.1,-14,-74.7,-14,-73.2,-14,-71.8,-14,-70.3,-14,-68.9,-14,-67.5,-14,-66,-14,-64.6,-14,-63.1,-14,-61.7,-14,-60.2,-14,-58.8,-14,-57.4,-14,-55.9,-14,-54.5,-14,-53,-14,-51.6,-14,-50.1,-14,-48.7,-14,-47.3,-14,-45.8,-14,-44.4,-14,-42.9,-14,-41.5,-14,-40,-14,13.3,-14,14.8,-14,16.2,-14,17.7,-14,19.1,-14,20.6,-14,22,-14,23.4,-14,24.9,-14,26.3,-14,27.8,-14,29.2,-14,30.7,-14,32.1,-14,33.5,-14,35,-14,36.4,-14,37.9,-14,39.3,-14,48,-14,49.4,-14,125.9,-14,127.3,-14,130.2,-14,131.7,-14,133.1,-14,134.5,-14,141.8,-14,143.2,-14,-76.7,-12.6,-75.3,-12.6,-73.8,-12.6,-72.4,-12.6,-71,-12.6,-69.5,-12.6,-68.1,-12.6,-66.7,-12.6,-65.2,-12.6,-63.8,-12.6,-62.4,-12.6,-60.9,-12.6,-59.5,-12.6,-58.1,-12.6,-56.6,-12.6,-55.2,-12.6,-53.8,-12.6,-52.3,-12.6,-50.9,-12.6,-49.5,-12.6,-48,-12.6,-46.6,-12.6,-45.2,-12.6,-43.7,-12.6,-42.3,-12.6,-40.8,-12.6,-39.4,-12.6,13.7,-12.6,15.1,-12.6,16.5,-12.6,18,-12.6,19.4,-12.6,20.8,-12.6,22.3,-12.6,23.7,-12.6,25.1,-12.6,26.6,-12.6,28,-12.6,29.4,-12.6,30.9,-12.6,32.3,-12.6,33.7,-12.6,35.2,-12.6,36.6,-12.6,38.1,-12.6,39.5,-12.6,49.5,-12.6,129.9,-12.6,131.3,-12.6,132.7,-12.6,134.2,-12.6,135.6,-12.6,142.8,-12.6,-77.2,-11.2,-75.8,-11.2,-74.4,-11.2,-73,-11.2,-71.5,-11.2,-70.1,-11.2,-68.7,-11.2,-67.3,-11.2,-65.8,-11.2,-64.4,-11.2,-63,-11.2,-61.5,-11.2,-60.1,-11.2,-58.7,-11.2,-57.3,-11.2,-55.8,-11.2,-54.4,-11.2,-53,-11.2,-51.6,-11.2,-50.1,-11.2,-48.7,-11.2,-47.3,-11.2,-45.8,-11.2,-44.4,-11.2,-43,-11.2,-41.6,-11.2,-40.1,-11.2,-38.7,-11.2,14.1,-11.2,15.5,-11.2,17,-11.2,18.4,-11.2,19.8,-11.2,21.2,-11.2,22.7,-11.2,24.1,-11.2,25.5,-11.2,26.9,-11.2,28.4,-11.2,29.8,-11.2,31.2,-11.2,32.6,-11.2,34.1,-11.2,35.5,-11.2,36.9,-11.2,38.4,-11.2,39.8,-11.2,131.1,-11.2,132.6,-11.2,142.5,-11.2,-77.7,-9.8,-76.3,-9.8,-74.9,-9.8,-73.4,-9.8,-72,-9.8,-70.6,-9.8,-69.2,-9.8,-67.8,-9.8,-66.3,-9.8,-64.9,-9.8,-63.5,-9.8,-62.1,-9.8,-60.7,-9.8,-59.2,-9.8,-57.8,-9.8,-56.4,-9.8,-55,-9.8,-53.6,-9.8,-52.1,-9.8,-50.7,-9.8,-49.3,-9.8,-47.9,-9.8,-46.5,-9.8,-45,-9.8,-43.6,-9.8,-42.2,-9.8,-40.8,-9.8,-39.3,-9.8,-37.9,-9.8,-36.5,-9.8,14.6,-9.8,16.1,-9.8,17.5,-9.8,18.9,-9.8,20.3,-9.8,21.7,-9.8,23.2,-9.8,24.6,-9.8,26,-9.8,27.4,-9.8,28.8,-9.8,30.3,-9.8,31.7,-9.8,33.1,-9.8,34.5,-9.8,36,-9.8,37.4,-9.8,38.8,-9.8,149.6,-9.8,-78.1,-8.4,-76.7,-8.4,-75.3,-8.4,-73.9,-8.4,-72.4,-8.4,-71,-8.4,-69.6,-8.4,-68.2,-8.4,-66.8,-8.4,-65.4,-8.4,-64,-8.4,-62.5,-8.4,-61.1,-8.4,-59.7,-8.4,-58.3,-8.4,-56.9,-8.4,-55.5,-8.4,-54,-8.4,-52.6,-8.4,-51.2,-8.4,-49.8,-8.4,-48.4,-8.4,-47,-8.4,-45.6,-8.4,-44.1,-8.4,-42.7,-8.4,-41.3,-8.4,-39.9,-8.4,-38.5,-8.4,-37.1,-8.4,-35.7,-8.4,13.9,-8.4,15.3,-8.4,16.7,-8.4,18.1,-8.4,19.5,-8.4,21,-8.4,22.4,-8.4,23.8,-8.4,25.2,-8.4,26.6,-8.4,28,-8.4,29.4,-8.4,30.9,-8.4,32.3,-8.4,33.7,-8.4,35.1,-8.4,36.5,-8.4,37.9,-8.4,39.4,-8.4,117.2,-8.4,120,-8.4,121.4,-8.4,125.7,-8.4,141.2,-8.4,142.7,-8.4,146.9,-8.4,-79.9,-7,-78.4,-7,-77,-7,-75.6,-7,-74.2,-7,-72.8,-7,-71.4,-7,-70,-7,-68.6,-7,-67.2,-7,-65.7,-7,-64.3,-7,-62.9,-7,-61.5,-7,-60.1,-7,-58.7,-7,-57.3,-7,-55.9,-7,-54.5,-7,-53.1,-7,-51.6,-7,-50.2,-7,-48.8,-7,-47.4,-7,-46,-7,-44.6,-7,-43.2,-7,-41.8,-7,-40.4,-7,-38.9,-7,-37.5,-7,-36.1,-7,13.2,-7,14.7,-7,16.1,-7,17.5,-7,18.9,-7,20.3,-7,21.7,-7,23.1,-7,24.5,-7,25.9,-7,27.3,-7,28.8,-7,30.2,-7,31.6,-7,33,-7,34.4,-7,35.8,-7,37.2,-7,38.6,-7,106.3,-7,107.7,-7,109.2,-7,110.6,-7,112,-7,113.4,-7,138.8,-7,140.2,-7,141.6,-7,143,-7,144.4,-7,145.8,-7,-80.1,-5.6,-78.7,-5.6,-77.3,-5.6,-75.9,-5.6,-74.5,-5.6,-73.1,-5.6,-71.7,-5.6,-70.3,-5.6,-68.9,-5.6,-67.5,-5.6,-66.1,-5.6,-64.6,-5.6,-63.2,-5.6,-61.8,-5.6,-60.4,-5.6,-59,-5.6,-57.6,-5.6,-56.2,-5.6,-54.8,-5.6,-53.4,-5.6,-52,-5.6,-50.6,-5.6,-49.2,-5.6,-47.8,-5.6,-46.4,-5.6,-45,-5.6,-43.5,-5.6,-42.1,-5.6,-40.7,-5.6,-39.3,-5.6,-37.9,-5.6,-36.5,-5.6,12.7,-5.6,14.1,-5.6,15.5,-5.6,16.9,-5.6,18.3,-5.6,19.8,-5.6,21.2,-5.6,22.6,-5.6,24,-5.6,25.4,-5.6,26.8,-5.6,28.2,-5.6,29.6,-5.6,31,-5.6,32.4,-5.6,33.8,-5.6,35.2,-5.6,36.6,-5.6,38,-5.6,139.3,-5.6,140.7,-5.6,142.1,-5.6,143.5,-5.6,145,-5.6,146.4,-5.6,149.2,-5.6,150.6,-5.6,154.8,-5.6,-80.3,-4.2,-78.9,-4.2,-77.5,-4.2,-76.1,-4.2,-74.7,-4.2,-73.3,-4.2,-71.9,-4.2,-70.5,-4.2,-69.1,-4.2,-67.7,-4.2,-66.3,-4.2,-64.9,-4.2,-63.5,-4.2,-62.1,-4.2,-60.7,-4.2,-59.3,-4.2,-57.9,-4.2,-56.5,-4.2,-55.1,-4.2,-53.7,-4.2,-52.3,-4.2,-50.9,-4.2,-49.4,-4.2,-48,-4.2,-46.6,-4.2,-45.2,-4.2,-43.8,-4.2,-42.4,-4.2,-41,-4.2,-39.6,-4.2,-38.2,-4.2,12.3,-4.2,13.7,-4.2,15.1,-4.2,16.5,-4.2,17.9,-4.2,19.3,-4.2,20.7,-4.2,22.1,-4.2,23.5,-4.2,25,-4.2,26.4,-4.2,27.8,-4.2,29.2,-4.2,30.6,-4.2,32,-4.2,33.4,-4.2,34.8,-4.2,36.2,-4.2,37.6,-4.2,39,-4.2,103.6,-4.2,105,-4.2,121.8,-4.2,135.8,-4.2,137.3,-4.2,138.7,-4.2,140.1,-4.2,141.5,-4.2,142.9,-4.2,144.3,-4.2,152.7,-4.2,-79.1,-2.8,-77.7,-2.8,-76.3,-2.8,-74.9,-2.8,-73.5,-2.8,-72.1,-2.8,-70.7,-2.8,-69.3,-2.8,-67.9,-2.8,-66.5,-2.8,-65.1,-2.8,-63.7,-2.8,-62.3,-2.8,-60.9,-2.8,-59.5,-2.8,-58.1,-2.8,-56.7,-2.8,-55.3,-2.8,-53.8,-2.8,-52.4,-2.8,-51,-2.8,-49.6,-2.8,-48.2,-2.8,-46.8,-2.8,-45.4,-2.8,-44,-2.8,-42.6,-2.8,-41.2,-2.8,-39.8,-2.8,10.6,-2.8,12,-2.8,13.4,-2.8,14.8,-2.8,16.2,-2.8,17.6,-2.8,19,-2.8,20.4,-2.8,21.8,-2.8,23.2,-2.8,24.6,-2.8,26,-2.8,27.4,-2.8,28.8,-2.8,30.3,-2.8,31.7,-2.8,33.1,-2.8,34.5,-2.8,35.9,-2.8,37.3,-2.8,38.7,-2.8,101.7,-2.8,103.1,-2.8,104.5,-2.8,105.9,-2.8,107.3,-2.8,110.1,-2.8,111.5,-2.8,112.9,-2.8,114.4,-2.8,115.8,-2.8,121.4,-2.8,128.4,-2.8,129.8,-2.8,132.6,-2.8,134,-2.8,136.8,-2.8,138.2,-2.8,139.6,-2.8,141,-2.8,-80.6,-1.4,-79.2,-1.4,-77.8,-1.4,-76.4,-1.4,-75,-1.4,-73.6,-1.4,-72.2,-1.4,-70.8,-1.4,-69.4,-1.4,-68,-1.4,-66.6,-1.4,-65.2,-1.4,-63.8,-1.4,-62.4,-1.4,-61,-1.4,-59.6,-1.4,-58.2,-1.4,-56.8,-1.4,-55.4,-1.4,-54,-1.4,-52.6,-1.4,-51.2,-1.4,-49.8,-1.4,-48.4,-1.4,-47,-1.4,-45.6,-1.4,9.1,-1.4,10.5,-1.4,11.9,-1.4,13.3,-1.4,14.7,-1.4,16.1,-1.4,17.5,-1.4,18.9,-1.4,20.3,-1.4,21.7,-1.4,23.1,-1.4,24.5,-1.4,25.9,-1.4,27.3,-1.4,28.7,-1.4,30.1,-1.4,31.5,-1.4,32.9,-1.4,34.3,-1.4,35.7,-1.4,37.1,-1.4,38.5,-1.4,39.9,-1.4,41.3,-1.4,101.5,-1.4,102.9,-1.4,105.7,-1.4,109.9,-1.4,111.3,-1.4,112.7,-1.4,114.1,-1.4,115.5,-1.4,119.7,-1.4,121.1,-1.4,132.3,-1.4,133.7,-1.4,137.9,-1.4,-80.6,0,-79.2,0,-77.8,0,-76.4,0,-75,0,-73.6,0,-72.2,0,-70.8,0,-69.4,0,-68,0,-66.6,0,-65.2,0,-63.8,0,-62.4,0,-61,0,-59.6,0,-58.2,0,-56.8,0,-55.4,0,-54,0,-52.6,0,-49.8,0,10.4,0,11.8,0,13.2,0,14.6,0,16,0,17.4,0,18.8,0,20.2,0,21.6,0,23,0,24.4,0,25.8,0,27.2,0,28.6,0,30,0,31.4,0,32.8,0,34.2,0,35.6,0,37,0,38.4,0,39.8,0,41.2,0,100,0,101.4,0,102.8,0,109.8,0,111.2,0,112.6,0,114,0,115.4,0,116.8,0,119.6,0,130.8,0,-79.2,1.4,-77.8,1.4,-76.4,1.4,-75,1.4,-73.6,1.4,-72.2,1.4,-70.8,1.4,-69.4,1.4,-68,1.4,-66.6,1.4,-65.2,1.4,-63.8,1.4,-62.4,1.4,-61,1.4,-59.6,1.4,-58.2,1.4,-56.8,1.4,-55.4,1.4,-54,1.4,-52.6,1.4,-51.2,1.4,10.5,1.4,11.9,1.4,13.3,1.4,14.7,1.4,16.1,1.4,17.5,1.4,18.9,1.4,20.3,1.4,21.7,1.4,23.1,1.4,24.5,1.4,25.9,1.4,27.3,1.4,28.7,1.4,30.1,1.4,31.5,1.4,32.9,1.4,34.3,1.4,35.7,1.4,37.1,1.4,38.5,1.4,39.9,1.4,41.3,1.4,42.7,1.4,97.3,1.4,100.1,1.4,101.5,1.4,109.9,1.4,111.3,1.4,112.7,1.4,114.1,1.4,115.5,1.4,116.9,1.4,118.3,1.4,121.1,1.4,128.1,1.4,-77.7,2.8,-76.3,2.8,-74.9,2.8,-73.5,2.8,-72.1,2.8,-70.7,2.8,-69.3,2.8,-67.9,2.8,-66.5,2.8,-65.1,2.8,-63.7,2.8,-62.3,2.8,-60.9,2.8,-59.5,2.8,-58.1,2.8,-56.7,2.8,-55.3,2.8,-53.8,2.8,-52.4,2.8,10.6,2.8,12,2.8,13.4,2.8,14.8,2.8,16.2,2.8,17.6,2.8,19,2.8,20.4,2.8,21.8,2.8,23.2,2.8,24.6,2.8,26,2.8,27.4,2.8,28.8,2.8,30.3,2.8,31.7,2.8,33.1,2.8,34.5,2.8,35.9,2.8,37.3,2.8,38.7,2.8,40.1,2.8,41.5,2.8,42.9,2.8,44.3,2.8,45.7,2.8,97.5,2.8,98.9,2.8,101.7,2.8,103.1,2.8,111.5,2.8,112.9,2.8,114.4,2.8,115.8,2.8,117.2,2.8,128.4,2.8,-77.5,4.2,-76.1,4.2,-74.7,4.2,-73.3,4.2,-71.9,4.2,-70.5,4.2,-69.1,4.2,-67.7,4.2,-66.3,4.2,-64.9,4.2,-63.5,4.2,-62.1,4.2,-60.7,4.2,-59.3,4.2,-57.9,4.2,-56.5,4.2,-55.1,4.2,-53.7,4.2,-52.3,4.2,9.5,4.2,10.9,4.2,12.3,4.2,13.7,4.2,15.1,4.2,16.5,4.2,17.9,4.2,19.3,4.2,20.7,4.2,22.1,4.2,23.5,4.2,25,4.2,26.4,4.2,27.8,4.2,29.2,4.2,30.6,4.2,32,4.2,33.4,4.2,34.8,4.2,36.2,4.2,37.6,4.2,39,4.2,40.4,4.2,41.8,4.2,43.2,4.2,44.6,4.2,46,4.2,96.5,4.2,97.9,4.2,100.8,4.2,102.2,4.2,113.4,4.2,114.8,4.2,116.2,4.2,117.6,4.2,-77.3,5.6,-75.9,5.6,-74.5,5.6,-73.1,5.6,-71.7,5.6,-70.3,5.6,-68.9,5.6,-67.5,5.6,-66.1,5.6,-64.6,5.6,-63.2,5.6,-61.8,5.6,-60.4,5.6,-59,5.6,-57.6,5.6,-56.2,5.6,-54.8,5.6,-53.4,5.6,-9.8,5.6,-8.4,5.6,-7,5.6,-5.6,5.6,-4.2,5.6,-2.8,5.6,-1.3,5.6,5.7,5.6,7.1,5.6,8.5,5.6,9.9,5.6,11.3,5.6,12.7,5.6,14.1,5.6,15.5,5.6,16.9,5.6,18.3,5.6,19.8,5.6,21.2,5.6,22.6,5.6,24,5.6,25.4,5.6,26.8,5.6,28.2,5.6,29.6,5.6,31,5.6,32.4,5.6,33.8,5.6,35.2,5.6,36.6,5.6,38,5.6,39.4,5.6,40.9,5.6,42.3,5.6,43.7,5.6,45.1,5.6,46.5,5.6,47.9,5.6,101.3,5.6,102.7,5.6,116.8,5.6,118.2,5.6,-77,7,-75.6,7,-74.2,7,-72.8,7,-71.4,7,-70,7,-68.6,7,-67.2,7,-65.7,7,-64.3,7,-62.9,7,-61.5,7,-60.1,7,-10.7,7,-9.3,7,-7.9,7,-6.5,7,-5.1,7,-3.7,7,-2.3,7,-.9,7,.5,7,2,7,3.4,7,4.8,7,6.2,7,7.6,7,9,7,10.4,7,11.8,7,13.2,7,14.7,7,16.1,7,17.5,7,18.9,7,20.3,7,21.7,7,23.1,7,24.5,7,25.9,7,27.3,7,28.8,7,30.2,7,31.6,7,33,7,34.4,7,35.8,7,37.2,7,38.6,7,40,7,41.5,7,42.9,7,44.3,7,45.7,7,47.1,7,48.5,7,79.5,7,80.9,7,100.7,7,124.7,7,126.1,7,-82.4,8.4,-80.9,8.4,-78.1,8.4,-76.7,8.4,-75.3,8.4,-73.9,8.4,-72.4,8.4,-71,8.4,-69.6,8.4,-68.2,8.4,-66.8,8.4,-65.4,8.4,-64,8.4,-62.5,8.4,-61.1,8.4,-59.7,8.4,-13,8.4,-11.6,8.4,-10.2,8.4,-8.8,8.4,-7.3,8.4,-5.9,8.4,-4.5,8.4,-3.1,8.4,-1.7,8.4,-.3,8.4,1.1,8.4,2.6,8.4,4,8.4,5.4,8.4,6.8,8.4,8.2,8.4,9.6,8.4,11,8.4,12.5,8.4,13.9,8.4,15.3,8.4,16.7,8.4,18.1,8.4,19.5,8.4,21,8.4,22.4,8.4,23.8,8.4,25.2,8.4,26.6,8.4,28,8.4,29.4,8.4,30.9,8.4,32.3,8.4,33.7,8.4,35.1,8.4,36.5,8.4,37.9,8.4,39.4,8.4,40.8,8.4,42.2,8.4,43.6,8.4,45,8.4,46.4,8.4,47.8,8.4,49.3,8.4,77.6,8.4,80.4,8.4,98.8,8.4,122.8,8.4,124.3,8.4,125.7,8.4,-84.8,9.8,-83.4,9.8,-74.9,9.8,-73.4,9.8,-70.6,9.8,-69.2,9.8,-67.8,9.8,-66.3,9.8,-64.9,9.8,-63.5,9.8,-62.1,9.8,-12.4,9.8,-10.9,9.8,-9.5,9.8,-8.1,9.8,-6.7,9.8,-5.3,9.8,-3.8,9.8,-2.4,9.8,-1,9.8,.4,9.8,1.9,9.8,3.3,9.8,4.7,9.8,6.1,9.8,7.5,9.8,9,9.8,10.4,9.8,11.8,9.8,13.2,9.8,14.6,9.8,16.1,9.8,17.5,9.8,18.9,9.8,20.3,9.8,21.7,9.8,23.2,9.8,24.6,9.8,26,9.8,27.4,9.8,28.8,9.8,30.3,9.8,31.7,9.8,33.1,9.8,34.5,9.8,36,9.8,37.4,9.8,38.8,9.8,40.2,9.8,41.6,9.8,43.1,9.8,44.5,9.8,45.9,9.8,47.3,9.8,48.7,9.8,50.2,9.8,77.2,9.8,78.6,9.8,80,9.8,98.5,9.8,105.6,9.8,118.4,9.8,122.6,9.8,125.5,9.8,-85.8,11.2,-84.4,11.2,-74.4,11.2,-73,11.2,-71.5,11.2,-70.1,11.2,-68.7,11.2,-64.4,11.2,-14.4,11.2,-13,11.2,-11.6,11.2,-10.2,11.2,-8.7,11.2,-7.3,11.2,-5.9,11.2,-4.5,11.2,-3,11.2,-1.6,11.2,-.2,11.2,1.3,11.2,2.7,11.2,4.1,11.2,5.5,11.2,7,11.2,8.4,11.2,9.8,11.2,11.2,11.2,12.7,11.2,14.1,11.2,15.5,11.2,17,11.2,18.4,11.2,19.8,11.2,21.2,11.2,22.7,11.2,24.1,11.2,25.5,11.2,26.9,11.2,28.4,11.2,29.8,11.2,31.2,11.2,32.6,11.2,34.1,11.2,35.5,11.2,36.9,11.2,38.4,11.2,39.8,11.2,41.2,11.2,42.6,11.2,46.9,11.2,48.3,11.2,49.8,11.2,76.9,11.2,78.3,11.2,79.7,11.2,104,11.2,105.4,11.2,106.9,11.2,122.6,11.2,-86.8,12.6,-85.3,12.6,-16.5,12.6,-15,12.6,-13.6,12.6,-12.2,12.6,-10.7,12.6,-9.3,12.6,-7.9,12.6,-6.4,12.6,-5,12.6,-3.6,12.6,-2.1,12.6,-.7,12.6,.8,12.6,2.2,12.6,3.6,12.6,5.1,12.6,6.5,12.6,7.9,12.6,9.4,12.6,10.8,12.6,12.2,12.6,13.7,12.6,15.1,12.6,16.5,12.6,18,12.6,19.4,12.6,20.8,12.6,22.3,12.6,23.7,12.6,25.1,12.6,26.6,12.6,28,12.6,29.4,12.6,30.9,12.6,32.3,12.6,33.7,12.6,35.2,12.6,36.6,12.6,38.1,12.6,39.5,12.6,40.9,12.6,42.4,12.6,75.3,12.6,76.8,12.6,78.2,12.6,79.7,12.6,102.6,12.6,104,12.6,105.5,12.6,106.9,12.6,108.3,12.6,124.1,12.6,-89.1,14,-87.7,14,-86.2,14,-84.8,14,-15.5,14,-14.1,14,-12.6,14,-11.2,14,-9.7,14,-8.3,14,-6.9,14,-5.4,14,-4,14,-2.5,14,-1.1,14,.4,14,1.8,14,3.2,14,4.7,14,6.1,14,7.6,14,9,14,10.5,14,11.9,14,13.3,14,14.8,14,16.2,14,17.7,14,19.1,14,20.6,14,22,14,23.4,14,24.9,14,26.3,14,27.8,14,29.2,14,30.7,14,32.1,14,33.5,14,35,14,36.4,14,37.9,14,39.3,14,40.8,14,43.6,14,45.1,14,46.5,14,75.4,14,76.8,14,78.3,14,79.7,14,98.5,14,99.9,14,101.4,14,102.8,14,104.2,14,105.7,14,107.1,14,108.6,14,123,14,-92.9,15.4,-91.4,15.4,-90,15.4,-88.5,15.4,-87.1,15.4,-85.6,15.4,-84.2,15.4,-15.9,15.4,-14.5,15.4,-13,15.4,-11.6,15.4,-10.1,15.4,-8.6,15.4,-7.2,15.4,-5.7,15.4,-4.3,15.4,-2.8,15.4,-1.4,15.4,.1,15.4,1.5,15.4,3,15.4,4.4,15.4,5.9,15.4,7.3,15.4,8.8,15.4,10.2,15.4,11.7,15.4,13.1,15.4,14.6,15.4,16,15.4,17.5,15.4,18.9,15.4,20.4,15.4,21.8,15.4,23.3,15.4,24.8,15.4,26.2,15.4,27.7,15.4,29.1,15.4,30.6,15.4,32,15.4,33.5,15.4,34.9,15.4,36.4,15.4,37.8,15.4,39.3,15.4,43.6,15.4,45.1,15.4,46.5,15.4,48,15.4,49.4,15.4,50.9,15.4,74.1,15.4,75.6,15.4,77,15.4,78.5,15.4,98.8,15.4,100.3,15.4,101.7,15.4,103.2,15.4,104.6,15.4,106.1,15.4,107.5,15.4,120.6,15.4,-99.6,16.8,-98.1,16.8,-96.6,16.8,-95.2,16.8,-93.7,16.8,-92.3,16.8,-90.8,16.8,-89.3,16.8,-16.2,16.8,-14.7,16.8,-13.3,16.8,-11.8,16.8,-10.4,16.8,-8.9,16.8,-7.4,16.8,-6,16.8,-4.5,16.8,-3,16.8,-1.6,16.8,-.1,16.8,1.3,16.8,2.8,16.8,4.3,16.8,5.7,16.8,7.2,16.8,8.7,16.8,10.1,16.8,11.6,16.8,13,16.8,14.5,16.8,16,16.8,17.4,16.8,18.9,16.8,20.4,16.8,21.8,16.8,23.3,16.8,24.7,16.8,26.2,16.8,27.7,16.8,29.1,16.8,30.6,16.8,32.1,16.8,33.5,16.8,35,16.8,36.4,16.8,37.9,16.8,43.7,16.8,45.2,16.8,46.7,16.8,48.1,16.8,49.6,16.8,51.1,16.8,52.5,16.8,74.5,16.8,75.9,16.8,77.4,16.8,78.8,16.8,80.3,16.8,81.8,16.8,94.9,16.8,96.4,16.8,97.9,16.8,99.3,16.8,100.8,16.8,102.2,16.8,103.7,16.8,105.2,16.8,106.6,16.8,121.3,16.8,-101.9,18.2,-100.4,18.2,-98.9,18.2,-97.5,18.2,-96,18.2,-94.5,18.2,-93.1,18.2,-91.6,18.2,-90.1,18.2,-88.6,18.2,-76.8,18.2,-66.5,18.2,-16.4,18.2,-14.9,18.2,-13.5,18.2,-12,18.2,-10.5,18.2,-9,18.2,-7.6,18.2,-6.1,18.2,-4.6,18.2,-3.2,18.2,-1.7,18.2,-.2,18.2,1.3,18.2,2.7,18.2,4.2,18.2,5.7,18.2,7.2,18.2,8.6,18.2,10.1,18.2,11.6,18.2,13.1,18.2,14.5,18.2,16,18.2,17.5,18.2,19,18.2,20.4,18.2,21.9,18.2,23.4,18.2,24.8,18.2,26.3,18.2,27.8,18.2,29.3,18.2,30.7,18.2,32.2,18.2,33.7,18.2,35.2,18.2,36.6,18.2,38.1,18.2,42.5,18.2,44,18.2,45.5,18.2,47,18.2,48.4,18.2,49.9,18.2,51.4,18.2,52.8,18.2,54.3,18.2,55.8,18.2,73.5,18.2,75,18.2,76.4,18.2,77.9,18.2,79.4,18.2,80.8,18.2,82.3,18.2,95.6,18.2,97.1,18.2,98.5,18.2,100,18.2,101.5,18.2,103,18.2,104.4,18.2,105.9,18.2,120.6,18.2,122.1,18.2,-156.2,19.6,-104.2,19.6,-102.7,19.6,-101.2,19.6,-99.8,19.6,-98.3,19.6,-96.8,19.6,-90.8,19.6,-89.3,19.6,-87.9,19.6,-73,19.6,-71.5,19.6,-70,19.6,-15,19.6,-13.6,19.6,-12.1,19.6,-10.6,19.6,-9.1,19.6,-7.6,19.6,-6.1,19.6,-4.6,19.6,-3.2,19.6,-1.7,19.6,-.2,19.6,1.3,19.6,2.8,19.6,4.3,19.6,5.8,19.6,7.2,19.6,8.7,19.6,10.2,19.6,11.7,19.6,13.2,19.6,14.7,19.6,16.2,19.6,17.7,19.6,19.1,19.6,20.6,19.6,22.1,19.6,23.6,19.6,25.1,19.6,26.6,19.6,28.1,19.6,29.5,19.6,31,19.6,32.5,19.6,34,19.6,35.5,19.6,37,19.6,41.4,19.6,42.9,19.6,44.4,19.6,45.9,19.6,47.4,19.6,48.9,19.6,50.3,19.6,51.8,19.6,53.3,19.6,54.8,19.6,56.3,19.6,74.1,19.6,75.6,19.6,77.1,19.6,78.6,19.6,80.1,19.6,81.6,19.6,83,19.6,84.5,19.6,93.4,19.6,94.9,19.6,96.4,19.6,97.9,19.6,99.4,19.6,100.9,19.6,102.4,19.6,103.8,19.6,105.3,19.6,108.3,19.6,109.8,19.6,-105,21,-103.5,21,-102,21,-100.5,21,-99,21,-97.5,21,-90,21,-88.5,21,-76.5,21,-75,21,-16.5,21,-15,21,-13.5,21,-12,21,-10.5,21,-9,21,-7.5,21,-6,21,-4.5,21,-3,21,-1.5,21,0,21,1.5,21,3,21,4.5,21,6,21,7.5,21,8.9,21,10.4,21,11.9,21,13.4,21,14.9,21,16.4,21,17.9,21,19.4,21,20.9,21,22.4,21,23.9,21,25.4,21,26.9,21,28.4,21,29.9,21,31.4,21,32.9,21,34.4,21,35.9,21,40.4,21,41.9,21,43.4,21,44.9,21,46.4,21,47.9,21,49.4,21,50.9,21,52.4,21,53.9,21,55.4,21,56.9,21,58.4,21,73.4,21,74.9,21,76.4,21,77.9,21,79.4,21,80.9,21,82.4,21,83.9,21,85.4,21,92.9,21,94.4,21,95.9,21,97.4,21,98.9,21,100.4,21,101.9,21,103.4,21,104.9,21,106.4,21,-105.8,22.4,-104.3,22.4,-102.8,22.4,-101.3,22.4,-99.7,22.4,-98.2,22.4,-84.6,22.4,-81.6,22.4,-80.1,22.4,-78.5,22.4,-16.5,22.4,-14.9,22.4,-13.4,22.4,-11.9,22.4,-10.4,22.4,-8.9,22.4,-7.4,22.4,-5.9,22.4,-4.3,22.4,-2.8,22.4,-1.3,22.4,.2,22.4,1.7,22.4,3.2,22.4,4.7,22.4,6.3,22.4,7.8,22.4,9.3,22.4,10.8,22.4,12.3,22.4,13.8,22.4,15.3,22.4,16.9,22.4,18.4,22.4,19.9,22.4,21.4,22.4,22.9,22.4,24.4,22.4,25.9,22.4,27.5,22.4,29,22.4,30.5,22.4,32,22.4,33.5,22.4,35,22.4,39.6,22.4,41.1,22.4,42.6,22.4,44.1,22.4,45.6,22.4,47.1,22.4,48.7,22.4,50.2,22.4,51.7,22.4,53.2,22.4,54.7,22.4,56.2,22.4,57.7,22.4,59.3,22.4,69.9,22.4,71.4,22.4,72.9,22.4,74.4,22.4,75.9,22.4,77.4,22.4,78.9,22.4,80.5,22.4,82,22.4,83.5,22.4,85,22.4,86.5,22.4,88,22.4,89.5,22.4,92.6,22.4,94.1,22.4,95.6,22.4,97.1,22.4,98.6,22.4,100.1,22.4,101.7,22.4,103.2,22.4,104.7,22.4,106.2,22.4,107.7,22.4,109.2,22.4,110.7,22.4,112.3,22.4,113.8,22.4,-109.6,23.8,-106.6,23.8,-105,23.8,-103.5,23.8,-102,23.8,-100.4,23.8,-98.9,23.8,-14.7,23.8,-13.2,23.8,-11.7,23.8,-10.2,23.8,-8.6,23.8,-7.1,23.8,-5.6,23.8,-4,23.8,-2.5,23.8,-1,23.8,.6,23.8,2.1,23.8,3.6,23.8,5.1,23.8,6.7,23.8,8.2,23.8,9.7,23.8,11.3,23.8,12.8,23.8,14.3,23.8,15.9,23.8,17.4,23.8,18.9,23.8,20.4,23.8,22,23.8,23.5,23.8,25,23.8,26.6,23.8,28.1,23.8,29.6,23.8,31.2,23.8,32.7,23.8,34.2,23.8,38.8,23.8,40.3,23.8,41.9,23.8,43.4,23.8,44.9,23.8,46.5,23.8,48,23.8,49.5,23.8,51,23.8,52.6,23.8,54.1,23.8,55.6,23.8,57.2,23.8,58.7,23.8,69.4,23.8,70.9,23.8,72.5,23.8,74,23.8,75.5,23.8,77.1,23.8,78.6,23.8,80.1,23.8,81.7,23.8,83.2,23.8,84.7,23.8,86.2,23.8,87.8,23.8,89.3,23.8,90.8,23.8,92.4,23.8,93.9,23.8,95.4,23.8,97,23.8,98.5,23.8,100,23.8,101.5,23.8,103.1,23.8,104.6,23.8,106.1,23.8,107.7,23.8,109.2,23.8,110.7,23.8,112.3,23.8,113.8,23.8,115.3,23.8,-111.9,25.2,-107.3,25.2,-105.7,25.2,-104.2,25.2,-102.6,25.2,-101.1,25.2,-99.5,25.2,-98,25.2,-14.4,25.2,-12.9,25.2,-11.3,25.2,-9.8,25.2,-8.3,25.2,-6.7,25.2,-5.2,25.2,-3.6,25.2,-2.1,25.2,-.5,25.2,1,25.2,2.6,25.2,4.1,25.2,5.7,25.2,7.2,25.2,8.8,25.2,10.3,25.2,11.9,25.2,13.4,25.2,15,25.2,16.5,25.2,18,25.2,19.6,25.2,21.1,25.2,22.7,25.2,24.2,25.2,25.8,25.2,27.3,25.2,28.9,25.2,30.4,25.2,32,25.2,33.5,25.2,38.2,25.2,39.7,25.2,41.3,25.2,42.8,25.2,44.4,25.2,45.9,25.2,47.4,25.2,49,25.2,50.5,25.2,55.2,25.2,67.6,25.2,69.1,25.2,70.7,25.2,72.2,25.2,73.8,25.2,75.3,25.2,76.8,25.2,78.4,25.2,79.9,25.2,81.5,25.2,83,25.2,84.6,25.2,86.1,25.2,87.7,25.2,89.2,25.2,90.8,25.2,92.3,25.2,93.9,25.2,95.4,25.2,97,25.2,98.5,25.2,100.1,25.2,101.6,25.2,103.1,25.2,104.7,25.2,106.2,25.2,107.8,25.2,109.3,25.2,110.9,25.2,112.4,25.2,114,25.2,115.5,25.2,117.1,25.2,121.7,25.2,-112.7,26.6,-109.5,26.6,-108,26.6,-106.4,26.6,-104.8,26.6,-103.3,26.6,-101.7,26.6,-100.1,26.6,-98.6,26.6,-81.4,26.6,-14,26.6,-12.5,26.6,-10.9,26.6,-9.3,26.6,-7.8,26.6,-6.2,26.6,-4.6,26.6,-3.1,26.6,-1.5,26.6,.1,26.6,1.6,26.6,3.2,26.6,4.8,26.6,6.3,26.6,7.9,26.6,9.5,26.6,11,26.6,12.6,26.6,14.1,26.6,15.7,26.6,17.3,26.6,18.8,26.6,20.4,26.6,22,26.6,23.5,26.6,25.1,26.6,26.7,26.6,28.2,26.6,29.8,26.6,31.4,26.6,32.9,26.6,36.1,26.6,37.6,26.6,39.2,26.6,40.8,26.6,42.3,26.6,43.9,26.6,45.5,26.6,47,26.6,48.6,26.6,58,26.6,59.6,26.6,61.1,26.6,62.7,26.6,64.3,26.6,65.8,26.6,67.4,26.6,69,26.6,70.5,26.6,72.1,26.6,73.6,26.6,75.2,26.6,76.8,26.6,78.3,26.6,79.9,26.6,81.5,26.6,83,26.6,84.6,26.6,86.2,26.6,87.7,26.6,89.3,26.6,90.9,26.6,92.4,26.6,94,26.6,95.6,26.6,97.1,26.6,98.7,26.6,100.3,26.6,101.8,26.6,103.4,26.6,105,26.6,106.5,26.6,108.1,26.6,109.7,26.6,111.2,26.6,112.8,26.6,114.4,26.6,115.9,26.6,117.5,26.6,119.1,26.6,-113.4,28,-110.2,28,-108.6,28,-107.1,28,-105.5,28,-103.9,28,-102.3,28,-100.7,28,-99.1,28,-97.5,28,-81.7,28,-11.9,28,-10.3,28,-8.8,28,-7.2,28,-5.6,28,-4,28,-2.4,28,-.8,28,.8,28,2.3,28,3.9,28,5.5,28,7.1,28,8.7,28,10.3,28,11.9,28,13.4,28,15,28,16.6,28,18.2,28,19.8,28,21.4,28,23,28,24.5,28,26.1,28,27.7,28,29.3,28,30.9,28,32.5,28,35.6,28,37.2,28,38.8,28,40.4,28,42,28,43.6,28,45.2,28,46.7,28,48.3,28,53.1,28,54.7,28,56.3,28,57.8,28,59.4,28,61,28,62.6,28,64.2,28,65.8,28,67.4,28,68.9,28,70.5,28,72.1,28,73.7,28,75.3,28,76.9,28,78.5,28,80,28,81.6,28,83.2,28,84.8,28,86.4,28,88,28,89.6,28,91.1,28,92.7,28,94.3,28,95.9,28,97.5,28,99.1,28,100.7,28,102.2,28,103.8,28,105.4,28,107,28,108.6,28,110.2,28,111.8,28,113.3,28,114.9,28,116.5,28,118.1,28,119.7,28,-114.1,29.4,-112.5,29.4,-110.9,29.4,-109.3,29.4,-107.7,29.4,-106.1,29.4,-104.5,29.4,-102.9,29.4,-101.3,29.4,-99.7,29.4,-98,29.4,-96.4,29.4,-82,29.4,-9.7,29.4,-8.1,29.4,-6.4,29.4,-4.8,29.4,-3.2,29.4,-1.6,29.4,0,29.4,1.6,29.4,3.2,29.4,4.8,29.4,6.4,29.4,8,29.4,9.6,29.4,11.2,29.4,12.8,29.4,14.4,29.4,16,29.4,17.7,29.4,19.3,29.4,20.9,29.4,22.5,29.4,24.1,29.4,25.7,29.4,27.3,29.4,28.9,29.4,30.5,29.4,32.1,29.4,33.7,29.4,35.3,29.4,36.9,29.4,38.5,29.4,40.2,29.4,41.8,29.4,43.4,29.4,45,29.4,46.6,29.4,51.4,29.4,53,29.4,54.6,29.4,56.2,29.4,57.8,29.4,59.4,29.4,61,29.4,62.6,29.4,64.3,29.4,65.9,29.4,67.5,29.4,69.1,29.4,70.7,29.4,72.3,29.4,73.9,29.4,75.5,29.4,77.1,29.4,78.7,29.4,80.3,29.4,81.9,29.4,83.5,29.4,85.1,29.4,86.8,29.4,88.4,29.4,90,29.4,91.6,29.4,93.2,29.4,94.8,29.4,96.4,29.4,98,29.4,99.6,29.4,101.2,29.4,102.8,29.4,104.4,29.4,106,29.4,107.6,29.4,109.3,29.4,110.9,29.4,112.5,29.4,114.1,29.4,115.7,29.4,117.3,29.4,118.9,29.4,120.5,29.4,-113.2,30.8,-111.5,30.8,-109.9,30.8,-108.3,30.8,-106.7,30.8,-105,30.8,-103.4,30.8,-101.8,30.8,-100.1,30.8,-98.5,30.8,-96.9,30.8,-95.2,30.8,-93.6,30.8,-92,30.8,-90.4,30.8,-88.7,30.8,-87.1,30.8,-85.5,30.8,-83.8,30.8,-82.2,30.8,-8.9,30.8,-7.2,30.8,-5.6,30.8,-4,30.8,-2.3,30.8,-.7,30.8,.9,30.8,2.5,30.8,4.2,30.8,5.8,30.8,7.4,30.8,9.1,30.8,10.7,30.8,12.3,30.8,14,30.8,15.6,30.8,17.2,30.8,20.5,30.8,22.1,30.8,23.7,30.8,25.4,30.8,27,30.8,28.6,30.8,30.3,30.8,31.9,30.8,33.5,30.8,35.1,30.8,36.8,30.8,38.4,30.8,40,30.8,41.7,30.8,43.3,30.8,44.9,30.8,46.6,30.8,48.2,30.8,49.8,30.8,51.4,30.8,53.1,30.8,54.7,30.8,56.3,30.8,58,30.8,59.6,30.8,61.2,30.8,62.9,30.8,64.5,30.8,66.1,30.8,67.7,30.8,69.4,30.8,71,30.8,72.6,30.8,74.3,30.8,75.9,30.8,77.5,30.8,79.2,30.8,80.8,30.8,82.4,30.8,84,30.8,85.7,30.8,87.3,30.8,88.9,30.8,90.6,30.8,92.2,30.8,93.8,30.8,95.4,30.8,97.1,30.8,98.7,30.8,100.3,30.8,102,30.8,103.6,30.8,105.2,30.8,106.9,30.8,108.5,30.8,110.1,30.8,111.7,30.8,113.4,30.8,115,30.8,116.6,30.8,118.3,30.8,119.9,30.8,-115.5,32.2,-113.8,32.2,-112.2,32.2,-110.5,32.2,-108.9,32.2,-107.2,32.2,-105.5,32.2,-103.9,32.2,-102.2,32.2,-100.6,32.2,-98.9,32.2,-97.3,32.2,-95.6,32.2,-94,32.2,-92.3,32.2,-90.7,32.2,-89,32.2,-87.3,32.2,-85.7,32.2,-84,32.2,-82.4,32.2,-9.6,32.2,-7.9,32.2,-6.3,32.2,-4.6,32.2,-3,32.2,-1.3,32.2,.3,32.2,2,32.2,3.6,32.2,5.3,32.2,7,32.2,8.6,32.2,10.3,32.2,11.9,32.2,13.6,32.2,20.2,32.2,21.8,32.2,23.5,32.2,35.1,32.2,36.7,32.2,38.4,32.2,40,32.2,41.7,32.2,43.4,32.2,45,32.2,46.7,32.2,48.3,32.2,50,32.2,51.6,32.2,53.3,32.2,54.9,32.2,56.6,32.2,58.2,32.2,59.9,32.2,61.6,32.2,63.2,32.2,64.9,32.2,66.5,32.2,68.2,32.2,69.8,32.2,71.5,32.2,73.1,32.2,74.8,32.2,76.4,32.2,78.1,32.2,79.8,32.2,81.4,32.2,83.1,32.2,84.7,32.2,86.4,32.2,88,32.2,89.7,32.2,91.3,32.2,93,32.2,94.6,32.2,96.3,32.2,98,32.2,99.6,32.2,101.3,32.2,102.9,32.2,104.6,32.2,106.2,32.2,107.9,32.2,109.5,32.2,111.2,32.2,112.8,32.2,114.5,32.2,116.1,32.2,117.8,32.2,119.5,32.2,121.1,32.2,131,32.2,-117.8,33.6,-116.1,33.6,-114.4,33.6,-112.8,33.6,-111.1,33.6,-109.4,33.6,-107.7,33.6,-106,33.6,-104.4,33.6,-102.7,33.6,-101,33.6,-99.3,33.6,-97.6,33.6,-96,33.6,-94.3,33.6,-92.6,33.6,-90.9,33.6,-89.2,33.6,-87.6,33.6,-85.9,33.6,-84.2,33.6,-82.5,33.6,-80.8,33.6,-79.2,33.6,-6.9,33.6,-5.2,33.6,-3.5,33.6,-1.8,33.6,-.2,33.6,1.5,33.6,3.2,33.6,4.9,33.6,6.6,33.6,8.3,33.6,9.9,33.6,35.1,33.6,36.8,33.6,38.5,33.6,40.2,33.6,41.9,33.6,43.6,33.6,45.2,33.6,46.9,33.6,48.6,33.6,50.3,33.6,52,33.6,53.6,33.6,55.3,33.6,57,33.6,58.7,33.6,60.4,33.6,62,33.6,63.7,33.6,65.4,33.6,67.1,33.6,68.8,33.6,70.4,33.6,72.1,33.6,73.8,33.6,75.5,33.6,77.2,33.6,78.8,33.6,80.5,33.6,82.2,33.6,83.9,33.6,85.6,33.6,87.3,33.6,88.9,33.6,90.6,33.6,92.3,33.6,94,33.6,95.7,33.6,97.3,33.6,99,33.6,100.7,33.6,102.4,33.6,104.1,33.6,105.7,33.6,107.4,33.6,109.1,33.6,110.8,33.6,112.5,33.6,114.1,33.6,115.8,33.6,117.5,33.6,119.2,33.6,131,33.6,132.6,33.6,134.3,33.6,-120.2,35,-118.5,35,-116.8,35,-115.1,35,-113.3,35,-111.6,35,-109.9,35,-108.2,35,-106.5,35,-104.8,35,-103.1,35,-101.4,35,-99.7,35,-98,35,-96.3,35,-94.5,35,-92.8,35,-91.1,35,-89.4,35,-87.7,35,-86,35,-84.3,35,-82.6,35,-80.9,35,-79.2,35,-77.5,35,-5.7,35,-4,35,-2.3,35,-.5,35,1.2,35,2.9,35,4.6,35,6.3,35,8,35,9.7,35,37.1,35,38.8,35,40.5,35,42.2,35,43.9,35,45.6,35,47.3,35,49,35,50.7,35,52.4,35,54.1,35,55.9,35,57.6,35,59.3,35,61,35,62.7,35,64.4,35,66.1,35,67.8,35,69.5,35,71.2,35,72.9,35,74.7,35,76.4,35,78.1,35,79.8,35,81.5,35,83.2,35,84.9,35,86.6,35,88.3,35,90,35,91.7,35,93.5,35,95.2,35,96.9,35,98.6,35,100.3,35,102,35,103.7,35,105.4,35,107.1,35,108.8,35,110.5,35,112.3,35,114,35,115.7,35,117.4,35,119.1,35,132.8,35,134.5,35,136.2,35,137.9,35,-120.9,36.4,-119.1,36.4,-117.4,36.4,-115.6,36.4,-113.9,36.4,-112.2,36.4,-110.4,36.4,-108.7,36.4,-106.9,36.4,-105.2,36.4,-103.5,36.4,-101.7,36.4,-100,36.4,-98.3,36.4,-96.5,36.4,-94.8,36.4,-93,36.4,-91.3,36.4,-89.6,36.4,-87.8,36.4,-86.1,36.4,-84.3,36.4,-82.6,36.4,-80.9,36.4,-79.1,36.4,-77.4,36.4,-6.1,36.4,.9,36.4,2.6,36.4,4.4,36.4,6.1,36.4,7.9,36.4,9.6,36.4,32.2,36.4,33.9,36.4,37.4,36.4,39.2,36.4,40.9,36.4,42.6,36.4,44.4,36.4,46.1,36.4,47.9,36.4,49.6,36.4,51.3,36.4,53.1,36.4,54.8,36.4,56.6,36.4,58.3,36.4,60,36.4,61.8,36.4,63.5,36.4,65.2,36.4,67,36.4,68.7,36.4,70.5,36.4,72.2,36.4,73.9,36.4,75.7,36.4,77.4,36.4,79.2,36.4,80.9,36.4,82.6,36.4,84.4,36.4,86.1,36.4,87.9,36.4,89.6,36.4,91.3,36.4,93.1,36.4,94.8,36.4,96.6,36.4,98.3,36.4,100,36.4,101.8,36.4,103.5,36.4,105.3,36.4,107,36.4,108.7,36.4,110.5,36.4,112.2,36.4,114,36.4,115.7,36.4,117.4,36.4,119.2,36.4,127.9,36.4,136.6,36.4,138.3,36.4,140,36.4,-121.5,37.8,-119.8,37.8,-118,37.8,-116.2,37.8,-114.4,37.8,-112.7,37.8,-110.9,37.8,-109.1,37.8,-107.4,37.8,-105.6,37.8,-103.8,37.8,-102,37.8,-100.3,37.8,-98.5,37.8,-96.7,37.8,-95,37.8,-93.2,37.8,-91.4,37.8,-89.6,37.8,-87.9,37.8,-86.1,37.8,-84.3,37.8,-82.6,37.8,-80.8,37.8,-79,37.8,-77.2,37.8,-8.1,37.8,-6.4,37.8,-4.6,37.8,-2.8,37.8,13.1,37.8,14.9,37.8,22,37.8,27.3,37.8,29.1,37.8,30.8,37.8,32.6,37.8,34.4,37.8,36.2,37.8,37.9,37.8,39.7,37.8,41.5,37.8,43.2,37.8,45,37.8,46.8,37.8,48.6,37.8,53.9,37.8,55.6,37.8,57.4,37.8,59.2,37.8,61,37.8,62.7,37.8,64.5,37.8,66.3,37.8,68.1,37.8,69.8,37.8,71.6,37.8,73.4,37.8,75.1,37.8,76.9,37.8,78.7,37.8,80.5,37.8,82.2,37.8,84,37.8,85.8,37.8,87.5,37.8,89.3,37.8,91.1,37.8,92.9,37.8,94.6,37.8,96.4,37.8,98.2,37.8,99.9,37.8,101.7,37.8,103.5,37.8,105.3,37.8,107,37.8,108.8,37.8,110.6,37.8,112.3,37.8,114.1,37.8,115.9,37.8,117.7,37.8,121.2,37.8,126.5,37.8,128.3,37.8,138.9,37.8,-122.2,39.2,-120.4,39.2,-118.6,39.2,-116.8,39.2,-115,39.2,-113.2,39.2,-111.3,39.2,-109.5,39.2,-107.7,39.2,-105.9,39.2,-104.1,39.2,-102.3,39.2,-100.5,39.2,-98.7,39.2,-96.9,39.2,-95.1,39.2,-93.3,39.2,-91.5,39.2,-89.7,39.2,-87.9,39.2,-86.1,39.2,-84.3,39.2,-82.4,39.2,-80.6,39.2,-78.8,39.2,-77,39.2,-8.4,39.2,-6.6,39.2,-4.8,39.2,-3,39.2,-1.1,39.2,20.5,39.2,22.3,39.2,26,39.2,27.8,39.2,29.6,39.2,31.4,39.2,33.2,39.2,35,39.2,36.8,39.2,38.6,39.2,40.4,39.2,42.2,39.2,44,39.2,45.8,39.2,47.6,39.2,54.9,39.2,56.7,39.2,58.5,39.2,60.3,39.2,62.1,39.2,63.9,39.2,65.7,39.2,67.5,39.2,69.3,39.2,71.1,39.2,72.9,39.2,74.7,39.2,76.5,39.2,78.3,39.2,80.1,39.2,82,39.2,83.8,39.2,85.6,39.2,87.4,39.2,89.2,39.2,91,39.2,92.8,39.2,94.6,39.2,96.4,39.2,98.2,39.2,100,39.2,101.8,39.2,103.6,39.2,105.4,39.2,107.2,39.2,109.1,39.2,110.9,39.2,112.7,39.2,114.5,39.2,116.3,39.2,121.7,39.2,125.3,39.2,127.1,39.2,139.8,39.2,-122.8,40.6,-121,40.6,-119.2,40.6,-117.3,40.6,-115.5,40.6,-113.6,40.6,-111.8,40.6,-109.9,40.6,-108.1,40.6,-106.2,40.6,-104.4,40.6,-102.6,40.6,-100.7,40.6,-98.9,40.6,-97,40.6,-95.2,40.6,-93.3,40.6,-91.5,40.6,-89.7,40.6,-87.8,40.6,-86,40.6,-84.1,40.6,-82.3,40.6,-80.4,40.6,-78.6,40.6,-76.7,40.6,-74.9,40.6,-8.5,40.6,-6.7,40.6,-4.8,40.6,-3,40.6,-1.1,40.6,8.1,40.6,15.5,40.6,17.3,40.6,19.1,40.6,21,40.6,22.8,40.6,26.5,40.6,30.2,40.6,32,40.6,33.9,40.6,35.7,40.6,37.6,40.6,39.4,40.6,41.3,40.6,43.1,40.6,45,40.6,46.8,40.6,48.6,40.6,54.2,40.6,56,40.6,57.9,40.6,59.7,40.6,61.5,40.6,63.4,40.6,65.2,40.6,67.1,40.6,68.9,40.6,70.8,40.6,72.6,40.6,74.5,40.6,76.3,40.6,78.1,40.6,80,40.6,81.8,40.6,83.7,40.6,85.5,40.6,87.4,40.6,89.2,40.6,91,40.6,92.9,40.6,94.7,40.6,96.6,40.6,98.4,40.6,100.3,40.6,102.1,40.6,104,40.6,105.8,40.6,107.6,40.6,109.5,40.6,111.3,40.6,113.2,40.6,115,40.6,116.9,40.6,118.7,40.6,122.4,40.6,124.2,40.6,126.1,40.6,127.9,40.6,140.8,40.6,-123.5,42,-121.6,42,-119.7,42,-117.8,42,-115.9,42,-114.1,42,-112.2,42,-110.3,42,-108.4,42,-106.5,42,-104.6,42,-102.8,42,-100.9,42,-99,42,-97.1,42,-95.2,42,-93.3,42,-91.5,42,-89.6,42,-87.7,42,-85.8,42,-83.9,42,-82,42,-80.2,42,-78.3,42,-76.4,42,-74.5,42,-72.6,42,-70.7,42,-8.6,42,-6.7,42,-4.8,42,-2.9,42,-1,42,.9,42,2.7,42,8.4,42,12.2,42,14,42,15.9,42,19.7,42,21.6,42,23.5,42,25.3,42,27.2,42,32.9,42,34.8,42,42.3,42,44.2,42,46.1,42,48,42,55.5,42,57.4,42,59.3,42,61.1,42,63,42,64.9,42,66.8,42,68.7,42,70.6,42,72.4,42,74.3,42,76.2,42,78.1,42,80,42,81.9,42,83.7,42,85.6,42,87.5,42,89.4,42,91.3,42,93.2,42,95,42,96.9,42,98.8,42,100.7,42,102.6,42,104.5,42,106.4,42,108.2,42,110.1,42,112,42,113.9,42,115.8,42,117.7,42,119.5,42,121.4,42,123.3,42,125.2,42,127.1,42,129,42,140.3,42,-124.1,43.4,-122.2,43.4,-120.3,43.4,-118.3,43.4,-116.4,43.4,-114.5,43.4,-112.6,43.4,-110.6,43.4,-108.7,43.4,-106.8,43.4,-104.9,43.4,-102.9,43.4,-101,43.4,-99.1,43.4,-97.1,43.4,-95.2,43.4,-93.3,43.4,-91.4,43.4,-89.4,43.4,-87.5,43.4,-85.6,43.4,-83.7,43.4,-81.7,43.4,-79.8,43.4,-77.9,43.4,-76,43.4,-74,43.4,-72.1,43.4,-8.5,43.4,-6.6,43.4,-4.7,43.4,-2.7,43.4,-.8,43.4,1.1,43.4,10.8,43.4,12.7,43.4,16.5,43.4,18.5,43.4,20.4,43.4,22.3,43.4,24.2,43.4,26.2,43.4,41.6,43.4,43.5,43.4,45.4,43.4,47.4,43.4,51.2,43.4,53.1,43.4,55.1,43.4,57,43.4,58.9,43.4,60.9,43.4,62.8,43.4,64.7,43.4,66.6,43.4,68.6,43.4,70.5,43.4,72.4,43.4,74.3,43.4,76.3,43.4,78.2,43.4,80.1,43.4,82.1,43.4,84,43.4,85.9,43.4,87.8,43.4,89.8,43.4,91.7,43.4,93.6,43.4,95.5,43.4,97.5,43.4,99.4,43.4,101.3,43.4,103.2,43.4,105.2,43.4,107.1,43.4,109,43.4,111,43.4,112.9,43.4,114.8,43.4,116.7,43.4,118.7,43.4,120.6,43.4,122.5,43.4,124.4,43.4,126.4,43.4,128.3,43.4,130.2,43.4,132.1,43.4,134.1,43.4,141.8,43.4,143.7,43.4,-122.8,44.8,-120.8,44.8,-118.8,44.8,-116.9,44.8,-114.9,44.8,-112.9,44.8,-110.9,44.8,-109,44.8,-107,44.8,-105,44.8,-103.1,44.8,-101.1,44.8,-99.1,44.8,-97.1,44.8,-95.2,44.8,-93.2,44.8,-91.2,44.8,-89.2,44.8,-87.3,44.8,-85.3,44.8,-83.3,44.8,-81.3,44.8,-79.4,44.8,-77.4,44.8,-75.4,44.8,-73.5,44.8,-71.5,44.8,-69.5,44.8,-67.5,44.8,-65.6,44.8,-63.6,44.8,-.5,44.8,1.5,44.8,3.5,44.8,5.5,44.8,7.4,44.8,9.4,44.8,11.4,44.8,15.3,44.8,17.3,44.8,19.3,44.8,21.2,44.8,23.2,44.8,25.2,44.8,27.2,44.8,33.1,44.8,39,44.8,41,44.8,43,44.8,44.9,44.8,52.8,44.8,54.8,44.8,56.8,44.8,58.7,44.8,60.7,44.8,62.7,44.8,64.7,44.8,66.6,44.8,68.6,44.8,70.6,44.8,72.5,44.8,74.5,44.8,76.5,44.8,78.5,44.8,80.4,44.8,82.4,44.8,84.4,44.8,86.4,44.8,88.3,44.8,90.3,44.8,92.3,44.8,94.3,44.8,96.2,44.8,98.2,44.8,100.2,44.8,102.1,44.8,104.1,44.8,106.1,44.8,108.1,44.8,110,44.8,112,44.8,114,44.8,116,44.8,117.9,44.8,119.9,44.8,121.9,44.8,123.8,44.8,125.8,44.8,127.8,44.8,129.8,44.8,131.7,44.8,133.7,44.8,135.7,44.8,141.6,44.8,-123.4,46.2,-121.3,46.2,-119.3,46.2,-117.3,46.2,-115.3,46.2,-113.3,46.2,-111.2,46.2,-109.2,46.2,-107.2,46.2,-105.2,46.2,-103.1,46.2,-101.1,46.2,-99.1,46.2,-97.1,46.2,-95,46.2,-93,46.2,-91,46.2,-89,46.2,-87,46.2,-84.9,46.2,-82.9,46.2,-80.9,46.2,-78.9,46.2,-76.8,46.2,-74.8,46.2,-72.8,46.2,-70.8,46.2,-68.8,46.2,-66.7,46.2,-64.7,46.2,-60.7,46.2,0,46.2,2,46.2,4.1,46.2,6.1,46.2,8.1,46.2,10.1,46.2,12.2,46.2,14.2,46.2,16.2,46.2,18.2,46.2,20.2,46.2,22.3,46.2,24.3,46.2,26.3,46.2,28.3,46.2,30.4,46.2,32.4,46.2,34.4,46.2,38.5,46.2,40.5,46.2,42.5,46.2,44.5,46.2,46.5,46.2,48.6,46.2,54.6,46.2,56.7,46.2,58.7,46.2,60.7,46.2,62.7,46.2,64.7,46.2,66.8,46.2,68.8,46.2,70.8,46.2,72.8,46.2,74.9,46.2,76.9,46.2,78.9,46.2,80.9,46.2,83,46.2,85,46.2,87,46.2,89,46.2,91,46.2,93.1,46.2,95.1,46.2,97.1,46.2,99.1,46.2,101.2,46.2,103.2,46.2,105.2,46.2,107.2,46.2,109.2,46.2,111.3,46.2,113.3,46.2,115.3,46.2,117.3,46.2,119.4,46.2,121.4,46.2,123.4,46.2,125.4,46.2,127.5,46.2,129.5,46.2,131.5,46.2,133.5,46.2,135.5,46.2,137.6,46.2,141.6,46.2,149.7,46.2,-123.9,47.6,-121.9,47.6,-119.8,47.6,-117.7,47.6,-115.6,47.6,-113.6,47.6,-111.5,47.6,-109.4,47.6,-107.3,47.6,-105.3,47.6,-103.2,47.6,-101.1,47.6,-99,47.6,-97,47.6,-94.9,47.6,-92.8,47.6,-90.7,47.6,-88.6,47.6,-86.6,47.6,-84.5,47.6,-82.4,47.6,-80.3,47.6,-78.3,47.6,-76.2,47.6,-74.1,47.6,-72,47.6,-70,47.6,-67.9,47.6,-65.8,47.6,-55.4,47.6,-53.4,47.6,-1.4,47.6,.6,47.6,2.7,47.6,4.8,47.6,6.9,47.6,8.9,47.6,11,47.6,13.1,47.6,15.2,47.6,17.2,47.6,19.3,47.6,21.4,47.6,23.5,47.6,25.5,47.6,27.6,47.6,29.7,47.6,31.8,47.6,33.9,47.6,35.9,47.6,38,47.6,40.1,47.6,42.2,47.6,44.2,47.6,46.3,47.6,48.4,47.6,50.5,47.6,52.5,47.6,54.6,47.6,56.7,47.6,58.8,47.6,60.8,47.6,62.9,47.6,65,47.6,67.1,47.6,69.1,47.6,71.2,47.6,73.3,47.6,75.4,47.6,77.5,47.6,79.5,47.6,81.6,47.6,83.7,47.6,85.8,47.6,87.8,47.6,89.9,47.6,92,47.6,94.1,47.6,96.1,47.6,98.2,47.6,100.3,47.6,102.4,47.6,104.4,47.6,106.5,47.6,108.6,47.6,110.7,47.6,112.7,47.6,114.8,47.6,116.9,47.6,119,47.6,121.1,47.6,123.1,47.6,125.2,47.6,127.3,47.6,129.4,47.6,131.4,47.6,133.5,47.6,135.6,47.6,137.7,47.6,141.8,47.6,-124.5,49,-122.4,49,-120.2,49,-118.1,49,-116,49,-113.8,49,-111.7,49,-109.6,49,-107.4,49,-105.3,49,-103.2,49,-101,49,-98.9,49,-96.8,49,-94.6,49,-92.5,49,-90.4,49,-88.2,49,-86.1,49,-84,49,-81.8,49,-79.7,49,-77.6,49,-75.4,49,-73.3,49,-71.2,49,-66.9,49,-64.8,49,-58.4,49,-56.2,49,-54.1,49,-.7,49,1.4,49,3.5,49,5.7,49,7.8,49,9.9,49,12.1,49,14.2,49,16.3,49,18.5,49,20.6,49,22.7,49,24.9,49,27,49,29.1,49,31.3,49,33.4,49,35.5,49,37.7,49,39.8,49,41.9,49,44.1,49,46.2,49,48.3,49,50.5,49,52.6,49,54.7,49,56.9,49,59,49,61.1,49,63.3,49,65.4,49,67.5,49,69.7,49,71.8,49,73.9,49,76.1,49,78.2,49,80.3,49,82.5,49,84.6,49,86.7,49,88.9,49,91,49,93.1,49,95.3,49,97.4,49,99.5,49,101.7,49,103.8,49,105.9,49,108.1,49,110.2,49,112.4,49,114.5,49,116.6,49,118.8,49,120.9,49,123,49,125.2,49,127.3,49,129.4,49,131.6,49,133.7,49,135.8,49,138,49,140.1,49,142.2,49,-127.3,50.4,-125.1,50.4,-122.9,50.4,-120.7,50.4,-118.5,50.4,-116.3,50.4,-114.1,50.4,-111.9,50.4,-109.7,50.4,-107.5,50.4,-105.3,50.4,-103.1,50.4,-100.9,50.4,-98.7,50.4,-96.5,50.4,-94.3,50.4,-92.1,50.4,-90,50.4,-87.8,50.4,-85.6,50.4,-83.4,50.4,-81.2,50.4,-79,50.4,-76.8,50.4,-74.6,50.4,-72.4,50.4,-70.2,50.4,-68,50.4,-65.8,50.4,-63.6,50.4,-61.4,50.4,-57,50.4,2.3,50.4,4.5,50.4,6.7,50.4,8.9,50.4,11.1,50.4,13.3,50.4,15.5,50.4,17.7,50.4,19.9,50.4,22.1,50.4,24.3,50.4,26.5,50.4,28.7,50.4,30.8,50.4,33,50.4,35.2,50.4,37.4,50.4,39.6,50.4,41.8,50.4,44,50.4,46.2,50.4,48.4,50.4,50.6,50.4,52.8,50.4,55,50.4,57.2,50.4,59.4,50.4,61.6,50.4,63.8,50.4,66,50.4,68.2,50.4,70.4,50.4,72.6,50.4,74.8,50.4,77,50.4,79.2,50.4,81.4,50.4,83.6,50.4,85.8,50.4,88,50.4,90.1,50.4,92.3,50.4,94.5,50.4,96.7,50.4,98.9,50.4,101.1,50.4,103.3,50.4,105.5,50.4,107.7,50.4,109.9,50.4,112.1,50.4,114.3,50.4,116.5,50.4,118.7,50.4,120.9,50.4,123.1,50.4,125.3,50.4,127.5,50.4,129.7,50.4,131.9,50.4,134.1,50.4,136.3,50.4,138.5,50.4,142.9,50.4,-127.9,51.8,-125.7,51.8,-123.4,51.8,-121.1,51.8,-118.9,51.8,-116.6,51.8,-114.3,51.8,-112.1,51.8,-109.8,51.8,-107.6,51.8,-105.3,51.8,-103,51.8,-100.8,51.8,-98.5,51.8,-96.2,51.8,-94,51.8,-91.7,51.8,-89.4,51.8,-87.2,51.8,-84.9,51.8,-82.7,51.8,-78.1,51.8,-75.9,51.8,-73.6,51.8,-71.3,51.8,-69.1,51.8,-66.8,51.8,-64.5,51.8,-62.3,51.8,-60,51.8,-57.8,51.8,-3.4,51.8,-1.2,51.8,5.6,51.8,7.9,51.8,10.2,51.8,12.4,51.8,14.7,51.8,17,51.8,19.2,51.8,21.5,51.8,23.7,51.8,26,51.8,28.3,51.8,30.5,51.8,32.8,51.8,35.1,51.8,37.3,51.8,39.6,51.8,41.9,51.8,44.1,51.8,46.4,51.8,48.7,51.8,50.9,51.8,53.2,51.8,55.4,51.8,57.7,51.8,60,51.8,62.2,51.8,64.5,51.8,66.8,51.8,69,51.8,71.3,51.8,73.6,51.8,75.8,51.8,78.1,51.8,80.3,51.8,82.6,51.8,84.9,51.8,87.1,51.8,89.4,51.8,91.7,51.8,93.9,51.8,96.2,51.8,98.5,51.8,100.7,51.8,103,51.8,105.2,51.8,107.5,51.8,109.8,51.8,112,51.8,114.3,51.8,116.6,51.8,118.8,51.8,121.1,51.8,123.4,51.8,125.6,51.8,127.9,51.8,130.2,51.8,132.4,51.8,134.7,51.8,136.9,51.8,139.2,51.8,157.3,51.8,-128.6,53.2,-126.2,53.2,-123.9,53.2,-121.6,53.2,-119.2,53.2,-116.9,53.2,-114.6,53.2,-112.2,53.2,-109.9,53.2,-107.5,53.2,-105.2,53.2,-102.9,53.2,-100.5,53.2,-98.2,53.2,-95.9,53.2,-93.5,53.2,-91.2,53.2,-88.9,53.2,-86.5,53.2,-84.2,53.2,-81.8,53.2,-77.2,53.2,-74.8,53.2,-72.5,53.2,-70.2,53.2,-67.8,53.2,-65.5,53.2,-63.1,53.2,-60.8,53.2,-58.5,53.2,-56.1,53.2,-9.4,53.2,-7.1,53.2,-4.7,53.2,-2.4,53.2,0,53.2,7,53.2,9.3,53.2,11.6,53.2,14,53.2,16.3,53.2,18.7,53.2,21,53.2,23.3,53.2,25.7,53.2,28,53.2,30.3,53.2,32.7,53.2,35,53.2,37.4,53.2,39.7,53.2,42,53.2,44.4,53.2,46.7,53.2,49,53.2,51.4,53.2,53.7,53.2,56.1,53.2,58.4,53.2,60.7,53.2,63.1,53.2,65.4,53.2,67.7,53.2,70.1,53.2,72.4,53.2,74.7,53.2,77.1,53.2,79.4,53.2,81.8,53.2,84.1,53.2,86.4,53.2,88.8,53.2,91.1,53.2,93.4,53.2,95.8,53.2,98.1,53.2,100.5,53.2,102.8,53.2,105.1,53.2,107.5,53.2,109.8,53.2,112.1,53.2,114.5,53.2,116.8,53.2,119.2,53.2,121.5,53.2,123.8,53.2,126.2,53.2,128.5,53.2,130.8,53.2,133.2,53.2,135.5,53.2,137.9,53.2,140.2,53.2,142.5,53.2,156.5,53.2,158.9,53.2,-129.2,54.6,-126.8,54.6,-124.4,54.6,-122,54.6,-119.6,54.6,-117.2,54.6,-114.7,54.6,-112.3,54.6,-109.9,54.6,-107.5,54.6,-105.1,54.6,-102.7,54.6,-100.2,54.6,-97.8,54.6,-95.4,54.6,-93,54.6,-90.6,54.6,-88.2,54.6,-85.7,54.6,-83.3,54.6,-78.5,54.6,-76.1,54.6,-73.7,54.6,-71.2,54.6,-68.8,54.6,-66.4,54.6,-64,54.6,-61.6,54.6,-59.2,54.6,-8.4,54.6,-6,54.6,-3.6,54.6,-1.2,54.6,8.5,54.6,10.9,54.6,18.2,54.6,20.6,54.6,23,54.6,25.4,54.6,27.8,54.6,30.3,54.6,32.7,54.6,35.1,54.6,37.5,54.6,39.9,54.6,42.3,54.6,44.8,54.6,47.2,54.6,49.6,54.6,52,54.6,54.4,54.6,56.8,54.6,59.3,54.6,61.7,54.6,64.1,54.6,66.5,54.6,68.9,54.6,71.3,54.6,73.8,54.6,76.2,54.6,78.6,54.6,81,54.6,83.4,54.6,85.8,54.6,88.3,54.6,90.7,54.6,93.1,54.6,95.5,54.6,97.9,54.6,100.3,54.6,102.8,54.6,105.2,54.6,107.6,54.6,110,54.6,112.4,54.6,114.8,54.6,117.3,54.6,119.7,54.6,122.1,54.6,124.5,54.6,126.9,54.6,129.3,54.6,131.8,54.6,134.2,54.6,155.9,54.6,158.4,54.6,-160,56,-132.4,56,-129.9,56,-127.4,56,-124.9,56,-122.4,56,-119.9,56,-117.4,56,-114.9,56,-112.4,56,-109.9,56,-107.4,56,-104.9,56,-102.4,56,-99.9,56,-97.4,56,-94.9,56,-92.4,56,-89.9,56,-87.4,56,-79.9,56,-74.8,56,-72.3,56,-69.8,56,-67.3,56,-64.8,56,-62.3,56,-4.7,56,12.8,56,22.8,56,25.3,56,27.8,56,30.3,56,32.8,56,35.3,56,37.8,56,40.3,56,42.8,56,45.3,56,47.8,56,50.3,56,52.8,56,55.3,56,57.8,56,60.3,56,62.9,56,65.4,56,67.9,56,70.4,56,72.9,56,75.4,56,77.9,56,80.4,56,82.9,56,85.4,56,87.9,56,90.4,56,92.9,56,95.4,56,97.9,56,100.4,56,102.9,56,105.4,56,107.9,56,110.4,56,112.9,56,115.4,56,117.9,56,120.4,56,122.9,56,125.4,56,127.9,56,130.4,56,133,56,135.5,56,155.5,56,158,56,160.5,56,-154,57.4,-135.8,57.4,-133.2,57.4,-130.6,57.4,-128,57.4,-125.4,57.4,-122.8,57.4,-120.2,57.4,-117.6,57.4,-115,57.4,-112.4,57.4,-109.8,57.4,-107.2,57.4,-104.6,57.4,-102,57.4,-99.4,57.4,-96.8,57.4,-94.2,57.4,-76.1,57.4,-73.5,57.4,-70.9,57.4,-68.3,57.4,-65.7,57.4,-63.1,57.4,-5.9,57.4,-3.3,57.4,9.7,57.4,12.3,57.4,14.9,57.4,22.7,57.4,25.3,57.4,27.9,57.4,30.5,57.4,33.1,57.4,35.7,57.4,38.3,57.4,40.9,57.4,43.5,57.4,46.1,57.4,48.7,57.4,51.3,57.4,53.9,57.4,56.5,57.4,59.1,57.4,61.7,57.4,64.3,57.4,66.9,57.4,69.5,57.4,72.1,57.4,74.7,57.4,77.3,57.4,79.9,57.4,82.4,57.4,85,57.4,87.6,57.4,90.2,57.4,92.8,57.4,95.4,57.4,98,57.4,100.6,57.4,103.2,57.4,105.8,57.4,108.4,57.4,111,57.4,113.6,57.4,116.2,57.4,118.8,57.4,121.4,57.4,124,57.4,126.6,57.4,129.2,57.4,131.8,57.4,134.4,57.4,137,57.4,157.8,57.4,160.4,57.4,-161.1,58.8,-158.4,58.8,-155.7,58.8,-136.8,58.8,-134.1,58.8,-131.4,58.8,-128.7,58.8,-125.9,58.8,-123.2,58.8,-120.5,58.8,-117.8,58.8,-115.1,58.8,-112.4,58.8,-109.7,58.8,-107,58.8,-104.3,58.8,-101.6,58.8,-98.9,58.8,-96.2,58.8,-93.5,58.8,-77.3,58.8,-74.6,58.8,-71.9,58.8,-69.2,58.8,-66.5,58.8,-63.8,58.8,6.5,58.8,9.2,58.8,11.9,58.8,14.6,58.8,17.3,58.8,22.7,58.8,25.4,58.8,28.1,58.8,30.8,58.8,33.5,58.8,36.2,58.8,38.9,58.8,41.6,58.8,44.3,58.8,47,58.8,49.7,58.8,52.4,58.8,55.1,58.8,57.8,58.8,60.5,58.8,63.2,58.8,65.9,58.8,68.6,58.8,71.3,58.8,74,58.8,76.7,58.8,79.4,58.8,82.1,58.8,84.9,58.8,87.6,58.8,90.3,58.8,93,58.8,95.7,58.8,98.4,58.8,101.1,58.8,103.8,58.8,106.5,58.8,109.2,58.8,111.9,58.8,114.6,58.8,117.3,58.8,120,58.8,122.7,58.8,125.4,58.8,128.1,58.8,130.8,58.8,133.5,58.8,136.2,58.8,138.9,58.8,160.5,58.8,-165.9,60.2,-163.1,60.2,-160.3,60.2,-157.5,60.2,-154.6,60.2,-151.8,60.2,-149,60.2,-140.6,60.2,-137.7,60.2,-134.9,60.2,-132.1,60.2,-129.3,60.2,-126.5,60.2,-123.7,60.2,-120.8,60.2,-118,60.2,-115.2,60.2,-112.4,60.2,-109.6,60.2,-106.8,60.2,-103.9,60.2,-101.1,60.2,-98.3,60.2,-95.5,60.2,-75.8,60.2,-73,60.2,-70.1,60.2,5.9,60.2,8.7,60.2,11.6,60.2,14.4,60.2,17.2,60.2,22.8,60.2,31.3,60.2,34.1,60.2,36.9,60.2,39.7,60.2,42.5,60.2,45.4,60.2,48.2,60.2,51,60.2,53.8,60.2,56.6,60.2,59.4,60.2,62.3,60.2,65.1,60.2,67.9,60.2,70.7,60.2,73.5,60.2,76.4,60.2,79.2,60.2,82,60.2,84.8,60.2,87.6,60.2,90.4,60.2,93.3,60.2,96.1,60.2,98.9,60.2,101.7,60.2,104.5,60.2,107.3,60.2,110.2,60.2,113,60.2,115.8,60.2,118.6,60.2,121.4,60.2,124.2,60.2,127.1,60.2,129.9,60.2,132.7,60.2,135.5,60.2,138.3,60.2,141.1,60.2,144,60.2,146.8,60.2,149.6,60.2,152.4,60.2,163.7,60.2,-165.3,61.6,-162.3,61.6,-159.4,61.6,-156.5,61.6,-153.5,61.6,-150.6,61.6,-147.6,61.6,-144.7,61.6,-141.7,61.6,-138.8,61.6,-135.8,61.6,-132.9,61.6,-130,61.6,-127,61.6,-124.1,61.6,-121.1,61.6,-118.2,61.6,-115.2,61.6,-112.3,61.6,-109.4,61.6,-106.4,61.6,-103.5,61.6,-100.5,61.6,-97.6,61.6,-94.6,61.6,-77,61.6,-74,61.6,-65.2,61.6,-47.5,61.6,-44.6,61.6,5.4,61.6,8.4,61.6,11.3,61.6,14.3,61.6,23.1,61.6,26,61.6,29,61.6,31.9,61.6,34.9,61.6,37.8,61.6,40.8,61.6,43.7,61.6,46.6,61.6,49.6,61.6,52.5,61.6,55.5,61.6,58.4,61.6,61.4,61.6,64.3,61.6,67.3,61.6,70.2,61.6,73.1,61.6,76.1,61.6,79,61.6,82,61.6,84.9,61.6,87.9,61.6,90.8,61.6,93.7,61.6,96.7,61.6,99.6,61.6,102.6,61.6,105.5,61.6,108.5,61.6,111.4,61.6,114.4,61.6,117.3,61.6,120.2,61.6,123.2,61.6,126.1,61.6,129.1,61.6,132,61.6,135,61.6,137.9,61.6,140.8,61.6,143.8,61.6,146.7,61.6,149.7,61.6,152.6,61.6,155.6,61.6,161.4,61.6,164.4,61.6,167.3,61.6,170.3,61.6,-164.6,63,-161.5,63,-158.4,63,-155.3,63,-152.2,63,-149.2,63,-146.1,63,-143,63,-139.9,63,-136.8,63,-133.7,63,-130.7,63,-127.6,63,-124.5,63,-121.4,63,-118.3,63,-115.2,63,-112.2,63,-109.1,63,-106,63,-102.9,63,-99.8,63,-96.7,63,-93.7,63,-69,63,-65.9,63,-50.5,63,-47.4,63,-44.3,63,8.1,63,11.2,63,14.3,63,17.4,63,23.5,63,26.6,63,29.7,63,32.8,63,35.9,63,38.9,63,42,63,45.1,63,48.2,63,51.3,63,54.4,63,57.4,63,60.5,63,63.6,63,66.7,63,69.8,63,72.9,63,76,63,79,63,82.1,63,85.2,63,88.3,63,91.4,63,94.5,63,97.5,63,100.6,63,103.7,63,106.8,63,109.9,63,113,63,116,63,119.1,63,122.2,63,125.3,63,128.4,63,131.5,63,134.5,63,137.6,63,140.7,63,143.8,63,146.9,63,150,63,153,63,156.1,63,159.2,63,162.3,63,165.4,63,168.5,63,171.5,63,174.6,63,177.7,63,-173.5,64.4,-160.6,64.4,-157.3,64.4,-154.1,64.4,-150.8,64.4,-147.6,64.4,-144.4,64.4,-141.1,64.4,-137.9,64.4,-134.6,64.4,-131.4,64.4,-128.2,64.4,-124.9,64.4,-121.7,64.4,-118.4,64.4,-115.2,64.4,-112,64.4,-108.7,64.4,-105.5,64.4,-102.2,64.4,-99,64.4,-95.8,64.4,-92.5,64.4,-89.3,64.4,-86,64.4,-82.8,64.4,-76.3,64.4,-73.1,64.4,-69.8,64.4,-66.6,64.4,-50.4,64.4,-47.2,64.4,-43.9,64.4,-21.2,64.4,-18,64.4,11.2,64.4,14.4,64.4,17.6,64.4,20.9,64.4,24.1,64.4,27.4,64.4,30.6,64.4,33.8,64.4,40.3,64.4,43.6,64.4,46.8,64.4,50,64.4,53.3,64.4,56.5,64.4,59.8,64.4,63,64.4,66.2,64.4,69.5,64.4,72.7,64.4,76,64.4,79.2,64.4,82.4,64.4,85.7,64.4,88.9,64.4,92.2,64.4,95.4,64.4,98.6,64.4,101.9,64.4,105.1,64.4,108.4,64.4,111.6,64.4,114.8,64.4,118.1,64.4,121.3,64.4,124.6,64.4,127.8,64.4,131,64.4,134.3,64.4,137.5,64.4,140.8,64.4,144,64.4,147.2,64.4,150.5,64.4,153.7,64.4,157,64.4,160.2,64.4,163.5,64.4,166.7,64.4,169.9,64.4,173.2,64.4,176.4,64.4,-180,65.8,-176.6,65.8,-173.2,65.8,-166.3,65.8,-162.9,65.8,-159.5,65.8,-156.1,65.8,-152.7,65.8,-149.3,65.8,-145.8,65.8,-142.4,65.8,-139,65.8,-135.6,65.8,-132.2,65.8,-128.8,65.8,-125.4,65.8,-121.9,65.8,-118.5,65.8,-115.1,65.8,-111.7,65.8,-108.3,65.8,-104.9,65.8,-101.4,65.8,-98,65.8,-94.6,65.8,-91.2,65.8,-87.8,65.8,-84.4,65.8,-70.7,65.8,-63.9,65.8,-50.2,65.8,-46.8,65.8,-43.4,65.8,-40,65.8,-22.9,65.8,-19.5,65.8,-16.1,65.8,14.7,65.8,18.1,65.8,21.5,65.8,24.9,65.8,28.3,65.8,31.7,65.8,42,65.8,45.4,65.8,48.8,65.8,52.2,65.8,55.7,65.8,59.1,65.8,62.5,65.8,65.9,65.8,69.3,65.8,72.7,65.8,76.1,65.8,79.6,65.8,83,65.8,86.4,65.8,89.8,65.8,93.2,65.8,96.6,65.8,100.1,65.8,103.5,65.8,106.9,65.8,110.3,65.8,113.7,65.8,117.1,65.8,120.5,65.8,124,65.8,127.4,65.8,130.8,65.8,134.2,65.8,137.6,65.8,141,65.8,144.5,65.8,147.9,65.8,151.3,65.8,154.7,65.8,158.1,65.8,161.5,65.8,164.9,65.8,168.4,65.8,171.8,65.8,175.2,65.8,178.6,65.8,-180,67.2,-176.4,67.2,-161.9,67.2,-158.3,67.2,-154.7,67.2,-151.1,67.2,-147.5,67.2,-143.9,67.2,-140.3,67.2,-136.6,67.2,-133,67.2,-129.4,67.2,-125.8,67.2,-122.2,67.2,-118.6,67.2,-115,67.2,-111.4,67.2,-107.7,67.2,-104.1,67.2,-100.5,67.2,-96.9,67.2,-93.3,67.2,-89.7,67.2,-86.1,67.2,-82.5,67.2,-71.6,67.2,-68,67.2,-64.4,67.2,-53.6,67.2,-49.9,67.2,-46.3,67.2,-42.7,67.2,-39.1,67.2,-35.5,67.2,15.1,67.2,18.7,67.2,22.3,67.2,25.9,67.2,29.5,67.2,33.2,67.2,36.8,67.2,40.4,67.2,44,67.2,47.6,67.2,51.2,67.2,54.8,67.2,58.4,67.2,62.1,67.2,65.7,67.2,69.3,67.2,76.5,67.2,80.1,67.2,83.7,67.2,87.3,67.2,91,67.2,94.6,67.2,98.2,67.2,101.8,67.2,105.4,67.2,109,67.2,112.6,67.2,116.2,67.2,119.9,67.2,123.5,67.2,127.1,67.2,130.7,67.2,134.3,67.2,137.9,67.2,141.5,67.2,145.1,67.2,148.8,67.2,152.4,67.2,156,67.2,159.6,67.2,163.2,67.2,166.8,67.2,170.4,67.2,174.1,67.2,177.7,67.2,-180,68.6,-164.7,68.6,-160.8,68.6,-157,68.6,-153.1,68.6,-149.3,68.6,-145.5,68.6,-141.6,68.6,-137.8,68.6,-134,68.6,-130.1,68.6,-126.3,68.6,-122.4,68.6,-118.6,68.6,-114.8,68.6,-107.1,68.6,-91.8,68.6,-84.1,68.6,-72.6,68.6,-68.7,68.6,-49.5,68.6,-45.7,68.6,-41.9,68.6,-38,68.6,-34.2,68.6,-30.4,68.6,19.5,68.6,23.4,68.6,27.2,68.6,31,68.6,34.9,68.6,57.9,68.6,61.7,68.6,65.6,68.6,69.4,68.6,77.1,68.6,80.9,68.6,84.7,68.6,88.6,68.6,92.4,68.6,96.3,68.6,100.1,68.6,103.9,68.6,107.8,68.6,111.6,68.6,115.4,68.6,119.3,68.6,123.1,68.6,127,68.6,130.8,68.6,134.6,68.6,138.5,68.6,142.3,68.6,146.1,68.6,150,68.6,153.8,68.6,157.6,68.6,161.5,68.6,165.3,68.6,169.2,68.6,173,68.6,176.8,68.6,-159.5,70,-155.4,70,-151.3,70,-147.3,70,-143.2,70,-130.9,70,-114.5,70,-110.4,70,-106.3,70,-102.2,70,-94,70,-81.8,70,-77.7,70,-73.6,70,-69.5,70,-53.1,70,-49,70,-44.9,70,-40.8,70,-36.7,70,-32.6,70,-28.5,70,-24.5,70,24.7,70,28.8,70,69.7,70,73.8,70,77.9,70,82,70,86.1,70,90.2,70,94.3,70,98.3,70,102.4,70,106.5,70,110.6,70,114.7,70,118.8,70,122.9,70,127,70,131.1,70,135.2,70,139.3,70,143.4,70,147.5,70,151.6,70,155.7,70,167.9,70,172,70,-180,71.4,-122.9,71.4,-114.2,71.4,-109.8,71.4,-105.4,71.4,-87.8,71.4,-83.4,71.4,-79,71.4,-74.7,71.4,-48.3,71.4,-43.9,71.4,-39.5,71.4,-35.2,71.4,-30.8,71.4,-26.4,71.4,-22,71.4,52.6,71.4,70.2,71.4,74.6,71.4,79,71.4,83.4,71.4,87.7,71.4,92.1,71.4,96.5,71.4,100.9,71.4,105.3,71.4,109.7,71.4,114.1,71.4,118.5,71.4,122.9,71.4,127.2,71.4,131.6,71.4,136,71.4,140.4,71.4,144.8,71.4,149.2,71.4,-123.2,72.8,-118.5,72.8,-113.7,72.8,-99.5,72.8,-94.8,72.8,-85.3,72.8,-52.2,72.8,-47.4,72.8,-42.7,72.8,-38,72.8,-33.2,72.8,-28.5,72.8,-23.8,72.8,70.9,72.8,80.4,72.8,85.1,72.8,89.9,72.8,94.6,72.8,99.3,72.8,104.1,72.8,108.8,72.8,113.5,72.8,118.3,72.8,123,72.8,127.7,72.8,141.9,72.8,-123.4,74.2,-118.3,74.2,-92.6,74.2,-51.5,74.2,-46.3,74.2,-41.2,74.2,-36,74.2,-30.9,74.2,-25.7,74.2,56.5,74.2,87.4,74.2,92.5,74.2,97.7,74.2,102.8,74.2,107.9,74.2,-112.4,75.6,-106.8,75.6,-95.6,75.6,-89.9,75.6,-84.3,75.6,-56.2,75.6,-50.5,75.6,-44.9,75.6,-39.3,75.6,-33.6,75.6,-28,75.6,-22.4,75.6,90.2,75.6,95.8,75.6,101.5,75.6,107.1,75.6,112.7,75.6,135.3,75.6,140.9,75.6,146.5,75.6,-117.8,77,-86.6,77,-80.4,77,-68,77,-61.8,77,-55.5,77,-49.3,77,-43.1,77,-36.9,77,-30.6,77,-24.4,77,106.3,77,-110.4,78.4,-103.4,78.4,-96.5,78.4,-89.5,78.4,-82.5,78.4,-75.6,78.4,-68.6,78.4,-61.6,78.4,-54.7,78.4,-47.7,78.4,-40.8,78.4,-33.8,78.4,-26.8,78.4,21.9,78.4,-96,79.8,-89,79.8,-82,79.8,-75,79.8,-61,79.8,-54,79.8,-47,79.8,-40,79.8,-33,79.8,-26,79.8,16,79.8,23,79.8];var ue={time:{value:0},pr:{value:1},scale:{value:900},dotBase:{value:2},scan:{value:9},fog:{value:new ft(30,100)},fogC:{value:new re("#3A62B0")}};function Mt(n){let t=n|0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Sn=n=>new re(n),d={blue:Sn("#4A8FE8"),gold:Sn("#F2B04A"),white:Sn("#F4F1EA"),ice:Sn("#A9CCFF"),amber:Sn("#FF8A2A"),violet:Sn("#8C6BFF"),deep:Sn("#1D4F9E"),red:Sn("#FF4A3A"),cyan:Sn("#56D6F0"),warm:Sn("#FFD9A0"),green:Sn("#5BE39B"),copper:Sn("#E07A3E")},Ge=(n,t,e)=>n.clone().lerp(t,e),N={add:(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],sub:(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],mul:(n,t)=>[n[0]*t,n[1]*t,n[2]*t],lerp:(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],len:n=>Math.hypot(n[0],n[1],n[2]),norm:n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},cross:(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],dot:(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],rotY:(n,t)=>[n[0]*Math.cos(t)+n[2]*Math.sin(t),n[1],-n[0]*Math.sin(t)+n[2]*Math.cos(t)]},Qn=`varying vec3 vC; varying float vA;
void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; float k = 1.0 - d; k = k * k; gl_FragColor = vec4(vC * (k * vA), 1.0); }`,k2=`attribute float aS; attribute vec3 aC; attribute float aA; uniform float uPR, uScale, uFade, uMax; varying vec3 vC; varying float vA;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
  float s = aS * uScale / max(0.05, -mv.z), a = 1.0, mn = 1.25 * uPR; if (s < mn) { a = s / mn; s = mn; } s = min(s, uMax * uPR);
  gl_PointSize = s; vC = aC; vA = a * uFade * aA; }`,H2=`attribute vec3 aC; attribute float aOn, aR; uniform float uFade, uPR, uBase, uTime, uLocal, uScan; uniform vec2 uFog; uniform vec3 uFogC; varying vec3 vC; varying float vA;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0); float dz = max(0.01, -mv.z);
  mv.xy += vec2(sin(uTime * 0.9 + aR * 50.0), cos(uTime * 0.7 + aR * 31.0)) * 0.0011 * dz;
  float dust = 1.0, dd = step(aR, 0.028);
  if (dd > 0.5) { float life = fract(uTime * (0.045 + aR * 2.0) + aR * 97.0); mv.y += life * 0.055 * dz; mv.x += sin(life * 5.0 + aR * 90.0) * 0.007 * dz; dust = smoothstep(0.0, 0.12, life) * (1.0 - life); }
  gl_Position = projectionMatrix * mv;
  float fg = smoothstep(uFog.x, uFog.y, dz);
  gl_PointSize = uBase * uPR * clamp(uFog.x * 0.8 / dz, 0.9, 1.2) * (1.0 - 0.15 * dd);
  float on = aOn < 0.0 ? 1.0 : smoothstep(aOn, aOn + 0.5, uLocal), tw = 1.0 + 0.16 * sin(uTime * (0.7 + aR * 2.3) + aR * 40.0);
  float sx = gl_Position.x / gl_Position.w - uScan, front = exp(-sx * sx / 0.0011), after = sx < 0.0 ? exp(sx * 4.0) : 0.0;
  vec3 c = aC * tw, mx = vec3(max(max(c.r, c.g), c.b));
  c = mix(c, vec3(0.78, 0.9, 1.0) * mx * 1.15, front * 0.6);
  c *= 1.0 + front * 2.4 + after * 0.32;
  c = mix(c, uFogC * dot(c, vec3(0.333)) * 1.4, fg * 0.4);
  vC = c; vA = uFade * on * dust * (1.0 - 0.3 * fg);
}`,Bt=class{constructor(t){this.id=t,this.group=new Rt,this.fade={value:1},this.local={value:0},this.src=[],this.ups=[],this.samples=null}add(t,e){return(e||this.group).add(t),t}source(t,e,i,s=1,r="dot",a=null){this.src.push({obj:t,p:e,c:i,w:s,kind:r,on:a})}update(t,e,i){this.local.value=i;for(let s of this.ups)s(t,e,i)}makeSamples(t,e){let i=Mt(e),s=[],r=0;for(let m of this.src){let u=m.p.length/3;r+=u*m.w,s.push([m,u])}let a=new Uint16Array(t),o=new Float32Array(t*3),l=new Float32Array(t*3),c=[],h=0;for(let[m,u]of s)h+=u*m.w,c.push(h);for(let m=0;m<t;m++){let u=i()*r,g=0,x=c.length-1;for(;g<x;){let y=g+x>>1;c[y]<u?g=y+1:x=y}let[_,f]=s[g],p=Math.min(f-1,Math.floor(i()*f));a[m]=g,o[m*3]=_.p[p*3],o[m*3+1]=_.p[p*3+1],o[m*3+2]=_.p[p*3+2],l[m*3]=_.c[p*3],l[m*3+1]=_.c[p*3+1],l[m*3+2]=_.c[p*3+2]}this.samples={idx:a,P:o,C:l,objs:s.map(m=>m[0].obj)}}worldSamples(t){let e=this.samples,i=new V,s=e.idx.length;this.group.updateMatrixWorld(!0);for(let r=0;r<s;r++)i.set(e.P[r*3],e.P[r*3+1],e.P[r*3+2]).applyMatrix4(e.objs[e.idx[r]].matrixWorld),t[r*3]=i.x,t[r*3+1]=i.y,t[r*3+2]=i.z;return t}dotify(t,e=1){let i=0;for(let r of this.src)i+=r.p.length/3*r.w;let s=Mt(900+this.id.length);for(let r of this.src){if(r.kind==="plume")continue;let a=r.p.length/3,o=Math.min(1,e*t*r.w/i),l=[],c=[],h=[],m=[];for(let _=0;_<a;_++)s()<o&&(l.push(r.p[_*3],r.p[_*3+1],r.p[_*3+2]),c.push(r.c[_*3],r.c[_*3+1],r.c[_*3+2]),h.push(r.on?r.on[_]:-1),m.push(s()));if(!l.length)continue;let u=new De;u.setAttribute("position",new me(new Float32Array(l),3)),u.setAttribute("aC",new me(new Float32Array(c),3)),u.setAttribute("aOn",new me(new Float32Array(h),1)),u.setAttribute("aR",new me(new Float32Array(m),1));let g=new bn(u,new be({uniforms:{uFade:this.fade,uLocal:this.local,uTime:ue.time,uPR:ue.pr,uBase:ue.dotBase,uScan:ue.scan,uFog:ue.fog,uFogC:ue.fogC},vertexShader:H2,fragmentShader:Qn,transparent:!0,depthWrite:!1,blending:dn})),x=r.obj;g.position.copy(x.position),g.quaternion.copy(x.quaternion),g.scale.copy(x.scale),g.renderOrder=3,x.parent.add(g)}this.src=null}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.group.parent&&this.group.parent.remove(this.group),this.ups=[],this.samples=null}},W=class{constructor(t){this.r=Mt(t),this.D={p:[],c:[]},this.L={p:[],c:[]},this.Q={p:[],c:[],on:[]}}dot(t,e,i=1){let s=this.D;s.p.push(t[0],t[1],t[2]),s.c.push(e.r*i,e.g*i,e.b*i)}seg(t,e,i,s=1,r,a,o){let l=this.L,c=a||i;o==null&&(o=s),l.p.push(t[0],t[1],t[2],e[0],e[1],e[2]),l.c.push(i.r*s,i.g*s,i.b*s,c.r*o,c.g*o,c.b*o)}poly(t,e,i=1,s,r=!1){for(let a=0;a<t.length-1;a++)this.seg(t[a],t[a+1],e,i);r&&t.length>2&&this.seg(t[t.length-1],t[0],e,i)}quad(t,e,i,s,r=1,a=-1){let o=this.Q;o.p.push(t[0],t[1],t[2],e[0],e[1],e[2],i[0],i[1],i[2]),o.c.push(s.r*r,s.g*r,s.b*r),o.on.push(a)}body(){}boxEdges(t,e,i,s=1,r,a){let o=t[0]-e[0]/2,l=t[0]+e[0]/2,c=t[1]-e[1]/2,h=t[1]+e[1]/2,m=t[2]-e[2]/2,u=t[2]+e[2]/2,g=a==null?s:a;[[o,m,l,m],[l,m,l,u],[l,u,o,u],[o,u,o,m]].forEach(x=>{this.seg([x[0],h,x[1]],[x[2],h,x[3]],i,g),this.seg([x[0],c,x[1]],[x[2],c,x[3]],i,s*.6)}),[[o,m],[l,m],[l,u],[o,u]].forEach(x=>this.seg([x[0],c,x[1]],[x[0],h,x[1]],i,s*.75))}build(t,e,i={}){e=e||t.group;let s=new fn;if(e.add(s),i.sample===!1)return{anchor:s};let r=this.D,a=this.L,o=this.Q,l=this.r;if(r.p.length&&t.source(s,new Float32Array(r.p),new Float32Array(r.c),i.dotW==null?1:i.dotW,"dot"),a.p.length){let c=i.spacing||.05,h=[],m=[];for(let u=0;u<a.p.length;u+=6){let g=a.p[u],x=a.p[u+1],_=a.p[u+2],f=a.p[u+3],p=a.p[u+4],y=a.p[u+5],v=Math.max(1,Math.round(Math.hypot(f-g,p-x,y-_)/c));for(let b=0;b<v;b++){let M=(b+l())/v;h.push(g+(f-g)*M,x+(p-x)*M,_+(y-_)*M),m.push(a.c[u]+(a.c[u+3]-a.c[u])*M,a.c[u+1]+(a.c[u+4]-a.c[u+1])*M,a.c[u+2]+(a.c[u+5]-a.c[u+2])*M)}}t.source(s,new Float32Array(h),new Float32Array(m),i.lineW==null?1:i.lineW,"line")}if(o.on.length){let c=[],h=[],m=[];for(let u=0;u<o.on.length;u++)for(let g=0;g<4;g++){let x=l()*2-1,_=l()*2-1,f=u*9;c.push(o.p[f]+o.p[f+3]*x+o.p[f+6]*_,o.p[f+1]+o.p[f+4]*x+o.p[f+7]*_,o.p[f+2]+o.p[f+5]*x+o.p[f+8]*_),h.push(o.c[u*3],o.c[u*3+1],o.c[u*3+2]),m.push(o.on[u])}t.source(s,new Float32Array(c),new Float32Array(h),i.quadW==null?1:i.quadW,"quad",m)}return{anchor:s}}};function Ft(n,t,e=48,i=0){let s=[];for(let r=0;r<=e;r++){let a=r/e*Math.PI*2;s.push([n[0]+Math.cos(a)*t,n[1]+i,n[2]+Math.sin(a)*t])}return s}function ge(n,t,e=48,i="z"){let s=[];for(let r=0;r<=e;r++){let a=r/e*Math.PI*2,o=Math.cos(a)*t,l=Math.sin(a)*t;s.push(i==="z"?[n[0]+o,n[1]+l,n[2]]:[n[0],n[1]+l,n[2]+o])}return s}function Bi(n,t,e,i=24){let s=[];for(let r=0;r<=i;r++){let a=r/i;s.push([n[0]+(t[0]-n[0])*a,n[1]+(t[1]-n[1])*a-e*4*a*(1-a),n[2]+(t[2]-n[2])*a])}return s}function Vt(n,t,e,i=32){let s=[];for(let r=0;r<=i;r++){let a=r/i,o=1-a;s.push([o*o*n[0]+2*o*a*t[0]+a*a*e[0],o*o*n[1]+2*o*a*t[1]+a*a*e[1],o*o*n[2]+2*o*a*t[2]+a*a*e[2]])}return s}var Oe=()=>null,Un=()=>null,Qh=()=>null;function Ue(n,t,e,i,s,r,a,o=1,l=1.2,c={}){let h=c.curve||1,m=_=>i+(s-i)*Math.pow(_/e,h),u=[[1,1],[1,-1],[-1,-1],[-1,1]],g=[];for(let _=0;_<=r;_++)g.push(e*(1-Math.pow(1-_/r,c.g||1.25)));let x=(_,f)=>[t[0]+_[0]*m(f),t[1]+f,t[2]+_[1]*m(f)];for(let _=0;_<r;_++){let f=g[_],p=g[_+1];for(let y=0;y<4;y++){let v=u[y],b=u[(y+1)%4];n.seg(x(v,f),x(v,p),a,o),n.seg(x(v,f),x(b,p),a,o*.7),n.seg(x(b,f),x(v,p),a,o*.7),n.seg(x(v,p),x(b,p),a,o*.8)}}return{top:[t[0],t[1]+e,t[2]],hw:m}}function ke(n,t,e,i,s,r,a){let o=N.sub(e,t),l=N.mul(N.norm(N.cross(o,[0,1,.001])),i),c=N.mul(N.norm(N.cross(l,o)),i*.8),h=N.add(t,l),m=N.sub(t,l),u=N.add(e,l),g=N.sub(e,l),x=N.add(t,c),_=N.add(e,c);n.seg(h,u,s,r),n.seg(m,g,s,r),n.seg(x,_,s,r);for(let f=0;f<a;f++){let p=f/a,y=(f+1)/a;n.seg(N.lerp(h,u,p),N.lerp(m,g,y),s,r*.55),n.seg(N.lerp(m,g,p),N.lerp(x,_,y),s,r*.55),n.seg(N.lerp(x,_,p),N.lerp(h,u,y),s,r*.55)}}function Ut(n,t,e={}){let i=e.count||60,s=e.trail||6,r=Mt(e.seed||5),a=e.color||d.gold,o=e.k||3,l=t.map(S=>{let R=[0];for(let G=1;G<S.length;G++)R.push(R[G-1]+N.len(N.sub(S[G],S[G-1])));return{pts:S,cum:R,len:R[R.length-1]}}).filter(S=>S.len>1e-4),c=l.reduce((S,R)=>S+R.len,0),h=[];for(let S=0;S<i;S++){let R=r()*c,G=0;for(;G<l.length-1&&R>l[G].len;)R-=l[G].len,G++;h.push({j:G,o:r(),sp:(e.speed||1)*(.75+r()*.5)})}let m=i*s,u=new Float32Array(m*3),g=new Float32Array(m),x=new Float32Array(m*3),_=new Float32Array(m);for(let S=0;S<i;S++)for(let R=0;R<s;R++){let G=S*s+R,Q=1-R/s,F=R===0?e.head||d.white:a,I=o*(R===0?1.3:Q);x[G*3]=F.r*I,x[G*3+1]=F.g*I,x[G*3+2]=F.b*I,_[G]=(e.size||.05)*(.5+.5*Q)}let f=new De;f.setAttribute("position",new me(u,3)),f.setAttribute("aC",new me(x,3)),f.setAttribute("aS",new me(_,1)),f.setAttribute("aA",new me(g,1));let p=new bn(f,new be({uniforms:{uFade:n.fade,uPR:ue.pr,uScale:ue.scale,uMax:{value:e.max||12}},vertexShader:k2,fragmentShader:Qn,transparent:!0,depthWrite:!1,blending:dn}));p.frustumCulled=!1,p.renderOrder=4,(e.parent||n.group).add(p);let y=e.gap||0,v=e.spacing||.06,b=e.dir||1;function M(S,R,G){let Q=0,F=S.cum.length-1;for(;Q<F-1;){let C=Q+F>>1;S.cum[C]<=R?Q=C:F=C}let I=(R-S.cum[Q])/Math.max(1e-6,S.cum[F]-S.cum[Q]),T=S.pts[Q],D=S.pts[F];G[0]=T[0]+(D[0]-T[0])*I,G[1]=T[1]+(D[1]-T[1])*I,G[2]=T[2]+(D[2]-T[2])*I}let w=[0,0,0];l.length&&n.ups.push(function(S){for(let R=0;R<i;R++){let G=h[R],Q=l[G.j],F=Q.len+y,I=(G.o*F+S*G.sp)%F;b<0&&(I=F-I);for(let T=0;T<s;T++){let D=R*s+T,C=I-T*v*b;if(C<0||C>Q.len){g[D]=0;continue}M(Q,C,w),u[D*3]=w[0],u[D*3+1]=w[1],u[D*3+2]=w[2],g[D]=1}}f.attributes.position.needsUpdate=!0,f.attributes.aA.needsUpdate=!0});let E=[],z=[];for(let S of l)for(let R=0;R<S.len;R+=.12)M(S,R,w),E.push(w[0],w[1],w[2]),z.push(a.r*o*.5,a.g*o*.5,a.b*o*.5);return E.length&&e.sample!==!1&&n.source(p,new Float32Array(E),new Float32Array(z),e.w||.6,"flow"),p}var V2=`attribute vec4 aR; uniform float uTime, uPR, uScale, uFade, uH, uRad, uRate, uSz, uGrow, uK; uniform vec2 uWind; uniform vec3 uC1, uC2;
varying vec3 vC; varying float vA;
void main(){
  float life = fract(uTime * uRate * (0.7 + 0.6 * aR.x) + aR.y);
  float ang = aR.z * 6.2832 + life * 1.7;
  float rad = uRad * sqrt(aR.w) * (1.0 + life * uGrow);
  vec3 p = position + vec3(cos(ang) * rad, life * uH, sin(ang) * rad);
  p.xz += uWind * life * life * uH;
  p.x += sin(life * 5.0 + aR.x * 20.0 + uTime * 0.4) * 0.07 * uH * life;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = uSz * (0.6 + life * 1.4) * uScale / max(0.05, -mv.z), a = 1.0, mn = 1.2 * uPR;
  if (s < mn) { a = s / mn; s = mn; } s = min(s, 14.0 * uPR);
  gl_PointSize = s;
  float fade = smoothstep(0.0, 0.12, life) * pow(1.0 - life, 1.3);
  vC = mix(uC1, uC2, smoothstep(0.0, 0.55, life)) * uK * (0.6 + 0.8 * fract(aR.x * 17.0));
  vA = a * fade * uFade;
}`;function Le(n,t,e={}){let i=e.count||1500,s=Mt(e.seed||3),r=new Float32Array(i*3),a=new Float32Array(i*4);for(let u=0;u<i;u++)r[u*3]=t[0],r[u*3+1]=t[1],r[u*3+2]=t[2],a[u*4]=s(),a[u*4+1]=s(),a[u*4+2]=s(),a[u*4+3]=s();let o=new De;o.setAttribute("position",new me(r,3)),o.setAttribute("aR",new me(a,4));let l=new bn(o,new be({uniforms:{uTime:ue.time,uPR:ue.pr,uScale:ue.scale,uFade:n.fade,uH:{value:e.h||3},uRad:{value:e.rad||.4},uRate:{value:e.rate||.08},uSz:{value:e.size||.05},uGrow:{value:e.grow==null?1.6:e.grow},uK:{value:e.k||1},uWind:{value:new ft(...e.wind||[.25,0])},uC1:{value:(e.c1||d.gold).clone()},uC2:{value:(e.c2||d.ice).clone()}},vertexShader:V2,fragmentShader:Qn,transparent:!0,depthWrite:!1,blending:dn}));l.frustumCulled=!1,l.renderOrder=4,(e.parent||n.group).add(l);let c=[],h=[],m=e.h||3;for(let u=0;u<300;u++){let g=s(),x=s()*6.28,_=(e.rad||.4)*Math.sqrt(s())*(1+g*1.4);c.push(t[0]+Math.cos(x)*_+(e.wind?e.wind[0]:.25)*g*g*m,t[1]+g*m,t[2]+Math.sin(x)*_);let f=Ge(e.c1||d.gold,e.c2||d.ice,g);h.push(f.r*.8,f.g*.8,f.b*.8)}return e.sample!==!1&&n.source(l,new Float32Array(c),new Float32Array(h),e.w||1,"plume"),l}function Ts(n,t,e,i={}){let s=new Je(new Ws(t,e),new zn({colorWrite:!1}));return s.rotation.x=-Math.PI/2,s.position.set(i.x||0,(i.y||0)-.01,i.z||0),s.renderOrder=0,(i.parent||n.group).add(s),s}function As(n){return{material:{uniforms:{uK:{value:0}}},position:new V}}var Es=Math.PI/180;function jn(n,t,e){let i=Math.cos(t*Es);return[i*Math.sin(n*Es)*e,Math.sin(t*Es)*e,i*Math.cos(n*Es)*e]}var pl=[[72.9,19.1],[77.2,28.6],[77.6,13],[88.4,22.6],[80.3,13.1],[78.5,17.4],[73.9,18.5],[72.6,23],[75.8,26.9],[80.9,26.8],[121.5,31.2],[116.4,39.9],[113.3,23.1],[114.1,22.5],[104.1,30.7],[106.5,29.6],[120.2,30.3],[118.8,32.1],[114.3,30.6],[117.2,39.1],[108.9,34.3],[126.6,45.8],[139.7,35.7],[135.5,34.7],[136.9,35.2],[127,37.6],[129,35.2],[121.5,25],[120.3,22.6],[103.8,1.35],[100.5,13.75],[106.8,-6.2],[101.7,3.1],[106.7,10.8],[105.8,21],[120.98,14.6],[90.4,23.8],[67,24.9],[74.3,31.5],[73,33.7],[55.3,25.3],[54.4,24.5],[46.7,24.7],[51.5,25.3],[51.4,35.7],[44.4,33.3],[35.2,31.8],[31.2,30],[29,41],[32.9,39.9],[3.4,6.5],[36.8,-1.3],[28,-26.2],[18.4,-33.9],[-7.6,33.6],[37.6,55.75],[30.3,59.9],[2.35,48.85],[-.1,51.5],[13.4,52.5],[8.7,50.1],[11.6,48.1],[4.9,52.4],[12.5,41.9],[9.2,45.5],[-3.7,40.4],[2.2,41.4],[16.4,48.2],[21,52.2],[18.1,59.3],[10.75,59.9],[24.9,60.2],[-6.3,53.3],[-74,40.7],[-118.2,34],[-87.6,41.9],[-95.4,29.8],[-122.4,37.8],[-122.3,47.6],[-80.2,25.8],[-84.4,33.7],[-77,38.9],[-71.1,42.4],[-97,32.8],[-112,33.4],[-104.9,39.7],[-79.4,43.7],[-73.6,45.5],[-123.1,49.3],[-99.1,19.4],[-103.3,20.7],[-100.3,25.7],[-46.6,-23.5],[-43.2,-22.9],[-58.4,-34.6],[-70.6,-33.4],[-77,-12],[-74.1,4.7],[-66.9,10.5],[-47.9,-15.8],[151.2,-33.9],[144.96,-37.8],[153,-27.5],[115.9,-32],[174.8,-36.8]];function bo(n,t){let e=[];for(let i=0;i<Mo.length;i+=2){let s=Mo[i],r=Mo[i+1],a=1.4/Math.max(.2,Math.cos(r*Es));for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=(o+.5)/t-.5,h=(l+.5)/t-.5;e.push([s+c*a,r+h*1.4])}}return e}function wo(n,t){let e=0;for(let i of pl){let s=Math.abs(n-i[0]);s>180&&(s=360-s),s=Math.hypot(s*Math.cos(t*Es),t-i[1]),s<4&&(e+=(1-s/4)*(1-s/4))}return Math.min(1,e)}function ki(n,t,e=1){let i=document.createElement("canvas"),s=256,r=128;i.width=s,i.height=r;let a=i.getContext("2d");a.font='800 104px -apple-system, "Helvetica Neue", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle="#fff",a.fillText(n,s/2,r/2+4);let o=a.getImageData(0,0,s,r).data,l=[];for(let m=0;m<r;m++)for(let u=0;u<s;u++)o[(m*s+u)*4+3]>128&&l.push([(u-s/2)/s,-(m-r/2)/s]);let c=Mt(e),h=[];for(let m=0;m<t&&l.length;m++)h.push(l[Math.floor(c()*l.length)]);return h}function So(n,t,e,i,s=.6){let r=n.r;for(let a=0;a<e;a++)n.dot([t[0]+r()*(t[3]-t[0]),t[1]+r()*(t[4]-t[1]),t[2]+r()*(t[5]-t[2])],r()<.3?d.gold:i,s*(.3+r()))}function Bn(n,t,e,i={}){let s=Mt(i.seed||8),r=new W(i.seed||8);for(let a=t[0];a<=t[1];a+=e)for(let o=t[2];o<=t[3];o+=e){let l=Ge(i.c1||d.deep,i.c2||d.ice,s()*.5);r.dot([a+(s()-.5)*e*.3,i.y||.03,o+(s()-.5)*e*.3],l,.6)}r.build(n,i.parent,{dotW:i.w==null?.25:i.w})}function Qe(n,t,e,i,s,r=1,a,o){let l=n.r,c=o?N.norm(o):null;for(let h=0;h<i;h++){let m=l()*2-1,u=l()*6.283,g=Math.sqrt(1-m*m),x=[g*Math.cos(u),m,g*Math.sin(u)],_=c?.25+.75*Math.max(0,N.dot(x,c)):1;n.dot([t[0]+x[0]*e,t[1]+x[1]*e,t[2]+x[2]*e],s,r*_)}}function Ee(n,t,e,i,s,r,a=1,o="y",l){let c=n.r,h=l?N.norm(l):null;for(let m=0;m<s;m++){let u=c()*6.283,g=c()*i,x=Math.cos(u),_=Math.sin(u),f,p;o==="y"?(f=[t[0]+x*e,t[1]+g,t[2]+_*e],p=[x,0,_]):o==="x"?(f=[t[0]+g,t[1]+x*e,t[2]+_*e],p=[0,x,_]):(f=[t[0]+x*e,t[1]+_*e,t[2]+g],p=[x,_,0]);let y=h?.3+.7*Math.max(0,N.dot(p,h)):1;n.dot(f,r,a*y)}}var G2=1.85,jh=2.4,tu=1.3,eu=5,Rs=n=>n<0?0:n>1?1:n,kn=(n,t,e)=>{let i=Rs((e-n)/(t-n));return i*i*(3-2*i)},ml=(n,t)=>.1*Rs(n)+.07*t,nu=ml,iu=(n,t)=>Rs((n-t)/.4),W2=(n,t)=>Rs((n-.36-t)/.34),X2=(n,t)=>Rs((n-.5-t)/.38),su=n=>(n<10?"0":"")+n,ti=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function q2(n,t=14){let e=[],i="";return n.split(" ").forEach(s=>{let r=i?i+" "+s:s;i&&r.length>t?(e.push(i),i=s):i=r}),i&&e.push(i),e}function ru(n,t){let e=t.scenes,i=matchMedia("(prefers-reduced-motion: reduce)").matches,s=document.createElement("div");s.className="f2",n.appendChild(s),s.innerHTML='<canvas class="f2Gl" aria-hidden="true"></canvas><div class="f2Tx"></div><nav class="f2Rail" aria-label="Chains"></nav><button class="f2Idx" type="button">'+(t.indexLabel||"All")+'</button><div class="f2Msg" hidden></div>';let r=s.querySelector(".f2Gl"),a=s.querySelector(".f2Msg"),o=!1,l;function c(X){a.hidden=!1,a.innerHTML=ti(X)+(t.onReload?'<button type="button">Reload</button>':"");let it=a.querySelector("button");it&&(it.onclick=()=>{Me.destroy(),t.onReload()})}try{if(l=new Xs({canvas:r,antialias:!1,alpha:!1,powerPreference:"high-performance"}),!l.capabilities.isWebGL2)throw 0}catch{return c(t.noGL||"This look needs WebGL 2."),{destroy(){o=!0,s.remove()},go(){},cur:()=>0,ok:!1}}l.toneMapping=Qs,l.toneMappingExposure=1,l.setClearColor(0,1),r.addEventListener("webglcontextlost",X=>{X.preventDefault(),c(t.lost||"The film stopped.")},!1);let h=Math.max(1,s.clientWidth),m=Math.max(1,s.clientHeight),u=h*m>6e5,g=u?46e3:26e3,x=u?9e3:5e3,_=Math.min(window.devicePixelRatio||1,u?1.6:2),f=_;ue.dotBase.value=u?2.1:1.9;let p=`precision highp float; uniform vec2 uRes; uniform float uTime, uMix, uPR, uOff, uScan;
uniform vec4 a0, a1, a2, a3, a4, b0, b1, b2, b3, b4;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * nz(p); p = p * 2.03 + 1.7; a *= 0.5; } return s; }
vec3 stars(vec2 px, float cell, float dens, float br){ vec2 g = floor(px / cell), f = fract(px / cell); float h = h21(g); if (h > dens) return vec3(0.0);
  vec2 o = vec2(h21(g + 3.1), h21(g + 7.7)) * 0.8 + 0.1; float d = length(f - o) * cell / uPR; float b = pow(h21(g + 1.7), 5.0) * 2.2 + 0.12;
  float tw = 0.65 + 0.35 * sin(uTime * (0.6 + h * 4.0) + h * 40.0); float t = h21(g + 9.3);
  vec3 c = t < 0.15 ? vec3(1.0, 0.75, 0.4) : t < 0.45 ? vec3(0.6, 0.78, 1.0) : vec3(0.95, 0.95, 1.0);
  return c * b * tw * br * exp(-d * d * 1.6); }
vec3 sky(vec4 p0, vec4 p1, vec4 p2, vec4 p3, vec4 p4, vec2 uv, vec2 px){
  vec2 q = (px - 0.5 * uRes) / uRes.y + vec2(uOff, 0.0);
  vec3 c = p4.rgb * smoothstep(0.1, 1.0, uv.y);
  c += p3.rgb * p3.a * exp(-abs(uv.y - p2.a) * 6.0);
  float an = p0.z; vec2 dir = vec2(cos(an), sin(an)), nr = vec2(-dir.y, dir.x);
  float dist = dot(q - vec2(p0.w, p4.a), nr), along = dot(q, dir), bw = p1.a;
  float band = exp(-dist * dist / (bw * bw));
  float n = fbm(vec2(along * 2.6, dist * 5.0) + 3.7), dust = smoothstep(0.42, 0.78, fbm(vec2(along * 4.5, dist * 11.0) + 9.1));
  vec3 bc = mix(p1.rgb, p2.rgb, smoothstep(0.35, 0.8, n));
  c += bc * band * (0.2 + 1.0 * n * n) * (1.0 - 0.8 * dust) * p0.y;
  vec3 s = stars(px, 9.0 * uPR, 0.10, 1.0) + stars(px + 37.0, 23.0 * uPR, 0.22, 1.6) + stars(px + 11.0, 5.0 * uPR, 0.06 + 0.5 * band * p0.y, 0.5);
  return c + s * p0.x;
}
void main(){ vec2 uv = gl_FragCoord.xy / uRes, px = gl_FragCoord.xy;
  vec3 c = mix(sky(a0, a1, a2, a3, a4, uv, px), sky(b0, b1, b2, b3, b4, uv, px), uMix);
  vec2 v = uv - 0.5; c *= 1.0 - 0.55 * dot(v, v);
  float on = smoothstep(-1.25, -1.0, uScan) * (1.0 - smoothstep(1.0, 1.25, uScan)), dx = (px.x - (uScan * 0.5 + 0.5) * uRes.x) / uPR, vy = exp(-pow((uv.y - 0.5) / 0.27, 2.0));
  c += vec3(0.62, 0.8, 1.0) * (exp(-dx * dx / 0.8) * 0.2 + exp(-abs(dx) / 40.0) * 0.04 + (dx < 0.0 ? exp(dx / 220.0) * 0.018 : 0.0)) * vy * on;
  gl_FragColor = vec4(c, 1.0); }`,y={uRes:{value:new ft},uTime:ue.time,uMix:{value:0},uPR:{value:1},uOff:{value:0},uScan:ue.scan};["a","b"].forEach(X=>{for(let it=0;it<5;it++)y[X+it]={value:new We}});let v=new Ni,b=new Ui(-1,1,1,-1,0,1),M=new De;M.setAttribute("position",new me(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let w=new Je(M,new be({uniforms:y,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:p,depthWrite:!1,depthTest:!1}));w.frustumCulled=!1,v.add(w);function E(X,it){let rt=it.sky,Ht=Et=>new re(Et),At=Ht(rt.band1),Kt=Ht(rt.band2),ee=Ht(rt.hz),Dt=Ht(rt.top);y[X+0].value.set(rt.star,rt.band,rt.ang,rt.bx),y[X+1].value.set(At.r,At.g,At.b,rt.bw),y[X+2].value.set(Kt.r,Kt.g,Kt.b,rt.hzY),y[X+3].value.set(ee.r,ee.g,ee.b,rt.hzK),y[X+4].value.set(Dt.r,Dt.g,Dt.b,rt.by||.15)}let z=new Ni,S=new ln(32,h/m,.1,400),R=new Array(e.length).fill(null),G=0,Q=new Array(e.length).fill(0),F=new $e(4,4),I=new Ni;function T(X){if(R[X])return Q[X]=++G,R[X];let it=e[X].build();it.i=X,it.makeSamples(g,100+X),it.dotify(g,1.5),it.fade.value=0,I.add(it.group),it.update(ue.time.value,0,0),Ot(it,0,S);let rt=l.getRenderTarget();return l.setRenderTarget(F),l.render(I,S),l.setRenderTarget(rt),z.add(it.group),it.group.visible=!1,R[X]=it,Q[X]=++G,D(),it}function D(){let X=R.map((rt,Ht)=>rt?Ht:-1).filter(rt=>rt>=0);if(X.length<=eu)return;let it=new Set([bt,vt?vt.a:-1,vt?vt.b:-1,bt+1,bt-1]);X.filter(rt=>!it.has(rt)).sort((rt,Ht)=>Q[rt]-Q[Ht]).slice(0,X.length-eu).forEach(rt=>{R[rt].dispose(),R[rt]=null})}let C=`attribute vec3 aA, aB, aCA, aCB; attribute vec4 aR; varying vec3 vC; varying float vA;
uniform mat4 uVA, uVB; uniform float uF, uPR, uTime, uAlpha, uBase, uSkipA, uRM; uniform vec2 uFog; uniform vec3 uFogC;
void main(){
  vec4 a = uVA * vec4(aA, 1.0), b = uVB * vec4(aB, 1.0);
  vec4 pa = projectionMatrix * a, pb = projectionMatrix * b;
  float sxa = clamp(pa.x / pa.w * 0.5 + 0.5, 0.0, 1.0), sxb = clamp(pb.x / pb.w * 0.5 + 0.5, 0.0, 1.0);
  float u1 = max(uSkipA, clamp((uF - (0.10 * sxa + 0.07 * aR.x)) / 0.40, 0.0, 1.0));
  float u2 = clamp((uF - 0.36 - (0.10 * sxb + 0.07 * aR.y)) / 0.34, 0.0, 1.0);
  float e1 = 1.0 - pow(1.0 - u1, 3.0), e2 = 1.0 - pow(1.0 - u2, 4.0);
  vec3 base = mix(a.xyz, b.xyz, e2);
  float sp = e1 * (1.0 - e2) * (1.0 - uRM);
  float k = mix(0.2, 0.93, aR.z);
  float ang = sp * (aR.w - 0.5) * 1.4;
  vec3 p = base;
  p.xy = mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * p.xy * (1.0 + sp * 0.35);
  p.z = mix(base.z, -0.8 - aR.w * 1.6, sp * k);
  p.xy += sp * vec2(sin(aR.w * 53.0 + uTime * 1.3), cos(aR.z * 41.0 + uTime * 1.1)) * 0.05 * -base.z;
  gl_Position = projectionMatrix * vec4(p, 1.0);
  float dz = max(0.01, -base.z), fg = smoothstep(uFog.x, uFog.y, dz);
  float s0 = uBase * uPR * clamp(uFog.x * 0.8 / dz, 0.9, 1.2), s = s0 * clamp(base.z / min(-0.05, p.z), 1.0, 40.0);
  gl_PointSize = min(s, 54.0 * uPR);
  vC = mix(aCA, aCB, e2) * (1.0 + sp * 0.5); vC = mix(vC, uFogC * dot(vC, vec3(0.333)) * 1.4, fg * 0.4 * (1.0 - sp));
  vA = uAlpha * pow(s0 / max(s0, gl_PointSize), 1.25) * (1.0 - 0.3 * fg * (1.0 - sp));
}`,U=new De,B=new Float32Array(g*3),H=new Float32Array(g*3),j=new Float32Array(g*3),st=new Float32Array(g*3),Z=new Float32Array(g*4);{let X=Mt(77);for(let it=0;it<g*4;it++)Z[it]=X()}U.setAttribute("position",new me(new Float32Array(g*3),3)),[["aA",B,3],["aB",H,3],["aCA",j,3],["aCB",st,3],["aR",Z,4]].forEach(X=>U.setAttribute(X[0],new me(X[1],X[2])));let tt={uVA:{value:new Fe},uVB:{value:new Fe},uF:{value:0},uPR:ue.pr,uTime:ue.time,uAlpha:{value:0},uBase:ue.dotBase,uSkipA:{value:0},uRM:{value:i?1:0},uFog:ue.fog,uFogC:ue.fogC},ot=new bn(U,new be({uniforms:tt,vertexShader:C,fragmentShader:Qn,transparent:!0,depthTest:!1,depthWrite:!1,blending:dn}));ot.frustumCulled=!1,ot.visible=!1,ot.renderOrder=9;let wt=new Ni;wt.add(ot);let St=`attribute vec2 aA, aB, aD; attribute vec3 aCA, aCB; attribute vec4 aR;
uniform vec2 uRes, uCen; uniform float uF, uPR, uTime, uBase, uRM; varying vec3 vC; varying float vA;
void main(){
  float u1 = clamp((uF - aD.x) / 0.40, 0.0, 1.0), u2 = clamp((uF - 0.36 - aD.y) / 0.34, 0.0, 1.0), w = clamp((uF - 0.5 - aD.y) / 0.38, 0.0, 1.0);
  float m1 = clamp((u1 - 0.12) / 0.88, 0.0, 1.0), m2 = clamp(u2 / 0.85, 0.0, 1.0);
  float e1 = 1.0 - pow(1.0 - m1, 3.0), e2 = 1.0 - pow(1.0 - m2, 4.0);
  vec2 base = mix(aA, aB, e2);
  float sp = e1 * (1.0 - e2) * (1.0 - uRM), k = mix(0.25, 1.0, aR.z);
  float ang = sp * (aR.w - 0.5) * 1.2; vec2 d = base - uCen;
  vec2 p = uCen + mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * d * (1.0 + sp * k * 2.4) + sp * vec2(sin(aR.w * 53.0 + uTime * 1.3), cos(aR.z * 41.0 + uTime)) * 60.0;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
  float g = 1.0 + sp * k * 7.0; gl_PointSize = min(uBase * uPR * g, 50.0 * uPR);
  vC = mix(aCA, aCB, e2) * (1.0 + sp * 0.4);
  vA = smoothstep(0.0, 0.12, u1) * (1.0 - smoothstep(0.35, 1.0, w)) * pow(1.0 / g, 1.2);
}`,kt=new De,Xt=new Float32Array(x*2),Lt=new Float32Array(x*2),Gt=new Float32Array(x*3),O=new Float32Array(x*3),dt=new Float32Array(x*2),nt=new Float32Array(x*4);{let X=Mt(78);for(let it=0;it<x*4;it++)nt[it]=X()}kt.setAttribute("position",new me(new Float32Array(x*3),3)),[["aA",Xt,2],["aB",Lt,2],["aCA",Gt,3],["aCB",O,3],["aD",dt,2],["aR",nt,4]].forEach(X=>kt.setAttribute(X[0],new me(X[1],X[2])));let ut={uRes:{value:new ft},uCen:{value:new ft},uF:{value:0},uPR:ue.pr,uTime:ue.time,uBase:{value:1.9},uRM:{value:i?1:0}},et=new bn(kt,new be({uniforms:ut,vertexShader:St,fragmentShader:Qn,transparent:!0,depthTest:!1,depthWrite:!1,blending:dn}));et.frustumCulled=!1,et.visible=!1,et.renderOrder=10,wt.add(et);let Pt=[{k:t.intro.k,t:[[[t.intro.t[0],0],[t.intro.t[1],1]]],nums:t.intro.nums,hint:t.hint}];t.chains.forEach((X,it)=>Pt.push({k:su(it+1)+" / "+su(t.chains.length)+" \xB7 "+X.group,t:q2(X.name).map(rt=>[[rt,0]]),items:e[it+1].items,nums:[[X.n,"companies"],[X.lv,"levels","b"],[X.wk,"weak points","w"]],id:X.id}));let xt=s.querySelector(".f2Tx"),P=[],A=[],Y=[],at=[];Pt.forEach(X=>{let it=document.createElement("section");it.className="f2S",it.setAttribute("aria-label",X.t.map(rt=>rt.map(Ht=>Ht[0]).join("")).join(" ")),it.innerHTML='<div class="f2K">'+ti(X.k)+'</div><h2 class="f2Big">'+X.t.map((rt,Ht)=>'<span class="f2Ln"><i class="f2Bl"></i>'+rt.map(At=>At[0].split("").map(Kt=>Kt===" "?" ":'<span class="f2Ch'+(At[1]?" g":"")+'" data-l="'+Ht+'">'+ti(Kt)+"</span>").join("")).join("")+"</span>").join("<br>")+"</h2>"+(X.items?'<div class="f2Items">'+ti(X.items)+"</div>":"")+'<div class="f2Nums">'+X.nums.map(rt=>'<span class="'+(rt[2]||"")+'"><em>'+ti(rt[0])+"</em>"+ti(rt[1])+"</span>").join("")+"</div>"+(X.id?'<button class="f2Go" type="button" data-go="'+ti(X.id)+'">'+ti(t.goLabel||"Open this chain")+" \u2192</button>":"")+(X.hint?'<div class="f2Hint"><i></i>'+ti(X.hint)+"</div>":""),xt.appendChild(it),P.push(it)}),xt.addEventListener("click",X=>{let it=X.target.closest("[data-go]");it&&!vt&&t.onOpen&&t.onOpen(it.dataset.go)});let ct=0,lt=0;function Nt(){let X=s.getBoundingClientRect();ct=X.left,lt=X.top,P.forEach((it,rt)=>{let Ht=it.style.visibility;it.style.visibility="hidden";let At=it.querySelector(".f2Big"),Kt=it.getBoundingClientRect().width,ee=0;At.style.fontSize="",At.querySelectorAll(".f2Ln").forEach(te=>{ee=Math.max(ee,te.getBoundingClientRect().width)}),ee>Kt&&Kt>0&&(At.style.fontSize=(parseFloat(getComputedStyle(At).fontSize)*Kt/ee*.98).toFixed(1)+"px");let Dt=Mt(500+rt),Et=Array.from(it.querySelectorAll(".f2Bl")).map(te=>te.getBoundingClientRect().top-lt);A[rt]=Array.from(it.querySelectorAll(".f2Ch")).map(te=>{te.style.opacity="";let de=te.getBoundingClientRect(),cn=Dt(),En=(de.left-ct+de.width/2)/h;return{el:te,x:de.left-ct,w:de.width,y:de.top-lt,h:de.height,sx:En,dl:ml(En,cn),da:nu(En,cn),base:Et[+te.dataset.l],ch:te.textContent.toUpperCase(),g:te.classList.contains("g"),o:-1}}),Y[rt]=Array.from(it.querySelectorAll(".f2K,.f2Items,.f2Nums,.f2Go,.f2Hint")).map(te=>{te.style.opacity="",te.style.transform="";let de=te.getBoundingClientRect(),cn=Dt(),En=(de.left-ct+de.width/2)/h;return{el:te,dl:ml(En,cn),da:nu(En,cn),o:-1}}),it.style.visibility=Ht,it._on=void 0}),at=[],Ct=""}function _t(X){if(at[X]!==void 0)return at[X];let it=A[X];if(!it||!it.length)return at[X]=null;let rt=getComputedStyle(P[X].querySelector(".f2Big")),Ht=rt.fontStyle+" "+rt.fontWeight+" "+rt.fontSize+" "+rt.fontFamily,At=1e9,Kt=1e9,ee=-1e9,Dt=-1e9;it.forEach(ve=>{At=Math.min(At,ve.x),Kt=Math.min(Kt,ve.y),ee=Math.max(ee,ve.x+ve.w),Dt=Math.max(Dt,ve.y+ve.h)}),At=Math.floor(At-6),Kt=Math.floor(Kt-6);let Et=Math.ceil(ee-At+12),te=Math.ceil(Dt-Kt+12);if(Et<2||te<2)return at[X]=null;let de=document.createElement("canvas");de.width=Et,de.height=te;let cn=de.getContext("2d");cn.font=Ht,cn.textBaseline="alphabetic",it.forEach(ve=>{cn.fillStyle=ve.g?"#F2B04A":"#F4F1EA",cn.fillText(ve.ch,ve.x-At,ve.base-Kt)});let En=cn.getImageData(0,0,Et,te).data,yi=[];for(let ve=0;ve<te;ve++)for(let Vn=0;Vn<Et;Vn++)En[(ve*Et+Vn)*4+3]>140&&yi.push(Vn,ve);if(!yi.length)return at[X]=null;let Mi={p:new Float32Array(x*2),c:new Float32Array(x*3),li:new Uint16Array(x)},Ro=Mt(900+X),Co=ve=>(ve/=255,ve<=.04045?ve/12.92:Math.pow((ve+.055)/1.055,2.4));for(let ve=0;ve<x;ve++){let Vn=Math.floor(Ro()*yi.length/2)*2,Po=(yi[Vn+1]*Et+yi[Vn])*4,Yl=yi[Vn]+Ro()+At,Zl=yi[Vn+1]+Ro()+Kt;Mi.p[ve*2]=Yl,Mi.p[ve*2+1]=Zl,Mi.c[ve*3]=Co(En[Po])*1.3,Mi.c[ve*3+1]=Co(En[Po+1])*1.3,Mi.c[ve*3+2]=Co(En[Po+2])*1.3;let Kl=0,Jl=1e9;for(let ar=0;ar<it.length;ar++){let Gi=it[ar],$l=Math.abs(Yl-Gi.x-Gi.w/2)/Math.max(1,Gi.w)+Math.abs(Zl-Gi.y-Gi.h/2)/Math.max(1,Gi.h);$l<Jl&&(Jl=$l,Kl=ar)}Mi.li[ve]=Kl}return at[X]=Mi}let Ct="";function qt(X,it){let rt=X+","+it;if(rt===Ct)return;Ct=rt;let Ht=_t(it),At=X>=0?_t(X):null,Kt=A[it],ee=X>=0?A[X]:null,Dt=Mt(31);if(!Ht){et.visible=!1;return}for(let Et=0;Et<x;Et++){let te=Kt[Ht.li[Et]];if(Lt[Et*2]=Ht.p[Et*2],Lt[Et*2+1]=Ht.p[Et*2+1],O[Et*3]=Ht.c[Et*3],O[Et*3+1]=Ht.c[Et*3+1],O[Et*3+2]=Ht.c[Et*3+2],dt[Et*2+1]=te.da,At){let de=ee[At.li[Et]];Xt[Et*2]=At.p[Et*2],Xt[Et*2+1]=At.p[Et*2+1],Gt[Et*3]=At.c[Et*3],Gt[Et*3+1]=At.c[Et*3+1],Gt[Et*3+2]=At.c[Et*3+2],dt[Et*2]=de.dl}else{let de=Dt()*6.283,cn=(.5+Dt())*Math.max(h,m)*.7;Xt[Et*2]=h*.5+Math.cos(de)*cn,Xt[Et*2+1]=m*.5+Math.sin(de)*cn,Gt[Et*3]=O[Et*3]*.6,Gt[Et*3+1]=O[Et*3+1]*.6,Gt[Et*3+2]=O[Et*3+2]*.6,dt[Et*2]=-1}}["aA","aB","aCA","aCB","aD"].forEach(Et=>{kt.attributes[Et].needsUpdate=!0}),et.visible=!0}function ie(X,it){it=Math.round(it*1e3)/1e3,X.o!==it&&(X.o=it,X.el.style.opacity=it)}function ht(X,it,rt){P.forEach((Ht,At)=>{let Kt=it>=0&&At===it?"B":At===X?it>=0?"A":"H":"",ee=Kt!=="";Ht._on!==ee&&(Ht._on=ee,Ht.style.visibility=ee?"visible":"hidden"),ee&&((A[At]||[]).forEach(Dt=>ie(Dt,Kt==="A"?1-kn(0,.12,iu(rt,Dt.dl)):Kt==="B"?kn(.1,.9,X2(rt,Dt.da)):1)),(Y[At]||[]).forEach(Dt=>{let Et,te,de;Kt==="A"?(Et=iu(rt,Dt.dl),te=1-kn(0,.6,Et),de=-16*Et):Kt==="B"?(Et=W2(rt,Dt.da),te=kn(.3,1,Et),de=16*(1-Et)):(te=1,de=0),Dt.o!==te&&(Dt.o=te,Dt.el.style.opacity=te.toFixed(3),Dt.el.style.transform=de?"translate3d(0,"+de.toFixed(1)+"px,0)":"",Dt.el.style.pointerEvents=te>.6?"":"none")}))})}function pe(){return h>=760&&h>m*.9}function ce(){return pe()?[.635,.5]:[.5,.33]}function $t(){let X=h/m;return X>=1.2?32:X<=.6?46:46-(X-.6)/.6*14}function Ot(X,it,rt){let Ht=X.cam,At=pe(),Kt=i?0:1,ee=h/m,Dt=Ht.dist*(At?1:(Ht.distP||1.45)*Math.max(1,.75/ee*.9))*(1-.02*Kt*Math.sin(it*.11)),Et=Ht.yaw+Kt*(Ht.sway==null?.05:Ht.sway)*Math.sin(it*.13),te=Ht.pitch+Kt*.012*Math.sin(it*.09),de=At?Ht.t:Ht.tP||Ht.t;rt.position.set(de[0]+Dt*Math.sin(Et)*Math.cos(te),de[1]+Dt*Math.sin(te),de[2]+Dt*Math.cos(Et)*Math.cos(te)),rt.lookAt(de[0],de[1],de[2]),rt.updateMatrixWorld(!0),ue.fog.value.set(Dt*1.3,Dt*5.5),y.uOff.value=Kt*.02*Math.sin(it*.13)}let It=new $e(4,4,{type:gn,samples:u?4:2}),Wt=new vo(l,It),xe=new ws(v,b);Wt.addPass(xe);let Ce=new ws(z,S);Ce.clear=!1,Wt.addPass(Ce);let oe=new ws(wt,S);oe.clear=!1,Wt.addPass(oe);let pt=new Ss(new ft(h,m),.42,.35,.2);Wt.addPass(pt),Wt.addPass(new yo);let k=new bs({uniforms:{tDiffuse:{value:null},uRes:{value:new ft(1,1)},uTime:ue.time,uGr:{value:i?0:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTime, uGr; varying vec2 vUv;
float h(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
void main(){ vec2 c = vUv - 0.5; float e = dot(c, c), ca = 0.006 * e;
  vec3 col = vec3(texture2D(tDiffuse, vUv + c * ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - c * ca).b);
  float r = length(c * vec2(uRes.x / uRes.y, 1.0)); col *= mix(1.0, 0.7, smoothstep(0.35, 0.95, r));
  col += (h(vUv * uRes + fract(uTime * 7.13) * vec2(311.0, 173.0)) - 0.5) * 0.02 * uGr;
  gl_FragColor = vec4(col, 1.0); }`});Wt.addPass(k);function mt(){h=Math.max(1,s.clientWidth),m=Math.max(1,s.clientHeight),l.setPixelRatio(f),l.setSize(h,m,!1),Wt.setPixelRatio(f),Wt.setSize(h,m),r.style.width=h+"px",r.style.height=m+"px",S.fov=$t(),S.aspect=h/m;let X=ce();S.setViewOffset(h,m,(.5-X[0])*h,(.5-X[1])*m,h,m),S.updateProjectionMatrix(),ue.pr.value=f,ue.scale.value=m*f/(2*Math.tan(S.fov*Math.PI/360)),k.uniforms.uRes.value.set(h*f,m*f),y.uRes.value.set(h*f,m*f),y.uPR.value=f,ut.uRes.value.set(h,m),ut.uCen.value.set(X[0]*h,X[1]*m),Yt(),Nt()}let yt=X=>{let it=X-1;if(it<0)return 9;let rt=-1.3+it%9*.76;return rt>3.5?9:rt},bt=Math.max(0,Math.min(e.length-1,t.start|0)),vt=null,fe=0,Qt=null,Pe=0,Te=()=>performance.now()/1e3,_e=new Fe,Ze=new Fe;function sn(X,it,rt,Ht){let At=Te(),Kt=T(it);if(rt){let ee=Mt(5);for(let Dt=0;Dt<g;Dt++){let Et=ee()*6.283,te=2+ee()*14;B[Dt*3]=Math.cos(Et)*te,B[Dt*3+1]=Math.sin(Et)*te*.7,B[Dt*3+2]=-3-ee()*30}_e.identity()}else{let ee=T(X);Ot(ee,Math.max(0,At-fe),S),_e.copy(S.matrixWorldInverse),ee.worldSamples(B),j.set(ee.samples.C)}if(Kt.update(ue.time.value,0,0),Ot(Kt,0,S),Ze.copy(S.matrixWorldInverse),Kt.worldSamples(H),st.set(Kt.samples.C),rt)for(let ee=0;ee<g*3;ee++)j[ee]=st[ee]*.7;tt.uVA.value.copy(_e),tt.uVB.value.copy(Ze),tt.uSkipA.value=rt?1:0,["aA","aB","aCA","aCB"].forEach(ee=>{U.attributes[ee].needsUpdate=!0}),qt(rt?-1:X,it),rt||E("a",R[X]),E("b",Kt),vt={a:rt?-1:X,b:it,t0:Te(),dur:i?.45:Ht||(rt?jh:G2),lt0:Math.max(0,At-fe)},ot.visible=!0,clearTimeout(Pe),!rt&&t.onTurn&&t.onTurn(it)}function Nn(X){o||vt||X===bt||X<0||X>=e.length||sn(bt,X,!1)}function sr(){clearTimeout(Pe),Pe=setTimeout(function X(){if(o)return;if(vt||!ze()){Pe=setTimeout(X,400);return}let it=[bt+1,bt-1].find(rt=>rt>=0&&rt<e.length&&!R[rt]);it!=null&&(T(it),Pe=setTimeout(X,450))},600)}let ei=()=>!o&&ze()&&(!t.canInput||t.canInput()),ni=0,_i=0,vi=!1;function rr(X){if(!ei())return;X.preventDefault();let it=performance.now(),rt=it-_i;if(_i=it,vt){vi=!0;return}if(vi)if(rt>220)vi=!1;else return;rt>300&&(ni=0),ni+=X.deltaY+X.deltaX*.5,Math.abs(ni)>40&&(Nn(bt+(ni>0?1:-1)),ni=0,vi=!0)}let Ls=0,or=0,Vi=!1,L=!1;function q(X){X.touches.length===1&&(Ls=X.touches[0].clientX,or=X.touches[0].clientY,Vi=!1,L=Ls<30)}function J(X){if(!ei()||(L||X.preventDefault(),L||Vi||vt||X.touches.length!==1))return;let it=Ls-X.touches[0].clientX,rt=or-X.touches[0].clientY;Math.abs(rt)>34&&Math.abs(rt)>=Math.abs(it)?(Vi=!0,Nn(bt+(rt>0?1:-1))):Math.abs(it)>48&&(Vi=!0,Nn(bt+(it>0?1:-1)))}function $(X){if(!ei()||X.metaKey||X.ctrlKey||X.altKey)return;let it=X.target;if(it&&(it.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(it.tagName)))return;let rt=X.key;rt==="ArrowDown"||rt==="PageDown"||rt===" "||rt==="ArrowRight"?(X.preventDefault(),Nn(bt+1)):(rt==="ArrowUp"||rt==="PageUp"||rt==="ArrowLeft")&&(X.preventDefault(),Nn(bt-1))}s.addEventListener("wheel",rr,{passive:!1}),s.addEventListener("touchstart",q,{passive:!0}),s.addEventListener("touchmove",J,{passive:!1}),document.addEventListener("keydown",$);let K=s.querySelector(".f2Rail");Pt.forEach((X,it)=>{let rt=document.createElement("button");rt.type="button",rt.setAttribute("aria-label",P[it].getAttribute("aria-label")),rt.onclick=()=>Nn(it),K.appendChild(rt)});let Tt=K.querySelectorAll("button"),zt=-1;function Yt(){let X=Math.max(10,Math.min(22,Math.floor(m*.72/Tt.length)));K.style.setProperty("--h",X+"px")}s.querySelector(".f2Idx").onclick=()=>{t.onIndex&&t.onIndex()};let Zt=Te(),se=0,Jt=performance.now(),jt=0,we=0,rn=Te();function ze(){return!document.hidden&&s.isConnected&&s.offsetParent!==null&&(!t.visible||t.visible())}function _n(){if(we=0,o)return;if(we=requestAnimationFrame(_n),!ze()){Zt=Te();return}(s.clientWidth!==h||s.clientHeight!==m)&&mt();let X=Qt?Qt.t:Te(),it=Math.min(.1,X-Zt);Zt=X,ue.time.value=i?0:X-rn;let rt=bt,Ht=-1,At=0;if(vt&&(At=Qt&&Qt.f!=null?Qt.f:Rs((X-vt.t0)/vt.dur),rt=vt.a,Ht=vt.b,At>=1&&!Qt&&(bt=vt.b,fe=X,vt=null,rt=bt,Ht=-1,At=0,ot.visible=!1,et.visible=!1,t.onChange&&t.onChange(bt),sr(),D())),R.forEach((Dt,Et)=>{if(!Dt)return;let te=0;if(Ht<0?te=Et===rt?1:0:Et===rt?te=1-kn(0,.14,At):Et===Ht&&(te=kn(.6,1,At)),Dt.fade.value=te,Dt.group.visible=te>.001,Dt.group.visible){let de=Ht>=0?Et===Ht?0:vt.lt0:Qt&&Qt.lt!=null?Qt.lt:Math.max(0,X-fe);Dt.update(ue.time.value,it,de)}}),Ht>=0)tt.uF.value=At,ut.uF.value=At,tt.uAlpha.value=(vt.a<0?kn(0,.25,At):kn(0,.14,At))*(1-kn(.6,1,At)),y.uMix.value=vt.a<0?1:kn(.35,.75,At),At<.5&&vt.a>=0?Ot(R[rt],vt.lt0,S):Ot(R[Ht],0,S),ue.scan.value=9;else{let Dt=Qt&&Qt.lt!=null?Qt.lt:Math.max(0,X-fe);y.uMix.value=0,ae(rt),Ot(R[rt],Dt,S),ue.scan.value=i?9:yt(Dt)}ht(rt,Ht,At),Wt.render(it);let Kt=Ht>=0&&At>.5?Ht:rt;Kt!==zt&&(zt=Kt,Tt.forEach((Dt,Et)=>Dt.classList.toggle("on",Et===Kt))),se++;let ee=performance.now();if(ee-Jt>1500){let Dt=se*1e3/(ee-Jt);!Qt&&Dt<42&&f>1?++jt>=2&&(jt=0,f=Math.max(1,f-.2),mt()):jt=0,se=0,Jt=ee,Me.fps=Math.round(Dt),Me.pr=f}}let Se=-2;function ae(X){Se!==X&&(Se=X,E("a",R[X]))}let ii=window.ResizeObserver?new ResizeObserver(()=>{!o&&s.clientWidth&&(s.clientWidth!==h||s.clientHeight!==m)&&mt()}):null;ii&&ii.observe(s);let Me={ok:!0,fps:0,pr:f,go(X){Nn(X)},cur:()=>bt,busy:()=>!!vt,resume(){o||we||(we=requestAnimationFrame(_n))},replay(X){o||(vt=null,Qt=null,bt=Math.max(0,Math.min(e.length-1,X==null?bt:X)),R.forEach(it=>{it&&(it.group.visible=!1)}),sn(-1,bt,!0,tu),Se=-2,Me.resume())},relayout(){o||mt()},destroy(){o||(o=!0,clearTimeout(Pe),we&&cancelAnimationFrame(we),ii&&ii.disconnect(),document.removeEventListener("keydown",$),R.forEach(X=>{X&&X.dispose()}),U.dispose(),kt.dispose(),ot.material.dispose(),et.material.dispose(),M.dispose(),w.material.dispose(),It.dispose(),F.dispose(),Wt.dispose&&Wt.dispose(),l.dispose(),s.remove())},_rest(X,it=0){vt=null,bt=X,T(X),Qt={t:Te(),lt:it},fe=Te()-it,ot.visible=!1,et.visible=!1,Se=-2},_at(X,it,rt){Qt=null,vt=null,bt=X,fe=Te(),X>=0&&T(X),sn(X,it,X<0),Qt={t:Te(),f:rt}},_live(){Qt=null},_built:()=>R.map((X,it)=>X?it:-1).filter(X=>X>=0)};return mt(),document.fonts&&document.fonts.load&&document.fonts.load("600 80px Oswald").then(()=>{o||Nt()},()=>{}),T(bt),E("a",R[bt]),E("b",R[bt]),i?(fe=Te(),sr()):sn(-1,bt,!0,t.start?tu:jh),Me.resume(),Me}function gl(n,t,e={}){let i=new Rt,s=Mt(e.seed||11),r=new W(e.seed||11);for(let[c,h]of bo(t,e.sub||2)){let m=wo(c,h),u=jn(c,h,t*1.002),g=m>.04?Ge(d.blue,d.gold,Math.min(1,m*1.5)):Ge(d.blue,d.ice,s()*.25);r.dot(u,g,(e.landK||1)*(.75+m*1.7+s()*.35),e.dot||.034,m>.25?.45:.15)}let a=e.ocean||7e3,o=Math.PI*(3-Math.sqrt(5));for(let c=0;c<a;c++){let h=1-2*(c+.5)/a,m=Math.sqrt(1-h*h),u=c*o;r.dot([Math.cos(u)*m*t,h*t,Math.sin(u)*m*t],d.deep,.32,(e.dot||.034)*.7,0)}for(let c of pl){let h=jn(c[0],c[1],t*1.004);r.dot(h,d.gold,3.4,(e.dot||.034)*1.9,.35);for(let m=0;m<6;m++){let u=jn(c[0]+(s()-.5)*3,c[1]+(s()-.5)*2.2,t*1.003);r.dot(u,d.gold,1.6,(e.dot||.034)*1.1,.5)}}for(let c=-60;c<=60;c+=30){let h=[];for(let m=-180;m<=180;m+=4)h.push(jn(m,c,t*1.001));r.poly(h,d.blue,c===0?.35:.16,.8)}for(let c=-180;c<180;c+=30){let h=[];for(let m=-84;m<=84;m+=4)h.push(jn(c,m,t*1.001));r.poly(h,d.blue,.14,.8)}r.build(n,i,{spacing:.12,lineW:.25*(e.w||1),dotW:e.w||1});let l=new Je(new _s(t*.997,64,40),new zn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4}));return l.renderOrder=0,i.add(l),i}function xl(){let n=new Bt("earth"),t=5,e=Mt(12),i=new Rt;i.rotation.z=.3,i.rotation.x=.18,n.add(i);let s=new Rt;i.add(s),s.add(gl(n,t,{seed:11,haloK:.55,atmK:1.8}));let r={IN:[78,21],CN:[114,30],JP:[139,36],US:[-97,38],DE:[10,51],AE:[54,24],BR:[-47,-15],AU:[134,-25],KR:[127.8,36.3],TW:[121,23.7],SG:[103.8,1.3],SA:[45,24],ZA:[28,-26],NL:[4.9,52.4],MX:[-99,19.4],RU:[37.6,55.7]},a=[["IN","US"],["IN","CN"],["IN","AE"],["IN","DE"],["IN","SG"],["IN","JP"],["IN","SA"],["IN","ZA"],["IN","AU"],["CN","US"],["TW","US"],["KR","DE"],["JP","AU"],["BR","CN"],["NL","US"],["MX","US"],["RU","CN"],["AE","NL"],["SG","AU"],["SA","CN"],["TW","NL"],["KR","US"],["IN","NL"],["IN","RU"]],o=[],l=new W(13);for(let[u,g]of a){let x=N.norm(jn(r[u][0],r[u][1],1)),_=N.norm(jn(r[g][0],r[g][1],1)),f=Math.acos(Math.max(-1,Math.min(1,N.dot(x,_)))),p=[];for(let v=0;v<=48;v++){let b=v/48,M=Math.sin((1-b)*f)/Math.sin(f),w=Math.sin(b*f)/Math.sin(f),E=t*(1.005+(.06+f*.16)*Math.sin(Math.PI*b));p.push([(x[0]*M+_[0]*w)*E,(x[1]*M+_[1]*w)*E,(x[2]*M+_[2]*w)*E])}let y=u==="IN"||g==="IN";l.poly(p,y?d.gold:d.blue,y?1.1:.8,y?1.5:1.1),o.push(p)}for(let u in r){let g=jn(r[u][0],r[u][1],t*1.01);l.dot(g,u==="IN"?d.gold:d.white,u==="IN"?5:2.6,u==="IN"?.16:.1,.3)}l.build(n,s,{spacing:.1,lineW:1.2}),Ut(n,o,{parent:s,count:70,trail:7,speed:2.2,size:.07,spacing:.09,color:d.gold,k:3.2,seed:9,w:.4}),Ut(n,o.map(u=>u.slice().reverse()),{parent:s,count:30,trail:6,speed:1.6,size:.055,spacing:.08,color:d.blue,head:d.ice,k:2.6,seed:19,sample:!1});let c=new Rt;c.rotation.x=1.25,c.rotation.y=.35,i.add(c);let h=new W(14);for(let u=0;u<5200;u++){let g=e()*Math.PI*2,x=6.9+(e()-.5)*.18+(e()<.25?(e()-.5)*.9:0);h.dot([Math.cos(g)*x,(e()-.5)*.05,Math.sin(g)*x],e()<.12?d.gold:d.blue,.5+e()*.9,.02+e()*.012,.4)}h.build(n,c,{dotW:.35});let m=[];for(let u=0;u<=120;u++){let g=u/120*Math.PI*2;m.push([Math.cos(g)*6.9,0,Math.sin(g)*6.9])}return Ut(n,[m],{parent:c,count:10,trail:10,speed:1.4,size:.08,spacing:.12,color:d.gold,k:3,seed:4,sample:!1}),n.ups.push((u,g,x)=>{s.rotation.y=-1.25+x*.035,c.rotation.z=x*.02}),n.cam={t:[.2,0,0],yaw:0,pitch:.1,dist:26,sway:.04,distP:1,tP:[0,-1,0]},n.sky={star:1.15,band:.55,ang:-.62,bx:-.35,bw:.12,by:.2,band1:"#2A4F9A",band2:"#A8804A",hz:"#0B1E3F",hzK:0,hzY:0,top:"#03060D"},n}function _l(){let n=new Bt("chips"),t=Mt(21),e=new W(21),i=[],s=[];Ts(n,1200,1200,{str:.55,streak:.012,rip:.12,tint:"#020409",res:.5});for(let C=-16;C<=16;C+=.4)for(let U=-20;U<=9;U+=.4){let B=Math.hypot(C,U*1.2);B>3.2&&e.dot([C,.004,U],d.blue,.22*Math.max(.15,1-B/18),.018,0)}let r=2.75;for(let[C,U]of[[1,0],[-1,0],[0,1],[0,-1]]){let B=-U,H=C,j=C<0?26:20;for(let st=0;st<j;st++){let Z=(st+.5)/j*2-1,tt=Z<0?-1:1,ot=.006,wt=[C*r+B*Z*2.5,ot,U*r+H*Z*2.5],St=.25+Math.abs(Z)*.6,kt=[wt[0]+C*St,ot,wt[2]+U*St],Xt=.3+Math.abs(Z)*(1.2+t()*.8),Lt=[kt[0]+(C+B*tt)*Xt,ot,kt[2]+(U+H*tt)*Xt],Gt=(C<0?5:2.5)+t()*(C<0?9:6),O=[Lt[0]+C*Gt,ot,Lt[2]+U*Gt],dt=[wt,kt,Lt,O];if(t()<.45){let Pt=.4+t()*1.2,xt=t()<.5?-1:1;dt.push([O[0]+(C+B*xt)*Pt,ot,O[2]+(U+H*xt)*Pt]);let P=dt[dt.length-1];dt.push([P[0]+C*(1+t()*4),ot,P[2]+U*(1+t()*4)])}let nt=t()<.68,ut=nt?d.gold:d.blue;e.poly(dt,ut,nt?.9:.8,1.1);let et=dt[dt.length-1];for(let Pt=0;Pt<10;Pt++){let xt=Pt/10*6.283;e.dot([et[0]+Math.cos(xt)*.07,ot,et[2]+Math.sin(xt)*.07],ut,1.3,.022)}e.dot(et,d.white,2.2,.04,.4),(nt?i:s).push(dt)}}e.build(n,null,{spacing:.08,noRefl:!0,dotW:.5,lineW:.6});let a=new W(22);a.body(Oe([0,.06,0],[5.4,.12,5.4]),"sock",{base:"#05070B",rim:d.blue,rimK:.25}),a.boxEdges([0,.06,0],[5.4,.12,5.4],d.gold,.7,1.2,1.3);for(let C=0;C<64;C++){let U=(C+.5)/64*5-2.5;for(let[B,H]of[[U,2.55],[U,-2.55],[2.55,U],[-2.55,U]])a.dot([B,.125,H],d.gold,1,.018)}a.body(Oe([0,.19,0],[4.4,.14,4.4]),"sub",{base:"#070A10",rim:d.blue,rimK:.3}),a.boxEdges([0,.19,0],[4.4,.14,4.4],d.gold,.9,1.3,1.6);for(let C=0;C<40;C++){let U=(C+.5)/40*4.1-2.05;for(let[B,H]of[[U,2.12],[U,-2.12],[2.12,U],[-2.12,U]])a.dot([B,.262,H],d.gold,.8,.016)}for(let C=0;C<4;C++)for(let U=0;U<9;U++){let B=(U-4)*.36,H=1.62,j=[B,B,H,-H][C],st=[H,-H,B,-B][C],Z=C<2?.2:.1,tt=C<2?.1:.2;a.body(Oe([j,.3,st],[Z,.08,tt]),"cap",{base:"#0A0C10",rim:d.white,rimK:.2}),a.boxEdges([j,.3,st],[Z,.08,tt],d.white,.5,.8,.8),a.dot([j-(C<2?Z/2:0),.34,st-(C<2?0:tt/2)],d.gold,1.2,.025),a.dot([j+(C<2?Z/2:0),.34,st+(C<2?0:tt/2)],d.gold,1.2,.025)}let o=.42;a.body(Oe([0,.34,0],[2.6,.16,2.6]),"die",{base:"#04060C",rim:d.blue,rimK:.6}),a.boxEdges([0,.34,0],[2.6,.16,2.6],d.white,.9,1.4,1.8);for(let C=0;C<2;C++)for(let U=0;U<4;U++){let B=-1.18+U*.6,H=C?.16:-1.18,j=.54,st=1.02,Z=B+j/2,tt=H+st/2;a.quad([Z,o+.002,tt],[j/2,0,0],[0,0,st/2],d.blue,.16),a.poly([[B,o+.004,H],[B+j,o+.004,H],[B+j,o+.004,H+st],[B,o+.004,H+st]],d.gold,1.3,1.1,!0);for(let ot=0;ot<2;ot++)for(let wt=0;wt<3;wt++)a.quad([B+.14+ot*.26,o+.003,H+.17+wt*.33],[.1,0,0],[0,0,.13],d.cyan,.32);for(let ot=0;ot<70;ot++)a.dot([B+.03+t()*(j-.06),o+.006,H+.03+t()*(st-.06)],t()<.2?d.white:d.ice,.9+t()*1.4,.016,.9)}for(let C=0;C<9;C++){let U=-.1+C*.025;a.seg([-1.18,o+.004,U],[1.18,o+.004,U],d.blue,.9,.9)}for(let C=0;C<52;C++){let U=(C+.5)/52*2.4-1.2;for(let[B,H]of[[U,1.26],[U,-1.26],[1.26,U],[-1.26,U]])a.dot([B,o+.005,H],d.gold,1.4,.02,.3)}for(let C of ki("EQ",420,3))a.dot([1.62+C[0]*.7,.265,1.75-C[1]*.7],d.gold,1.6,.018);a.build(n,null,{spacing:.04});let l=new Rt;l.position.set(.3,1.75,-6.3),l.rotation.y=.12,l.rotation.x=-.08,n.add(l);let c=new W(23),h=1.55,m=new lo(h,96);m.translate(0,0,-.012),c.body(m,"w",{base:"#05060A",rim:d.violet,rimK:.2});let u=[d.violet,d.blue,d.cyan,d.gold,d.violet],g=.14,x=.124;for(let C=-12;C<=12;C++)for(let U=-12;U<=12;U++){let B=C*g,H=U*g;if([[-1,-1],[1,-1],[1,1],[-1,1]].some(tt=>Math.hypot(B+tt[0]*x/2,H+tt[1]*x/2)>h-.08))continue;let j=((B*.35+H*.25)/h+1)*.5*3.99,st=Ge(u[Math.floor(j)],u[Math.floor(j)+1],j%1),Z=Math.exp(-Math.pow((B*.7+H*.7-.35)/.55,2));c.quad([B,H,.002],[x/2,0,0],[0,x/2,0],st,.06+.4*Z),c.poly([[B-x/2,H-x/2,.004],[B+x/2,H-x/2,.004],[B+x/2,H+x/2,.004],[B-x/2,H+x/2,.004]],st,.3+.6*Z,.6,!0)}let _=[];for(let C=0;C<=128;C++){let U=C/128*6.283;Math.abs(U-4.712)<.035||_.push([Math.cos(U)*h,Math.sin(U)*h,.004])}for(let C=0;C<_.length-1;C++)c.seg(_[C],_[C+1],d.white,1.6,1.8);for(let C=0;C<900;C++){let U=t()*6.283,B=h*Math.sqrt(t());c.dot([Math.cos(U)*B,Math.sin(U)*B,.006],d.white,.35+t()*.5,.012,.8)}c.build(n,l,{spacing:.04});let f=new W(24);f.body(Oe([0,-1.65,0],[1.3,.2,.6]),"st",{base:"#06080C"}),f.boxEdges([0,-1.65,0],[1.3,.2,.6],d.blue,.8,1.1,1.2);for(let C of[-.5,.5])f.seg([C,-1.55,.06],[C,-1.42,.06],d.ice,1.2,1.6),f.seg([C,-1.55,-.06],[C,-1.42,-.06],d.ice,1.2,1.6);f.build(n,l);let p=new W(25),y=[3.4,0,-10.6];p.body(Oe([y[0],1.75,y[2]-.5],[4.6,3.5,1.8]),"litho",{base:"#05070C",rim:d.blue,rimK:.35}),p.boxEdges([y[0],1.75,y[2]-.5],[4.6,3.5,1.8],d.blue,1,1.4,1.6);let v=y[2]+1.405;p.boxEdges([y[0]-.4,1.75,y[2]+.9],[2.9,3.5,1],d.ice,.9,1.1,1.3),p.quad([y[0]-.4,1.75,v],[1.45,0,0],[0,1.75,0],d.ice,.025);let b=y[0]-.4,M=y[2]+.9;for(let C=0;C<6;C++)p.poly(Array.from({length:25},(U,B)=>[b+Math.cos(B/24*6.283)*(.34-C*.025),2.55+C*.08,M+Math.sin(B/24*6.283)*(.34-C*.025)]),d.violet,1.3,1.1);for(let C=0;C<1600;C++){let U=1.15+t()*1.4,B=(.06+(2.55-U)*.24)*Math.sqrt(t()),H=t()*6.283;p.dot([b+Math.cos(H)*B,U,M+Math.sin(H)*B],t()<.2?d.white:d.violet,1.2+t(),.02,.7)}p.seg([b,2.55,M],[b,1.15,M],d.violet,4,2.4);let w=[];for(let C=0;C<=48;C++){let U=C/48*6.283;w.push([b+Math.cos(U)*.62,1.12,M+Math.sin(U)*.62])}p.poly(w,d.gold,1.5,1.4);for(let C=0;C<260;C++){let U=t()*6.283,B=.6*Math.sqrt(t());p.dot([b+Math.cos(U)*B,1.125,M+Math.sin(U)*B],d.gold,.9,.02,.5)}for(let C=0;C<4;C++)for(let U=0;U<7;U++)p.quad([y[0]+1.35+C*.16,.9+U*.26,y[2]+.402],[.05,0,0],[0,.06,0],(C+U)%3?d.blue:d.gold,1.2+U%2);p.body(Oe([y[0]-4,1.2,y[2]-.6],[2.2,2.4,2.2]),"litho",{base:"#05070C",rim:d.blue,rimK:.35}),p.boxEdges([y[0]-4,1.2,y[2]-.6],[2.2,2.4,2.2],d.blue,.9,1.2,1.4);for(let C=0;C<3;C++)p.quad([y[0]-4.6+C*.6,1.6,y[2]+.505],[.22,0,0],[0,.5,0],C===1?d.gold:d.blue,.18);for(let C=0;C<5;C++)p.seg([y[0]-2.3+C*.5,3.5,y[2]-.6],[y[0]-2.3+C*.5,5.6,y[2]-.6],d.blue,.5,.9);for(let C=-14;C<=18;C+=1.6)p.seg([C,0,-14.5],[C,6.4,-14.5],d.blue,.2,.8);p.seg([-14,6.4,-14.5],[18,6.4,-14.5],d.blue,.5,1),p.seg([-14,.02,-14.5],[18,.02,-14.5],d.blue,.6,1),p.build(n,null,{spacing:.06});let E=new Rt;E.position.set(y[0]-2.5,0,y[2]+1.9),n.add(E);let z=new W(26);z.body(Un([0,0,0],.35,.3,.5,24),"arm",{base:"#06080C",rim:d.white,rimK:.3});let S=[0,.5,0],R=[.25,1.75,.35],G=[1.1,2,.95],Q=[1.25,1.75,1.05];[[S,R],[R,G],[G,Q]].forEach(([C,U])=>{z.seg(C,U,d.white,1.2,2.6),z.seg(N.add(C,[.06,0,0]),N.add(U,[.06,0,0]),d.blue,.8,1)}),[S,R,G].forEach(C=>{for(let U=0;U<16;U++){let B=U/16*6.283;z.dot([C[0]+Math.cos(B)*.1,C[1]+Math.sin(B)*.1,C[2]],d.gold,1.6,.025)}});for(let C=0;C<160;C++){let U=t()*6.283,B=.32*Math.sqrt(t());z.dot([Q[0]+Math.cos(U)*B,Q[1]-.02,Q[2]+Math.sin(U)*B],Ge(d.violet,d.cyan,t()),1.1,.018,.6)}z.build(n,E,{spacing:.05});let F=new W(27);for(let[C,U]of[[6.4,1],[9.4,-1]])for(let B=0;B<11;B++){let H=-2.2-B*1.12,j=[C,1.35,H],st=C+U*.56;F.body(Oe(j,[1.1,2.7,1.06]),"rack",{base:"#05070B",rim:d.blue,rimK:.25}),F.boxEdges(j,[1.1,2.7,1.06],d.blue,.55,1,.9),F.seg([st,.05,H-.5],[st,2.68,H-.5],d.ice,.9,1.1),F.seg([st,.05,H+.5],[st,2.68,H+.5],d.ice,.9,1.1);for(let Z=0;Z<14;Z++){let tt=.25+Z*.17;F.seg([st,tt,H-.46],[st,tt,H+.46],d.blue,.22,.7);let ot=2+Math.floor(t()*4);for(let wt=0;wt<ot;wt++){let St=t();F.dot([st+U*.004,tt+.07,H-.4+wt*.07],St<.55?d.cyan:St<.8?d.white:d.gold,2.2+t()*2,.026,.9)}}}F.seg([7.6,.01,-1.4],[7.6,.01,-14],d.cyan,1.4,1.6),F.seg([8.2,.01,-1.4],[8.2,.01,-14],d.cyan,1.4,1.6);for(let C=-1.6;C>-14;C-=.6)F.quad([7.9,.012,C],[.22,0,0],[0,0,.05],d.cyan,.5);let I=[];for(let C of[6.4,9.4]){F.seg([C-.3,3.05,-1.4],[C-.3,3.05,-14],d.gold,.8,1.1),F.seg([C+.3,3.05,-1.4],[C+.3,3.05,-14],d.gold,.8,1.1);for(let U=-1.6;U>-14;U-=.8)F.seg([C-.3,3.05,U],[C+.3,3.05,U],d.gold,.6,.9);I.push([[C,3.08,-1.4],[C,3.08,-14]])}F.build(n,null,{spacing:.06});let T=[Vt([.3,3.4,-6.4],[1.2,5.6,-8.6],[y[0]-.9,3.6,y[2]+.9]),Vt([y[0]-.4,.9,y[2]+1.6],[1.2,2.8,-4.6],[.2,.6,-1.4]),Vt([1.4,.6,-.4],[4.6,4.6,-1.2],[7.9,3.2,-5.5])],D=new W(28);return T.forEach(C=>D.poly(C,d.gold,.35,1)),So(D,[-9,.3,-12,12,6,4],1400,d.ice,.55,.018),D.build(n,null,{spacing:.1,dotW:.3}),Ut(n,T,{count:46,trail:8,speed:1.6,size:.07,spacing:.1,color:d.gold,k:3.2,seed:31}),Ut(n,i,{count:120,trail:6,speed:1.4,size:.05,spacing:.08,color:d.gold,k:3,seed:32,w:.3,noRefl:!0}),Ut(n,s,{count:50,trail:6,speed:1.2,size:.05,spacing:.08,color:d.blue,head:d.ice,k:3,seed:33,dir:-1,w:.3,noRefl:!0}),Ut(n,I,{count:24,trail:8,speed:2.2,size:.05,spacing:.09,color:d.cyan,k:3,seed:34,sample:!1}),n.ups.push((C,U,B)=>{E.rotation.y=.5*Math.sin(C*.35)}),n.cam={t:[2.3,1.4,-4.2],yaw:.1,pitch:.32,dist:20.5,sway:.045,distP:1.05,tP:[2.6,1.6,-4.6]},n.sky={star:.75,band:.55,ang:-.35,bx:-.2,bw:.1,by:.36,band1:"#3B2C8E",band2:"#3A6FD0",hz:"#2A1E6A",hzK:.15,hzY:.86,top:"#05040F"},n}function ou(n,t,e,i,s,r,a){let o=N.sub(e,t),l=N.mul(N.norm(N.cross(o,[0,1,.001])),i),c=N.mul(N.norm(N.cross(l,o)),i*.8),h=N.add(t,l),m=N.sub(t,l),u=N.add(e,N.mul(l,.35)),g=N.sub(e,N.mul(l,.35)),x=N.add(t,c),_=N.add(e,N.mul(c,.35));n.seg(h,u,s,r,1.3),n.seg(m,g,s,r,1.3),n.seg(x,_,s,r,1.1);for(let f=0;f<a;f++){let p=f/a,y=(f+1)/a;n.seg(N.lerp(h,u,p),N.lerp(m,g,y),s,r*.6,.8),n.seg(N.lerp(m,g,p),N.lerp(x,_,y),s,r*.6,.8),n.seg(N.lerp(x,_,p),N.lerp(h,u,y),s,r*.6,.8)}}function vl(){let n=new Bt("oil"),t=Mt(41);Ts(n,320,88,{z:17,str:1,streak:.075,rip:1,tint:"#02060D",sky:"#1B3566",res:.5}),Bn(n,[-26,26,-20,14],.34,{k:.9,seed:4});let e=new Rt;e.position.set(4.2,0,-1.2),e.rotation.y=-.35,n.add(e);let i=new W(42),s=[[1.7,1.3],[-1.7,1.3],[1.7,-1.3],[-1.7,-1.3]];for(let[T,D]of s){i.body(Un([T,0,D],.24,.22,2.4,20),"leg",{base:"#06080C",rim:d.blue,rimK:.35}),i.seg([T+.23,0,D+.05],[T+.21,2.35,D+.05],d.gold,.9,1.2),i.seg([T-.05,0,D+.23],[T-.05,2.35,D+.21],d.blue,.8,1);for(let C=0;C<40;C++){let U=t()*6.283,B=.3+t()*.25;i.dot([T+Math.cos(U)*B,.04,D+Math.sin(U)*B],d.ice,.9+t(),.025,.9)}}for(let T of[.55,1.45])for(let D=0;D<4;D++){let C=s[[0,1,3,2][D]],U=s[[1,3,2,0][D]];i.seg([C[0],T,C[1]],[U[0],T+.9,U[1]],d.blue,.7,1),i.seg([U[0],T,U[1]],[C[0],T+.9,C[1]],d.blue,.7,1),i.seg([C[0],T,C[1]],[U[0],T,U[1]],d.blue,.6,1)}i.body(Oe([0,2.55,0],[5,.4,3.8]),"deck",{base:"#06080C",rim:d.gold,rimK:.2}),i.boxEdges([0,2.55,0],[5,.4,3.8],d.gold,1,1.3,1.6),i.body(Oe([.2,3.45,0],[4.4,.3,3.2]),"deck",{base:"#06080C",rim:d.gold,rimK:.2}),i.boxEdges([.2,3.45,0],[4.4,.3,3.2],d.gold,.9,1.2,1.5);for(let T=0;T<=25;T++){let D=-2.5+T*.2;i.dot([D,2.78,1.9],d.warm,2.2,.04,.3),i.dot([D,2.78,-1.9],d.warm,1.6,.04,.3)}for(let T=0;T<=18;T++){let D=-1.9+T*.21;i.dot([2.5,2.78,D],d.warm,2.2,.04,.3),i.dot([-2.5,2.78,D],d.warm,1.6,.04,.3)}for(let[T,D]of[[-2,1.5],[2.1,1.5],[-2,-1.4],[2.1,-1.4],[0,1.5],[0,-1.4]])i.seg([T,2.75,D],[T,3.3,D],d.blue,.8,1.1);for(let[T,D,C,U,B]of[[-1.3,.6,1.4,.9,1.4],[.3,.7,1.2,1.2,1.2],[-.5,-.8,2,.7,1]]){i.body(Oe([T,3.6+U/2,D],[C,U,B]),"mod",{base:"#07090D",rim:d.blue,rimK:.3}),i.boxEdges([T,3.6+U/2,D],[C,U,B],d.blue,.8,1,1.2);for(let H=0;H<6;H++)i.dot([T-C/2+t()*C,3.65+t()*U,D+B/2+.01],d.warm,2+t()*2,.035,.5);for(let H=0;H<3;H++)i.seg([T-C/2,3.75+H*.22,D+B/2+.06],[T+C/2,3.75+H*.22,D+B/2+.06],d.gold,.7,1)}let r=[1.75,4.45,.2];i.body(Oe(r,[1.3,1.7,2.6]),"mod",{base:"#07090D",rim:d.blue,rimK:.3}),i.boxEdges(r,[1.3,1.7,2.6],d.ice,.9,1.1,1.3);for(let T=0;T<6;T++)for(let D=0;D<10;D++)t()<.8&&i.quad([r[0]-.652,3.78+T*.25,r[2]-1.1+D*.24],[0,0,.055],[0,.045,0],d.warm,.8+t()*1);for(let T=0;T<6;T++)for(let D=0;D<4;D++)t()<.8&&i.quad([r[0]-.45+D*.3,3.78+T*.25,r[2]+1.302],[.055,0,0],[0,.045,0],d.warm,.8+t()*1);for(let T of ki("EQ",380,5))i.dot([r[0]-.66,5+T[1]*.9,r[2]+.6-T[0]*.9],d.gold,2.4,.03);let a=[r[0]+.5,5.45,r[2]],o=[];for(let T=0;T<=8;T++){let D=T/8*6.283+.39;o.push([a[0]+Math.cos(D)*1.25,a[1],a[2]+Math.sin(D)*1.25])}i.poly(o,d.gold,1.5,1.6),i.poly(Ft(a,.7,40,.01),d.ice,1.2,1.3);for(let T=0;T<24;T++){let D=T/24*6.283;i.dot([a[0]+Math.cos(D)*1.2,a[1]+.03,a[2]+Math.sin(D)*1.2],T%2?d.gold:d.white,2.6,.04,.6)}i.body(Un([a[0],a[1]-.06,a[2]],1.25,1.25,.06,8),"mod",{base:"#07090D",rim:d.blue,rimK:.3});for(let T of[.4,2,3.6,5.1])i.seg([a[0]+Math.cos(T)*1.15,a[1]-.05,a[2]+Math.sin(T)*1.15],[r[0],3.7,r[2]+Math.sin(T)*.8],d.blue,.6,.9);let l=Ue(i,[-.7,3.6,0],5.4,.62,.14,11,d.gold,1.1,1.1);i.dot(N.add(l.top,[0,.12,0]),d.red,4,.08,.9);for(let T=0;T<7;T++)i.dot([-.7+(t()-.5)*.5,4+T*.7,(t()-.5)*.5],d.warm,2.4,.04,.4);for(let[T,D,C,U]of[[-2.1,1.6,2.3,3.4],[1.2,-1.6,-.9,3]]){i.body(Un([T,2.75,D],.18,.16,1.2,16),"mod",{base:"#07090D",rim:d.blue,rimK:.3}),i.boxEdges([T,4.1,D],[.5,.35,.45],d.warm,1.1,1,1.2);let B=[T+Math.cos(C)*U,4.1+U*.62,D+Math.sin(C)*U];ou(i,[T,4.05,D],B,.12,d.warm,1,9),i.dot(B,d.red,3.5,.06,.9),i.seg(B,[B[0],B[1]-1.6,B[2]],d.white,.5,.8)}let c=[-2.4,3.1,.4],h=[-6.2,6.3,1.4];ou(i,c,h,.16,d.gold,1,12),i.build(n,e,{spacing:.06}),e.updateMatrixWorld(!0);let m=new V(...h).applyMatrix4(e.matrixWorld);Le(n,[m.x,m.y+.05,m.z],{count:2200,h:1.9,rad:.16,rate:.85,size:.07,grow:1.4,wind:[.35,0],c1:d.white,c2:d.amber,k:3.2,seed:7,w:1.5}),Le(n,[m.x,m.y+.05,m.z],{count:600,h:3.2,rad:.3,rate:.35,size:.05,grow:2.2,wind:[.6,0],c1:d.amber,c2:d.gold,k:1.1,seed:8,w:.4}),As(n,[m.x,m.y+.5,m.z],2.2,d.amber,.9,{core:.04});let u=new Rt;u.position.set(-.6,0,3.2),u.rotation.y=.32,n.add(u);let g=new W(43),x=3.2,_=.62,f=new Ys;f.moveTo(-x,-_),f.lineTo(x-.9,-_),f.quadraticCurveTo(x+.15,-_*.6,x+.35,0),f.quadraticCurveTo(x+.15,_*.6,x-.9,_),f.lineTo(-x,_),f.lineTo(-x,-_);let p=new co(f,{depth:.9,bevelEnabled:!1,curveSegments:16});p.rotateX(-Math.PI/2),p.scale(1,.67,1),g.body(p,"hull",{base:"#05070B",rim:d.blue,rimK:.3});let y=f.getPoints(16).map(T=>[T.x,.6,-T.y]);g.poly(y,d.gold,1.4,1.5,!0),g.poly(y.map(T=>[T[0],.02,T[2]*.97]),d.blue,.8,1.1,!0);for(let T of y)t()<.6&&g.dot([T[0],.64,T[2]],d.warm,2,.035,.3);for(let T of[-.12,0,.12])g.seg([-2.1,.66,T],[2.4,.66,T],d.gold,.8,1);for(let T=-1.9;T<2.4;T+=.55)g.seg([T,.66,-.4],[T,.66,.4],d.gold,.6,.9),g.dot([T,.72,0],d.warm,2.4,.04,.4);let v=[-2.55,1.35,0];g.body(Oe(v,[.9,1.5,1.15]),"hull",{base:"#05070B",rim:d.blue,rimK:.3}),g.boxEdges(v,[.9,1.5,1.15],d.ice,.9,1,1.4),g.seg([-2.2,2.05,-.95],[-2.2,2.05,.95],d.ice,1,1.2);for(let T=0;T<5;T++)for(let D=0;D<7;D++)t()<.85&&g.quad([v[0]+.452,.82+T*.24,-.42+D*.14],[0,0,.04],[0,.04,0],d.warm,.9+t());for(let T=0;T<5;T++)for(let D=0;D<4;D++)t()<.8&&g.quad([v[0]-.3+D*.2,.82+T*.24,.577],[.04,0,0],[0,.04,0],d.warm,.9+t());g.body(Un([-2.9,2.1,0],.16,.14,.6,16),"hull",{base:"#05070B",rim:d.blue,rimK:.3}),g.poly(Ft([-2.9,2.5,0],.15,20),d.gold,1.2,1.2),g.seg([-2.55,2.1,0],[-2.55,2.9,0],d.white,.8,1),g.dot([-2.55,2.92,0],d.white,4,.06,.6),g.dot([2.9,1.1,0],d.white,3,.05,.6),g.seg([2.9,.6,0],[2.9,1.1,0],d.white,.6,.9),g.build(n,u,{spacing:.06});let b=new W(49);for(let T=0;T<1100;T++){let D=t(),C=-x-D*6,U=.45+D*1.4,B=t()<.5?-1:1,H=B*(U*(.6+.4*t()))+(t()-.5)*.2;b.dot([C,.03,H*(t()<.35?t():1)],d.ice,(1-D)*.9+.15,.022,.9)}for(let T=0;T<400;T++){let D=-x+t()*(2*x+.3),C=t()<.5?-1:1;b.dot([D,.03,C*(_+.05+t()*.2)],d.ice,.5+t()*.5,.02,.9)}b.build(n,u,{noRefl:!0,dotW:.5}),Le(n,[0,0,0],{parent:u,count:400,h:1.6,rad:.12,rate:.12,size:.04,wind:[-.6,0],c1:d.blue,c2:d.ice,k:.35,seed:9,sample:!1}),u.children[u.children.length-1].position.set(-2.9,2.45,0);let M=new W(44),w=-26;for(let T=-40;T<=40;T+=.45)for(let D=w-.3;D>w-9;D-=.45)M.dot([T+(t()-.5)*.2,.2,D],d.deep,.35,.03,0);M.seg([-60,.21,w],[60,.21,w],d.blue,.5,1);for(let T=-40;T<=40;T+=.5){let D=1.5+1.2*Math.sin(T*.13)+.8*Math.sin(T*.37+1);for(let C=.3;C<D;C+=.45)M.dot([T+(t()-.5)*.3,C,w-9-t()*2],d.deep,.55,.05,0)}for(let T=0;T<9;T++){let D=[-15+T%3*2.3,.2,w-2.2-Math.floor(T/3)*2.3],C=.95;M.body(Un(D,C,C,1.3,28),"tank",{base:"#05070B",rim:d.blue,rimK:.3}),M.poly(Ft([D[0],1.5,D[2]],C,36),d.gold,1,1.2),M.poly(Ft([D[0],.22,D[2]],C,36),d.blue,.7,1);for(let U=0;U<5;U++)M.dot([D[0]+Math.cos(U*1.3)*C,.3+t()*1.2,D[2]+Math.abs(Math.sin(U*1.3))*C],d.warm,2.2,.06,.5)}for(let[T,D,C]of[[-3.5,6.2,.34],[-2.4,5,.28],[-1.3,7,.38],[.2,4.4,.26],[8.5,5.6,.32]]){let U=[T,.2,w-3];M.body(Un(U,C,C*.85,D,18),"col",{base:"#05070B",rim:d.blue,rimK:.35});for(let B=1;B<D;B+=.85){M.poly(Ft([T,B,U[2]],C+.12,24),d.gold,1.1,1.1);for(let H=0;H<4;H++)M.dot([T+Math.cos(H*1.6+B)*(C+.12),B+.05,U[2]+Math.sin(H*1.6+B)*(C+.12)],d.warm,2.6,.06,.5)}M.dot([T,D+.35,U[2]],d.red,4,.09,.9)}for(let T of[3,5.2,12.5]){let D=[T,1.25,w-3.2];M.body(new _s(.95,24,16).translate(D[0],D[1],D[2]),"tank",{base:"#05070B",rim:d.blue,rimK:.3}),Qe(M,D,.96,380,d.ice,.8,.035,[.3,.6,1]),M.poly(Ft(D,.97,36),d.gold,1.1,1.2);for(let C of[.6,2.2,3.8,5.4])M.seg([D[0]+Math.cos(C)*.8,.2,D[2]+Math.sin(C)*.8],[D[0]+Math.cos(C)*.8,.9,D[2]+Math.sin(C)*.8],d.blue,.7,1)}for(let T of[1.2,1.5])M.seg([-17,T,w-.8],[16,T,w-.8],d.gold,.8,1.1);for(let T=-17;T<=16;T+=1.5)M.seg([T,.2,w-.8],[T,1.5,w-.8],d.blue,.5,.9);for(let T=0;T<14;T++){let D=.8+t()*1.8,C=.6+t()*1.6,U=[-9+T*1.95+t()*.6,.2+C/2,w-5-t()*2];M.body(Oe(U,[D,C,1]),"blk",{base:"#05070B",rim:d.blue,rimK:.25}),M.boxEdges(U,[D,C,1],d.blue,.5,.9,.8);for(let B=0;B<8;B++)t()<.75&&M.quad([U[0]-D/2+.12+t()*(D-.24),U[1]-C/2+.12+t()*(C-.24),U[2]+.505],[.06,0,0],[0,.05,0],d.warm,2+t()*2)}for(let T=0;T<900;T++)M.dot([-22+t()*44,.3+Math.pow(t(),2)*4,w-.5-t()*7],t()<.75?d.warm:d.white,1.4+t()*2.4,.045,.8);let E=[15.5,.2,w-4];M.seg(E,[E[0],9,E[2]],d.blue,.8,1.2),M.dot([E[0],9,E[2]],d.red,3,.08,.9);for(let T=-6;T<=-5;T+=1)M.seg([T,.25,w],[T,.25,w+8],d.blue,.7,1.1);for(let T=w;T<=w+8;T+=.6)M.dot([-5.5,.3,T],d.warm,2.2,.05,.4);let z=new Rt;z.position.x=9,n.add(z),M.build(n,z,{spacing:.12,dotW:.6}),Le(n,[E[0]+9,9.05,E[2]],{count:700,h:1.2,rad:.12,rate:.9,size:.09,grow:1.4,wind:[.4,0],c1:d.white,c2:d.amber,k:2.6,seed:12,w:.6}),As(n,[E[0]+9,9.4,E[2]],1.6,d.amber,.7,{core:.03}),e.updateMatrixWorld(!0);let S=new V(-1.5,.02,0).applyMatrix4(e.matrixWorld),R=Vt([S.x,.02,S.z],[2,.02,-12],[6,.02,w+.5]),G=Vt([3.5,.02,w+8],[1.5,.02,-8],[-.6,.02,1.6]),Q=Vt([S.x+2,.02,S.z-1],[12,.02,-10],[17,.02,w+.5]),F=new W(45);[R,G,Q].forEach(T=>{for(let D=0;D<T.length-1;D+=2)F.seg(T[D],T[D+1],d.gold,.55,1.1)}),F.build(n,null,{spacing:.15,lineW:.4,noRefl:!0}),Ut(n,[R,Q],{count:34,trail:8,speed:2.2,size:.09,spacing:.14,color:d.gold,k:3,seed:46,w:.3,noRefl:!0}),Ut(n,[G.slice().reverse()],{count:12,trail:8,speed:2,size:.09,spacing:.14,color:d.amber,k:3,seed:47,sample:!1,noRefl:!0}),As(n,[26,17,-90],11,d.ice,1.3,{core:.16});let I=new W(48);return Qe(I,[26,17,-89],1.7,900,d.white,1.1,.12,[-.4,.3,1]),I.build(n,null,{dotW:.5}),n.ups.push((T,D,C)=>{u.position.x=-.6+C*.05,u.position.y=Math.sin(T*.7)*.02,u.rotation.z=Math.sin(T*.5)*.008}),n.cam={t:[3.6,3.4,-4.5],yaw:-.08,pitch:.1,dist:30,sway:.04,distP:1.35,tP:[2.4,2.6,-2.5]},n.sky={star:1,band:.5,ang:-.25,bx:.1,bw:.1,by:.32,band1:"#1E3C7A",band2:"#6A5AA8",hz:"#123366",hzK:.7,hzY:.56,top:"#03050C"},n}function au(n,t,e,i,s,r,a){let o=N.sub(e,t),l=N.mul(N.norm(N.cross(o,[0,1,.001])),i),c=N.mul(N.norm(N.cross(l,o)),i*.8),h=N.add(t,l),m=N.sub(t,l),u=N.add(e,l),g=N.sub(e,l),x=N.add(t,c),_=N.add(e,c);n.seg(h,u,s,r,1.2),n.seg(m,g,s,r,1.2),n.seg(x,_,s,r,1);for(let f=0;f<a;f++){let p=f/a,y=(f+1)/a;n.seg(N.lerp(h,u,p),N.lerp(m,g,y),s,r*.55,.8),n.seg(N.lerp(m,g,p),N.lerp(x,_,y),s,r*.55,.8),n.seg(N.lerp(x,_,p),N.lerp(h,u,y),s,r*.55,.8)}}function lu(n,t,e,i,s,r,a){let o=Mt(r),l=e*.72,c=l/Math.sqrt((i/s)**2-1),h=x=>s*Math.sqrt(1+((x-l)/c)**2);n.body(Qh([t[0],0,t[2]],x=>[h(x*e)*.985,x*e],40,64),"tw",{base:"#05070C",rim:d.blue,rimK:.28,side:Cn});let m=-l/c,u=(e-l)/c,g=44;for(let x=-1;x<=1;x+=2)for(let _=0;_<g;_++){let f=_/g*Math.PI*2,p=v=>[t[0]+s*(Math.cos(f)-x*v*Math.sin(f)),l+c*v,t[2]+s*(Math.sin(f)+x*v*Math.cos(f))],y=Math.sin(f)>-.2;n.seg(p(m),p(u),d.blue,y?.38:.16,.8)}for(let[x,_,f]of[[.02,1,1.3],[e,1.7,1.6],[e-.18,.8,1.1],[l,.35,.9],[e*.3,.3,.9]])n.poly(Ft([t[0],0,t[2]],h(x),72,x),x===e?d.gold:x<.1?d.gold:d.blue,_,f);for(let x=0;x<2600;x++){let _=Math.pow(o(),.85)*e,f=o()*Math.PI*2,p=h(_)*1.004,y=[Math.cos(f),0,Math.sin(f)],v=.25+.75*Math.max(0,y[0]*-.5+y[2]*.85),b=Math.max(0,1-_/(e*.55));n.dot([t[0]+y[0]*p,_,t[2]+y[2]*p],Ge(d.ice,d.warm,b*.8),(.35+v*.9)*(.5+b*.9),.028,.6)}for(let x=0;x<10;x++){let _=-.3+x*.38;n.dot([t[0]+Math.cos(_)*i*1.02,.25,t[2]+Math.sin(_)*i*1.02],d.warm,3,.05,.4)}for(let x of[.5,2.6,4.7])n.dot([t[0]+Math.cos(x)*h(e),e+.08,t[2]+Math.sin(x)*h(e)],d.red,4,.07,.9);if(a)for(let x of ki("EQ",520,6)){let _=Math.PI/2-.25-x[0]*.34,f=e*.45+x[1]*1.3;n.dot([t[0]+Math.cos(_)*h(f)*1.01,f,t[2]+Math.sin(_)*h(f)*1.01],d.gold,2.2,.03,.3)}return{top:[t[0],e,t[2]],rt:h(e)}}function Y2(n,t,e,i){let s=Ue(n,t,i,.42,.13,7,d.blue,.9,1,{g:1.1}),r=i/7.4,a=-e[2],o=e[0],l=[];for(let[h,m]of[[i*.66,1.35],[i*.8,1.7],[i*.94,1.35]])for(let u of[-1,1]){let g=m*r,x=s.hw(h),_=[t[0]+a*x*u,t[1]+h,t[2]+o*x*u],f=[_[0],_[1]+.32*r,_[2]],p=[t[0]+a*g*u,t[1]+h+.04,t[2]+o*g*u];n.seg(_,p,d.blue,.9,1),n.seg(f,p,d.blue,.7,.9),n.seg(N.lerp(_,p,.5),N.lerp(f,p,.5),d.blue,.5,.8);let y=[p[0],p[1]-.42*r,p[2]];n.seg(p,y,d.ice,.9,1);for(let v=1;v<5;v++)n.dot([p[0],p[1]-v*.085*r,p[2]],d.ice,1.6,.025,.5);l.push(y)}let c=[t[0],t[1]+i+.55*r,t[2]];return n.seg(s.top,c,d.blue,.9,1),n.dot(c,d.red,3.5,.06,.95),{pts:l,pk:c}}function yl(){let n=new Bt("power"),t=Mt(61);Ts(n,400,240,{z:119,str:.7,streak:.04,rip:.35,tint:"#02050C",sky:"#16305E",res:.5}),Bn(n,[-40,34,.5,24],.36,{k:.95,seed:62,w:.15});let e=new W(63);e.seg([-70,.06,-1],[70,.06,-1],d.blue,.7,1.1);for(let F=-40;F<=34;F+=.7)t()<.55&&e.dot([F,.12,-1.1],t()<.5?d.warm:d.ice,1+t()*1.6,.035,.7);e.build(n,null,{dotW:.4});let i=new W(64);for(let F=-60;F<=50;F+=.5)for(let I=-1.6;I>-41;I-=.5){let T=1+I/60;i.dot([F+(t()-.5)*.25,.02,I+(t()-.5)*.25],d.deep,.32*T,.03,0)}let s=[[-42,.8,2.2,.9,1],[-52,1.4,3.4,.62,2],[-64,2.2,4.6,.42,3]];for(let[F,I,T,D,C]of s){let U=H=>I+T*(.55*Math.sin(H*.075+C*1.7)+.3*Math.sin(H*.19+C)+.15*Math.sin(H*.43+C*3.1))*.5+T*.5,B=[];for(let H=-90;H<=80;H+=.6){let j=Math.max(.4,U(H));B.push([H,j,F]);for(let st=j;st>0;st-=.3+t()*.15){let Z=Math.max(0,1-(j-st)/1.8);i.dot([H+(t()-.5)*.4,st,F-t()*1.5],Z>.6&&t()<.18?d.gold:d.deep,(.55+Z*1.2)*D,.05+(C-1)*.02,.2)}}for(let H=0;H<B.length-1;H++){let j=B[H][0],st=Math.min(1,Math.max(0,(j+26)/22));st>.02&&i.seg(B[H],B[H+1],d.gold,.85*D*st*st,1.2)}}i.build(n,null,{spacing:.25,dotW:.35,lineW:.5});let r=new W(65),a=lu(r,[3.6,0,-10.5],7.6,2.55,1.55,66,!0),o=lu(r,[9.2,0,-13],7.6,2.55,1.55,67,!1),l=[-.8,3,-8.2],c=[2.6,6,2.4];r.body(Oe(l,c),"b",{base:"#06080D",rim:d.blue,rimK:.3}),r.boxEdges(l,c,d.gold,.8,1.1,1.5);for(let F=0;F<11;F++)for(let I=0;I<8;I++)t()<.72&&r.quad([l[0]-1.1+I*.31,.5+F*.5,l[2]+c[2]/2+.01],[.06,0,0],[0,.07,0],d.warm,.7+t()*1);for(let F=0;F<11;F++)for(let I=0;I<6;I++)t()<.6&&r.quad([l[0]+c[0]/2+.01,.5+F*.5,l[2]-.9+I*.36],[0,0,.06],[0,.07,0],d.warm,.5+t()*.8);for(let F=.6;F<6;F+=.5)r.seg([l[0]-1.32,F,l[2]+1],[l[0]-1.32,F+.5,l[2]+.6],d.gold,.6,.9);let h=[-6,1.5,-6],m=[7.2,3,2.8];r.body(Oe(h,m),"b",{base:"#06080D",rim:d.blue,rimK:.3}),r.boxEdges(h,m,d.gold,.8,1.1,1.6),r.body(Oe([h[0],3.25,h[2]],[7,.5,2.4]),"b",{base:"#06080D",rim:d.blue,rimK:.3}),r.boxEdges([h[0],3.25,h[2]],[7,.5,2.4],d.blue,.7,1,1);for(let F=0;F<12;F++){let I=h[0]-3.3+F*.6;r.quad([I,2.5,h[2]+m[2]/2+.01],[.22,0,0],[0,.16,0],d.warm,1.1);for(let T=0;T<3;T++)t()<.65&&r.quad([I,.55+T*.5,h[2]+m[2]/2+.01],[.16,0,0],[0,.11,0],d.ice,.4+t()*.5)}for(let F of ki("EQ",300,7))r.dot([h[0]+2.6+F[0]*.9,1.6+F[1]*.9,h[2]+m[2]/2+.03],d.gold,2,.03);let u=[1,0,-12.2];r.body(Un(u,.5,.32,12,24),"b",{base:"#06080D",rim:d.blue,rimK:.35});for(let F=1.5;F<12;F+=1.5)r.poly(Ft([u[0],0,u[2]],.5-F/12*.18+.02,30,F),d.blue,.45,.9);r.poly(Ft([u[0],0,u[2]],.34,30,12),d.gold,1.5,1.4);for(let F of[4,8,11.8])for(let I of[.8,2.4,4,5.6])r.dot([u[0]+Math.cos(I)*(.5-F/12*.18+.03),F,u[2]+Math.sin(I)*(.5-F/12*.18+.03)],d.red,3.5,.06,.95);au(r,[l[0]+1.3,4.6,l[2]-.6],[u[0]-.4,4.6,u[2]+.4],.22,d.blue,.7,6),au(r,[8,.2,-5],[l[0]+1.3,5.2,l[2]+.3],.14,d.gold,.5,14);for(let[F,I,T,D]of[[10.6,-5.6,1.6,1.1],[13.2,-7,1.3,.9]])for(let C=0;C<700;C++){let U=t()*6.283,B=Math.sqrt(t())*T,H=D*(1-B/T);r.dot([F+Math.cos(U)*B,H+.02,I+Math.sin(U)*B*.7],t()<.2?d.gold:d.deep,.5+(1-B/T)*.8,.03,.3)}for(let F=-11;F<=14;F+=.55)r.dot([F,.05,-3],d.warm,1.6,.04,.6),t()<.35&&r.dot([F,.05,-2.2-t()*10],d.warm,1+t(),.035,.6);for(let F of[-10,-6,-2,2,6,10])r.seg([F,0,-2.9],[F,1,-2.9],d.blue,.6,.9),r.dot([F,1.02,-2.9],d.warm,3.2,.06,.3);So(r,[-6,.2,-14,14,6,-3],500,d.ice,.5,.02),r.build(n,null,{spacing:.08});for(let[F,I]of[[a,70],[o,71]])Le(n,F.top,{count:5200,h:7.5,rad:F.rt*.75,rate:.04,size:.1,grow:1.1,wind:[.32,-.05],c1:d.warm,c2:d.ice,k:.26,seed:I,w:1.6}),Le(n,F.top,{count:1400,h:3.2,rad:F.rt*.85,rate:.07,size:.07,grow:.6,wind:[.2,0],c1:d.white,c2:d.ice,k:.38,seed:I+10,sample:!1});Le(n,[u[0],12.1,u[2]],{count:700,h:4.5,rad:.2,rate:.06,size:.07,grow:2.2,wind:[.7,0],c1:d.ice,c2:d.blue,k:.3,seed:72,w:.4});let g=new W(73),x=-12.6,_=-5.2,f=[];for(let F=0;F<5;F++){let I=x-2+F*1;for(let T of[_-1,_+1])g.seg([I,0,T],[I,2.3,T],d.blue,.8,1);g.seg([I,2.3,_-1],[I,2.3,_+1],d.blue,.8,1);for(let T of[_-.5,_,_+.5])g.seg([I,2.3,T],[I,1.95,T],d.ice,.8,.9),g.dot([I,1.95,T],d.ice,2.2,.04,.5)}for(let F of[_-.5,_,_+.5]){let I=[[x-2,1.95,F],[x+2,1.95,F]];g.seg(I[0],I[1],d.gold,1.1,1.2),f.push(I)}for(let F=0;F<3;F++){let I=[x-1.4+F*1.4,.45,_+2.2];g.body(Oe(I,[.9,.9,.7]),"s",{base:"#06080D",rim:d.blue,rimK:.3}),g.boxEdges(I,[.9,.9,.7],d.gold,.9,1,1.3);for(let T=0;T<5;T++)g.seg([I[0]-.35+T*.17,.1,I[2]+.37],[I[0]-.35+T*.17,.8,I[2]+.37],d.blue,.5,.8);for(let T of[-.25,0,.25])g.seg([I[0]+T,.9,I[2]],[I[0]+T,1.35,I[2]],d.ice,.8,.9),g.dot([I[0]+T,1.38,I[2]],d.ice,2.4,.04,.5);g.dot([I[0]+.3,.7,I[2]+.36],d.warm,3,.05,.4)}for(let F=0;F<3;F++)g.poly(Bi([h[0]-3.4,2.6,h[2]+.4*(F-1)],[x-1.4+F*1.4,1.38,_+2.2],.3,16),d.gold,.8,1);g.build(n,null,{spacing:.08}),Ut(n,f,{count:8,trail:6,speed:1.6,size:.07,spacing:.1,color:d.gold,k:3,seed:74,sample:!1});let p=new W(75),y=[[-14.2,-10.6],[-15.4,-17],[-15.9,-23.4]],v=[];for(let F=0;F<y.length;F++){let I=y[Math.max(0,F-1)],T=y[Math.min(y.length-1,F+1)],D=N.norm([T[0]-I[0],0,T[1]-I[1]]);v.push(Y2(p,[y[F][0],0,y[F][1]],D,4))}let b=[[x-2,2.3,_-.5],[x-2,2.3,_],[x-2,2.3,_+.5],[x-2,2.3,_-.5],[x-2,2.3,_],[x-2,2.3,_+.5]],M=[-15.6,0,-28.6],w=[];for(let F=0;F<6;F++)w.push([M[0]+(F%2?.5:-.5),2,M[2]+(Math.floor(F/2)-1)*.5]);let E=[];for(let F=0;F<6;F++)E.push([]);let z=(F,I,T)=>{for(let D=0;D<6;D++){let C=Bi(F[D],I[D],T,28);p.poly(C,d.gold,.75,1),E[D].push(...E[D].length?C.slice(1):C)}};z(b,v[0].pts,.35);for(let F=0;F<v.length-1;F++)z(v[F].pts,v[F+1].pts,.42),p.poly(Bi(v[F].pk,v[F+1].pk,.3,24),d.blue,.6,.8);z(v[v.length-1].pts,w,.4);for(let F of[-1,1])p.seg([M[0]+F,0,M[2]-1],[M[0]+F,2.4,M[2]-1],d.blue,.8,1),p.seg([M[0]+F,0,M[2]+1],[M[0]+F,2.4,M[2]+1],d.blue,.8,1),p.seg([M[0]+F,2.4,M[2]-1],[M[0]+F,2.4,M[2]+1],d.blue,.8,1);p.body(Oe([M[0],.5,M[2]+1.8],[1.6,1,.9]),"s",{base:"#06080D",rim:d.blue,rimK:.3}),p.boxEdges([M[0],.5,M[2]+1.8],[1.6,1,.9],d.gold,1,1,1.4),p.build(n,null,{spacing:.09,lineW:.8}),Ut(n,E,{count:46,trail:9,speed:3.2,size:.085,spacing:.13,color:d.gold,head:d.white,k:3.4,seed:76,w:.5});let S=As(n,[M[0],1.6,M[2]],2.2,d.gold,.35,{core:0}),R=new W(77),G=[];for(let F=0;F<13;F++)for(let I=0;I<6;I++){if(t()<.12)continue;let T=-22+F*1.75+(t()-.5)*.3,D=-30.5-I*1.9+(t()-.5)*.3,C=.8+t()*.6,U=.8+t()*.6,B=Math.max(0,1-Math.hypot(T+10,D+35)/9),H=.6+Math.pow(t(),1.6)*2.2+B*B*3.8,j=[T,H/2,D];R.body(Oe(j,[C,H,U]),"c",{base:"#05070C",rim:d.blue,rimK:.22}),R.boxEdges(j,[C,H,U],d.blue,.35,.8,H>5?1:.6);let st=.5+Math.hypot(T-M[0],D-M[2])*.16+t()*.35,Z=H>4?d.white:d.warm;for(let tt=.35;tt<H-.2;tt+=.34)for(let ot=-C/2+.16;ot<C/2-.1;ot+=.22)t()<.62&&R.quad([T+ot,tt,D+U/2+.01],[.05,0,0],[0,.07,0],Z,.9+t()*1.4,st+t()*.25);for(let tt=.35;tt<H-.2;tt+=.34)for(let ot=-U/2+.16;ot<U/2-.1;ot+=.22)t()<.45&&R.quad([T+C/2+.01,tt,D+ot],[0,0,.05],[0,.07,0],Z,.6+t()*1,st+t()*.25);H>4&&(R.seg([T,H,D],[T,H+.9,D],d.ice,.8,.9),R.dot([T,H+.92,D],d.red,3.5,.06,.95))}for(let F=0;F<=6;F++){let I=-29.6-F*1.9;for(let T=-23;T<0;T+=.32)R.dot([T,.05,I],d.warm,1.2+t()*.8,.03,.7);G.push([[M[0],.06,I],[-23,.06,I]],[[M[0],.06,I],[0,.06,I]])}R.build(n,null,{spacing:.1,quadW:1.4}),Ut(n,G,{count:30,trail:6,speed:2.4,size:.07,spacing:.1,color:d.gold,head:d.white,k:2.6,seed:78,sample:!1,noRefl:!0});let Q=new Rt;return Q.position.set(4,-34,-150),Q.rotation.set(.5,-.9,.15),n.add(Q),Q.add(gl(n,46,{seed:79,dot:.26,sub:1,ocean:9e3,landK:.75,atmK:1.2,haloK:.32,sun:[-.2,1,.3]})),n.ups.push((F,I,T)=>{Q.rotation.y=-.9+T*.006,S.material.uniforms.uK.value=.3+.08*Math.sin(F*2.1)}),n.cam={t:[-1.5,4.4,-13],yaw:.1,pitch:.06,dist:58,sway:.04,distP:.95,tP:[-2.5,3.6,-13]},n.sky={star:1.1,band:.6,ang:-.55,bx:-.3,bw:.11,by:.3,band1:"#2A4F9A",band2:"#C88A3A",hz:"#10285A",hzK:.55,hzY:.5,top:"#03050C"},n}function ne(n,t,e,i,s,r=.5,a=.32,o=d.deep){let l=n.r;for(let c=t;c<=e;c+=r)for(let h=s;h>=i;h-=r){let m=1-.6*(s-h)/Math.max(1,s-i);n.dot([c+(l()-.5)*r*.5,.02,h+(l()-.5)*r*.5],o,a*m)}}function Be(n,t,e={}){let i=n.r,s=e.x0==null?-90:e.x0,r=e.x1==null?80:e.x1,a=e.fadeX==null?-26:e.fadeX;for(let[o,l,c,h,m]of t){let u=x=>l+c*(.55*Math.sin(x*.075+m*1.7)+.3*Math.sin(x*.19+m)+.15*Math.sin(x*.43+m*3.1))*.5+c*.5,g=null;for(let x=s;x<=r;x+=.6){let _=Math.max(.4,u(x)),f=[x,_,o];for(let p=_;p>0;p-=.34+i()*.16){let y=Math.max(0,1-(_-p)/1.8);n.dot([x+(i()-.5)*.4,p,o-i()*1.5],y>.6&&i()<.18?d.gold:d.deep,(.55+y*1.2)*h)}if(g){let p=Math.min(1,Math.max(0,(x-a)/22));p>.02&&n.seg(g,f,e.ridge||d.gold,.85*h*p*p)}g=f}}}function Ye(n,t,e,i,s,r={}){let a=n.r,o=t[0],l=t[2],c=t[1]||0,h=r.tint||d.warm,m=r.p==null?.6:r.p,u=r.on==null?-1:r.on;n.boxEdges([o,c+i/2,l],[e,i,s],r.edge||d.blue,r.ek||.45,1,r.topK||(i>4?1:.6));let g=r.floor||.34,x=r.col||.22;for(let _=c+.3;_<c+i-.15;_+=g){for(let f=-e/2+.14;f<e/2-.08;f+=x)a()<m&&n.quad([o+f,_,l+s/2+.01],[.05,0,0],[0,.07,0],h,.9+a()*1.3,u<0?-1:u+a()*.3);for(let f=-s/2+.14;f<s/2-.08;f+=x)a()<m*.75&&n.quad([o+e/2+.01,_,l+f],[0,0,.05],[0,.07,0],h,.6+a()*1,u<0?-1:u+a()*.3)}if(r.fins)for(let _=-e/2;_<=e/2+1e-6;_+=e/r.fins)n.seg([o+_,c,l+s/2+.02],[o+_,c+i,l+s/2+.02],r.edge||d.blue,.4);r.mast&&i>3&&(n.seg([o,c+i,l],[o,c+i+r.mast,l],d.ice,.8),n.dot([o,c+i+r.mast+.02,l],d.red,3.5))}function Hn(n,t,e,i,s,r={}){let a=n.r,o=r.grid||1.75,l=r.core||[(t+e)/2,(i+s)/2],c=r.R||9,h=r.hmax||4;for(let m=t;m<=e;m+=o)for(let u=i;u>=s;u-=o*1.08){if(a()<.12)continue;let g=m+(a()-.5)*.3,x=u+(a()-.5)*.3,_=.7+a()*.55,f=.7+a()*.55,p=Math.max(0,1-Math.hypot(g-l[0],x-l[1])/c),y=.5+Math.pow(a(),1.6)*(r.hb||2)+p*p*h;Ye(n,[g,0,x],_,y,f,{tint:y>h*.8?d.white:d.warm,on:r.on?r.on(g,x):-1,mast:y>h*.9?.8:0,ek:.32})}if(r.streets!==!1)for(let m=i+.9;m>=s;m-=o*2.16)for(let u=t-.5;u<e+.5;u+=.3)n.dot([u,.05,m],d.warm,1+a()*.8)}function Z2(n,t,e,i){let s=Ue(n,t,i,.42,.13,7,d.blue,.9,1,{g:1.1}),r=i/7.4,a=-e[2],o=e[0],l=[];for(let[h,m]of[[i*.66,1.35],[i*.8,1.7],[i*.94,1.35]])for(let u of[-1,1]){let g=m*r,x=s.hw(h),_=[t[0]+a*x*u,t[1]+h,t[2]+o*x*u],f=[_[0],_[1]+.32*r,_[2]],p=[t[0]+a*g*u,t[1]+h+.04,t[2]+o*g*u];n.seg(_,p,d.blue,.9),n.seg(f,p,d.blue,.7);let y=[p[0],p[1]-.42*r,p[2]];n.seg(p,y,d.ice,.9),l.push(y)}let c=[t[0],t[1]+i+.55*r,t[2]];return n.seg(s.top,c,d.blue,.9),n.dot(c,d.red,3.5),{pts:l,pk:c}}function Eo(n,t,e,i=.42,s=.75){let r=t.map((o,l)=>{let c=t[Math.max(0,l-1)],h=t[Math.min(t.length-1,l+1)];return Z2(n,[o[0],0,o[1]],N.norm([h[0]-c[0],0,h[1]-c[1]]),e)}),a=[[],[],[],[],[],[]];for(let o=0;o<r.length-1;o++){for(let l=0;l<6;l++){let c=Bi(r[o].pts[l],r[o+1].pts[l],i,24);n.poly(c,d.gold,s),a[l].push(...a[l].length?c.slice(1):c)}n.poly(Bi(r[o].pk,r[o+1].pk,i*.7,20),d.blue,.5)}return a}function To(n,t,e,i,s=1){let r=new W(s);for(let c=0;c<i;c+=.12){let h=.22-c/i*.1;for(let m=0;m<6;m++){let u=m/6*6.283+c;r.dot([e[0]+Math.cos(u)*h,e[1]+c,e[2]+Math.sin(u)*h],d.ice,.6)}}r.seg([e[0],e[1],e[2]],[e[0],e[1]+i,e[2]],d.blue,.7),r.boxEdges([e[0],e[1]+i,e[2]-.2],[.3,.3,.8],d.ice,1),r.dot([e[0],e[1]+i+.2,e[2]],d.red,3),r.build(n,t,{spacing:.08});let a=new Rt;a.position.set(e[0],e[1]+i,e[2]+.25),t.add(a);let o=new W(s+1),l=i*.62;for(let c=0;c<3;c++){let h=c/3*6.283,m=[Math.cos(h),Math.sin(h),0],u=[-Math.sin(h),Math.cos(h),0],g=[],x=[];for(let _=0;_<=14;_++){let f=_/14,p=.2*Math.sin(Math.PI*Math.min(1,f*1.3+.1))*(1-f*.6);g.push(N.add(N.mul(m,.2+f*l),N.mul(u,p))),x.push(N.add(N.mul(m,.2+f*l),N.mul(u,-p*.3)))}o.poly(g,d.white,1),o.poly(x,d.ice,.7),o.dot(N.mul(m,l+.2),d.red,2.5)}return Qe(o,[0,0,0],.22,60,d.white,1.2),o.build(n,a,{spacing:.05}),a}function tr(n,t,e,i,s,r=d.ice,a=.8){Ee(n,t,e,i,s||Math.round(e*i*90),r,a,"y",[.4,.4,1]),n.poly(Ft([t[0],t[1]+i,t[2]],e,40),d.gold,1.1),n.poly(Ft(t,e,40),d.blue,.6);for(let o=0;o<4;o++)n.dot([t[0]+Math.cos(o*1.7)*e,t[1]+.3+n.r()*i*.8,t[2]+Math.abs(Math.sin(o*1.7))*e],d.warm,2.4)}function Ao(n,t,e,i,s=d.gold){Ee(n,t,e,i,Math.round(e*i*110),s,.55,"y",[.5,.3,1]);for(let a=0;a<=i;a+=i/5)n.poly(Ft([t[0],t[1]+a,t[2]],e,36),d.gold,a===i?1.2:.45);let r=[t[0],t[1]+i+e*.7,t[2]];for(let a=0;a<10;a++){let o=a/10*6.283;n.seg([t[0]+Math.cos(o)*e,t[1]+i,t[2]+Math.sin(o)*e],r,d.gold,.6)}n.dot(r,d.red,3)}function Hi(n,t,e,i){Ee(n,t,e,i,Math.round(e*i*120),d.ice,.55,"y",[.5,.4,1]);for(let s=1;s<i;s+=.9){n.poly(Ft([t[0],t[1]+s,t[2]],e+.14,28),d.gold,1);for(let r=0;r<3;r++)n.dot([t[0]+Math.cos(r*2.1+s)*(e+.14),t[1]+s+.04,t[2]+Math.sin(r*2.1+s)*(e+.14)],d.warm,2.4)}n.seg([t[0]+e+.2,t[1],t[2]],[t[0]+e+.2,t[1]+i,t[2]],d.blue,.6),n.dot([t[0],t[1]+i+.3,t[2]],d.red,3.5)}function Ml(n,t,e,i,s,r=1.4,a=1.2,o=d.gold){for(let u=0;u<3;u++)n.poly(Ft([t[0],t[1]+u*.18,t[2]],.42-u*.06,28),d.blue,.9);let l=[t[0],t[1]+.6,t[2]],c=[l[0]+Math.cos(e)*r,l[1]+Math.sin(e)*r,l[2]],h=[c[0]+Math.cos(i)*a,c[1]+Math.sin(i)*a,c[2]],m=[h[0]+Math.cos(s)*.45,h[1]+Math.sin(s)*.45,h[2]];for(let[u,g,x]of[[l,c,.14],[c,h,.1],[h,m,.06]]){for(let _ of[-x,x])n.seg([u[0],u[1],u[2]+_],[g[0],g[1],g[2]+_],o,1);n.seg([u[0],u[1]+x,u[2]],[g[0],g[1]+x,g[2]],o,.6)}for(let u of[l,c,h])Qe(n,u,.14,50,d.white,1.1);return n.seg([t[0],t[1],t[2]],l,o,1),n.dot(m,d.white,3.5),m}function cu(n,t,e,i=.4,s=d.gold){let r=[],a=e*4,o=t*.12;for(let l=0;l<=a;l++){let c=l/a*6.283,h=l%4,m=h===1||h===2?t+o:t-o*.2;r.push([Math.cos(c)*m,Math.sin(c)*m,0])}n.poly(r,s,1.4),n.poly(r.map(l=>[l[0],l[1],-i]),s,.6);for(let l=0;l<a;l+=2)n.seg(r[l],[r[l][0],r[l][1],-i],s,.35);n.poly(ge([0,0,0],t*.78,64),d.blue,.9),n.poly(ge([0,0,0],t*.22,32),d.ice,1),n.poly(ge([0,0,0],t*.1,20),d.white,1.2);for(let l=0;l<6;l++){let c=l/6*6.283+.26;n.seg([Math.cos(c)*t*.22,Math.sin(c)*t*.22,0],[Math.cos(c)*t*.78,Math.sin(c)*t*.78,0],d.blue,.8)}for(let l=0;l<400;l++){let c=n.r()*6.283,h=t*(.78+n.r()*.2);n.dot([Math.cos(c)*h,Math.sin(c)*h,-n.r()*i],s,.5)}}function hu(n,t,e,i,s=0,r=d.gold){Ue(n,t,e,.32,.32,Math.round(e/.9),r,.9,1,{g:1});let a=[t[0],t[1]+e,t[2]],o=[Math.cos(s),0,Math.sin(s)];ke(n,a,N.add(a,N.mul(o,i)),.18,r,.9,Math.round(i*1.5)),ke(n,a,N.sub(a,N.mul(o,i*.3)),.18,r,.8,5);let l=[a[0],a[1]+1.4,a[2]];n.seg(l,N.add(a,N.mul(o,i*.7)),d.ice,.6),n.seg(l,N.sub(a,N.mul(o,i*.3)),d.ice,.6),n.seg(a,l,r,.9);let c=N.add(a,N.mul(o,i*.6));n.seg(c,[c[0],c[1]-e*.45,c[2]],d.ice,.5),n.dot([c[0],c[1]-e*.45,c[2]],d.amber,3),n.dot(l,d.red,3.5);let h=N.sub(a,N.mul(o,i*.27));n.boxEdges([h[0],h[1]-.35,h[2]],[.6,.6,.6],d.ice,.8)}function er(n,t,e,i,s,r={}){let a=n.r,o=r.L||1.2,l=.52,c=.5,h=r.cols||[d.gold,d.blue,d.ice,d.amber,d.deep];for(let m=0;m<e;m++)for(let u=0;u<s;u++){let g=i-(a()<.3?Math.floor(a()*i):0);for(let x=0;x<g;x++){let _=[t[0]+m*(o+.06),t[1]+l/2+x*l,t[2]-u*(c+.05)],f=h[Math.floor(a()*h.length)];n.boxEdges(_,[o,l-.03,c],f,.7,1,.8);for(let p=0;p<4;p++)n.seg([_[0]-o/2+(p+.5)*o/4,_[1]-l/2+.03,_[2]+c/2],[_[0]-o/2+(p+.5)*o/4,_[1]+l/2-.03,_[2]+c/2],f,.3)}}}function uu(n,t,e=2.1,i=.6,s=1,r=d.blue){let a=n.r;n.boxEdges([t[0],t[1]+e/2,t[2]],[i,e,s],r,.7,1,1);for(let o=.15;o<e-.1;o+=.11){let l=a();for(let c=-i/2+.06;c<i/2-.04;c+=.07)a()<.5&&n.dot([t[0]+c,t[1]+o,t[2]+s/2+.01],l<.15?d.gold:l<.3?d.green:l<.75?d.cyan:d.ice,.8+a()*1.6)}}function nr(n,t,e=4.6,i={}){let s=e/4.6,r=.92*s,a=i.colr||d.ice,o=i.k||1,l=[[-2.3,.45],[-2.32,.72],[-2.2,.98],[-1.7,1.05],[-.9,1.42],[.2,1.42],[.95,1.05],[2.05,.86],[2.32,.66],[2.3,.4]].map(m=>[m[0]*s,m[1]*s]),c=(m,u)=>[t[0]+m[0],t[1]+m[1],t[2]+u],h=[-r,r];for(let m of h){for(let u=0;u<l.length-1;u++)n.seg(c(l[u],m),c(l[u+1],m),a,o);n.seg(c([-2.3*s,.45*s],m),c([2.3*s,.4*s],m),d.blue,.6*o)}for(let m=-2.25;m<=2.25;m+=.18){let u=m*s,g=0;for(let _=0;_<l.length-1;_++){let f=l[_],p=l[_+1];if((u-f[0])*(u-p[0])<=0&&f[0]!==p[0]){g=f[1]+(p[1]-f[1])*(u-f[0])/(p[0]-f[0]);break}}if(!g)continue;let x=[];for(let _=0;_<=10;_++){let f=_/10*2-1,p=f*r,y=g-.12*s*f*f;x.push(c([u,y],p))}n.poly(x,a,.45*o)}for(let m of h){n.poly([c([-1.6*s,1.07*s],m*.97),c([-.85*s,1.36*s],m*.92),c([.15*s,1.36*s],m*.92),c([.85*s,1.08*s],m*.97),c([-1.6*s,1.07*s],m*.97)],d.cyan,.9*o);for(let u of[-1.45,1.45]){let g=c([u*s,.36*s],m*1.01);n.poly(ge(g,.36*s,28),d.white,1.1*o),n.poly(ge(g,.22*s,20),d.gold,.9*o);for(let x=0;x<5;x++){let _=x/5*6.283;n.seg(g,[g[0]+Math.cos(_)*.22*s,g[1]+Math.sin(_)*.22*s,g[2]],d.gold,.6*o)}}}n.seg(c([2.28*s,.68*s],-r*.85),c([2.28*s,.68*s],r*.85),d.white,2.2*o),n.seg(c([-2.3*s,.8*s],-r*.85),c([-2.3*s,.8*s],r*.85),d.red,2*o)}function du(n,t,e=6){let i=e/6,s=(r,a,o)=>[t[0]+r*i,t[1]+a*i,t[2]+o*i];for(let r=-3;r<=3;r+=.15){let a=.32*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,Math.abs(r)-1.8)/1.25,2)));for(let o=0;o<10;o++){let l=o/10*6.283;n.dot(s(r,Math.sin(l)*a,Math.cos(l)*a),d.ice,.7)}}for(let r of[-1,1])n.poly([s(.6,-.1,.3*r),s(-.5,-.05,3*r),s(-.9,-.05,3*r),s(-.5,-.1,.3*r)],d.white,1.1),n.poly([s(-2.5,.05,.1*r),s(-2.95,.05,1.1*r),s(-3,.05,.1*r)],d.white,.9),n.dot(s(-.7,-.05,3*r),r>0?d.green:d.red,4);n.poly([s(-2.4,.3,0),s(-2.95,1.2,0),s(-3,.3,0)],d.white,1),n.dot(s(-2.95,1.2,0),d.white,4)}function Cs(n,t,e,i,s=1){let r=a=>[t[0]+a[0]*s,t[1]+a[1]*s,t[2]+a[2]*s];for(let[a,o]of i)n.seg(r(e[a]),r(e[o]),d.ice,.8);for(let a of e)Qe(n,r(a),(a[4]||.22)*s,Math.round(90*(a[4]||.22)/.22),a[3]||d.gold,1.1,0,[.4,.8,1])}function Ps(n=1,t=0,e=0,i=0,s=d.gold){let r=[];for(let a=0;a<6;a++){let o=a/6*6.283+Math.PI/6;r.push([t+Math.cos(o)*n,e+Math.sin(o)*n,i,s])}return r}var K2=`attribute vec2 aP; uniform float uTime, uPR, uFade, uRate, uR0, uR1, uK, uStand; uniform vec3 uC; varying vec3 vC; varying float vA;
void main(){ float life = fract(uTime * uRate + aP.y); float R = mix(uR0, uR1, life); float a = aP.x;
  vec3 p = uStand > 0.5 ? vec3(cos(a) * R, sin(a) * R, 0.0) : vec3(cos(a) * R, 0.0, sin(a) * R);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 2.0 * uPR;
  vC = uC * uK; vA = uFade * smoothstep(0.0, 0.1, life) * pow(1.0 - life, 1.5); }`;function ir(n,t,e,i={}){let s=i.rings||4,r=i.per||220,a=s*r,o=new Float32Array(a*2),l=i.arc||6.283,c=i.a0||0;for(let u=0;u<s;u++)for(let g=0;g<r;g++)o[(u*r+g)*2]=c+g/r*l,o[(u*r+g)*2+1]=u/s;let h=new De;h.setAttribute("position",new me(new Float32Array(a*3),3)),h.setAttribute("aP",new me(o,2));let m=new bn(h,new be({uniforms:{uTime:ue.time,uPR:ue.pr,uFade:n.fade,uRate:{value:i.rate||.25},uR0:{value:i.r0||.2},uR1:{value:i.r1||6},uK:{value:i.k||1.2},uStand:{value:i.stand?1:0},uC:{value:(i.colr||d.ice).clone()}},vertexShader:K2,fragmentShader:Qn,transparent:!0,depthWrite:!1,blending:dn}));return m.frustumCulled=!1,m.renderOrder=4,m.position.set(e[0],e[1],e[2]),i.rx&&(m.rotation.x=i.rx),i.ry&&(m.rotation.y=i.ry),(t||n.group).add(m),m}var J2=`attribute vec3 aC; uniform float uTime, uPR, uFade, uAmp; varying vec3 vC; varying float vA;
void main(){ vec3 p = position; float u = p.x, v = p.y;
  float w = sin(u * 0.9 - uTime * 1.1) * 0.55 + sin(u * 0.37 + v * 0.6 - uTime * 0.7) * 0.6 + sin(v * 1.3 + uTime * 0.9) * 0.18;
  p.z += w * uAmp * smoothstep(0.0, 2.5, u); p.y += sin(u * 0.5 - uTime * 0.8) * 0.15 * uAmp * smoothstep(0.0, 3.0, u);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = 1.9 * uPR;
  float lit = 0.65 + 0.35 * sin(u * 0.9 - uTime * 1.1 + 1.2); vC = aC * lit * 2.2; vA = uFade; }`;function fu(n,t,e,i,s,r={}){let a=r.step||.09,o=[],l=[],c=Mt(r.seed||3),h=r.c1||d.gold,m=r.c2||d.blue;for(let f=0;f<=i;f+=a)for(let p=0;p<=s;p+=a){let y=Math.round(f/a)%2===0,v=y?h:m,b=.55+c()*.45;o.push(f,p,0),l.push(v.r*b,v.g*b,v.b*b)}let u=new De;u.setAttribute("position",new me(new Float32Array(o),3)),u.setAttribute("aC",new me(new Float32Array(l),3));let g=new bn(u,new be({uniforms:{uTime:ue.time,uPR:ue.pr,uFade:n.fade,uAmp:{value:r.amp||.6}},vertexShader:J2,fragmentShader:Qn,transparent:!0,depthWrite:!1,blending:dn}));g.frustumCulled=!1,g.renderOrder=3,g.position.set(e[0],e[1],e[2]),r.ry&&(g.rotation.y=r.ry),(t||n.group).add(g);let x=[],_=[];for(let f=0;f<o.length;f+=9)x.push(o[f],o[f+1],o[f+2]),_.push(l[f],l[f+1],l[f+2]);return n.source(g,new Float32Array(x),new Float32Array(_),r.wt||1,"plume"),g}function bl(){let n=new Bt("wires"),t=Mt(201),e=new W(202);ne(e,-50,40,-40,10,.55,.3),Be(e,[[-46,1.2,2.6,.8,2],[-58,2.2,4.4,.5,4]]),e.build(n,null,{spacing:.25,dotW:.35,lineW:.4});let i=[...Vt([34,1.7,-30],[14,1.7,-24],[9,1.7,-12]).slice(0,-1),...Vt([9,1.7,-12],[5.2,1.7,-6],[5.2,1.7,0])],s=[0];for(let f=1;f<i.length;f++)s.push(s[f-1]+N.len(N.sub(i[f],i[f-1])));let r=f=>{let p=1;for(;p<s.length-1&&s[p]<f;)p++;let y=(f-s[p-1])/(s[p]-s[p-1]);return N.lerp(i[p-1],i[p],y)},a=f=>N.norm(N.sub(r(Math.min(s[s.length-1],f+.05)),r(Math.max(0,f-.05)))),o=1.55,l=new W(203),c=s[s.length-1];for(let f=0;f<c-.1;f+=.42){let p=r(f),y=a(f),v=N.norm(N.cross(y,[0,1,0])),b=N.cross(v,y),M=[];for(let w=0;w<=40;w++){let E=w/40*6.283;M.push(N.add(p,N.add(N.mul(v,Math.cos(E)*o),N.mul(b,Math.sin(E)*o))))}l.poly(M,d.deep,.5+.5*(f/c));for(let w=0;w<6;w++){let E=w/6*6.283+f*.35;l.dot(N.add(p,N.add(N.mul(v,Math.cos(E)*o*1.01),N.mul(b,Math.sin(E)*o*1.01))),d.gold,1.2)}}let h=[5.2,1.7,0],m=[[0,0]];for(let f=1;f<=3;f++)for(let p=0;p<f*6;p++){let y=p/(f*6)*6.283;m.push([Math.cos(y)*f*.24,Math.sin(y)*f*.24])}for(let[f,p]of m){for(let y=0;y<=1.05;y+=.09)l.poly(ge([h[0]+f,h[1]+p,h[2]+y],.11,12),d.copper,y>.95?1.6:.7);for(let y=0;y<14;y++){let v=t()*6.283,b=Math.sqrt(t())*.1;l.dot([h[0]+f+Math.cos(v)*b,h[1]+p+Math.sin(v)*b,h[2]+1.06],d.warm,2.2)}}for(let[f,p,y,v]of[[.98,.7,d.cyan,1],[1.18,.7,d.blue,1],[1.3,.38,d.gold,1.3],[1.42,.18,d.ice,.8],[o,0,d.deep,1.1]]){l.poly(ge([h[0],h[1],h[2]+p],f,72),y,v*1.3),p>0&&l.poly(ge([h[0],h[1],h[2]],f,72),y,v*.5);for(let b=0;b<6.283;b+=.35)l.seg([h[0]+Math.cos(b)*f,h[1]+Math.sin(b)*f,h[2]],[h[0]+Math.cos(b)*f,h[1]+Math.sin(b)*f,h[2]+p],y,v*.4);for(let b=0;b<260;b++){let M=t()*6.283,w=f-t()*.1;l.dot([h[0]+Math.cos(M)*w,h[1]+Math.sin(M)*w,h[2]+p+.01],y,v*.7)}}for(let f=0;f<90;f++){let p=f/90*6.283*3,y=.18+f/90*.2;l.dot([h[0]+Math.cos(p)*1.3,h[1]+Math.sin(p)*1.3,h[2]+y],d.gold,1.8)}l.build(n,null,{spacing:.05});let u=[];for(let f=0;f<7;f++){let p=f/7*6.283,y=f?.48:0,v=[];for(let b=0;b<=c;b+=.5){let M=r(b),w=a(b),E=N.norm(N.cross(w,[0,1,0])),z=N.cross(E,w);v.push(N.add(M,N.add(N.mul(E,Math.cos(p)*y),N.mul(z,Math.sin(p)*y))))}v.push([h[0]+Math.cos(p)*y,h[1]+Math.sin(p)*y,1.1]),u.push(v)}Ut(n,u,{count:40,trail:9,speed:4.2,size:.11,spacing:.16,color:d.gold,head:d.white,k:3.4,seed:204,w:.5});let g=new W(205);for(let[f,p,y,v]of[[-2.4,-6.5,2.1,1.7],[-6.4,-11,1.7,1.4],[.6,-14,1.5,1.2]]){let b=y+.05;for(let M of[-v/2,v/2]){g.poly(ge([f+M,b,p],y,64,"x"),d.gold,1.1),g.poly(ge([f+M,b,p],y*.3,24,"x"),d.ice,.9);for(let w=0;w<8;w++){let E=w/8*6.283;g.seg([f+M,b+Math.sin(E)*y*.3,p+Math.cos(E)*y*.3],[f+M,b+Math.sin(E)*y,p+Math.cos(E)*y],d.gold,.5)}}Ee(g,[f-v/2,b,p],y*.82,v,1600,d.copper,.75,"x",[0,.6,1]);for(let M=-v/2+.08;M<v/2;M+=.12)g.poly(ge([f+M,b,p],y*.82,48,"x"),d.copper,.35)}for(let f=0;f<3;f++)for(let p=0;p<8;p++)g.boxEdges([10.6+f*1.3,.06+p*.09,-1.5],[1.1,.05,1.1],d.copper,.9);g.build(n,null,{spacing:.06});let x=new W(206),_=Eo(x,[[-34,-34],[-20,-35],[-6,-36],[8,-37],[22,-38]],5.2,.5,.6);return x.build(n,null,{spacing:.12,lineW:.6}),Ut(n,_,{count:30,trail:7,speed:3.4,size:.08,spacing:.14,color:d.gold,k:3,seed:207,sample:!1}),n.cam={t:[5.8,2.4,-3.4],yaw:-.42,pitch:.13,dist:17,sway:.04,distP:1.3,tP:[5.6,2.4,-3.4]},n.sky={star:1,band:.55,ang:-.45,bx:-.3,bw:.1,by:.3,band1:"#2A4F9A",band2:"#B07A48",hz:"#14305E",hzK:.45,hzY:.5,top:"#03050C"},n}function wl(){let n=new Bt("banks"),t=Mt(301),e=new W(302);ne(e,-50,40,-40,10,.55,.3),e.build(n,null,{dotW:.3});let i=new W(303),s=[];for(let[v,b,M,w,E]of[[7.5,-10,2,11,2],[10.6,-13,1.7,8.5,1.7],[4.6,-14,1.6,9.5,1.6],[13.2,-9,1.5,6.5,1.5],[1.6,-11.5,1.4,6.2,1.4],[-1.6,-15,1.6,7.6,1.6],[9.2,-17.5,2.2,12.5,2.2]])Ye(i,[v,0,b],M,w,E,{tint:w>9?d.white:d.warm,fins:Math.round(M*4),p:.55,mast:1.2,ek:.55,floor:.3}),s.push([v,w,b]);Hn(i,-30,16,-19,-30,{core:[-8,-24],hmax:3.5,R:10,grid:1.8}),i.build(n,null,{spacing:.07,quadW:1.2});let r=[];for(let v=0;v<s.length;v++)for(let b=v+1;b<s.length;b++)if(t()<.55){let M=s[v],w=s[b],E=[(M[0]+w[0])/2,Math.max(M[1],w[1])+2.2,(M[2]+w[2])/2];r.push(Vt(M,E,w,28))}let a=new W(304);r.forEach(v=>a.poly(v,d.blue,.35)),a.build(n,null,{spacing:.12,lineW:.5}),Ut(n,r,{count:36,trail:8,speed:3,size:.09,spacing:.15,color:d.gold,head:d.white,k:3.2,seed:305,w:.4});let o=new W(306),l=-7.5,c=-7,h=4.4,m=1,u=[];for(let v=0;v<22;v++){let b=l+v*.42,M=m,w=Math.max(.3,m+(t()-.38)*.7),E=Math.max(M,w)+t()*.3,z=Math.min(M,w)-t()*.3,S=w>=M,R=S?d.gold:d.blue,G=h+Math.min(M,w),Q=h+Math.max(M,w);o.boxEdges([b,(G+Q)/2,c],[.22,Math.max(.06,Q-G),.22],R,1);for(let F=0;F<18;F++)o.dot([b+(t()-.5)*.2,G+t()*(Q-G),c+.11],R,1.4);o.seg([b,h+z,c],[b,G,c],R,.7),o.seg([b,Q,c],[b,h+E,c],R,.7),u.push([b,h+w+.9,c]),m=w}for(let v=0;v<u.length-1;v++)o.seg(u[v],u[v+1],d.white,1.2);for(let v=l-.3;v<l+9.3;v+=.6)o.seg([v,h-.2,c],[v+.3,h-.2,c],d.blue,.4);for(let v=0;v<4;v+=1)o.seg([l-.3,h+v,c-.2],[l+9.2,h+v,c-.2],d.deep,.35);o.build(n,null,{spacing:.05}),Ut(n,[u],{count:5,trail:10,speed:2.2,size:.1,spacing:.12,color:d.gold,head:d.white,k:3.6,seed:307,sample:!1});let g=new Rt;g.position.set(4.2,3,-2.5),g.rotation.y=-.38,n.add(g);let x=new W(308),_=2.9;for(let[v,b,M]of[[_,d.gold,2],[_*.96,d.gold,1.2],[_*.93,d.gold,1.1],[_*.78,d.ice,1.2],[_*.52,d.blue,1.4],[_*.2,d.white,1.6]])x.poly(ge([0,0,0],v,96),b,M);for(let v=0;v<24;v++){let b=v/24*6.283;x.seg([Math.cos(b)*_*.93,Math.sin(b)*_*.93,0],[Math.cos(b)*_,Math.sin(b)*_,0],d.gold,1)}for(let v=0;v<12;v++){let b=v/12*6.283;for(let M=0;M<10;M++)x.dot([Math.cos(b)*(_*.85),Math.sin(b)*(_*.85),.05+M*.03],d.white,1.8)}Ee(x,[0,0,-.6],_,.6,1400,d.gold,.5,"z"),x.build(n,g,{spacing:.04});let f=new Rt;g.add(f);let p=new W(309);for(let v=0;v<5;v++){let b=v/5*6.283;p.seg([0,0,.12],[Math.cos(b)*_*.5,Math.sin(b)*_*.5,.12],d.gold,1.4),p.dot([Math.cos(b)*_*.52,Math.sin(b)*_*.52,.14],d.white,3)}for(let v=0;v<60;v++){let b=v/60*6.283;p.dot([Math.cos(b)*_*.33,Math.sin(b)*_*.33,.13],v%5?d.gold:d.white,v%5?.9:2.2)}p.build(n,f,{spacing:.04});let y=new W(310);for(let v=0;v<400;v++){let b=t()*6.283,M=Math.sqrt(t())*4.2;y.dot([4.2+Math.cos(b)*M,.03,-1.6+Math.sin(b)*M*.6],d.gold,.6*(1-M/4.2)+.2)}return y.build(n,null,{dotW:.4}),n.ups.push((v,b,M)=>{f.rotation.z=Math.sin(M*.25)*.6}),n.cam={t:[3,3.4,-6],yaw:.1,pitch:.1,dist:30,sway:.04,distP:1.25,tP:[2.8,4.2,-6]},n.sky={star:1,band:.55,ang:-.55,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#A8804A",hz:"#13305F",hzK:.5,hzY:.5,top:"#03050C"},n}function Sl(){let n=new Bt("cars"),t=Mt(401),e=new W(402);ne(e,-40,34,-34,10,.45,.28);for(let h=-40;h<=34;h+=3)e.seg([h,.02,-34],[h,.02,10],d.deep,.25);e.build(n,null,{spacing:.3,dotW:.3,lineW:.3});let i=new Rt;i.position.set(2.6,.12,-1.2),n.add(i);let s=new W(403);for(let h of[3,2.85,2.2])s.poly(Ft([0,0,0],h,96),h>2.8?d.gold:d.blue,h>2.8?1.6:.8);for(let h=0;h<700;h++){let m=t()*6.283,u=Math.sqrt(t())*3;s.dot([Math.cos(m)*u,0,Math.sin(m)*u],d.blue,.35)}s.build(n,i,{spacing:.05});let r=new Rt;i.add(r);let a=new W(404);nr(a,[0,.02,0],4.6,{colr:d.white,k:1.5}),a.build(n,r,{spacing:.03,lineW:1.6});let o=new W(405);for(let h=0;h<4;h++){let m=-3.5-h*5.6,u=-8.5-h*1.2;nr(o,[m,.9,u],4.4,{colr:h<2?d.blue:d.deep,k:.75-h*.12}),o.boxEdges([m,.45,u],[5,.9,2.2],d.gold,.6)}for(let h=-26;h<=4;h+=4.2){let m=-9.5-(h+26)*-.04;Ue(o,[h,0,-6.2],4.6,.18,.18,5,d.blue,.6,1,{g:1}),Ue(o,[h,0,-12.8],4.6,.18,.18,5,d.blue,.5,1,{g:1}),ke(o,[h,4.6,-6.2],[h,4.6,-12.8],.16,d.blue,.6,6)}ke(o,[-26,4.6,-6.2],[4,4.6,-6.2],.16,d.gold,.8,30);for(let h=-26;h<4;h+=.7)o.dot([h,4.45,-9.5],d.white,2.2);let l=[Ml(o,[-1.2,0,-6.6],1.1,-.35,-1.1),Ml(o,[-6,0,-11.2],1,-.2,-.9,1.4,1.2,d.ice)];for(let h=0;h<7;h++){let m=.22+h*.42,u=[9.2,m,-2.8];for(let g of[.62,.5,.36])o.poly(Ft(u,g,48),g>.6?d.white:g>.4?d.blue:d.gold,g>.6?.9:.6);for(let g=0;g<24;g++){let x=g/24*6.283;o.seg([u[0]+Math.cos(x)*.5,m-.18,u[2]+Math.sin(x)*.5],[u[0]+Math.cos(x)*.62,m,u[2]+Math.sin(x)*.62],d.ice,.4)}}for(let h=0;h<5;h++){let m=[10.6,.22+h*.42,-4.4];o.poly(Ft(m,.62,48),d.white,.8),o.poly(Ft(m,.36,32),d.gold,.6)}for(let h=0;h<4;h++){let m=-9-h*2.4;o.boxEdges([m,1.4,-2.5],[2,2.8,.9],d.blue,.5);for(let u=.5;u<2.8;u+=.6){o.seg([m-1,u,-2.05],[m+1,u,-2.05],d.blue,.4);for(let g=0;g<6;g++)o.dot([m-.8+g*.32,u+.1,-2],t()<.5?d.gold:d.ice,1.4)}}o.build(n,null,{spacing:.05}),l.forEach((h,m)=>Le(n,h,{count:500,h:-.8,rad:.04,rate:1.1,size:.022,grow:3,wind:[.4-m*.8,.2],c1:d.white,c2:d.amber,k:3,seed:406+m,w:.3}));let c=[[[-24,.03,-4],[-8,.03,-3],[-.4,.03,-1.4]],[[-20,.03,2],[-6,.03,1.2],[-.4,.03,-.6]]].map(h=>{let m=[];for(let u=0;u<=30;u++){let g=u/30,x=h[0],_=h[1],f=h[2];m.push([(1-g)*(1-g)*x[0]+2*g*(1-g)*_[0]+g*g*f[0],.03,(1-g)*(1-g)*x[2]+2*g*(1-g)*_[2]+g*g*f[2]])}return m});return Ut(n,c,{count:14,trail:8,speed:3,size:.08,spacing:.14,color:d.gold,k:3,seed:409,w:.3}),n.ups.push((h,m,u)=>{r.rotation.y=.55+u*.05}),n.cam={t:[.6,1.5,-2.6],yaw:.36,pitch:.17,dist:16.5,sway:.04,distP:1.2,tP:[1.8,1.6,-2.4]},n.sky={star:.8,band:.45,ang:-.4,bx:-.3,bw:.1,by:.34,band1:"#2A4F9A",band2:"#6A5AA8",hz:"#14305E",hzK:.35,hzY:.6,top:"#03050C"},n}function El(){let n=new Bt("pharma"),t=Mt(501),e=new W(502);ne(e,-50,40,-40,10,.55,.3),Be(e,[[-44,1,2.4,.7,3],[-56,2,4,.45,5]]),e.build(n,null,{spacing:.25,dotW:.35,lineW:.4});let i=new Rt;i.position.set(4,.8,-7),n.add(i);let s=new W(503),r=1.35,a=11.5,o=3.2,l=220,c=[],h=[];for(let M=0;M<=l;M++){let w=M/l,E=w*o*6.283,z=w*a;c.push([Math.cos(E)*r,z,Math.sin(E)*r]),h.push([Math.cos(E+Math.PI)*r,z,Math.sin(E+Math.PI)*r])}s.poly(c,d.gold,1.5),s.poly(h,d.blue,1.5);for(let M=0;M<=l;M+=2)Qe(s,c[M],.09,8,d.gold,1.4),Qe(s,h[M],.09,8,d.cyan,1.4);for(let M=0;M<=l;M+=5){let w=c[M],E=h[M],z=N.lerp(w,E,.5);s.seg(w,z,d.warm,.9),s.seg(z,E,d.ice,.9),s.dot(z,d.white,2.4)}s.build(n,i,{spacing:.035});let m=new W(504);for(let M of[2.2,2.6,3.2])m.poly(Ft([4,.05,-7],M,96),M<2.3?d.gold:d.blue,M<2.3?1.2:.6);m.build(n,null,{spacing:.05});let u=new Rt;n.add(u);let g=new W(505),_=Ps(.7,0,0,0,d.gold).concat([[1.4,.4,0,d.ice,.18],[2.1,0,0,d.red,.2],[-1.4,.4,0,d.cyan,.2],[-1.4,1.2,.3,d.ice,.16]]),f=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[6,7],[3,8],[8,9]];Cs(g,[8.6,6.6,-6],_,f,.9),Cs(g,[-.6,8.2,-9],_,f,.7),Cs(g,[9.2,2.6,-2.5],Ps(.5,0,0,0,d.cyan).concat([[1,.3,0,d.gold,.18]]),[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6]],.8),g.build(n,u,{spacing:.04});let p=new W(506);for(let[M,w,E,z]of[[-.6,-4.2,.9,2.6],[1.6,-3.2,.75,2.2],[-2.8,-6.6,.95,3],[9.6,-9.6,.8,2.4],[11.6,-8,.7,2]]){Ee(p,[M,.4,w],E,z,Math.round(E*z*120),d.ice,.6,"y",[.5,.5,1]);for(let S of[.4,.4+z])p.poly(Ft([M,S,w],E,40),d.gold,1);for(let S=0;S<80;S++){let R=t()*6.283,G=t(),Q=E*Math.sqrt(1-G*G);p.dot([M+Math.cos(R)*Q,.4+z+G*E*.6,w+Math.sin(R)*Q],d.ice,.8)}for(let S of[.6,2.2,3.8,5.4])p.seg([M+Math.cos(S)*E,0,w+Math.sin(S)*E],[M+Math.cos(S)*E,.4,w+Math.sin(S)*E],d.blue,.7);p.dot([M+E*.7,.4+z*.5,w+E*.7],d.green,3)}for(let M of[1.2,1.5,3])p.poly([[-2.8,M,-6.6],[-.6,M,-4.2],[1.6,M,-3.2],[5,M,-5],[9.6,M,-9.6],[11.6,M,-8]],d.gold,.6);p.build(n,null,{spacing:.05});let y=new W(507);Ye(y,[-8.5,0,-14],6,4.2,2.6,{tint:d.white,p:.7,fins:10,ek:.6}),Ye(y,[-8.5,0,-18],3,7.2,2.4,{tint:d.white,p:.65,mast:1});let v=[-8.5,5,-12.68];y.seg([v[0]-.55,v[1],v[2]],[v[0]+.55,v[1],v[2]],d.green,2.4),y.seg([v[0],v[1]-.55,v[2]],[v[0],v[1]+.55,v[2]],d.green,2.4);for(let[M,w,E,z]of[[-15,-20,2,3.6],[-2,-21,2.4,4.6],[3,-24,2,3.2],[-20,-24,2.6,5],[13,-22,2.4,3.8]])Ye(y,[M,0,w],E,z,2,{p:.5,ek:.4});y.build(n,null,{spacing:.08,quadW:1.1});let b=[Vt([1.6,.05,-3.2],[-3,.05,-8],[-8.5,.05,-12.6]),Vt([-2.8,.05,-6.6],[-12,.05,-10],[-15,.05,-19])];return Ut(n,b,{count:14,trail:8,speed:2.4,size:.08,spacing:.13,color:d.green,head:d.white,k:2.8,seed:508,w:.3}),n.ups.push((M,w,E)=>{i.rotation.y=E*.12,u.position.y=Math.sin(M*.5)*.15}),n.cam={t:[3.2,4.8,-7],yaw:.1,pitch:.07,dist:27,sway:.04,distP:1.3,tP:[2.8,4.8,-7]},n.sky={star:1,band:.55,ang:-.5,bx:-.3,bw:.11,by:.3,band1:"#2A6A8A",band2:"#6A5AA8",hz:"#123A5A",hzK:.45,hzY:.5,top:"#03060C"},n}function Tl(){let n=new Bt("consumer"),t=Mt(601),e=new W(602);ne(e,-50,40,-40,12,.55,.3),e.build(n,null,{dotW:.3});let i=new W(603);for(let f=0;f<9;f++)for(let p of[-1,1]){let y=9-f*3.1,v=-4.5+p*2.6-f*.9,b=2.7,M=2.6+f%3*.7;i.boxEdges([y,M/2,v],[b,M,1.8],d.blue,.5,1,.8);let w=v-p*.91;for(let E=0;E<=16;E++){let z=E/16*Math.PI;i.dot([y+Math.cos(z)*.9,1.2+Math.sin(z)*.7,w],d.gold,1.4)}for(let E=0;E<40;E++)i.dot([y-.85+t()*1.7,.2+t()*1,w],t()<.6?d.warm:d.white,.9+t()*1.2);i.seg([y-1.3,2,w-p*.2],[y+1.3,2,w-p*.2],d.gold,.9),Ye(i,[y,M,v],b*.9,1.6+f%2,1.6,{p:.45,ek:.3})}for(let f=-20;f<12;f+=.35)i.dot([f,.04,-4.5-(9-f)*.29],d.warm,1.6);i.build(n,null,{spacing:.07,quadW:1});let s=new Rt;s.position.set(5.6,5,-4.5),s.rotation.set(-.12,-.32,.06),n.add(s);let r=new W(604),a=2.6;for(let[f,p,y]of[[a*1.12,d.gold,1.8],[a*1.07,d.gold,1],[a,d.ice,1.2],[a*.62,d.blue,.6],[a*.3,d.gold,.9]])r.poly(ge([0,0,0],f,120),p,y);Ee(r,[0,0,-.45],a*1.12,.45,1500,d.gold,.45,"z");for(let f=0;f<60;f++){let p=f/60*6.283;f%5===0?r.seg([Math.sin(p)*a*.8,Math.cos(p)*a*.8,.02],[Math.sin(p)*a*.95,Math.cos(p)*a*.95,.02],d.white,2):r.dot([Math.sin(p)*a*.95,Math.cos(p)*a*.95,.02],d.ice,1.2)}for(let f=0;f<6.283;f+=.05)r.dot([Math.sin(f)*a*1.12,Math.cos(f)*a*1.12,.06],d.white,f%.4<.05?2.6:.6);r.boxEdges([a*1.2,0,-.2],[.35,.4,.3],d.gold,1.2);for(let f of[1,-1])for(let p=0;p<9;p++){let y=f*(a*1.1+p*.42),v=1.5-p*.04,b=-.2-p*p*.03;r.seg([-v,y,b],[v,y,b],d.gold,.9-p*.07),r.seg([-v,y,b],[-v,y+f*.42,b-.05],d.gold,.5),r.seg([v,y,b],[v,y+f*.42,b-.05],d.gold,.5)}r.build(n,s,{spacing:.035});let o=(f,p,y,v,b)=>{let M=new Rt;s.add(M);let w=new W(b);return w.seg([0,-f*.15,.08],[0,f,.08],y,v),w.seg([-p,0,.08],[0,f,.08],y,v*.6),w.seg([p,0,.08],[0,f,.08],y,v*.6),w.build(n,M,{spacing:.025}),M},l=o(a*.5,.12,d.white,2,605),c=o(a*.78,.08,d.white,1.8,606),h=o(a*.88,.02,d.gold,2.4,607),m=new W(608);for(let f=0;f<40;f++)m.dot([(t()-.5)*.2,(t()-.5)*.2,.1],d.gold,2.4);m.build(n,s);let u=new W(609);Hn(u,-42,4,-22,-34,{core:[-16,-28],hmax:3.6,R:11}),u.build(n,null,{spacing:.12,quadW:.7,dotW:.6,lineW:.6});let g=[10.5,0,-10],x=new W(610);x.boxEdges([g[0],1,g[2]],[4,2,3],d.ice,.9);for(let f=0;f<4;f++)x.boxEdges([g[0]-1.5+f,.35,g[2]+1.9],[.7,.7,1.2],d.gold,.8);x.build(n,null,{spacing:.06});let _=[];for(let f=0;f<6;f++){let p=-38+f*7+t()*2,y=-23-t()*9;_.push(Vt([g[0]-1.5+f%4,.05,g[2]+2.6],[(g[0]+p)/2,.05,-6-f],[p,.05,y],40))}return Ut(n,_,{count:26,trail:7,speed:3.2,size:.09,spacing:.15,color:d.gold,head:d.white,k:3.2,seed:611,w:.35}),n.ups.push((f,p,y)=>{let v=new Date,b=v.getSeconds()+v.getMilliseconds()/1e3,M=v.getMinutes()+b/60,w=v.getHours()%12+M/60;h.rotation.z=-b/60*6.283,c.rotation.z=-M/60*6.283,l.rotation.z=-w/12*6.283,s.position.y=5+Math.sin(f*.5)*.12}),n.cam={t:[3.2,3.6,-6],yaw:.12,pitch:.1,dist:24,sway:.04,distP:1.3,tP:[3.8,3.8,-6]},n.sky={star:1,band:.5,ang:-.45,bx:-.3,bw:.1,by:.34,band1:"#2A4F9A",band2:"#B07A48",hz:"#14305E",hzK:.4,hzY:.6,top:"#03050C"},n}function Al(){let n=new Bt("machinery"),t=Mt(701),e=new W(702);ne(e,-44,36,-36,10,.45,.28);for(let u=-44;u<=36;u+=3)e.seg([u,.02,-36],[u,.02,10],d.deep,.22);e.build(n,null,{spacing:.3,dotW:.3,lineW:.3});let i=new Rt;i.position.set(4.2,0,-3.4),i.rotation.y=-.32,n.add(i);let r=[[0,3.6,3.2,24,d.gold],[5.3,2.2,1.95,14,d.ice],[3.9,6.4,1.35,10,d.blue]].map(([u,g,x,_,f],p)=>{let y=new Rt;y.position.set(u,g,0),i.add(y);let v=new W(703+p);return cu(v,x,_,.5,f),v.build(n,y,{spacing:.04}),{g:y,R:x,n:_}});r[2].g.rotation.z=.15,r[1].g.rotation.z=Math.PI/14;let a=new W(706);for(let[u,g]of[[0,3.6],[5.3,2.2],[3.9,6.4]])a.seg([u,g,-.5],[u,g,-1.4],d.ice,1.2);Ue(a,[0,0,-1.2],3.4,.5,.3,4,d.blue,.6,1,{g:1}),Ue(a,[5.3,0,-1.2],2,.4,.3,3,d.blue,.6,1,{g:1}),a.build(n,i,{spacing:.05});let o=new W(707);for(let u=-6;u>=-30;u-=4)Ue(o,[-14,0,u],7,.25,.25,6,d.blue,.5,1,{g:1}),Ue(o,[12,0,u],7,.25,.25,6,d.blue,.5,1,{g:1}),ke(o,[-14,7,u],[-1,8.6,u],.2,d.blue,.45,10),ke(o,[12,7,u],[-1,8.6,u],.2,d.blue,.45,10);for(let u of[-12.5,10.5])o.seg([u,6,-6],[u,6,-30],d.gold,.9);let l=-13;ke(o,[-12.5,6.1,l],[10.5,6.1,l],.3,d.gold,1,26),o.boxEdges([-2,5.7,l],[1.2,.6,1],d.ice,1),o.seg([-2,5.4,l],[-2,3.4,l],d.ice,.7);for(let u=-6;u<=2;u+=.08)o.dot([u,3,l],d.ice,.8);for(let u=0;u<7;u++){let g=-5.2+u*1.1,x=.55+u*.12;o.poly(ge([g,3,l],x,40,"x"),d.gold,.9);for(let _=0;_<18;_++){let f=_/18*6.283;o.seg([g,3+Math.sin(f)*.2,l+Math.cos(f)*.2],[g+.12,3+Math.sin(f+.2)*x,l+Math.cos(f+.2)*x],d.gold,.5)}}o.seg([-5.5,3.2,l],[-2,3.4,l],d.ice,.5),o.seg([1.5,3.2,l],[-2,3.4,l],d.ice,.5);for(let u=-13;u<11;u+=1.1)o.dot([u,8.2,-18],d.white,2.2);o.build(n,null,{spacing:.07});let c=new W(708),h=[-4.6,0,-2.2];c.boxEdges([h[0],1.3,h[2]],[3.2,2.6,2.2],d.ice,.9,1,1.2),c.boxEdges([h[0],.35,h[2]],[3.4,.7,2.4],d.blue,.8);for(let u=h[0]-1.4;u<h[0]+1.5;u+=.14)c.seg([u,2.6,h[2]+1.1],[u,.7,h[2]+1.1],d.blue,.12);c.seg([h[0]+.3,2.5,h[2]],[h[0]+.3,1.4,h[2]],d.white,1.2),Ee(c,[h[0]+.3,1.6,h[2]],.18,.9,120,d.ice,1),c.poly(ge([h[0]-.3,1,h[2]],.35,30,"x"),d.gold,1.2);for(let u=0;u<6;u++)c.dot([h[0]+1.3,2.2-u*.12,h[2]+1.12],u<2?d.green:d.cyan,2.4);c.build(n,null,{spacing:.05}),Le(n,[h[0]+.3,1.35,h[2]],{count:500,h:-.6,rad:.04,rate:1.2,size:.022,grow:3,wind:[.5,.4],c1:d.white,c2:d.amber,k:3,seed:709,w:.3});let m=[[[-20,.03,3],[-10,.03,0],[-4.6,.03,-1.1]],[[20,.03,4],[9,.03,0],[4.2,.03,-2.8]]].map(u=>{let g=[];for(let x=0;x<=30;x++){let _=x/30,f=u[0],p=u[1],y=u[2];g.push([(1-_)*(1-_)*f[0]+2*_*(1-_)*p[0]+_*_*y[0],.03,(1-_)*(1-_)*f[2]+2*_*(1-_)*p[2]+_*_*y[2]])}return g});return Ut(n,m,{count:12,trail:8,speed:3,size:.08,spacing:.14,color:d.gold,k:3,seed:710,w:.3}),n.ups.push((u,g,x)=>{let _=x*.18;r[0].g.rotation.z=_,r[1].g.rotation.z=-_*24/14+Math.PI/14,r[2].g.rotation.z=-_*24/10+.15}),n.cam={t:[4.6,4,-5],yaw:.1,pitch:.1,dist:35,sway:.04,distP:1.3,tP:[3,3.6,-5]},n.sky={star:.8,band:.45,ang:-.45,bx:-.3,bw:.1,by:.34,band1:"#2A4F9A",band2:"#A8804A",hz:"#14305E",hzK:.35,hzY:.6,top:"#03050C"},n}function Rl(){let n=new Bt("food"),t=Mt(801),e=new W(802);ne(e,-50,40,-44,12,.6,.22),Be(e,[[-46,1,2.4,.7,6],[-58,2,4,.45,2]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=[1.5,0,-5.5],s=7.5,r=new W(803);for(let u=.5;u<=s;u+=.2){let g=Math.round(u*46),x=u<s*.55?d.green:Ge(d.green,d.gold,.6);for(let _=0;_<g;_++){let f=_/g*6.283+t()*.02;r.dot([i[0]+Math.cos(f)*u,.06+t()*.08,i[2]+Math.sin(f)*u],x,1+t()*.6)}}r.poly(Ft(i,s,160),d.gold,1),r.poly(Ft(i,s+.25,160),d.blue,.5);for(let[u,g,x,_,f,p]of[[-14,-2,8,6,.1,d.gold],[-15,-10,9,6,.2,d.green],[10,-1,7,5,-.15,d.gold],[11,-16,8,6,.05,d.green],[-6,-16,7,5,-.1,d.gold]]){for(let v=0;v<=x;v+=.35){let b=[];for(let M=0;M<=_;M+=.5)b.push(N.add([u,.05,g],N.rotY([v,0,-M],f)));r.poly(b,p,.35)}let y=[[0,0],[x,0],[x,_],[0,_]].map(v=>N.add([u,.05,g],N.rotY([v[0],0,-v[1]],f)));r.poly(y,d.blue,.4,1,!0)}r.build(n,null,{spacing:.18,dotW:2.2,lineW:.5});let a=new Rt;a.position.set(i[0],0,i[2]),n.add(a);let o=new W(804);o.poly(Ft([0,0,0],.3,20,1.6),d.ice,1.2),o.seg([0,0,0],[0,1.9,0],d.ice,1.2);for(let u=0;u<6;u++){let g=u*s/6,x=(u+1)*s/6;ke(o,[g,1.6,0],[x,1.6,0],.16,d.ice,.9,4),o.seg([x,0,.35],[x,1.5,0],d.blue,.8),o.seg([x,0,-.35],[x,1.5,0],d.blue,.8),o.poly([[x-.25,.25,.4],[x+.25,.25,.4]],d.gold,1)}for(let u=.3;u<s;u+=.35)for(let g=.2;g<1.5;g+=.25)t()<.6&&o.dot([u+(t()-.5)*.1,g,(t()-.5)*.25],d.cyan,.7);o.build(n,a,{spacing:.05,dotW:1.5,lineW:1.5});let l=new W(805);for(let[u,g]of[[9,-8.6],[11,-9.2],[13,-9.8],[10,-11.2],[12,-11.8]])Ao(l,[u,0,g],.95,5.2,d.gold);ke(l,[9,6.2,-8.6],[13,6.2,-9.8],.15,d.ice,.8,8),Ye(l,[7.5,0,-13.5],4.2,2.6,2.6,{tint:d.white,p:.6,ek:.6}),Ye(l,[5,0,-15.5],2.2,4,2.2,{p:.5}),l.build(n,null,{spacing:.06,dotW:1.4,lineW:1.4}),Le(n,[5,4.1,-15.5],{count:500,h:3,rad:.2,rate:.06,size:.06,grow:2,wind:[.4,0],c1:d.ice,c2:d.blue,k:.25,seed:806,w:.3});let c=new W(807);for(let u=0;u<700;u++)c.dot([-44+t()*40,.1+Math.pow(t(),3)*2,-30-t()*10],t()<.7?d.warm:d.white,.6+t());c.build(n,null,{dotW:.4});let h=[Vt([9,.05,-12],[-2,.05,-18],[-18,.05,-24],40),Vt([12,.05,-13],[4,.05,-26],[-30,.05,-25],40),Vt([7,.05,-12],[-10,.05,-12],[-36,.05,-23],40)],m=new W(808);return h.forEach(u=>{for(let g=0;g<u.length-1;g+=2)m.seg(u[g],u[g+1],d.blue,.45)}),m.build(n,null,{spacing:.15,lineW:.35}),Ut(n,h,{count:18,trail:6,speed:3,size:.09,spacing:.15,color:d.gold,head:d.white,k:3,seed:809,w:.3}),n.ups.push((u,g,x)=>{a.rotation.y=-.6-x*.06}),n.cam={t:[5.6,1.8,-7],yaw:.12,pitch:.3,dist:26,sway:.04,distP:1.3,tP:[3,1.6,-7]},n.sky={star:1.05,band:.55,ang:-.45,bx:-.3,bw:.11,by:.32,band1:"#2A4F9A",band2:"#B08A48",hz:"#14305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Cl(){let n=new Bt("construction"),t=Mt(901),e=new W(902);ne(e,-50,40,-44,-4,.55,.28),e.build(n,null,{dotW:.3}),Bn(n,[-40,34,-3,14],.4,{seed:903,w:.15});let i=new W(904),s=6.5,r=-11,a=3.2,o=22,l=.62,c=15;for(let p=0;p<=o;p++){let y=p*l,v=p<c,b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(M=>[s+M[0]*a/2,y,r+M[1]*a/2]);if(i.poly(b,v?d.ice:d.gold,v?.7:1.2,1,!0),v)for(let M=-a/2+.15;M<a/2;M+=.22)t()<.62&&i.quad([s+M,y+l*.5,r+a/2+.01],[.06,0,0],[0,.12,0],t()<.8?d.warm:d.white,.8+t()),t()<.45&&i.quad([s+a/2+.01,y+l*.5,r+M],[0,0,.06],[0,.12,0],d.warm,.6+t());else{for(let M of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0]])p<o&&i.seg([s+M[0]*a/2,y,r+M[1]*a/2],[s+M[0]*a/2,y+l,r+M[1]*a/2],d.gold,1);for(let M=0;M<8;M++)i.dot([s+(t()-.5)*a,y+.05,r+(t()-.5)*a],d.amber,2.4)}}i.boxEdges([s,o*l/2,r],[1.2,o*l,1.2],d.blue,.5),hu(i,[s-2.6,0,r+.4],o*l+3.2,7.5,-.45,d.gold),i.build(n,null,{spacing:.05,quadW:1.6,lineW:1.6,dotW:1.4});let h=new W(905);for(let[p,y,v,b]of[[11.5,-15,2.4,10],[1.8,-16,2.2,8.5],[-2.6,-19,2.6,11],[15,-19,2.2,7.5],[-7,-15,2,6.5]])Ye(h,[p,0,y],v,b,v,{tint:d.white,fins:8,p:.6,mast:1,ek:.5});h.build(n,null,{spacing:.08,quadW:.8,lineW:.7});let m=new W(908);Hn(m,-40,20,-24,-36,{core:[-12,-30],hmax:4,R:12}),m.build(n,null,{spacing:.12,quadW:.3,dotW:.3,lineW:.3});let u=new W(906),g=1.4,x=1,_=1.5,f=9;for(let p of[-.6,.6])u.seg([-30,g,x+p],[24,g,x+p],d.gold,1.2);for(let p=-30;p<24;p+=.5)u.dot([p,g+.05,x],d.warm,1.8);u.poly([[_-.9,0,x],[_,f,x],[_+.9,0,x]],d.ice,1.4),u.seg([_-.45,g+1.6,x],[_+.45,g+1.6,x],d.ice,1);for(let p=1;p<=12;p++){let y=[_,f-p*.2,x];for(let v of[-1,1])u.seg(y,[_+v*p*1.6,g,x],d.ice,.7)}u.dot([_,f+.1,x],d.red,3.5);for(let p of[-22,-12,14])u.seg([p,0,x],[p,g,x],d.blue,.8);return u.build(n,null,{spacing:.06,lineW:1.3,dotW:1.3}),Ut(n,[[[-30,g+.08,x-.3],[24,g+.08,x-.3]],[[24,g+.08,x+.3],[-30,g+.08,x+.3]]],{count:16,trail:6,speed:4,size:.08,spacing:.14,color:d.white,head:d.white,k:2.6,seed:907,w:.3}),n.cam={t:[6,5.4,-7],yaw:.08,pitch:.07,dist:37,sway:.04,distP:1.3,tP:[4.2,5.2,-7]},n.sky={star:1,band:.55,ang:-.5,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#A8804A",hz:"#14305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Pl(){let n=new Bt("it"),t=Mt(1001),e=new W(1002);ne(e,-50,40,-44,12,.55,.28),Be(e,[[-48,1,2.2,.6,1]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=new W(1003),s=[];for(let[f,p,y,v,b,M]of[[2.5,-7,4.5,1.8,2.6,18],[8.2,-8.5,3.6,2.4,3,14],[5.2,-12.5,2.4,8.4,2.4,10],[11.5,-13.5,3,3.4,3,12],[-2.2,-11,3.4,2.2,2.6,12],[9,-18,2.2,6.2,2.2,8]])Ye(i,[f,0,p],y,v,b,{tint:d.white,fins:M,p:.6,ek:.65,floor:.4}),s.push([f,v,p]);for(let f=0;f<600;f++){let p=t()*6.283,y=2+t()*6;i.dot([5+Math.cos(p)*y*1.4,.04,-10+Math.sin(p)*y*.8],d.green,.4)}i.build(n,null,{spacing:.07,quadW:1});let r=new W(1009);Hn(r,-40,22,-24,-36,{core:[-6,-30],hmax:3.4,R:12}),r.build(n,null,{spacing:.12,quadW:.3,dotW:.3,lineW:.3});let a=new Rt;a.position.set(6,10.4,-10.5),n.add(a);let o=new W(1004),l=90,c=3.4,h=[],m=Math.PI*(3-Math.sqrt(5));for(let f=0;f<l;f++){let p=1-2*(f+.5)/l,y=Math.sqrt(1-p*p),v=f*m;h.push([Math.cos(v)*y*c,p*c*.7,Math.sin(v)*y*c])}for(let f=0;f<l;f++){let p=h.map((y,v)=>[N.len(N.sub(y,h[f])),v]).sort((y,v)=>y[0]-v[0]);for(let y=1;y<=3;y++)p[y][1]>f&&o.seg(h[f],h[p[y][1]],d.blue,.7)}h.forEach((f,p)=>Qe(o,f,p%7===0?.16:.08,p%7===0?40:12,p%7===0?d.gold:d.ice,1.5));for(let f=0;f<1400;f++){let p=t()*2-1,y=t()*6.283,v=Math.sqrt(1-p*p),b=c*(.3+t()*.6);o.dot([Math.cos(y)*v*b,p*b*.7,Math.sin(y)*v*b],d.deep,.6)}o.build(n,a,{spacing:.06,lineW:1.4,dotW:1.2});let u=s.map(f=>[[f[0],f[1],f[2]],[f[0]*.6+6*.4,(f[1]+8.6)/2,f[2]*.6-10.5*.4],[6+(f[0]-6)*.3,8.2,-10.5+(f[2]+10.5)*.3]]).map(f=>Vt(f[0],f[1],f[2],24)),g=new W(1005);u.forEach(f=>g.poly(f,d.cyan,.35)),g.build(n,null,{spacing:.1,lineW:.4}),Ut(n,u,{count:24,trail:7,speed:2.6,size:.08,spacing:.12,color:d.cyan,head:d.white,k:3,seed:1006,w:.3});let x=[];for(let f=0;f<7;f++){let p=-40+f*13+t()*4,y=-40-t()*6;x.push(Vt([6,11,-10.5],[(6+p)/2,16+t()*4,(-10.5+y)/2],[p,.5,y],40))}let _=new W(1007);return x.forEach(f=>_.poly(f,d.gold,.35)),_.build(n,null,{spacing:.15,lineW:.35}),Ut(n,x,{count:20,trail:8,speed:4,size:.09,spacing:.16,color:d.gold,head:d.white,k:3,seed:1008,w:.3}),n.ups.push((f,p,y)=>{a.rotation.y=y*.07}),n.cam={t:[4.6,5.4,-9],yaw:.08,pitch:.06,dist:29,sway:.04,distP:1.3,tP:[5,5.6,-9]},n.sky={star:1.1,band:.6,ang:-.5,bx:-.3,bw:.11,by:.3,band1:"#2A4F9A",band2:"#5A6AC8",hz:"#12305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Ll(){let n=new Bt("steel"),t=Mt(1101),e=new W(1102);ne(e,-50,40,-44,12,.55,.28),Be(e,[[-48,1.2,2.6,.6,4]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=new W(1103),s=[5.5,0,-9],r=u=>u<2?1.7:u<5?1.7+(u-2)/3*.45:u<6?2.15:2.15-(u-6)/4*1.05;for(let u=0;u<=10;u+=.22){let g=r(u),x=Math.round(g*26);for(let _=0;_<x;_++){let f=_/x*6.283+u,p=.35+.65*Math.max(0,Math.cos(f-.9));i.dot([s[0]+Math.cos(f)*g,u,s[2]+Math.sin(f)*g],u<2?d.amber:d.ice,(u<2?1.2:.7)*p)}}for(let u of[2,5,6,10])i.poly(Ft([s[0],u,s[2]],r(u)+.05,48),d.gold,1.2);i.poly(Ft([s[0],3.2,s[2]],2.6,48),d.gold,1);for(let u=0;u<12;u++){let g=u/12*6.283;i.seg([s[0]+Math.cos(g)*2.6,3.2,s[2]+Math.sin(g)*2.6],[s[0]+Math.cos(g)*1.75,1.6,s[2]+Math.sin(g)*1.75],d.gold,.7)}Ue(i,[s[0],10,s[2]],4.2,.9,.5,5,d.blue,.7,1,{g:1});for(let u of[-1,1])i.poly(Vt([s[0]+u*.6,13.5,s[2]],[s[0]+u*2.5,15,s[2]-1],[s[0]+u*3.6,8,s[2]-2.5]),d.ice,1);for(let u=0;u<3;u++){let g=[11+u*2.5,0,-11.5-u*.6];Ee(i,g,1.05,8,1100,d.ice,.6,"y",[.4,.4,1]);for(let x=0;x<120;x++){let _=t()*6.283,f=t();i.dot([g[0]+Math.cos(_)*1.05*Math.sqrt(1-f*f),8+f*1.05,g[2]+Math.sin(_)*1.05*Math.sqrt(1-f*f)],d.ice,.7)}i.poly(Ft([g[0],8,g[2]],1.08,40),d.gold,1.1),i.poly(Ft([g[0],.05,g[2]],1.08,40),d.blue,.6)}i.seg([s[0]+2.6,3.2,s[2]],[16,3.2,-12.7],d.gold,1);for(let u=0;u<300;u++)i.dot([s[0]-2.5+t()*5,.05+t()*.2,s[2]+2+t()*2],t()<.5?d.amber:d.gold,1.2+t()*1.5);i.build(n,null,{spacing:.05});let a=new Rt;a.position.set(.5,4.6,-4),a.rotation.z=-.5,n.add(a);let o=new W(1104);Ee(o,[0,-1,0],1,1.8,900,d.ice,.7,"y",[.3,.5,1]),o.poly(Ft([0,.8,0],1.02,40),d.gold,1.4),o.poly(Ft([0,-1,0],1,40),d.blue,.7);for(let u=0;u<220;u++){let g=t()*6.283,x=Math.sqrt(t())*.95;o.dot([Math.cos(g)*x,.78,Math.sin(g)*x],d.amber,2.2)}o.seg([-1.1,.4,0],[-1.1,2.6,0],d.gold,1),o.seg([1.1,.4,0],[1.1,2.6,0],d.gold,1),o.seg([-1.1,2.6,0],[1.1,2.6,0],d.gold,1),o.build(n,a,{spacing:.05}),a.updateMatrixWorld(!0);let l=new V(1,.8,0).applyMatrix4(a.matrixWorld);Le(n,[l.x,l.y,l.z],{count:1400,h:-l.y+.3,rad:.06,rate:.9,size:.05,grow:.4,wind:[.08,0],c1:d.white,c2:d.amber,k:3,seed:1105,w:1.2}),Le(n,[l.x+.25,.3,l.z],{count:700,h:1.6,rad:.3,rate:.7,size:.035,grow:2.4,wind:[.2,.1],c1:d.gold,c2:d.amber,k:2.4,seed:1106,w:.5});let c=new W(1107);for(let u=0;u<400;u++){let g=t()*6.283,x=Math.sqrt(t())*1.2;c.dot([l.x+.25+Math.cos(g)*x,.08,l.z+Math.sin(g)*x*.7],d.amber,1.8*(1.2-x)+.3)}c.build(n);let h=new W(1108);for(let[u,g]of[[9.6,-2],[12.2,-2.6],[10.9,-4.6],[13.6,-5]]){for(let _ of[-.75,.75])for(let f=.35;f<=1.05;f+=.07)h.poly(ge([u+_,1.05,g],f,48,"x"),Ge(d.ice,d.white,f),_>0?.55:.3);Ee(h,[u-.75,1.05,g],1.05,1.5,700,d.ice,.55,"x",[.2,.8,1])}h.build(n,null,{spacing:.04});let m=new W(1109);ke(m,[-16,.4,-2],[2.5,9.8,-8.4],.3,d.blue,.7,30);for(let[u,g,x]of[[-18,-3,2.6],[-14,-7,2.2],[-21,-8,2]])for(let _=0;_<900;_++){let f=t()*6.283,p=Math.sqrt(t())*x;m.dot([u+Math.cos(f)*p,(1-p/x)*x*.6,g+Math.sin(f)*p*.7],t()<.25?d.amber:d.deep,.5+(1-p/x)*.5)}return m.build(n,null,{spacing:.08}),Ut(n,[[[-16,.75,-2],[2.5,10.1,-8.4]]],{count:10,trail:4,speed:1.6,size:.1,spacing:.2,color:d.amber,head:d.gold,k:2.6,seed:1110,w:.3}),n.cam={t:[6.2,5.6,-6.5],yaw:.12,pitch:.08,dist:38,sway:.04,distP:1.3,tP:[5,4.8,-6.5]},n.sky={star:1,band:.5,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#C07A40",hz:"#24203A",hzK:.5,hzY:.55,top:"#03050C"},n}function Il(){let n=new Bt("chem"),t=Mt(1201),e=new W(1202);ne(e,-50,40,-44,12,.55,.28),Be(e,[[-48,1,2.4,.6,7]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=new W(1203);for(let[x,_,f,p]of[[3,-9,.55,7.5],[4.6,-10.5,.45,9.5],[6,-9.2,.6,6.5],[10.5,-12,.5,8],[12,-10.5,.4,5.5],[-1.5,-13,.5,6.8]])Hi(i,[x,0,_],f,p);for(let[x,_]of[[8.2,-6.2],[10.4,-6.8],[12.6,-7.4]]){let f=[x,1.25,_];Qe(i,f,1.05,520,d.ice,.85,0,[.3,.6,1]),i.poly(Ft(f,1.07,40),d.gold,1.2);for(let p of[.7,2.3,3.9,5.5])i.seg([f[0]+Math.cos(p)*.85,0,f[2]+Math.sin(p)*.85],[f[0]+Math.cos(p)*.85,.85,f[2]+Math.sin(p)*.85],d.blue,.7)}for(let[x,_]of[[-6,-9],[-8.2,-9.6],[-6.8,-11.8]])tr(i,[x,0,_],1,1.4);for(let x of[1.6,2,2.4])i.seg([-9,x,-7.2],[15,x,-7.2-1.2],d.gold,.7),i.seg([-9,x,-7.9],[15,x,-7.9-1.2],d.blue,.5);for(let x=-9;x<=15;x+=1.2)i.seg([x,0,-7.2-(x+9)*.05],[x,2.4,-7.2-(x+9)*.05],d.blue,.45),i.dot([x,2.5,-7.4-(x+9)*.05],d.warm,2.4);for(let x=0;x<700;x++)i.dot([-10+t()*26,.3+Math.pow(t(),2)*5,-8-t()*7],t()<.75?d.warm:d.white,1.2+t()*2);let s=[15.5,0,-14];i.seg(s,[s[0],9.5,s[2]],d.blue,.8),i.dot([s[0],9.5,s[2]],d.red,3),i.build(n,null,{spacing:.05,dotW:.7,lineW:.9}),Le(n,[s[0],9.55,s[2]],{count:700,h:1.3,rad:.12,rate:.9,size:.08,grow:1.4,wind:[.4,0],c1:d.white,c2:d.amber,k:2.6,seed:1204,w:.6});let r=new Rt;r.position.set(5.8,10.2,-8),n.add(r);let a=new W(1205),o=Ps(1,0,0,0,d.gold),l=Ps(1,1.73,1,0,d.gold).slice(0,4),c=o.concat([[1.73,2,0,d.gold],[2.6,1.5,0,d.gold],[2.6,.5,0,d.gold],[-1.73,-1,0,d.red,.26],[-2.6,-.5,0,d.ice,.16],[0,-2,0,d.cyan,.26],[0,-3,.4,d.ice,.16],[3.5,2,.2,d.cyan,.26],[4.4,1.5,.4,d.ice,.16]]);Cs(a,[-1.6,0,0],c,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[6,7],[7,8],[8,1],[4,9],[9,10],[5,11],[11,12],[7,13],[13,14]],1.5);for(let[x,_]of[[0,1],[2,3],[4,5]]){let f=c[x],p=c[_];a.seg([(f[0]-1)*1.5+.12,f[1]*1.5-.12,.15],[(p[0]-1)*1.5+.12,p[1]*1.5-.12,.15],d.ice,.7)}a.build(n,r,{spacing:.04,dotW:2,lineW:2});let m=new W(1206);for(let x of[1.6,2.4])m.poly(Ft([5.6,.06,-8],x*2,96),d.cyan,.5);m.build(n);let u=[Vt([12,.05,-8],[4,.05,2],[-30,.05,4],40),Vt([8,.05,-7],[-6,.05,-2],[-36,.05,-14],40),Vt([14,.05,-10],[22,.05,-2],[36,.05,4],40)],g=new W(1207);return u.forEach(x=>{for(let _=0;_<x.length-1;_+=2)g.seg(x[_],x[_+1],d.blue,.45)}),g.build(n,null,{spacing:.15,lineW:.35}),Ut(n,u,{count:18,trail:8,speed:3,size:.09,spacing:.15,color:d.cyan,head:d.white,k:3,seed:1208,w:.3}),n.ups.push((x,_,f)=>{r.rotation.y=f*.16,r.rotation.x=Math.sin(f*.2)*.2}),n.cam={t:[5.2,5.6,-8],yaw:.1,pitch:.08,dist:31,sway:.04,distP:1.3,tP:[4.8,5,-8]},n.sky={star:1,band:.55,ang:-.5,bx:-.3,bw:.1,by:.32,band1:"#2A6A8A",band2:"#6A5AA8",hz:"#12305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Dl(){let n=new Bt("cement"),t=Mt(1301),e=new W(1302);ne(e,-50,40,-44,12,.55,.28),e.build(n,null,{dotW:.3});let i=new W(1303),s=[-6,0,-34];for(let v=0;v<7;v++){let b=16-v*1.9,M=6-v*.7,w=7-v*1,E=[];for(let z=0;z<=90;z++){let S=Math.PI+z/90*Math.PI;E.push([s[0]+Math.cos(S)*b,w,s[2]-Math.sin(S)*M*-1])}i.poly(E,v%2?d.gold:d.ice,.5);for(let z=0;z<200;z++){let S=Math.PI+t()*Math.PI;i.dot([s[0]+Math.cos(S)*(b-t()*1.6),w-t()*.9,s[2]+Math.sin(S)*M],d.deep,.55)}}i.build(n,null,{spacing:.15,dotW:.5,lineW:.6});let r=[.5,1.7,-3.2],a=[12.5,3.4,-6.6],o=N.norm(N.sub(a,r)),l=N.len(N.sub(a,r)),c=new Rt;c.position.set(r[0],r[1],r[2]),c.quaternion.setFromUnitVectors(new V(1,0,0),new V(...o)),n.add(c);let h=new W(1304),m=1.05;Ee(h,[0,0,0],m,l,3600,d.ice,.6,"x",[0,.7,.7]);for(let v=0;v<=l;v+=.9)h.poly(ge([v,0,0],m,40,"x"),d.blue,.45);for(let v of[1.2,l*.45,l*.85])h.poly(ge([v,0,0],m+.18,48,"x"),d.gold,1.4),h.poly(ge([v+.3,0,0],m+.18,48,"x"),d.gold,.9);for(let v=0;v<700;v++){let b=Math.pow(t(),2)*l*.35,M=t()*6.283,w=Math.sqrt(t())*m*.9;h.dot([b,Math.cos(M)*w,Math.sin(M)*w],t()<.6?d.amber:d.gold,1.4+(1-b/(l*.35))*2)}h.poly(ge([0,0,0],m,40,"x"),d.amber,2.2),h.build(n,c,{spacing:.05});let u=new W(1305);for(let v of[.1,.45,.85]){let b=N.add(r,N.mul(o,l*v));Ue(u,[b[0],0,b[2]],b[1]-m-.2,.5,.4,3,d.blue,.7,1,{g:1})}u.build(n,null,{spacing:.06}),Le(n,[r[0]-.4,r[1],r[2]],{count:500,h:1.2,rad:.4,rate:.5,size:.04,grow:1.4,wind:[-.3,0],c1:d.gold,c2:d.amber,k:2,seed:1306,w:.4});let g=new W(1307),x=14.2,_=-7.4;Ue(g,[x,0,_],13,1.4,1.2,10,d.blue,.7,1,{g:1});for(let v=0;v<4;v++){let b=3.8+v*2.4,M=x+(v%2?.55:-.55),w=[];g.poly(Ft([M,b+1,_],.75,32),d.gold,1.1);for(let E=0;E<6.283;E+=.5)g.seg([M+Math.cos(E)*.75,b+1,_+Math.sin(E)*.75],[M+Math.cos(E)*.2,b-.4,_+Math.sin(E)*.2],d.ice,.6)}g.seg([x,13,_],[x-1.5,16,_],d.ice,1),g.dot([x,13.2,_],d.red,3),g.build(n,null,{spacing:.06}),Le(n,[x-1.5,16,_],{count:600,h:4,rad:.25,rate:.06,size:.07,grow:2,wind:[.5,0],c1:d.ice,c2:d.blue,k:.3,seed:1308,w:.3});let f=new W(1309);for(let v=0;v<4;v++)Ao(f,[-3.4-v*2.8,0,-10-v*.4],1.2,7-v*.3,d.ice);ke(f,[-2.2,7.6,-10],[-12.8,7.2,-11.2],.16,d.gold,.8,12),f.build(n,null,{spacing:.06});let p=[Vt([-6,.05,-8],[-10,.05,2],[-34,.05,6],40),Vt([-9,.05,-9],[-22,.05,-4],[-40,.05,-18],40)],y=new W(1310);return p.forEach(v=>{for(let b=0;b<v.length-1;b+=2)y.seg(v[b],v[b+1],d.blue,.4)}),y.build(n,null,{spacing:.15,lineW:.35}),Ut(n,p,{count:12,trail:6,speed:3,size:.09,spacing:.15,color:d.gold,head:d.white,k:3,seed:1311,w:.3}),n.ups.push((v,b,M)=>{c.rotateX(b*.35)}),n.cam={t:[7.6,5.4,-6.5],yaw:.16,pitch:.1,dist:38,sway:.04,distP:1.3,tP:[6.5,4.6,-6.5]},n.sky={star:1,band:.5,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#B08048",hz:"#1E2A44",hzK:.45,hzY:.55,top:"#03050C"},n}function Ul(){let n=new Bt("telecom"),t=Mt(1401),e=new W(1402);ne(e,-50,40,-44,12,.55,.26),Be(e,[[-46,1,2.4,.6,2]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=new W(1403),s=[5.5,0,-7],r=15,a=Ue(i,s,r,1.1,.35,16,d.blue,1,1,{g:1.15});for(let _=0;_<40;_++)i.dot([s[0],.3+_*r/40,s[2]],_%4?d.ice:d.red,_%4?.6:2.2);for(let[_,f]of[[r-.9,3],[r-2.6,3]])for(let p=0;p<f;p++){let y=p/f*6.283+.4,v=[s[0]+Math.cos(y)*.75,_,s[2]+Math.sin(y)*.75],b=[Math.cos(y),0,Math.sin(y)],M=[-Math.sin(y),0,Math.cos(y)];for(let w=0;w<=10;w++)i.seg(N.add(v,N.add(N.mul(M,-.22),[0,-.6+w*.12,0])),N.add(v,N.add(N.mul(M,.22),[0,-.6+w*.12,0])),d.white,.6);i.boxEdges(v,[.1,1.2,.1],d.ice,1)}for(let[_,f]of[[r*.55,-.4],[r*.68,2.2],[r*.45,.9]]){let p=[s[0]+Math.cos(f)*1,_,s[2]+Math.sin(f)*1];for(let y=.15;y<=.75;y+=.15)i.poly(Ft([0,0,0],y,32).map(v=>N.add(p,N.rotY([v[0]*.25*(1-y),v[0],v[2]],f))),d.gold,.9)}i.dot([s[0],r+1.2,s[2]],d.red,4),i.seg(a.top,[s[0],r+1.2,s[2]],d.ice,.9),i.build(n,null,{spacing:.05,lineW:1.5,dotW:1.4}),ir(n,null,[s[0],r-1.8,s[2]],{rings:5,per:260,rate:.22,r0:.6,r1:13,k:1.6,colr:d.ice}),ir(n,null,[s[0],r-1.8,s[2]],{rings:3,per:200,rate:.16,r0:.6,r1:7,k:1.2,colr:d.gold,stand:!0,ry:-.3});let o=new W(1404);Hn(o,-40,18,-20,-34,{core:[-8,-27],hmax:4,R:12}),o.build(n,null,{spacing:.12,quadW:.4,dotW:.35,lineW:.35});let l=[];for(let _=0;_<8;_++){let f=-36+_*7+t()*2,p=-20-t()*10;l.push(Vt([s[0],-.05,s[2]],[(s[0]+f)/2,-.05,3-_*2],[f,-.05,p],40))}let c=new W(1405);l.forEach(_=>{for(let f=0;f<_.length-1;f++)c.seg(_[f],_[f+1],d.cyan,.4)}),c.build(n,null,{spacing:.15,lineW:.4}),Ut(n,l,{count:32,trail:8,speed:4.4,size:.08,spacing:.14,color:d.cyan,head:d.white,k:3,seed:1406,w:.3});let h=new Rt;h.position.set(-8,19,-26),n.add(h);let m=new W(1407);m.boxEdges([0,0,0],[.6,.6,.9],d.gold,1.4);for(let _ of[-1,1]){m.boxEdges([_*1.6,0,0],[2.2,.04,.8],d.blue,1.2);for(let f=.6;f<2.7;f+=.18)m.seg([_*f,0,-.4],[_*f,0,.4],d.blue,.6)}m.poly(Ft([0,-.45,0],.32,24),d.white,1.2),m.build(n,h,{spacing:.03});let u=[[-30,19,-40],[-8,19,-26],[20,18,-18]],g=Vt(u[0],u[1],u[2],30),x=new W(1408);for(let _=0;_<g.length-1;_+=2)x.seg(g[_],g[_+1],d.blue,.35);return x.build(n,null,{spacing:.2,lineW:.3}),n.ups.push((_,f,p)=>{let y=p*.012%1,v=1-y,b=N.add(N.add(N.mul(u[0],v*v),N.mul(u[1],2*v*y)),N.mul(u[2],y*y));h.position.set(b[0],b[1],b[2]),h.rotation.y=p*.1}),n.cam={t:[4.2,6.4,-8],yaw:.1,pitch:.07,dist:33,sway:.04,distP:1.3,tP:[4.6,6.6,-8]},n.sky={star:1.1,band:.6,ang:-.5,bx:-.3,bw:.11,by:.3,band1:"#2A4F9A",band2:"#5A6AC8",hz:"#12305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Nl(){let n=new Bt("transport"),t=Mt(1501),e=new W(1502);ne(e,-50,40,-44,-2,.55,.26),e.build(n,null,{dotW:.3}),Bn(n,[-40,34,-1.5,14],.42,{seed:1503,w:.2});let i=new W(1504);i.seg([-40,.3,-1.6],[34,.3,-1.6],d.gold,1.2);for(let v=-40;v<34;v+=.4)i.dot([v,.32,-1.7],d.warm,1.4);i.build(n,null,{spacing:.1});let s=new Rt;s.position.set(3.5,0,1.6),n.add(s);let r=new W(1505),a=10.5,o=1.6,l=[];for(let v=0;v<=40;v++){let b=v/40,M=-a/2+b*a,w=b>.82?o*Math.sqrt(Math.max(0,1-Math.pow((b-.82)/.18,2))):o;l.push([M,1.3,w])}let c=l.concat(l.slice().reverse().map(v=>[v[0],v[1],-v[2]]));r.poly(c.map(v=>[v[0],v[1],v[2]]),d.gold,1.4,1,!0),r.poly(c.map(v=>[v[0],.05,v[2]*.85]),d.blue,.8,1,!0);for(let v=0;v<c.length;v+=2)r.seg([c[v][0],1.3,c[v][2]],[c[v][0],.05,c[v][2]*.85],d.blue,.35);er(r,[-4.2,1.3,1.25],6,4,6,{L:1.15}),r.boxEdges([-4.9,2.6,0],[1,2.6,3],d.ice,1.1);for(let v=1.6;v<3.8;v+=.3)for(let b=-1.3;b<1.4;b+=.22)t()<.7&&r.dot([-4.39,v,b],d.warm,2);r.build(n,s,{spacing:.05,lineW:1.3,dotW:1.3});let h=new W(1506);for(let v of[1.2,6.6]){for(let b of[-2.6,-5.6])for(let M of[-1,1])h.seg([v+M,0,b],[v+M,6.8,b],d.gold,1.2);for(let b of[-1,1])h.seg([v+b,6.8,-5.6],[v+b,6.8,-2.6],d.gold,1),h.seg([v+b,3.2,-5.6],[v+b,3.2,-2.6],d.gold,.7),h.seg([v+b,0,-5.6],[v+b,3.2,-2.6],d.gold,.5);ke(h,[v,7.2,-8.5],[v,7.2,4.6],.32,d.gold,1,22),h.seg([v,9.6,-5.6],[v,7.2,4.6],d.ice,.7),h.seg([v,9.6,-5.6],[v,7.2,-8.5],d.ice,.7),h.seg([v,6.8,-4.1],[v,9.6,-5.6],d.gold,1),h.boxEdges([v,6.7,2.2],[.8,.5,.8],d.ice,1.2),h.seg([v,6.4,2.2],[v,3.6,2.2],d.ice,.6),h.boxEdges([v,3.3,2.2],[1.2,.5,.5],d.amber,1.2),h.dot([v,9.7,-5.6],d.red,3.5)}er(h,[-14,0,-6],8,3,5,{L:1.15}),er(h,[10.5,0,-7.5],5,3,4,{L:1.15}),h.build(n,null,{spacing:.05,lineW:1.2});let m=new W(1507),u=-10.8;for(let v of[-.35,.35])m.seg([-40,.08,u+v],[34,.08,u+v],d.ice,.8);for(let v=-40;v<34;v+=.6)m.seg([v,.04,u-.5],[v,.04,u+.5],d.blue,.35);let g=new Rt;n.add(g);let x=new W(1508);x.boxEdges([0,.9,u],[3.2,1.6,1.1],d.gold,1.2),x.dot([1.62,1.2,u],d.white,4);for(let v=1;v<=7;v++)er(x,[-1.6-v*3-1.1,.35,u+.25],2,1,1,{L:1.3});x.build(n,g,{spacing:.06});let _=new Rt;n.add(_);let f=new W(1509);du(f,[0,0,0],4.2),f.build(n,_,{spacing:.04,dotW:1.4,lineW:1.4});let p=Vt([-30,4,-30],[-6,9,-18],[22,17,-12],40),y=new W(1510);for(let v=0;v<p.length-1;v+=2)y.seg(p[v],p[v+1],d.blue,.3);return y.build(n,null,{spacing:.2,lineW:.3}),n.ups.push((v,b,M)=>{g.position.x=-4+M*.6%30-15,s.position.y=Math.sin(v*.6)*.03;let w=.45+M*.025%.55,E=1-w,z=N.add(N.add(N.mul(p[0],E*E),N.mul([-6,9,-18],2*E*w)),N.mul(p[p.length-1],w*w)),S=N.norm(N.sub(N.add(N.add(N.mul(p[0],-2*E),N.mul([-6,9,-18],2-4*w)),N.mul(p[p.length-1],2*w)),[0,0,0]));_.position.set(z[0],z[1],z[2]),_.rotation.set(0,-Math.atan2(S[2],S[0]),Math.asin(S[1])*.8)}),n.cam={t:[3.4,3.6,-3],yaw:.22,pitch:.15,dist:31,sway:.04,distP:1.3,tP:[3.6,3.8,-3]},n.sky={star:1,band:.55,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#A8804A",hz:"#14305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Fl(){let n=new Bt("fert"),t=Mt(1601),e=new W(1602);ne(e,-50,40,-44,-6,.6,.24),Be(e,[[-48,1,2.4,.6,9]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=new W(1603);for(let o=-5;o<=12;o+=.5){let l=[];for(let c=-40;c<=34;c+=.5){let h=.12+Math.sin(c*.15+o*.3)*.25+.25;l.push([c,h,o]),t()<.55&&i.dot([c+t()*.3,h+.12+t()*.15,o],t()<.85?d.green:d.gold,.6+t()*.6)}i.poly(l,d.green,.28)}i.build(n,null,{spacing:.25,dotW:.9,lineW:.5});let s=new W(1604),r=[5,0,-10];Ee(s,r,1.25,15,3200,d.ice,.65,"y",[.4,.4,1]);for(let o=0;o<=15;o+=2.5)s.poly(Ft([r[0],o,r[2]],1.27,48),d.gold,o===15?1.6:.7);s.boxEdges([r[0],16,r[2]],[2,2,2],d.gold,1.1),s.dot([r[0],17.3,r[2]],d.red,4);for(let o=0;o<40;o++)s.dot([r[0]+(t()-.5)*1.6,.2+t()*14.6,r[2]+1.3],d.white,2.2);for(let[o,l]of[[10.5,-7.5],[12.8,-8.4],[10.8,-10.4]]){let c=[o,1.4,l];Qe(s,c,1.2,600,d.ice,.85,0,[.3,.6,1]),s.poly(Ft(c,1.22,40),d.gold,1.3);for(let h of[.7,2.3,3.9,5.5])s.seg([c[0]+Math.cos(h),0,c[2]+Math.sin(h)],[c[0]+Math.cos(h),1,c[2]+Math.sin(h)],d.blue,.7)}for(let[o,l,c,h]of[[.5,-12.5,.5,7],[1.8,-11.8,.4,5.5]])Hi(s,[o,0,l],c,h);s.boxEdges([-3.5,1.6,-11],[4,3.2,2.2],d.blue,.9);for(let o=0;o<6;o++)s.seg([-5.2+o*.7,3.2,-11],[-5.2+o*.7,6.4,-11],d.ice,.7),s.dot([-5.2+o*.7,6.5,-11],d.amber,2.6);for(let o=0;o<1500;o++){let l=t()*2-1,c=t()*Math.PI;s.dot([15.5+Math.cos(c)*2.6*Math.sqrt(1-l*l)*(l>-.2,1),Math.abs(Math.sin(c))*2.4*Math.sqrt(1-l*l),-13+l*3],d.gold,.55)}for(let o of[1.6,2])s.poly([[-3.5,o,-10],[.5,o,-11.5],[5,o,-9],[10.5,o,-7.5],[15.5,o,-11]],d.gold,.7);s.build(n,null,{spacing:.05,lineW:1.4,dotW:1.3}),Le(n,[r[0],17.1,r[2]],{count:900,h:5,rad:.5,rate:.05,size:.08,grow:1.6,wind:[.4,0],c1:d.ice,c2:d.blue,k:.35,seed:1605,w:.3});let a=[Vt([15.5,.3,-10],[8,.4,0],[-10,.6,6],40),Vt([5,.3,-9],[-6,.4,-4],[-30,.6,4],40),Vt([12,.3,-8],[20,.4,2],[30,.6,8],40)];return Ut(n,a,{count:20,trail:8,speed:3,size:.09,spacing:.15,color:d.gold,head:d.white,k:3,seed:1606,w:.3}),n.cam={t:[5.6,7.2,-7.5],yaw:.1,pitch:.1,dist:41,sway:.04,distP:1.3,tP:[5.2,5.6,-7.5]},n.sky={star:1.1,band:.6,ang:-.5,bx:-.3,bw:.11,by:.3,band1:"#2A4F9A",band2:"#B08A48",hz:"#12305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Ol(){let n=new Bt("defence"),t=Mt(1701),e=new W(1702);ne(e,-50,40,-44,2,.55,.26),Be(e,[[-44,1.2,2.8,.6,5],[-56,2.2,4.4,.4,8]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4}),Bn(n,[-40,34,3,16],.45,{seed:1703,w:.15});let i=new W(1704),s=[8,0,-9];for(let M=0;M<2600;M++){let w=t()*6.283,E=Math.sqrt(t())*6.5,z=2.2*Math.pow(1-E/6.5,1.4);i.dot([s[0]+Math.cos(w)*E,z,s[2]+Math.sin(w)*E*.7],t()<.12?d.gold:d.deep,.5+z/2.2*.6)}for(let M=1;M<=4;M++){let w=M*1.4,E=2.2*Math.pow(1-w/6.5,1.4);i.poly(Ft([s[0],E,s[2]],w,80).map(z=>[z[0],z[1],s[2]+(z[2]-s[2])*.7]),d.blue,.4)}i.build(n,null,{spacing:.15,dotW:1.2,lineW:1});let r=[s[0],2.2,s[2]],a=new W(1705);Ue(a,r,2.4,.5,.3,3,d.blue,.9,1,{g:1}),a.build(n,null,{spacing:.05});let o=new Rt;o.position.set(r[0],r[1]+2.6,r[2]),n.add(o);let l=new W(1706);for(let M=0;M<=16;M++)l.seg([-1.8+M*.225,-1,0],[-1.8+M*.225,1,.25],d.gold,.8);for(let M=0;M<=8;M++)l.seg([-1.8,-1+M*.25,M*.03],[1.8,-1+M*.25,M*.03],d.gold,.8);for(let M=0;M<300;M++)l.dot([-1.8+t()*3.6,-1+t()*2,.15],d.ice,1.2);l.boxEdges([0,-1.3,-.3],[.6,.6,.6],d.ice,1),l.build(n,o,{spacing:.04,lineW:1.6,dotW:1.4}),ir(n,null,[r[0],r[1]+2.6,r[2]],{rings:4,per:160,arc:1.4,rate:.35,r0:1.2,r1:16,k:1.6,colr:d.ice});let c=new W(1707),h=[12.4,1,-10.6],m=2.1;for(let M=0;M<1500;M++){let w=t()*1.05-.05,E=t()*6.283,z=Math.sqrt(Math.max(0,1-w*w));c.dot([h[0]+Math.cos(E)*z*m,h[1]+w*m,h[2]+Math.sin(E)*z*m],d.white,.75)}for(let M=0;M<10;M++){let w=M/10*3.1416,E=[];for(let z=0;z<=24;z++){let S=z/24*Math.PI;E.push([h[0]+Math.cos(S)*Math.cos(w)*m,h[1]+Math.sin(S)*m,h[2]+Math.cos(S)*Math.sin(w)*m])}c.poly(E,d.ice,.6)}for(let M=.3;M<1;M+=.3)c.poly(Ft([h[0],h[1]+M*m,h[2]],m*Math.sqrt(1-M*M),48),d.ice,.5);c.poly(Ft([h[0],h[1],h[2]],m,48),d.gold,1.2),c.build(n,null,{spacing:.06,dotW:1.2,lineW:1.2});let u=new W(1708),g=-2.6;for(let M of[-1,1])for(let w=-34;w<18;w+=.55)u.dot([w,.04,g+M],d.white,1.6);for(let M=-34;M<18;M+=1.6)u.seg([M,.03,g],[M+.8,.03,g],d.ice,.6);for(let M=0;M<6;M++)u.dot([18.4+M*.4,.05,g],d.green,3);let x=[-2,0,-8.8];for(let M=-2.6;M<=2.6;M+=.65){let w=[];for(let E=0;E<=20;E++){let z=E/20*Math.PI;w.push([x[0]+M,Math.sin(z)*2.2,x[2]+Math.cos(z)*2.6])}u.poly(w,d.blue,.7)}for(let M=0;M<40;M++)u.dot([x[0]-2.6+t()*5.2,.1,x[2]+2.65],d.warm,2);let _=[2.6,.45,-4.6],f=(M,w,E)=>[_[0]+M,_[1]+w,_[2]+E];u.poly([f(2.6,0,0),f(.6,.12,.35),f(-1.9,.1,.32),f(-2.2,.05,0),f(-1.9,.1,-.32),f(.6,.12,-.35),f(2.6,0,0)],d.ice,1.4);for(let M of[1,-1])u.poly([f(.8,.05,.3*M),f(-1.4,0,2*M),f(-1.9,0,1.9*M),f(-1.8,.05,.3*M)],d.white,1.2),u.poly([f(-1.3,.1,.28*M),f(-1.95,1,.55*M),f(-2.2,1,.6*M),f(-2.1,.1,.3*M)],d.white,1);u.poly([f(1.7,.2,0),f(1,.38,.18),f(.4,.3,0),f(1,.38,-.18),f(1.7,.2,0)],d.cyan,1.2);for(let M=0;M<60;M++)u.dot(f(-2.25-t()*.15,.05+t()*.1,(t()-.5)*.4),d.amber,1.6);u.build(n,null,{spacing:.04,lineW:1.2,dotW:1.1});let p=new W(1709),y=9,v=-2,b=[];for(let M=0;M<=30;M++){let w=M/30,E=v-4+w*8,z=.6*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,w-.6)/.4,2)));b.push([E,.6,y+z])}return p.poly(b.concat(b.slice().reverse().map(M=>[M[0],M[1],2*y-M[2]])),d.ice,1.1,1,!0),p.boxEdges([v-.6,1.1,y],[2.2,1,.9],d.ice,1),p.seg([v,1.6,y],[v,3,y],d.ice,.9),p.dot([v,3.05,y],d.red,3),p.build(n,null,{spacing:.05}),n.ups.push((M,w,E)=>{o.rotation.y=E*.7}),n.cam={t:[8.2,2.8,-6.4],yaw:.16,pitch:.13,dist:23,sway:.04,distP:1.3,tP:[5.4,3.4,-5.5]},n.sky={star:1.1,band:.55,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#5A6A9A",hz:"#12305E",hzK:.45,hzY:.55,top:"#03050C"},n}function zl(){let n=new Bt("services"),t=Mt(1801),e=new W(1802);ne(e,-50,40,-30,12,.55,.26),e.build(n,null,{dotW:.3});let i=0,s=-26,r=34/180,a=14/90,o=(M,w)=>[i+M*r,.06,s-w*a],l=new W(1803);for(let[M,w]of bo(1,2)){if(w<-58)continue;let E=wo(M,w),z=M>68&&M<90&&w>7&&w<34;l.dot(o(M,w),z?d.gold:E>.05?Ge(d.ice,d.gold,Math.min(1,E*1.5)):Ge(d.blue,d.ice,.4),z?2.8:1.5+E*1.6)}for(let M=-180;M<=180;M+=30)l.seg(o(M,-58),o(M,78),d.deep,.35);for(let M=-45;M<=75;M+=30)l.seg(o(-180,M),o(180,M),d.deep,.35);l.build(n,null,{spacing:.25,dotW:2.6,lineW:.4});let c=o(78,21),h=[[-74,40.7],[-.1,51.5],[8.7,50.1],[139.7,35.7],[151.2,-33.9],[55.3,25.3],[103.8,1.35],[-118.2,34],[-46.6,-23.5],[18.4,-33.9]],m=h.map(M=>{let w=o(M[0],M[1]),E=N.len(N.sub(w,c));return Vt(c,[(c[0]+w[0])/2,2+E*.32,(c[2]+w[2])/2],w,40)}),u=new W(1804);m.forEach(M=>u.poly(M,d.gold,.6)),h.forEach(M=>u.dot(o(M[0],M[1]),d.white,3));for(let M=0;M<160;M++){let w=t()*6.283,E=Math.sqrt(t())*1.2;u.dot([c[0]+Math.cos(w)*E,.1,c[2]+Math.sin(w)*E],d.gold,2.2)}u.build(n,null,{spacing:.12,lineW:1,dotW:1.2}),Ut(n,m,{count:34,trail:9,speed:5,size:.12,spacing:.2,color:d.gold,head:d.white,k:3.2,seed:1805,w:.4});let g=new W(1806),x=5.6,_=-6,f=3.6,p=2.8,y=14,v=.62;for(let M=0;M<=y;M++){let w=M*v;if(g.poly([[x-f/2,w,_-p/2],[x+f/2,w,_-p/2],[x+f/2,w,_+p/2],[x-f/2,w,_+p/2]],d.ice,M%5===0?1.2:.6,1,!0),M<y)for(let E=-f/2+.35;E<f/2-.2;E+=.55)for(let z=-p/2+.4;z<p/2-.2;z+=.6){let S=[x+E,w+.25,_+z];g.seg([S[0]-.18,S[1],S[2]],[S[0]+.18,S[1],S[2]],d.gold,.8),t()<.8&&g.dot([S[0],S[1]+.18,S[2]-.08],t()<.7?d.cyan:d.white,1.8)}}for(let[M,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.seg([x+M*f/2,0,_+w*p/2],[x+M*f/2,y*v,_+w*p/2],d.blue,1);for(let M=x-f/2;M<=x+f/2+1e-6;M+=f/12)g.seg([M,0,_-p/2],[M,y*v,_-p/2],d.blue,.35);g.seg([x,y*v,_],[x,y*v+1.6,_],d.ice,.9),g.dot([x,y*v+1.65,_],d.red,3.5),g.build(n,null,{spacing:.04,lineW:1.4,dotW:1.3});let b=new W(1807);for(let[M,w,E,z]of[[10,-9,2.2,6],[1.2,-10,2,5],[13,-12,2,7.5],[-2.5,-13,2.4,4.4]]){b.boxEdges([M,z/2,w],[E,z,E],d.blue,.5);for(let S=.3;S<z;S+=.34)for(let R=-E/2+.12;R<E/2;R+=.22)t()<.5&&b.quad([M+R,S,w+E/2+.01],[.05,0,0],[0,.07,0],d.warm,.8+t())}return b.build(n,null,{spacing:.07,quadW:.7}),n.cam={t:[5,2.6,-13],yaw:.08,pitch:.36,dist:31,sway:.04,distP:1.3,tP:[4.8,4.6,-6]},n.sky={star:1.1,band:.5,ang:-.5,bx:-.3,bw:.1,by:.34,band1:"#2A4F9A",band2:"#A8804A",hz:"#0B1E3F",hzK:.2,hzY:.45,top:"#03050C"},n}function Bl(){let n=new Bt("textile"),t=Mt(1901),e=new W(1902);ne(e,-50,40,-40,12,.5,.26),e.build(n,null,{dotW:.3});let i=new W(1903),s=1,r=-6,a=2.6;for(let h=0;h<4;h++)for(let m=0;m<12;m++){let u=-4.5+m*.75,g=-10.5-h*1.3,x=[u,.4+h*.15,g];Ee(i,x,.16,.9,50,h%2?d.gold:d.ice,1),i.poly(Ft([x[0],x[1]+.9,x[2]],.16,12),d.white,1.2),i.seg([x[0],x[1]+.9,x[2]],[s-3.2+(m+h*12)*.135,a+.1,r-.6],h%2?d.gold:d.ice,.35)}i.boxEdges([s,1.4,r-.4],[7,2.8,1.4],d.blue,.9),ke(i,[s-3.5,2.9,r-.4],[s+3.5,2.9,r-.4],.14,d.blue,.7,12);for(let h=s-3.3;h<s+3.4;h+=.12)i.seg([h,a+.1,r-.6],[h,a-.05,r+.2],d.ice,.5);for(let h=0;h<8;h++)i.dot([s-3.3+h*.95,2.95,r-.4],d.white,2.6);i.build(n,null,{spacing:.05,lineW:1.1});let o=new Rt;o.position.set(s-3.3,a-.1,r+.2),o.rotation.set(-.28,0,0),n.add(o),fu(n,o,[0,0,0],6.6,7.2,{step:.055,amp:.7,seed:1904,c1:d.gold,c2:d.cyan,wt:2.4});let l=new W(1905);for(let[h,m,u]of[[10.5,-4.5,d.gold],[11,-6.2,d.cyan],[9.6,-7.6,d.violet]]){Ee(l,[h-1.2,.5,m],.5,2.4,500,u,.8,"x");for(let g=0;g<=2.4;g+=.3)l.poly(Ft([0,0,0],.5,24).map(x=>[h-1.2+g,.5+x[2],m+x[0]]),u,.4)}for(let h=0;h<160;h++){let m=-18+t()*14,u=-2+t()*10,g=.4+t()*.5;l.seg([m,0,u],[m,g,u],d.green,.5),Qe(l,[m,g+.08,u],.09,10,d.white,1.3)}l.build(n,null,{spacing:.05});let c=[Vt([10,.05,-4],[0,.05,2],[-30,.05,-12],40),Vt([10,.05,-7],[20,.05,0],[34,.05,-14],40)];return Ut(n,c,{count:12,trail:7,speed:3,size:.08,spacing:.14,color:d.gold,head:d.white,k:3,seed:1906,w:.3}),n.cam={t:[1.6,4,-5],yaw:.2,pitch:.12,dist:21,sway:.04,distP:1.3,tP:[3,2.6,-4]},n.sky={star:1,band:.55,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#4A3A9A",band2:"#B07A48",hz:"#1A2A5A",hzK:.45,hzY:.55,top:"#04040C"},n}function kl(){let n=new Bt("rare"),t=Mt(2001),e=new W(2002);ne(e,-50,40,-44,12,.55,.26),e.build(n,null,{dotW:.3});let i=new W(2003),s=[-8,0,-24];for(let p=0;p<9;p++){let y=15-p*1.5,v=7-p*.7,b=-p*.9+.1,M=[];for(let w=0;w<=100;w++){let E=w/100*6.283;M.push([s[0]+Math.cos(E)*y,b,s[2]+Math.sin(E)*v])}i.poly(M,p%2?d.gold:d.ice,.55);for(let w=0;w<220;w++){let E=t()*6.283,z=1-t()*.09;i.dot([s[0]+Math.cos(E)*y*z,b-t()*.85,s[2]+Math.sin(E)*v*z],d.deep,.6)}}for(let p=0;p<4;p++)i.dot([s[0]-6+p*3,-2.5-p,s[2]+2],d.amber,3);i.build(n,null,{spacing:.12,dotW:.6,lineW:.6});let r=new W(2004);Hi(r,[10.5,0,-16],.5,6),Hi(r,[12,0,-17],.4,4.5),tr(r,[14,0,-15],1.1,1.6),tr(r,[8.5,0,-18.5],1,1.4),r.build(n,null,{spacing:.08,dotW:.6,lineW:.6});let a=To(n,n.group,[18,0,-22],6.5,2005),o=new Rt;o.position.set(4.6,3.6,-5),o.rotation.y=-.42,n.add(o);let l=new W(2006),c=3,h=2,m=2.2;for(let p of[0,-m])l.poly(ge([0,0,p],c,120),d.ice,1.2),l.poly(ge([0,0,p],h-.05,120),d.ice,.8);for(let p=0;p<6.283;p+=.26)l.seg([Math.cos(p)*c,Math.sin(p)*c,0],[Math.cos(p)*c,Math.sin(p)*c,-m],d.blue,.5);let u=24;for(let p=0;p<u;p++){let y=p/u*6.283,v=Math.cos(y),b=Math.sin(y);for(let M=0;M<7;M++){let w=h+.15+M*.1,E=.13;l.poly([[v*w-b*E,b*w+v*E,.08],[v*w+b*E,b*w-v*E,.08],[v*w+b*E,b*w-v*E,-m-.08],[v*w-b*E,b*w+v*E,-m-.08]],d.copper,.55,1,!0)}}for(let p=0;p<1500;p++){let y=t()*6.283,v=h+.1+t()*(c-h-.1);l.dot([Math.cos(y)*v,Math.sin(y)*v,.02],d.copper,.6)}l.build(n,o,{spacing:.04,lineW:1.3,dotW:1.2});let g=new Rt;o.add(g);let x=new W(2007),_=8;for(let p=0;p<_;p++){let y=p/_*6.283,v=(p+.82)/_*6.283,b=p%2?d.gold:d.blue,M=[];for(let w=0;w<=10;w++){let E=y+(v-y)*w/10;M.push([Math.cos(E)*1.85,Math.sin(E)*1.85,.05])}for(let w=10;w>=0;w--){let E=y+(v-y)*w/10;M.push([Math.cos(E)*1.35,Math.sin(E)*1.35,.05])}x.poly(M,b,1.6,1,!0);for(let w=0;w<160;w++){let E=y+t()*(v-y),z=1.35+t()*.5;x.dot([Math.cos(E)*z,Math.sin(E)*z,-t()*m],b,1.1)}}x.poly(ge([0,0,.05],1.3,60),d.ice,1),x.poly(ge([0,0,.05],.35,30),d.white,1.4);for(let p=1.2;p>=-m-1.2;p-=.08)for(let y=0;y<6;y++){let v=y/6*6.283;x.dot([Math.cos(v)*.3,Math.sin(v)*.3,p],d.ice,.9)}for(let p=0;p<_;p++){let y=(p+.41)/_*6.283,v=(p+1.41)/_*6.283,b=(y+v)/2,M=[];for(let w=0;w<=16;w++){let E=w/16,z=y+(v-y)*E,S=1.9+Math.sin(Math.PI*E)*.55;M.push([Math.cos(z)*S,Math.sin(z)*S,.25])}x.poly(M,d.cyan,.7)}x.build(n,g,{spacing:.04,lineW:1.3,dotW:1.2});let f=[Vt([-2,.05,-18],[4,.05,-14],[10.5,.05,-16],30),Vt([10.5,.05,-15],[8,.05,-8],[4.6,.05,-4],30)];return Ut(n,f,{count:14,trail:7,speed:2.4,size:.09,spacing:.14,color:d.gold,head:d.white,k:3,seed:2008,w:.3}),n.ups.push((p,y,v)=>{g.rotation.z=-v*.5,a.rotation.z=-v*.8}),n.cam={t:[3.6,3.4,-6],yaw:.1,pitch:.12,dist:22,sway:.04,distP:1.3,tP:[4,3.6,-6]},n.sky={star:1.05,band:.55,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#3A3A9A",band2:"#A8804A",hz:"#14305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Hl(){let n=new Bt("ev"),t=Mt(2101),e=new W(2102);ne(e,-50,40,-44,12,.5,.26),e.build(n,null,{dotW:.3});let i=new W(2103);for(let f=0;f<6;f++){let p=-22+f%3*6.2,y=-14-Math.floor(f/3)*5,v=[d.cyan,d.green,d.ice][f%3];i.poly([[p,.05,y],[p+5.6,.05,y],[p+5.6,.05,y-4.4],[p,.05,y-4.4]],d.white,.6,1,!0);for(let b=0;b<500;b++)i.dot([p+.2+t()*5.2,.04,y-.2-t()*4],v,.35+t()*.4)}i.build(n,null,{dotW:.5,lineW:.6,spacing:.1});for(let f=0;f<4;f++){let p=[9.5+f*1.6,1,-14-f*.3];i.boxEdges(p,[1.3,2,3.6],d.ice,.8)}let s=new W(2104),r=[1.2,.3,-3.6],a=12,o=7,l=.42;s.boxEdges([r[0]+a*l/2-l/2,r[1]+.35,r[2]-o*l/2+l/2],[a*l+.3,.9,o*l+.3],d.blue,1);for(let f=0;f<a;f++)for(let p=0;p<o;p++){let y=[r[0]+f*l,r[1],r[2]-p*l];f>=4&&f<8&&p>=2&&p<5||(Ee(s,y,.16,.7,26,d.ice,.55),s.poly(Ft([y[0],y[1]+.72,y[2]],.16,14),d.gold,1.3),s.dot([y[0],y[1]+.74,y[2]],d.white,2.2))}for(let f=0;f<a;f++)s.seg([r[0]+f*l,r[1]+.78,r[2]+.1],[r[0]+f*l,r[1]+.78,r[2]-o*l+.3],d.gold,.6);s.build(n,null,{spacing:.04,lineW:1.4,dotW:1.4});let c=new Rt;c.position.set(r[0]+4*l,r[1]+1.9,r[2]-2*l),n.add(c);let h=new W(2105);h.boxEdges([1.5*l,.35,-1*l],[4*l+.15,.85,3*l+.15],d.cyan,1.3);for(let f=0;f<4;f++)for(let p=0;p<3;p++){let y=[f*l,0,-p*l];Ee(h,y,.16,.7,30,d.white,.7),h.poly(Ft([y[0],.72,y[2]],.16,14),d.gold,1.6),h.dot([y[0],.74,y[2]],d.white,3)}h.build(n,c,{spacing:.035,lineW:1.5,dotW:1.5});for(let[f,p]of[[-.3,.3],[2*l,.3]])s.seg([c.position.x+f,r[1]+.9,c.position.z+p],[c.position.x+f,c.position.y,c.position.z+p],d.cyan,.4);let m=new W(2106);nr(m,[9.6,.02,-5.2],4.4,{colr:d.white,k:1.3});let u=[12.6,0,-6.8];m.boxEdges([u[0],.9,u[2]],[.5,1.8,.4],d.ice,1.2);for(let f=.4;f<1.6;f+=.2)m.dot([u[0]-.26,f,u[2]+.21],d.green,2);m.build(n,null,{spacing:.035,lineW:1.4,dotW:1.2});let g=Vt([u[0]-.2,1.2,u[2]+.2],[12.2,.2,-5.6],[11.6,.9,-5.6],20),x=[Vt([r[0]+a*l,.5,r[2]-1.2],[6.5,.2,-5.5],[u[0],.05,u[2]],30),g,Vt([10,.05,-14],[11.5,.05,-10],[u[0],.05,u[2]-.2],24)],_=new W(2107);return x.forEach(f=>_.poly(f,d.blue,.5)),_.build(n,null,{spacing:.06,lineW:.5}),Ut(n,x,{count:20,trail:8,speed:2.6,size:.08,spacing:.12,color:d.green,head:d.white,k:3,seed:2108,w:.3}),n.ups.push((f,p,y)=>{c.position.y=r[1]+1.9+Math.sin(f*.8)*.12,c.rotation.y=Math.sin(f*.3)*.08}),n.cam={t:[5.8,1.6,-5],yaw:.28,pitch:.3,dist:18,sway:.04,distP:1.3,tP:[5,1.8,-5]},n.sky={star:1,band:.55,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#2A6A8A",band2:"#5A9A6A",hz:"#12305E",hzK:.4,hzY:.6,top:"#03050C"},n}function Vl(){let n=new Bt("dc"),t=Mt(2201),e=new W(2202);for(let c=-6;c<=6;c+=.6)e.seg([c,.01,4],[c,.01,-48],d.deep,.35);for(let c=4;c>=-48;c-=.6)e.seg([-6,.01,c],[6,.01,c],d.deep,.25);for(let c=3;c>-46;c-=1.2)e.dot([0,.02,c],d.cyan,1.4);e.build(n,null,{spacing:.2,lineW:.3,dotW:.5});let i=new W(2203);for(let c of[-1,1])for(let h=0;h<64;h++){let m=1.5-h*.68;uu(i,[c*1.45,0,m],2.2,.62,1,d.blue)}for(let c of[-1,1])i.seg([c*.95,2.5,2],[c*.95,2.5,-42],d.gold,1),i.seg([c*.95,2.6,2],[c*.95,2.6,-42],d.gold,.6);for(let c=2;c>-42;c-=.4)i.seg([-.95,2.5,c],[.95,2.5,c],d.blue,.18);for(let c=1;c>-42;c-=2.2)for(let h of[-1,1])i.dot([h*2.5,3.4,c],d.white,1.8);i.build(n,null,{spacing:.05,lineW:1.2,dotW:1.3});let s=[-1,1].map(c=>[[c*.95,2.55,-42],[c*.95,2.55,2]]);Ut(n,s.concat(s.map(c=>c.slice().reverse())),{count:40,trail:9,speed:6,size:.05,spacing:.1,color:d.cyan,head:d.white,k:3,seed:2204,w:.4});let r=new Rt;r.position.set(0,1.7,-24),n.add(r);let a=new W(2205),o=.9;a.poly([[-o,-o,0],[o,-o,0],[o,o,0],[-o,o,0],[-o,-o,0]],d.gold,1.6),a.poly([[-o*.62,-o*.62,.02],[o*.62,-o*.62,.02],[o*.62,o*.62,.02],[-o*.62,o*.62,.02],[-o*.62,-o*.62,.02]],d.white,1.6);for(let c=0;c<4;c++)for(let h=0;h<4;h++)a.poly([[-.5+c*.26,-.5+h*.26,.03],[-.3+c*.26,-.5+h*.26,.03],[-.3+c*.26,-.3+h*.26,.03],[-.5+c*.26,-.3+h*.26,.03],[-.5+c*.26,-.5+h*.26,.03]],d.cyan,1.2);for(let c=0;c<14;c++)for(let[h,m,u,g]of[[1,0,0,1],[-1,0,0,1],[0,1,1,0],[0,-1,1,0]]){let x=-o+.1+c*(2*o-.2)/13;a.seg([h*o+u*x,m*o+g*x,0],[h*(o+.35)+u*x,m*(o+.35)+g*x,0],d.gold,.8)}for(let c of[1.6,2.1])a.poly(ge([0,0,-.1],c,80),d.cyan,.5);a.build(n,r,{spacing:.025,lineW:2.2,dotW:2});let l=[];for(let c=0;c<8;c++){let h=c%2?1:-1,m=-6-c*2.2;l.push([[h*1,1.2+c%3*.4,m],[h*.5,1.5,(m-24)/2],[0,1.7,-23.8]])}return Ut(n,l,{count:16,trail:8,speed:3,size:.05,spacing:.1,color:d.gold,head:d.white,k:3,seed:2206,sample:!1}),n.ups.push((c,h,m)=>{r.rotation.y=Math.sin(m*.3)*.4,r.position.y=1.7+Math.sin(c*.7)*.08}),n.cam={t:[0,1.55,-10],yaw:-.04,pitch:.02,dist:12.5,sway:.025,distP:1,tP:[0,1.6,-10]},n.sky={star:.25,band:.2,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#1A2A5A",band2:"#2A3A6A",hz:"#0A1830",hzK:.6,hzY:.5,top:"#020308"},n}function Gl(){let n=new Bt("rail"),t=Mt(2301),e=new W(2302);ne(e,-50,40,-44,12,.55,.26),Be(e,[[-44,1,2.6,.6,3],[-56,2.2,4.4,.4,6]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=[-36,0,-20],s=[22,0,2],r=N.norm(N.sub(s,i)),a=[-r[2],0,r[0]],o=2.2,l=N.len(N.sub(s,i)),c=b=>N.add(i,N.mul(r,b)),h=new W(2303);for(let b of[-1,1]){h.seg(N.add(N.add(i,N.mul(a,b*1.4)),[0,o,0]),N.add(N.add(s,N.mul(a,b*1.4)),[0,o,0]),d.blue,.8);for(let M of[.36])h.seg(N.add(N.add(i,N.mul(a,b*M)),[0,o+.12,0]),N.add(N.add(s,N.mul(a,b*M)),[0,o+.12,0]),d.ice,1)}for(let b=0;b<l;b+=.5)h.seg(N.add(N.add(c(b),N.mul(a,-.55)),[0,o+.06,0]),N.add(N.add(c(b),N.mul(a,.55)),[0,o+.06,0]),d.blue,.3);for(let b=2;b<l;b+=5){let M=c(b);for(let E of[-.9,.9])h.seg(N.add(M,N.mul(a,E)),N.add(N.add(M,N.mul(a,E)),[0,o,0]),d.blue,.8);let w=[];for(let E=0;E<=12;E++){let z=E/12;w.push(N.add(N.add(c(b+z*5),N.mul(a,1)),[0,o-.2-Math.sin(Math.PI*z)*.9,0]))}h.poly(w,d.blue,.4)}for(let b=3;b<l;b+=6){let M=N.add(c(b),N.mul(a,-1.3));h.seg(N.add(M,[0,o,0]),N.add(M,[0,o+3.2,0]),d.ice,.9),h.seg(N.add(M,[0,o+3,0]),N.add(N.add(c(b),N.mul(a,.2)),[0,o+3,0]),d.ice,.7),h.dot(N.add(M,[0,o+3.25,0]),d.white,1.6)}h.seg(N.add(N.add(i,N.mul(a,-.1)),[0,o+2.75,0]),N.add(N.add(s,N.mul(a,-.1)),[0,o+2.75,0]),d.gold,.7);for(let b=6;b<l;b+=12){let M=N.add(c(b),N.mul(a,1.25));h.seg(N.add(M,[0,o,0]),N.add(M,[0,o+1.6,0]),d.ice,.8),h.dot(N.add(M,[0,o+1.5,0]),b%24<12?d.green:d.red,3.4),h.dot(N.add(M,[0,o+1.25,0]),d.amber,1)}h.build(n,null,{spacing:.06,lineW:1});let m=[-.36,.36].map(b=>[N.add(N.add(i,N.mul(a,b)),[0,o+.14,0]),N.add(N.add(s,N.mul(a,b)),[0,o+.14,0])]);Ut(n,m,{count:20,trail:10,speed:7,size:.07,spacing:.16,color:d.gold,head:d.white,k:3,seed:2304,w:.3});let u=new Rt;n.add(u);let g=new W(2305),x=5,_=3.4,f=.62,p=.95;for(let b=0;b<x;b++){let M=-b*(_+.12),w=b===0,E=w?[[M-_,.1],[M-_,p],[M-1.4,p],[M+.4,.62],[M+.9,.3],[M+1,.1]]:[[M-_,.1],[M-_,p],[M,p],[M,.1]];for(let z of[-f,f]){g.poly(E.map(S=>[S[0],S[1],z]),d.white,1.2),g.seg([E[0][0],.1,z],[E[E.length-1][0],.1,z],d.ice,.8);for(let S=M-_+.3;S<(w?M-1.5:M-.2);S+=.32)g.quad([S,.66,z*1.01],[.11,0,0],[0,.1,0],d.warm,1.4);g.seg([M-_+.1,.45,z*1.01],[w?M+.6:M-.1,.45,z*1.01],d.gold,1.2)}for(let z=M-_;z<=(w?M-1.4:M);z+=.3)g.seg([z,p,-f],[z,p+.06,0],d.ice,.4),g.seg([z,p+.06,0],[z,p,f],d.ice,.4);if(w){for(let z=0;z<=6;z++){let S=z/6;g.poly([[M-1.4+S*1.8,p-S*.6,-f*(1-S*.5)],[M-1.4+S*1.8,p-S*.6+.04,0],[M-1.4+S*1.8,p-S*.6,f*(1-S*.5)]],d.white,.6)}g.seg([M+.95,.32,-.35],[M+.95,.32,.35],d.white,3),g.poly([[M-1,.9,-.5],[M+.2,.66,-.45],[M+.2,.66,.45],[M-1,.9,.5]],d.cyan,1)}(b===2||b===5)&&(g.seg([M-_/2,p+.06,0],[M-_/2+.6,p+.9,0],d.ice,.8),g.seg([M-_/2+.6,p+.9,0],[M-_/2+1,p+.9,0],d.ice,.8))}g.build(n,u,{spacing:.04,lineW:1.6,dotW:1.5,quadW:1.3}),u.quaternion.setFromUnitVectors(new V(1,0,0),new V(...r));let y=new W(2306),v=[-8,0,-18];for(let b=-8;b<=8;b+=1){let M=[];for(let w=0;w<=16;w++){let E=w/16*Math.PI;M.push([v[0]+b,2.6+Math.sin(E)*2.2,v[2]+Math.cos(E)*4])}y.poly(M,d.ice,.55)}for(let b=0;b<300;b++)y.dot([v[0]-8+t()*16,.4+t()*2,v[2]-3+t()*6],d.warm,.8+t());return Ye(y,[-20,0,-24],3,5,2.5,{p:.5}),Ye(y,[4,0,-26],2.6,6.5,2.4,{p:.5,mast:1}),y.build(n,null,{spacing:.08,dotW:.7,lineW:.7,quadW:.6}),n.ups.push((b,M,w)=>{let E=46+w*.45%16,z=N.add(c(E),[0,o+.14,0]);u.position.set(z[0],z[1],z[2])}),n.cam={t:[5.2,2.8,-4.4],yaw:.5,pitch:.15,dist:19,sway:.04,distP:1.3,tP:[4.6,2.8,-4]},n.sky={star:1.05,band:.55,ang:-.45,bx:-.3,bw:.1,by:.32,band1:"#2A4F9A",band2:"#A8804A",hz:"#14305E",hzK:.45,hzY:.55,top:"#03050C"},n}function Wl(){let n=new Bt("solar"),t=Mt(2401),e=new W(2402);ne(e,-50,40,-46,12,.6,.22),Be(e,[[-34,1.6,3.2,.8,4],[-46,2.6,4.6,.55,7]]),e.build(n,null,{spacing:.25,dotW:.3,lineW:.4});let i=new W(2403),s=.5,r=1.6,a=1;for(let m=0;m<12;m++){let u=2-m*2.1,g=-6+m*.25,x=10+Math.floor(m/3);for(let _=0;_<x;_++){let f=g+_*(r+.1),p=.5,y=[[f,p,u],[f+r,p,u],[f+r,p+a*Math.sin(s),u-a*Math.cos(s)],[f,p+a*Math.sin(s),u-a*Math.cos(s)]];i.poly(y,d.gold,m<6?1:.7,1,!0);for(let v=1;v<6;v++)i.seg(N.lerp(y[0],y[1],v/6),N.lerp(y[3],y[2],v/6),d.blue,.5);for(let v=1;v<3;v++)i.seg(N.lerp(y[0],y[3],v/3),N.lerp(y[1],y[2],v/3),d.blue,.5);for(let v=0;v<10;v++){let b=t(),M=t();i.dot(N.lerp(N.lerp(y[0],y[1],b),N.lerp(y[3],y[2],b),M),d.ice,.5+t()*.8)}i.seg([f+.3,0,u-.3],[f+.3,p+.1,u-.3],d.blue,.4),i.seg([f+r-.3,0,u-.3],[f+r-.3,p+.1,u-.3],d.blue,.4)}}i.build(n,null,{spacing:.05,lineW:1.2,dotW:1});let o=[[16,-26,7.5],[22,-30,8],[8,-32,7],[28,-24,6.5],[-2,-36,7]].map(([m,u,g],x)=>To(n,n.group,[m,2.2+x%2*.6,u],g,2404+x*3)),l=new W(2420);for(let m=0;m<3;m++){l.boxEdges([24+m*1.6,.9,-6],[1.2,1.8,2.4],d.ice,1);for(let u=.3;u<1.7;u+=.22)l.dot([24+m*1.6-.61,u,-5],d.green,1.8)}let c=Eo(l,[[26,-10],[32,-18],[36,-28],[38,-40]],5,.45,.7);l.build(n,null,{spacing:.08,lineW:.9});let h=[];for(let m=0;m<12;m+=2){let u=2-m*2.1-.2;h.push([[-5+m*.25,.08,u],[24,.08,u],[24,.08,-6]])}return Ut(n,h,{count:26,trail:8,speed:4,size:.07,spacing:.13,color:d.gold,head:d.white,k:3,seed:2421,w:.3}),Ut(n,c,{count:18,trail:7,speed:3.4,size:.08,spacing:.14,color:d.gold,k:3,seed:2422,sample:!1}),n.ups.push((m,u,g)=>{o.forEach((x,_)=>{x.rotation.z=-g*(.55+_*.07)-_})}),n.cam={t:[7.8,4,-9],yaw:.16,pitch:.17,dist:34,sway:.04,distP:1.3,tP:[8,2.8,-7.5]},n.sky={star:1.1,band:.6,ang:-.45,bx:-.3,bw:.11,by:.3,band1:"#2A4F9A",band2:"#B08A48",hz:"#14305E",hzK:.45,hzY:.55,top:"#03050C"},n}var Xl={chips:{build:_l,items:"Silicon wafer \xB7 Chip factory \xB7 Chip \xB7 Data centre"},oil:{build:vl,items:"Offshore rig \xB7 Oil tanker \xB7 Refinery"},power:{build:yl,items:"Power plant \xB7 Power lines \xB7 Homes"},wires:{build:bl,items:"Copper \xB7 Cable layers \xB7 Cable drums \xB7 Power line"},banks:{build:wl,items:"Vault \xB7 Market chart \xB7 Bank towers \xB7 Payments"},cars:{build:Sl,items:"Parts \xB7 Robot arms \xB7 Assembly line \xB7 Car"},pharma:{build:El,items:"DNA \xB7 Molecules \xB7 Medicine plant \xB7 Hospital"},consumer:{build:Tl,items:"Watches & jewellery \xB7 Shops \xB7 Deliveries \xB7 Homes"},machinery:{build:Al,items:"Gears \xB7 Machine tool \xB7 Crane \xB7 Turbine rotor"},food:{build:Rl,items:"Farms \xB7 Grain silos \xB7 Food plant \xB7 Shops"},construction:{build:Cl,items:"Tower crane \xB7 New tower \xB7 Bridge \xB7 City"},it:{build:Pl,items:"Cloud \xB7 Tech campus \xB7 Data \xB7 Clients worldwide"},steel:{build:Ll,items:"Iron ore \xB7 Blast furnace \xB7 Molten steel \xB7 Coils"},chem:{build:Il,items:"Molecules \xB7 Columns \xB7 Storage spheres \xB7 Pipelines"},cement:{build:Dl,items:"Limestone \xB7 Kiln \xB7 Preheater \xB7 Silos"},telecom:{build:Ul,items:"Fibre \xB7 Tower \xB7 Signals \xB7 Satellite"},transport:{build:Nl,items:"Ships \xB7 Port cranes \xB7 Freight trains \xB7 Planes"},fert:{build:Fl,items:"Gas \xB7 Fertiliser plant \xB7 Crop care \xB7 Farms"},defence:{build:Ol,items:"Radar \xB7 Radome \xB7 Aircraft \xB7 Navy"},services:{build:zl,items:"Office tower \xB7 Teams \xB7 India \xB7 Clients worldwide"},textile:{build:Bl,items:"Cotton \xB7 Spinning \xB7 Loom \xB7 Fabric"},rare:{build:kl,items:"Mining \xB7 Refining \xB7 Magnets \xB7 Motors"},ev:{build:Hl,items:"Lithium \xB7 Battery cells \xB7 Pack \xB7 Electric car"},dc:{build:Vl,items:"Servers \xB7 Fibre \xB7 Cooling \xB7 AI chip"},rail:{build:Gl,items:"Tracks \xB7 Signals \xB7 Trains \xB7 Stations"},solar:{build:Wl,items:"Solar panels \xB7 Wind turbines \xB7 Inverters \xB7 Grid"}};function ql(n){let t=new Bt("gen-"+n.id),e=Mt(7),i=new W(8),s=new Rt;t.add(s);let r=Math.max(2,n.lv||5),a=Math.max(8,n.n||30);for(let o=0;o<r;o++){let l=.6+o*1.3,c=3.2-o*.22;i.poly(Ft([0,0,0],c,96,l),o%2?d.blue:d.gold,.9);for(let h=0;h<120;h++){let m=e()*6.283;i.dot([Math.cos(m)*c*(.2+e()*.8),l,Math.sin(m)*c*(.2+e()*.8)],d.deep,.5)}}for(let o=0;o<a;o++){let l=o%r,c=.6+l*1.3,h=e()*6.283,m=(3.2-l*.22)*(.5+e()*.45);i.dot([Math.cos(h)*m,c+.05,Math.sin(h)*m],Ge(d.gold,d.white,e()),2.4)}for(let o=0;o<6;o++){let l=o/6*6.283;i.seg([Math.cos(l)*3.2,.6,Math.sin(l)*3.2],[Math.cos(l)*(3.2-(r-1)*.22),.6+(r-1)*1.3,Math.sin(l)*(3.2-(r-1)*.22)],d.blue,.6)}for(let o=-20;o<=20;o+=.6)for(let l=-20;l<=8;l+=.6)i.dot([o,0,l],d.deep,.25);return i.build(t,s,{spacing:.06}),t.ups.push((o,l,c)=>{s.rotation.y=c*.08}),t.cam={t:[0,3.2,0],yaw:.2,pitch:.18,dist:22,distP:1.3,tP:[0,3,0]},t.sky={star:1,band:.5,ang:-.5,bx:-.3,bw:.1,by:.3,band1:"#2A4F9A",band2:"#6A5AA8",hz:"#10285A",hzK:.4,hzY:.5,top:"#03050C"},t}window.FILM2={version:1,has:n=>!!Xl[n],mount(n,t){let e=[{build:xl}].concat(t.chains.map(i=>Xl[i.id]||{build:()=>ql(i),items:""}));return ru(n,Object.assign({},t,{scenes:e}))}};})();
