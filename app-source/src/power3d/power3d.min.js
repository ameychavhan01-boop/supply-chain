/*! EQ Power scene (Power chain, Futuristic look). Built from power3d.src.js + parts/ with esbuild. Includes three.js r160 (MIT License, Copyright 2010-2023 three.js authors). */
(()=>{var e0=Object.defineProperty;var t0=(r,e)=>{for(var t in e)e0(r,t,{get:e[t],enumerable:!0})};var Jn={};t0(Jn,{ACESFilmicToneMapping:()=>hr,AddEquation:()=>bi,AddOperation:()=>ip,AdditiveAnimationBlendMode:()=>Du,AdditiveBlending:()=>Xn,AgXToneMapping:()=>Cl,AlphaFormat:()=>lp,AlwaysCompare:()=>Cp,AlwaysDepth:()=>Kd,AlwaysStencilFunc:()=>oh,AmbientLight:()=>gl,AnimationAction:()=>bl,AnimationClip:()=>ms,AnimationLoader:()=>Fh,AnimationMixer:()=>jh,AnimationObjectGroup:()=>Qh,AnimationUtils:()=>My,ArcCurve:()=>qa,ArrayCamera:()=>Fa,ArrowHelper:()=>Mu,AttachedBindMode:()=>Uc,Audio:()=>El,AudioAnalyser:()=>Kh,AudioContext:()=>yo,AudioListener:()=>Zh,AudioLoader:()=>qh,AxesHelper:()=>Eu,BackSide:()=>Lt,BasicDepthPacking:()=>yp,BasicShadowMap:()=>r0,BatchedMesh:()=>Va,Bone:()=>no,BooleanKeyframeTrack:()=>pi,Box2:()=>lu,Box3:()=>Jt,Box3Helper:()=>vu,BoxGeometry:()=>Ne,BoxHelper:()=>_u,BufferAttribute:()=>lt,BufferGeometry:()=>Qe,BufferGeometryLoader:()=>Ml,ByteType:()=>op,Cache:()=>ai,Camera:()=>js,CameraHelper:()=>xu,CanvasTexture:()=>so,CapsuleGeometry:()=>$a,CatmullRomCurve3:()=>fn,CineonToneMapping:()=>Rl,CircleGeometry:()=>Cn,ClampToEdgeWrapping:()=>sn,Clock:()=>cr,Color:()=>He,ColorKeyframeTrack:()=>go,ColorManagement:()=>ft,CompressedArrayTexture:()=>Ph,CompressedCubeTexture:()=>Lh,CompressedTexture:()=>nr,CompressedTextureLoader:()=>Bh,ConeGeometry:()=>sr,ConstantAlphaFactor:()=>Yd,ConstantColorFactor:()=>Xd,CubeCamera:()=>Ua,CubeReflectionMapping:()=>ui,CubeRefractionMapping:()=>Ri,CubeTexture:()=>os,CubeTextureLoader:()=>Oh,CubeUVReflectionMapping:()=>ur,CubicBezierCurve:()=>ro,CubicBezierCurve3:()=>Ya,CubicInterpolant:()=>fl,CullFaceBack:()=>Cc,CullFaceFront:()=>Ld,CullFaceFrontBack:()=>s0,CullFaceNone:()=>Pd,Curve:()=>En,CurvePath:()=>Ka,CustomBlending:()=>Dd,CustomToneMapping:()=>sp,CylinderGeometry:()=>qe,Cylindrical:()=>au,Data3DTexture:()=>Zr,DataArrayTexture:()=>Ks,DataTexture:()=>Bn,DataTextureLoader:()=>Hh,DataUtils:()=>am,DecrementStencilOp:()=>p0,DecrementWrapStencilOp:()=>g0,DefaultLoadingManager:()=>Yp,DepthFormat:()=>wi,DepthStencilFormat:()=>rs,DepthTexture:()=>Qr,DetachedBindMode:()=>rp,DirectionalLight:()=>xs,DirectionalLightHelper:()=>gu,DiscreteInterpolant:()=>dl,DisplayP3ColorSpace:()=>Dl,DodecahedronGeometry:()=>Qa,DoubleSide:()=>Pt,DstAlphaFactor:()=>zd,DstColorFactor:()=>kd,DynamicCopyUsage:()=>P0,DynamicDrawUsage:()=>So,DynamicReadUsage:()=>A0,EdgesGeometry:()=>ja,EllipseCurve:()=>ir,EqualCompare:()=>Tp,EqualDepth:()=>Qd,EqualStencilFunc:()=>y0,EquirectangularReflectionMapping:()=>Fr,EquirectangularRefractionMapping:()=>Br,Euler:()=>Jr,EventDispatcher:()=>Hn,ExtrudeGeometry:()=>el,FileLoader:()=>Gn,Float16BufferAttribute:()=>xh,Float32BufferAttribute:()=>We,Float64BufferAttribute:()=>_h,FloatType:()=>yn,Fog:()=>tr,FogExp2:()=>Oa,FramebufferTexture:()=>Ch,FrontSide:()=>hi,Frustum:()=>as,GLBufferAttribute:()=>iu,GLSL1:()=>I0,GLSL3:()=>ah,GreaterCompare:()=>wp,GreaterDepth:()=>ep,GreaterEqualCompare:()=>Rp,GreaterEqualDepth:()=>jd,GreaterEqualStencilFunc:()=>b0,GreaterStencilFunc:()=>E0,GridHelper:()=>pu,Group:()=>mt,HalfFloatType:()=>un,HemisphereLight:()=>lr,HemisphereLightHelper:()=>du,IcosahedronGeometry:()=>Ui,ImageBitmapLoader:()=>Xh,ImageLoader:()=>gs,ImageUtils:()=>Yr,IncrementStencilOp:()=>d0,IncrementWrapStencilOp:()=>m0,InstancedBufferAttribute:()=>wt,InstancedBufferGeometry:()=>_s,InstancedInterleavedBuffer:()=>nu,InstancedMesh:()=>Kt,Int16BufferAttribute:()=>mh,Int32BufferAttribute:()=>gh,Int8BufferAttribute:()=>fh,IntType:()=>wu,InterleavedBuffer:()=>hs,InterleavedBufferAttribute:()=>Ii,Interpolant:()=>fs,InterpolateDiscrete:()=>Hr,InterpolateLinear:()=>zr,InterpolateSmooth:()=>Aa,InvertStencilOp:()=>x0,KeepStencilOp:()=>$i,KeyframeTrack:()=>Sn,LOD:()=>za,LatheGeometry:()=>Yn,Layers:()=>$s,LessCompare:()=>bp,LessDepth:()=>$d,LessEqualCompare:()=>Nu,LessEqualDepth:()=>Nr,LessEqualStencilFunc:()=>M0,LessStencilFunc:()=>v0,Light:()=>Zn,LightProbe:()=>vl,Line:()=>qn,Line3:()=>cu,LineBasicMaterial:()=>$t,LineCurve:()=>oo,LineCurve3:()=>Za,LineDashedMaterial:()=>ul,LineLoop:()=>Wa,LineSegments:()=>Rn,LinearDisplayP3ColorSpace:()=>Eo,LinearEncoding:()=>Uu,LinearFilter:()=>Ut,LinearInterpolant:()=>mo,LinearMipMapLinearFilter:()=>h0,LinearMipMapNearestFilter:()=>c0,LinearMipmapLinearFilter:()=>Ci,LinearMipmapNearestFilter:()=>Tu,LinearSRGBColorSpace:()=>An,LinearToneMapping:()=>wl,LinearTransfer:()=>kr,Loader:()=>on,LoaderUtils:()=>vo,LoadingManager:()=>xo,LoopOnce:()=>pp,LoopPingPong:()=>gp,LoopRepeat:()=>mp,LuminanceAlphaFormat:()=>hp,LuminanceFormat:()=>cp,MOUSE:()=>n0,Material:()=>Zt,MaterialLoader:()=>yl,MathUtils:()=>Bu,Matrix3:()=>rt,Matrix4:()=>Ke,MaxEquation:()=>Dc,Mesh:()=>Ze,MeshBasicMaterial:()=>zt,MeshDepthMaterial:()=>jr,MeshDistanceMaterial:()=>eo,MeshLambertMaterial:()=>cl,MeshMatcapMaterial:()=>hl,MeshNormalMaterial:()=>ll,MeshPhongMaterial:()=>ol,MeshPhysicalMaterial:()=>ar,MeshStandardMaterial:()=>di,MeshToonMaterial:()=>al,MinEquation:()=>Ic,MirroredRepeatWrapping:()=>Or,MixOperation:()=>np,MultiplyBlending:()=>Lc,MultiplyOperation:()=>Mo,NearestFilter:()=>Et,NearestMipMapLinearFilter:()=>l0,NearestMipMapNearestFilter:()=>a0,NearestMipmapLinearFilter:()=>Cr,NearestMipmapNearestFilter:()=>Pa,NeverCompare:()=>Sp,NeverDepth:()=>Jd,NeverStencilFunc:()=>_0,NoBlending:()=>Fn,NoColorSpace:()=>vn,NoToneMapping:()=>li,NormalAnimationBlendMode:()=>Il,NormalBlending:()=>is,NotEqualCompare:()=>Ap,NotEqualDepth:()=>tp,NotEqualStencilFunc:()=>S0,NumberKeyframeTrack:()=>ds,Object3D:()=>et,ObjectLoader:()=>Wh,ObjectSpaceNormalMap:()=>Ep,OctahedronGeometry:()=>po,OneFactor:()=>Bd,OneMinusConstantAlphaFactor:()=>Zd,OneMinusConstantColorFactor:()=>qd,OneMinusDstAlphaFactor:()=>Gd,OneMinusDstColorFactor:()=>Vd,OneMinusSrcAlphaFactor:()=>Ca,OneMinusSrcColorFactor:()=>Hd,OrthographicCamera:()=>Li,P3Primaries:()=>Wr,PCFShadowMap:()=>bu,PCFSoftShadowMap:()=>Id,PMREMGenerator:()=>ls,Path:()=>fi,PerspectiveCamera:()=>Nt,Plane:()=>Vn,PlaneGeometry:()=>ut,PlaneHelper:()=>yu,PointLight:()=>Fi,PointLightHelper:()=>fu,Points:()=>Xa,PointsMaterial:()=>io,PolarGridHelper:()=>mu,PolyhedronGeometry:()=>Di,PositionalAudio:()=>Jh,PropertyBinding:()=>dt,PropertyMixer:()=>Sl,QuadraticBezierCurve:()=>ao,QuadraticBezierCurve3:()=>lo,Quaternion:()=>Ht,QuaternionKeyframeTrack:()=>Ni,QuaternionLinearInterpolant:()=>pl,RED_GREEN_RGTC2_Format:()=>sh,RED_RGTC1_Format:()=>dp,REVISION:()=>Tl,RGBADepthPacking:()=>Mp,RGBAFormat:()=>rn,RGBAIntegerFormat:()=>Lu,RGBA_ASTC_10x10_Format:()=>Qc,RGBA_ASTC_10x5_Format:()=>Jc,RGBA_ASTC_10x6_Format:()=>Kc,RGBA_ASTC_10x8_Format:()=>$c,RGBA_ASTC_12x10_Format:()=>jc,RGBA_ASTC_12x12_Format:()=>eh,RGBA_ASTC_4x4_Format:()=>Gc,RGBA_ASTC_5x4_Format:()=>kc,RGBA_ASTC_5x5_Format:()=>Vc,RGBA_ASTC_6x5_Format:()=>Wc,RGBA_ASTC_6x6_Format:()=>Xc,RGBA_ASTC_8x5_Format:()=>qc,RGBA_ASTC_8x6_Format:()=>Yc,RGBA_ASTC_8x8_Format:()=>Zc,RGBA_BPTC_Format:()=>wa,RGBA_ETC2_EAC_Format:()=>zc,RGBA_PVRTC_2BPPV1_Format:()=>Oc,RGBA_PVRTC_4BPPV1_Format:()=>Bc,RGBA_S3TC_DXT1_Format:()=>Sa,RGBA_S3TC_DXT3_Format:()=>ba,RGBA_S3TC_DXT5_Format:()=>Ta,RGB_BPTC_SIGNED_Format:()=>th,RGB_BPTC_UNSIGNED_Format:()=>nh,RGB_ETC1_Format:()=>Iu,RGB_ETC2_Format:()=>Hc,RGB_PVRTC_2BPPV1_Format:()=>Fc,RGB_PVRTC_4BPPV1_Format:()=>Nc,RGB_S3TC_DXT1_Format:()=>Ea,RGFormat:()=>fp,RGIntegerFormat:()=>Pu,RawShaderMaterial:()=>or,Ray:()=>Pi,Raycaster:()=>su,Rec709Primaries:()=>Vr,RectAreaLight:()=>xl,RedFormat:()=>up,RedIntegerFormat:()=>Cu,ReinhardToneMapping:()=>Al,RenderTarget:()=>Da,RepeatWrapping:()=>Tt,ReplaceStencilOp:()=>f0,ReverseSubtractEquation:()=>Nd,RingGeometry:()=>tl,SIGNED_RED_GREEN_RGTC2_Format:()=>rh,SIGNED_RED_RGTC1_Format:()=>ih,SRGBColorSpace:()=>St,SRGBTransfer:()=>xt,Scene:()=>cs,ShaderChunk:()=>it,ShaderLib:()=>Un,ShaderMaterial:()=>gt,ShadowMaterial:()=>rl,Shape:()=>On,ShapeGeometry:()=>rr,ShapePath:()=>Su,ShapeUtils:()=>Wn,ShortType:()=>ap,Skeleton:()=>ka,SkeletonHelper:()=>uu,SkinnedMesh:()=>Ga,Source:()=>ri,Sphere:()=>Yt,SphereGeometry:()=>dn,Spherical:()=>ou,SphericalHarmonics3:()=>_l,SplineCurve:()=>co,SpotLight:()=>ml,SpotLightHelper:()=>hu,Sprite:()=>Ha,SpriteMaterial:()=>to,SrcAlphaFactor:()=>Ra,SrcAlphaSaturateFactor:()=>Wd,SrcColorFactor:()=>Od,StaticCopyUsage:()=>C0,StaticDrawUsage:()=>Xr,StaticReadUsage:()=>w0,StereoCamera:()=>Yh,StreamCopyUsage:()=>L0,StreamDrawUsage:()=>T0,StreamReadUsage:()=>R0,StringKeyframeTrack:()=>mi,SubtractEquation:()=>Ud,SubtractiveBlending:()=>Pc,TOUCH:()=>i0,TangentSpaceNormalMap:()=>Bi,TetrahedronGeometry:()=>nl,Texture:()=>Gt,TextureLoader:()=>zh,TorusGeometry:()=>Qt,TorusKnotGeometry:()=>il,Triangle:()=>oi,TriangleFanDrawMode:()=>vp,TriangleStripDrawMode:()=>_p,TrianglesDrawMode:()=>xp,TubeGeometry:()=>zn,TwoPassDoubleSide:()=>o0,UVMapping:()=>Pl,Uint16BufferAttribute:()=>Kr,Uint32BufferAttribute:()=>$r,Uint8BufferAttribute:()=>dh,Uint8ClampedBufferAttribute:()=>ph,Uniform:()=>eu,UniformsGroup:()=>tu,UniformsLib:()=>ke,UniformsUtils:()=>gi,UnsignedByteType:()=>ci,UnsignedInt248Type:()=>Ti,UnsignedIntType:()=>si,UnsignedShort4444Type:()=>Au,UnsignedShort5551Type:()=>Ru,UnsignedShortType:()=>Ll,VSMShadowMap:()=>kn,Vector2:()=>Ce,Vector3:()=>R,Vector4:()=>pt,VectorKeyframeTrack:()=>ps,VideoTexture:()=>Rh,WebGL1Renderer:()=>Ba,WebGL3DRenderTarget:()=>hh,WebGLArrayRenderTarget:()=>ch,WebGLCoordinateSystem:()=>Nn,WebGLCubeRenderTarget:()=>Na,WebGLMultipleRenderTargets:()=>uh,WebGLRenderTarget:()=>Ft,WebGLRenderer:()=>er,WebGLUtils:()=>zp,WebGPUCoordinateSystem:()=>Zs,WireframeGeometry:()=>sl,WrapAroundEnding:()=>Gr,ZeroCurvatureEnding:()=>es,ZeroFactor:()=>Fd,ZeroSlopeEnding:()=>ts,ZeroStencilOp:()=>u0,_SRGBAFormat:()=>La,createCanvasElement:()=>Lp,sRGBEncoding:()=>Ai});var Tl="160",n0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},i0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pd=0,Cc=1,Ld=2,s0=3,r0=0,bu=1,Id=2,kn=3,hi=0,Lt=1,Pt=2,o0=2,Fn=0,is=1,Xn=2,Pc=3,Lc=4,Dd=5,bi=100,Ud=101,Nd=102,Ic=103,Dc=104,Fd=200,Bd=201,Od=202,Hd=203,Ra=204,Ca=205,zd=206,Gd=207,kd=208,Vd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Jd=0,Kd=1,$d=2,Nr=3,Qd=4,jd=5,ep=6,tp=7,Mo=0,np=1,ip=2,li=0,wl=1,Al=2,Rl=3,hr=4,sp=5,Cl=6,Uc="attached",rp="detached",Pl=300,ui=301,Ri=302,Fr=303,Br=304,ur=306,Tt=1e3,sn=1001,Or=1002,Et=1003,Pa=1004,a0=1004,Cr=1005,l0=1005,Ut=1006,Tu=1007,c0=1007,Ci=1008,h0=1008,ci=1009,op=1010,ap=1011,Ll=1012,wu=1013,si=1014,yn=1015,un=1016,Au=1017,Ru=1018,Ti=1020,lp=1021,rn=1023,cp=1024,hp=1025,wi=1026,rs=1027,up=1028,Cu=1029,fp=1030,Pu=1031,Lu=1033,Ea=33776,Sa=33777,ba=33778,Ta=33779,Nc=35840,Fc=35841,Bc=35842,Oc=35843,Iu=36196,Hc=37492,zc=37496,Gc=37808,kc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Jc=37816,Kc=37817,$c=37818,Qc=37819,jc=37820,eh=37821,wa=36492,th=36494,nh=36495,dp=36283,ih=36284,sh=36285,rh=36286,pp=2200,mp=2201,gp=2202,Hr=2300,zr=2301,Aa=2302,es=2400,ts=2401,Gr=2402,Il=2500,Du=2501,xp=0,_p=1,vp=2,Uu=3e3,Ai=3001,yp=3200,Mp=3201,Bi=0,Ep=1,vn="",St="srgb",An="srgb-linear",Dl="display-p3",Eo="display-p3-linear",kr="linear",xt="srgb",Vr="rec709",Wr="p3",u0=0,$i=7680,f0=7681,d0=7682,p0=7683,m0=34055,g0=34056,x0=5386,_0=512,v0=513,y0=514,M0=515,E0=516,S0=517,b0=518,oh=519,Sp=512,bp=513,Tp=514,Nu=515,wp=516,Ap=517,Rp=518,Cp=519,Xr=35044,So=35048,T0=35040,w0=35045,A0=35049,R0=35041,C0=35046,P0=35050,L0=35042,I0="100",ah="300 es",La=1035,Nn=2e3,Zs=2001,Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,ss=Math.PI/180,Js=180/Math.PI;function Mn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Ct(r,e,t){return Math.max(e,Math.min(t,r))}function Fu(r,e){return(r%e+e)%e}function D0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function U0(r,e,t){return r!==e?(t-r)/(e-r):0}function Pr(r,e,t){return(1-t)*r+t*e}function N0(r,e,t,n){return Pr(r,e,1-Math.exp(-t*n))}function F0(r,e=1){return e-Math.abs(Fu(r,e*2)-e)}function B0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function O0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function H0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function z0(r,e){return r+Math.random()*(e-r)}function G0(r){return r*(.5-Math.random())}function k0(r){r!==void 0&&(ef=r);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function V0(r){return r*ss}function W0(r){return r*Js}function lh(r){return(r&r-1)===0&&r!==0}function X0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ia(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function q0(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Bu={DEG2RAD:ss,RAD2DEG:Js,generateUUID:Mn,clamp:Ct,euclideanModulo:Fu,mapLinear:D0,inverseLerp:U0,lerp:Pr,damp:N0,pingpong:F0,smoothstep:B0,smootherstep:O0,randInt:H0,randFloat:z0,randFloatSpread:G0,seededRandom:k0,degToRad:V0,radToDeg:W0,isPowerOfTwo:lh,ceilPowerOfTwo:X0,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:q0,normalize:st,denormalize:hn},Ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],_=i[4],E=i[7],P=i[2],A=i[5],w=i[8];return s[0]=o*x+a*v+l*P,s[3]=o*g+a*_+l*A,s[6]=o*p+a*E+l*w,s[1]=c*x+h*v+u*P,s[4]=c*g+h*_+u*A,s[7]=c*p+h*E+u*w,s[2]=f*x+d*v+m*P,s[5]=f*g+d*_+m*A,s[8]=f*p+d*E+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new rt;function Pp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var Y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ks(r,e){return new Y0[r](e)}function qr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Lp(){let r=qr("canvas");return r.style.display="block",r}var tf={};function Lr(r){r in tf||(tf[r]=!0,console.warn(r))}var nf=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sf=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Po={[An]:{transfer:kr,primaries:Vr,toReference:r=>r,fromReference:r=>r},[St]:{transfer:xt,primaries:Vr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Eo]:{transfer:kr,primaries:Wr,toReference:r=>r.applyMatrix3(sf),fromReference:r=>r.applyMatrix3(nf)},[Dl]:{transfer:xt,primaries:Wr,toReference:r=>r.convertSRGBToLinear().applyMatrix3(sf),fromReference:r=>r.applyMatrix3(nf).convertLinearToSRGB()}},Z0=new Set([An,Eo]),ft={enabled:!0,_workingColorSpace:An,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Z0.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=Po[e].toReference,i=Po[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Po[r].primaries},getTransfer:function(r){return r===vn?kr:Po[r].transfer}};function qs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zl(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ms,Yr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=qr("canvas")),Ms.width=e.width,Ms.height=e.height;let n=Ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=qs(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qs(t[n]/255)*255):t[n]=qs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J0=0,ri=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Mn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Jl(i[o].image)):s.push(Jl(i[o]))}else s=Jl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Jl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,Gt=class r extends Hn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=sn,i=sn,s=Ut,o=Ci,a=rn,l=ci,c=r.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Mn(),this.name="",this.source=new ri(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ai?St:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tt:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tt:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?Ai:Uu}set encoding(e){Lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ai?St:vn}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Pl;Gt.DEFAULT_ANISOTROPY=1;var pt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,E=(d+1)/2,P=(p+1)/2,A=(h+f)/4,w=(u+x)/4,V=(m+g)/4;return _>E&&_>P?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=A/n,s=w/n):E>P?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=A/i,s=V/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=w/s,i=V/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Hn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ai?St:vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ri(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ch=class extends Ft{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ks(null,e,t,n),this.texture.isRenderTargetTexture=!0}},Zr=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Et,this.minFilter=Et,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hh=class extends Ft{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Zr(null,e,t,n),this.texture.isRenderTargetTexture=!0}},uh=class extends Ft{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLMultipleRenderTargets=!0;let s=this.texture;this.texture=[];for(let o=0;o<n;o++)this.texture[o]=s.clone(),this.texture[o].isRenderTargetTexture=!0}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.texture.length;i<s;i++)this.texture[i].image.width=e,this.texture[i].image.height=t,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}copy(e){this.dispose(),this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.texture.length=0;for(let t=0,n=e.texture.length;t<n;t++)this.texture[t]=e.texture[t].clone(),this.texture[t].isRenderTargetTexture=!0;return this}},Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),A=Math.atan2(P,p*v);g=Math.sin(g*A)/P,a=Math.sin(a*A)/P}let E=a*v;if(l=l*g+f*E,c=c*g+d*E,h=h*g+m*E,u=u*g+x*E,g===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new R,rf=new Ht,Jt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(s,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Io.subVectors(this.max,xr),Es.subVectors(e.a,xr),Ss.subVectors(e.b,xr),bs.subVectors(e.c,xr),xi.subVectors(Ss,Es),_i.subVectors(bs,Ss),Gi.subVectors(Es,bs);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Gi.z,Gi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Gi.z,0,-Gi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Gi.y,Gi.x,0];return!$l(t,Es,Ss,bs,Io)||(t=[1,0,0,0,1,0,0,0,1],!$l(t,Es,Ss,bs,Io))?!1:(Do.crossVectors(xi,_i),t=[Do.x,Do.y,Do.z],$l(t,Es,Ss,bs,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new R,new R,new R,new R,new R,new R,new R,new R],Ln=new R,Lo=new Jt,Es=new R,Ss=new R,bs=new R,xi=new R,_i=new R,Gi=new R,xr=new R,Io=new R,Do=new R,ki=new R;function $l(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ki.fromArray(r,s);let a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $0=new Jt,_r=new R,Ql=new R,Yt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Ql)),this.expandByPoint(_r.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new R,jl=new R,Uo=new R,vi=new R,ec=new R,No=new R,tc=new R,Pi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jl.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(jl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=vi.dot(this.direction),l=-vi.dot(Uo),c=vi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jl).addScaledVector(Uo,f),d}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),i=Qn.dot(Qn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,i,s){ec.subVectors(t,e),No.subVectors(n,e),tc.crossVectors(ec,No);let o=this.direction.dot(tc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,e);let l=a*this.direction.dot(No.crossVectors(vi,No));if(l<0)return null;let c=a*this.direction.dot(ec.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(tc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,f,d,m,x,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,i,s,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q0,e,j0)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yi.crossVectors(n,xn),yi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yi.crossVectors(n,xn)),yi.normalize(),Fo.crossVectors(xn,yi),i[0]=yi.x,i[4]=Fo.x,i[8]=xn.x,i[1]=yi.y,i[5]=Fo.y,i[9]=xn.y,i[2]=yi.z,i[6]=Fo.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],E=n[11],P=n[15],A=i[0],w=i[4],V=i[8],M=i[12],b=i[1],D=i[5],U=i[9],J=i[13],F=i[2],j=i[6],ee=i[10],Se=i[14],Q=i[3],$=i[7],oe=i[11],de=i[15];return s[0]=o*A+a*b+l*F+c*Q,s[4]=o*w+a*D+l*j+c*$,s[8]=o*V+a*U+l*ee+c*oe,s[12]=o*M+a*J+l*Se+c*de,s[1]=h*A+u*b+f*F+d*Q,s[5]=h*w+u*D+f*j+d*$,s[9]=h*V+u*U+f*ee+d*oe,s[13]=h*M+u*J+f*Se+d*de,s[2]=m*A+x*b+g*F+p*Q,s[6]=m*w+x*D+g*j+p*$,s[10]=m*V+x*U+g*ee+p*oe,s[14]=m*M+x*J+g*Se+p*de,s[3]=v*A+_*b+E*F+P*Q,s[7]=v*w+_*D+E*j+P*$,s[11]=v*V+_*U+E*ee+P*oe,s[15]=v*M+_*J+E*Se+P*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,E=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,P=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,A=t*v+n*_+i*E+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=v*w,e[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*p-n*f*p)*w,e[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*p+n*l*p)*w,e[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*w,e[4]=_*w,e[5]=(h*g*s-m*f*s+m*i*d-t*g*d-h*i*p+t*f*p)*w,e[6]=(m*l*s-o*g*s-m*i*c+t*g*c+o*i*p-t*l*p)*w,e[7]=(o*f*s-h*l*s+h*i*c-t*f*c-o*i*d+t*l*d)*w,e[8]=E*w,e[9]=(m*u*s-h*x*s-m*n*d+t*x*d+h*n*p-t*u*p)*w,e[10]=(o*x*s-m*a*s+m*n*c-t*x*c-o*n*p+t*a*p)*w,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*w,e[12]=P*w,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*w,e[14]=(m*a*i-o*x*i-m*n*l+t*x*l+o*n*g-t*a*g)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,v=l*c,_=l*h,E=l*u,P=n.x,A=n.y,w=n.z;return i[0]=(1-(x+p))*P,i[1]=(d+E)*P,i[2]=(m-_)*P,i[3]=0,i[4]=(d-E)*A,i[5]=(1-(f+p))*A,i[6]=(g+v)*A,i[7]=0,i[8]=(m+_)*w,i[9]=(g-v)*w,i[10]=(1-(f+x))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],In.copy(this);let c=1/s,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,t.setFromRotationMatrix(In),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Nn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,m;if(a===Nn)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Zs)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Nn){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-s),f=(t+e)*c,d=(n+i)*h,m,x;if(a===Nn)m=(o+s)*u,x=-2*u;else if(a===Zs)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new R,In=new Ke,Q0=new R(0,0,0),j0=new R(1,1,1),yi=new R,Fo=new R,xn=new R,of=new Ke,af=new Ht,Jr=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jr.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,lf=new R,ws=new Ht,jn=new Ke,Bo=new R,vr=new R,tm=new R,nm=new Ht,cf=new R(1,0,0),hf=new R(0,1,0),uf=new R(0,0,1),im={type:"added"},sm={type:"removed"},et=class r extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new Jr,n=new Ht,i=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new rt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(vr,Bo,this.up):jn.lookAt(Bo,vr,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(jn),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(im)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};et.DEFAULT_UP=new R(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new R,ei=new R,nc=new R,ti=new R,As=new R,Rs=new R,ff=new R,ic=new R,sc=new R,rc=new R,Oo=!1,oi=class r{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Dn.subVectors(i,t),ei.subVectors(n,t),nc.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(ei),l=Dn.dot(nc),c=ei.dot(ei),h=ei.dot(nc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getUV(e,t,n,i,s,o,a,l){return Oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oo=!0),this.getInterpolation(e,t,n,i,s,o,a,l)}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),ei.subVectors(e,t),Dn.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Dn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oo=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;As.subVectors(i,n),Rs.subVectors(s,n),ic.subVectors(e,n);let l=As.dot(ic),c=Rs.dot(ic);if(l<=0&&c<=0)return t.copy(n);sc.subVectors(e,i);let h=As.dot(sc),u=Rs.dot(sc);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(As,o);rc.subVectors(e,s);let d=As.dot(rc),m=Rs.dot(rc);if(m>=0&&d<=m)return t.copy(s);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Rs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ff.subVectors(s,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(ff,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function oc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=Fu(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=oc(o,s,e+1/3),this.g=oc(o,s,e),this.b=oc(o,s,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=St){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=Ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Zl(e.r),this.g=Zl(e.g),this.b=Zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return ft.fromWorkingColorSpace(tn.copy(this),e),Math.round(Ct(tn.r*255,0,255))*65536+Math.round(Ct(tn.g*255,0,255))*256+Math.round(Ct(tn.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,s=tn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=St){ft.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Ho);let n=Pr(Mi.h,Ho.h,t),i=Pr(Mi.s,Ho.s,t),s=Pr(Mi.l,Ho.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new He;He.NAMES=Ip;var rm=0,Zt=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=is,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zt=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ii=om();function om(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function cn(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ct(r,-65504,65504),ii.floatView[0]=r;let e=ii.uint32View[0],t=e>>23&511;return ii.baseTable[t]+((e&8388607)>>ii.shiftTable[t])}function Rr(r){let e=r>>10;return ii.uint32View[0]=ii.mantissaTable[ii.offsetTable[e]+(r&1023)]+ii.exponentTable[e],ii.floatView[0]}var am={toHalfFloat:cn,fromHalfFloat:Rr},Ot=new R,zo=new Ce,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xr,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xr&&(e.usage=this.usage),e}},fh=class extends lt{constructor(e,t,n){super(new Int8Array(e),t,n)}},dh=class extends lt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},ph=class extends lt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},mh=class extends lt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Kr=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gh=class extends lt{constructor(e,t,n){super(new Int32Array(e),t,n)}},$r=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xh=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Rr(this.array[e*this.itemSize]);return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=cn(t),this}getY(e){let t=Rr(this.array[e*this.itemSize+1]);return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=cn(t),this}getZ(e){let t=Rr(this.array[e*this.itemSize+2]);return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=cn(t),this}getW(e){let t=Rr(this.array[e*this.itemSize+3]);return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=cn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=cn(t),this.array[e+1]=cn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=cn(t),this.array[e+1]=cn(n),this.array[e+2]=cn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=cn(t),this.array[e+1]=cn(n),this.array[e+2]=cn(i),this.array[e+3]=cn(s),this}},We=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_h=class extends lt{constructor(e,t,n){super(new Float64Array(e),t,n)}},lm=0,wn=new Ke,ac=new et,Cs=new R,_n=new Jt,yr=new Jt,qt=new R,Qe=class r extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?$r:Kr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new We(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(_n.min,yr.min),_n.expandByPoint(qt),qt.addVectors(_n.max,yr.max),_n.expandByPoint(qt)):(_n.expandByPoint(yr.min),_n.expandByPoint(yr.max))}_n.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(e,c),qt.add(Cs)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new R,h[b]=new R;let u=new R,f=new R,d=new R,m=new Ce,x=new Ce,g=new Ce,p=new R,v=new R;function _(b,D,U){u.fromArray(i,b*3),f.fromArray(i,D*3),d.fromArray(i,U*3),m.fromArray(o,b*2),x.fromArray(o,D*2),g.fromArray(o,U*2),f.sub(u),d.sub(u),x.sub(m),g.sub(m);let J=1/(x.x*g.y-g.x*x.y);isFinite(J)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(J),v.copy(d).multiplyScalar(x.x).addScaledVector(f,-g.x).multiplyScalar(J),c[b].add(p),c[D].add(p),c[U].add(p),h[b].add(v),h[D].add(v),h[U].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let b=0,D=E.length;b<D;++b){let U=E[b],J=U.start,F=U.count;for(let j=J,ee=J+F;j<ee;j+=3)_(n[j+0],n[j+1],n[j+2])}let P=new R,A=new R,w=new R,V=new R;function M(b){w.fromArray(s,b*3),V.copy(w);let D=c[b];P.copy(D),P.sub(w.multiplyScalar(w.dot(D))).normalize(),A.crossVectors(V,D);let J=A.dot(h[b])<0?-1:1;l[b*4]=P.x,l[b*4+1]=P.y,l[b*4+2]=P.z,l[b*4+3]=J}for(let b=0,D=E.length;b<D;++b){let U=E[b],J=U.start,F=U.count;for(let j=J,ee=J+F;j<ee;j+=3)M(n[j+0]),M(n[j+1]),M(n[j+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},df=new Ke,Vi=new Pi,Go=new Yt,pf=new R,Ps=new R,Ls=new R,Is=new R,lc=new R,ko=new R,Vo=new Ce,Wo=new Ce,Xo=new Ce,mf=new R,gf=new R,xf=new R,qo=new R,Yo=new R,Ze=class extends et{constructor(e=new Qe,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(lc.fromBufferAttribute(u,e),o?ko.addScaledVector(lc,h):ko.addScaledVector(lc.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),!(Go.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Go,pf)===null||Vi.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(df.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(df),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let E=v,P=_;E<P;E+=3){let A=a.getX(E),w=a.getX(E+1),V=a.getX(E+2);i=Zo(this,p,e,n,c,h,u,A,w,V),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),_=a.getX(g+1),E=a.getX(g+2);i=Zo(this,o,e,n,c,h,u,v,_,E),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let E=v,P=_;E<P;E+=3){let A=E,w=E+1,V=E+2;i=Zo(this,p,e,n,c,h,u,A,w,V),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,E=g+2;i=Zo(this,o,e,n,c,h,u,v,_,E),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function cm(r,e,t,n,i,s,o,a){let l;if(e.side===Lt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===hi,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:r}}function Zo(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ps),r.getVertexPosition(l,Ls),r.getVertexPosition(c,Is);let h=cm(r,e,t,n,Ps,Ls,Is,qo);if(h){i&&(Vo.fromBufferAttribute(i,a),Wo.fromBufferAttribute(i,l),Xo.fromBufferAttribute(i,c),h.uv=oi.getInterpolation(qo,Ps,Ls,Is,Vo,Wo,Xo,new Ce)),s&&(Vo.fromBufferAttribute(s,a),Wo.fromBufferAttribute(s,l),Xo.fromBufferAttribute(s,c),h.uv1=oi.getInterpolation(qo,Ps,Ls,Is,Vo,Wo,Xo,new Ce),h.uv2=h.uv1),o&&(mf.fromBufferAttribute(o,a),gf.fromBufferAttribute(o,l),xf.fromBufferAttribute(o,c),h.normal=oi.getInterpolation(qo,Ps,Ls,Is,mf,gf,xf,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};oi.getNormal(Ps,Ls,Is,u.normal),h.face=u}return h}var Ne=class r extends Qe{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function m(x,g,p,v,_,E,P,A,w,V,M){let b=E/w,D=P/V,U=E/2,J=P/2,F=A/2,j=w+1,ee=V+1,Se=0,Q=0,$=new R;for(let oe=0;oe<ee;oe++){let de=oe*D-J;for(let X=0;X<j;X++){let L=X*b-U;$[x]=L*v,$[g]=de*_,$[p]=F,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[p]=A>0?1:-1,h.push($.x,$.y,$.z),u.push(X/w),u.push(1-oe/V),Se+=1}}for(let oe=0;oe<V;oe++)for(let de=0;de<w;de++){let X=f+de+j*oe,L=f+de+j*(oe+1),z=f+(de+1)+j*(oe+1),N=f+(de+1)+j*oe;l.push(X,L,N),l.push(L,z,N),Q+=6}a.addGroup(d,Q,M),d+=Q,f+=Se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(r){let e={};for(let t=0;t<r.length;t++){let n=Qs(r[t]);for(let i in n)e[i]=n[i]}return e}function hm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Dp(r){return r.getRenderTarget()===null?r.outputColorSpace:ft.workingColorSpace}var gi={clone:Qs,merge:ln},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},js=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nt=class extends js{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ss*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=-90,Us=1,Ua=class extends et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(Ds,Us,e,t);i.layers=this.layers,this.add(i);let s=new Nt(Ds,Us,e,t);s.layers=this.layers,this.add(s);let o=new Nt(Ds,Us,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Ds,Us,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Ds,Us,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Ds,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},os=class extends Gt{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ui,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ai?St:vn),this.texture=new os(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ne(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Fn});s.uniforms.tEquirect.value=t;let o=new Ze(i,s),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Ut),new Ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},cc=new R,dm=new R,pm=new rt,Vn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cc.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pm.getNormalMatrix(e),i=this.coplanarPoint(cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Yt,Jo=new R,as=class{constructor(e=new Vn,t=new Vn,n=new Vn,i=new Vn,s=new Vn,o=new Vn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],v=i[13],_=i[14],E=i[15];if(n[0].setComponents(l-s,f-c,g-d,E-p).normalize(),n[1].setComponents(l+s,f+c,g+d,E+p).normalize(),n[2].setComponents(l+o,f+h,g+m,E+v).normalize(),n[3].setComponents(l-o,f-h,g-m,E-v).normalize(),n[4].setComponents(l-a,f-u,g-x,E-_).normalize(),t===Nn)n[5].setComponents(l+a,f+u,g+x,E+_).normalize();else if(t===Zs)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Jo.x=i.normal.x>0?e.max.x:e.min.x,Jo.y=i.normal.y>0?e.max.y:e.min.y,Jo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Up(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function mm(r,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=u.byteLength,m=r.createBuffer();r.bindBuffer(h,m),r.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=r.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=r.SHORT;else if(u instanceof Uint32Array)x=r.UNSIGNED_INT;else if(u instanceof Int32Array)x=r.INT;else if(u instanceof Int8Array)x=r.BYTE;else if(u instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function s(c,h,u){let f=h.array,d=h._updateRange,m=h.updateRanges;if(r.bindBuffer(u,c),d.count===-1&&m.length===0&&r.bufferSubData(u,0,f),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];t?r.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):r.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):r.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var ut=class r extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<c;_++){let E=_*u-s;m.push(E,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,E=v+c*(p+1),P=v+1+c*(p+1),A=v+1+c*p;d.push(_,E,A),d.push(E,P,A)}this.setIndex(d),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`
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
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,sg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pg=`#ifdef USE_MORPHNORMALS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ex=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Cx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,Ox=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:_m,alphamap_pars_fragment:vm,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:Em,aomap_pars_fragment:Sm,batching_pars_vertex:bm,batching_vertex:Tm,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Bm,color_vertex:Om,common:Hm,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:km,displacementmap_vertex:Vm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:$m,envmap_physical_pars_fragment:cg,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:fg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:xg,lights_fragment_end:_g,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Eg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:Tg,map_particle_pars_fragment:wg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Lg,morphtarget_vertex:Ig,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:kg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Qg,shadowmap_vertex:jg,shadowmask_pars_fragment:ex,skinbase_vertex:tx,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:_x,cube_vert:vx,cube_frag:yx,depth_vert:Mx,depth_frag:Ex,distanceRGBA_vert:Sx,distanceRGBA_frag:bx,equirect_vert:Tx,equirect_frag:wx,linedashed_vert:Ax,linedashed_frag:Rx,meshbasic_vert:Cx,meshbasic_frag:Px,meshlambert_vert:Lx,meshlambert_frag:Ix,meshmatcap_vert:Dx,meshmatcap_frag:Ux,meshnormal_vert:Nx,meshnormal_frag:Fx,meshphong_vert:Bx,meshphong_frag:Ox,meshphysical_vert:Hx,meshphysical_frag:zx,meshtoon_vert:Gx,meshtoon_frag:kx,points_vert:Vx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},ke={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Un={basic:{uniforms:ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ln([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ln([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ln([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new He(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ln([ke.points,ke.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ln([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ln([ke.common,ke.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ln([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ln([ke.sprite,ke.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:ln([ke.common,ke.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:ln([ke.lights,ke.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Un.physical={uniforms:ln([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Ko={r:0,b:0,g:0};function Jx(r,e,t,n,i,s,o){let a=new He(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(g,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ur)?(h===void 0&&(h=new Ze(new Ne(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Qs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ft.getTransfer(_.colorSpace)!==xt,(u!==_||f!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ze(new ut(2,2),new gt({name:"BackgroundMaterial",uniforms:Qs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ft.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,p){g.getRGB(Ko,Dp(r)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(g,p=1){a.set(g),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(a,l)},render:m}}function Kx(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=g(null),c=l,h=!1;function u(F,j,ee,Se,Q){let $=!1;if(o){let oe=x(Se,ee,j);c!==oe&&(c=oe,d(c.object)),$=p(F,Se,ee,Q),$&&v(F,Se,ee,Q)}else{let oe=j.wireframe===!0;(c.geometry!==Se.id||c.program!==ee.id||c.wireframe!==oe)&&(c.geometry=Se.id,c.program=ee.id,c.wireframe=oe,$=!0)}Q!==null&&t.update(Q,r.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,V(F,j,ee,Se),Q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function f(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function d(F){return n.isWebGL2?r.bindVertexArray(F):s.bindVertexArrayOES(F)}function m(F){return n.isWebGL2?r.deleteVertexArray(F):s.deleteVertexArrayOES(F)}function x(F,j,ee){let Se=ee.wireframe===!0,Q=a[F.id];Q===void 0&&(Q={},a[F.id]=Q);let $=Q[j.id];$===void 0&&($={},Q[j.id]=$);let oe=$[Se];return oe===void 0&&(oe=g(f()),$[Se]=oe),oe}function g(F){let j=[],ee=[],Se=[];for(let Q=0;Q<i;Q++)j[Q]=0,ee[Q]=0,Se[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ee,attributeDivisors:Se,object:F,attributes:{},index:null}}function p(F,j,ee,Se){let Q=c.attributes,$=j.attributes,oe=0,de=ee.getAttributes();for(let X in de)if(de[X].location>=0){let z=Q[X],N=$[X];if(N===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(N=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(N=F.instanceColor)),z===void 0||z.attribute!==N||N&&z.data!==N.data)return!0;oe++}return c.attributesNum!==oe||c.index!==Se}function v(F,j,ee,Se){let Q={},$=j.attributes,oe=0,de=ee.getAttributes();for(let X in de)if(de[X].location>=0){let z=$[X];z===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(z=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(z=F.instanceColor));let N={};N.attribute=z,z&&z.data&&(N.data=z.data),Q[X]=N,oe++}c.attributes=Q,c.attributesNum=oe,c.index=Se}function _(){let F=c.newAttributes;for(let j=0,ee=F.length;j<ee;j++)F[j]=0}function E(F){P(F,0)}function P(F,j){let ee=c.newAttributes,Se=c.enabledAttributes,Q=c.attributeDivisors;ee[F]=1,Se[F]===0&&(r.enableVertexAttribArray(F),Se[F]=1),Q[F]!==j&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,j),Q[F]=j)}function A(){let F=c.newAttributes,j=c.enabledAttributes;for(let ee=0,Se=j.length;ee<Se;ee++)j[ee]!==F[ee]&&(r.disableVertexAttribArray(ee),j[ee]=0)}function w(F,j,ee,Se,Q,$,oe){oe===!0?r.vertexAttribIPointer(F,j,ee,Q,$):r.vertexAttribPointer(F,j,ee,Se,Q,$)}function V(F,j,ee,Se){if(n.isWebGL2===!1&&(F.isInstancedMesh||Se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let Q=Se.attributes,$=ee.getAttributes(),oe=j.defaultAttributeValues;for(let de in $){let X=$[de];if(X.location>=0){let L=Q[de];if(L===void 0&&(de==="instanceMatrix"&&F.instanceMatrix&&(L=F.instanceMatrix),de==="instanceColor"&&F.instanceColor&&(L=F.instanceColor)),L!==void 0){let z=L.normalized,N=L.itemSize,Y=t.get(L);if(Y===void 0)continue;let Z=Y.buffer,ie=Y.type,ne=Y.bytesPerElement,ae=n.isWebGL2===!0&&(ie===r.INT||ie===r.UNSIGNED_INT||L.gpuType===wu);if(L.isInterleavedBufferAttribute){let O=L.data,T=O.stride,W=L.offset;if(O.isInstancedInterleavedBuffer){for(let K=0;K<X.locationSize;K++)P(X.location+K,O.meshPerAttribute);F.isInstancedMesh!==!0&&Se._maxInstanceCount===void 0&&(Se._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let K=0;K<X.locationSize;K++)E(X.location+K);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let K=0;K<X.locationSize;K++)w(X.location+K,N/X.locationSize,ie,z,T*ne,(W+N/X.locationSize*K)*ne,ae)}else{if(L.isInstancedBufferAttribute){for(let O=0;O<X.locationSize;O++)P(X.location+O,L.meshPerAttribute);F.isInstancedMesh!==!0&&Se._maxInstanceCount===void 0&&(Se._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let O=0;O<X.locationSize;O++)E(X.location+O);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let O=0;O<X.locationSize;O++)w(X.location+O,N/X.locationSize,ie,z,N*ne,N/X.locationSize*O*ne,ae)}}else if(oe!==void 0){let z=oe[de];if(z!==void 0)switch(z.length){case 2:r.vertexAttrib2fv(X.location,z);break;case 3:r.vertexAttrib3fv(X.location,z);break;case 4:r.vertexAttrib4fv(X.location,z);break;default:r.vertexAttrib1fv(X.location,z)}}}}A()}function M(){U();for(let F in a){let j=a[F];for(let ee in j){let Se=j[ee];for(let Q in Se)m(Se[Q].object),delete Se[Q];delete j[ee]}delete a[F]}}function b(F){if(a[F.id]===void 0)return;let j=a[F.id];for(let ee in j){let Se=j[ee];for(let Q in Se)m(Se[Q].object),delete Se[Q];delete j[ee]}delete a[F.id]}function D(F){for(let j in a){let ee=a[j];if(ee[F.id]===void 0)continue;let Se=ee[F.id];for(let Q in Se)m(Se[Q].object),delete Se[Q];delete ee[F.id]}}function U(){J(),h=!0,c!==l&&(c=l,d(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:U,resetDefaultState:J,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:E,disableUnusedAttributes:A}}function $x(r,e,t,n){let i=n.isWebGL2,s;function o(h){s=h}function a(h,u){r.drawArrays(s,h,u),t.update(u,s,1)}function l(h,u,f){if(f===0)return;let d,m;if(i)d=r,m="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](s,h,u,f),t.update(u,s,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{d.multiDrawArraysWEBGL(s,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Qx(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),p=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,E=o||e.has("OES_texture_float"),P=_&&E,A=o?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:A}}function jx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Vn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,_=v*4,E=p.clippingState||null;l.value=E,E=h(m,f,_,d);for(let P=0;P!==_;++P)E[P]=t[P];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,E=d;_!==x;++_,E+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,E),g[E+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function e_(r){let e=new WeakMap;function t(o,a){return a===Fr?o.mapping=ui:a===Br&&(o.mapping=Ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fr||a===Br)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Na(l.height/2);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Li=class extends js{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vs=4,_f=[.125,.215,.35,.446,.526,.582],ji=20,hc=new Li,vf=new He,uc=null,fc=0,dc=0,Qi=(1+Math.sqrt(5))/2,Ns=1/Qi,yf=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Qi,Ns),new R(0,Qi,-Ns),new R(Ns,0,Qi),new R(-Ns,0,Qi),new R(Qi,Ns,0),new R(-Qi,Ns,0)],ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,fc,dc),e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ui||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:un,format:rn,colorSpace:An,depthBuffer:!1},i=Mf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t_(s)),this._blurMaterial=n_(s,e,t)}return i}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,n,i){let a=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(vf),h.toneMapping=li,h.autoClear=!1;let d=new zt({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),m=new Ze(new Ne,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(vf),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;$o(i,v*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ui||e.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ef());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;$o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=yf[(i-1)%yf.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ji-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):ji;g>ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let p=[],v=0;for(let w=0;w<ji;++w){let V=w/x,M=Math.exp(-V*V/2);p.push(M),w===0?v+=M:w<g&&(v+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let E=this._sizeLods[i],P=3*E*(i>_-Vs?i-_+Vs:0),A=4*(this._cubeSize-E);$o(t,P,A,3*E,2*E),l.setRenderTarget(t),l.render(u,hc)}};function t_(r){let e=[],t=[],n=[],i=r,s=r-Vs+1+_f.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Vs?l=_f[o-r+Vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),_=new Float32Array(g*m*d),E=new Float32Array(p*m*d);for(let A=0;A<d;A++){let w=A%3*2/3-1,V=A>2?0:-1,M=[w,V,0,w+2/3,V,0,w+2/3,V+1,0,w,V,0,w+2/3,V+1,0,w,V+1,0];v.set(M,x*m*A),_.set(f,g*m*A);let b=[A,A,A,A,A,A];E.set(b,p*m*A)}let P=new Qe;P.setAttribute("position",new lt(v,x)),P.setAttribute("uv",new lt(_,g)),P.setAttribute("faceIndex",new lt(E,p)),e.push(P),i>Vs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mf(r,e,t){let n=new Ft(r,e,t);return n.texture.mapping=ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function n_(r,e,t){let n=new Float32Array(ji),i=new R(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ef(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Sf(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function i_(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fr||l===Br,h=l===ui||l===Ri;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new ls(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new ls(r));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function s_(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function r_(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],r.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,E=v.length;_<E;_+=3){let P=v[_+0],A=v[_+1],w=v[_+2];f.push(P,A,A,w,w,P)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,E=v.length/3-1;_<E;_+=3){let P=_+0,A=_+1,w=_+2;f.push(P,A,A,w,w,P)}}else return;let g=new(Pp(f)?$r:Kr)(f,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function o_(r,e,t,n){let i=n.isWebGL2,s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,m){r.drawElements(s,m,a,d*l),t.update(m,s,1)}function u(d,m,x){if(x===0)return;let g,p;if(i)g=r,p="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](s,m,a,d*l,x),t.update(m,s,x)}function f(d,m,x){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(d[p]/l,m[p]);else{g.multiDrawElementsWEBGL(s,m,0,a,d,0,x);let p=0;for(let v=0;v<x;v++)p+=m[v];t.update(p,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function a_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function l_(r,e){return r[0]-e[0]}function c_(r,e){return Math.abs(e[1])-Math.abs(r[1])}function h_(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,o=new pt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0,x=s.get(h);if(x===void 0||x.count!==m){let F=function(){U.dispose(),s.delete(h),h.removeEventListener("dispose",F)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],V=0;v===!0&&(V=1),_===!0&&(V=2),E===!0&&(V=3);let M=h.attributes.position.count*V,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*b*4*m),U=new Ks(D,M,b,m);U.type=yn,U.needsUpdate=!0;let J=V*4;for(let j=0;j<m;j++){let ee=P[j],Se=A[j],Q=w[j],$=M*b*4*j;for(let oe=0;oe<ee.count;oe++){let de=oe*J;v===!0&&(o.fromBufferAttribute(ee,oe),D[$+de+0]=o.x,D[$+de+1]=o.y,D[$+de+2]=o.z,D[$+de+3]=0),_===!0&&(o.fromBufferAttribute(Se,oe),D[$+de+4]=o.x,D[$+de+5]=o.y,D[$+de+6]=o.z,D[$+de+7]=0),E===!0&&(o.fromBufferAttribute(Q,oe),D[$+de+8]=o.x,D[$+de+9]=o.y,D[$+de+10]=o.z,D[$+de+11]=Q.itemSize===4?o.w:1)}}x={count:m,texture:U,size:new Ce(M,b)},s.set(h,x),h.addEventListener("dispose",F)}let g=0;for(let v=0;v<f.length;v++)g+=f[v];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(r,"morphTargetBaseInfluence",p),u.getUniforms().setValue(r,"morphTargetInfluences",f),u.getUniforms().setValue(r,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let _=0;_<d;_++)m[_]=[_,0];n[h.id]=m}for(let _=0;_<d;_++){let E=m[_];E[0]=_,E[1]=f[_]}m.sort(c_);for(let _=0;_<8;_++)_<d&&m[_][1]?(a[_][0]=m[_][0],a[_][1]=m[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(l_);let x=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let E=a[_],P=E[0],A=E[1];P!==Number.MAX_SAFE_INTEGER&&A?(x&&h.getAttribute("morphTarget"+_)!==x[P]&&h.setAttribute("morphTarget"+_,x[P]),g&&h.getAttribute("morphNormal"+_)!==g[P]&&h.setAttribute("morphNormal"+_,g[P]),i[_]=A,p+=A):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(r,"morphTargetBaseInfluence",v),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function u_(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Qr=class extends Gt{constructor(e,t,n,i,s,o,a,l,c,h){if(h=h!==void 0?h:wi,h!==wi&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=si),n===void 0&&h===rs&&(n=Ti),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Et,this.minFilter=l!==void 0?l:Et,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Np=new Gt,Fp=new Qr(1,1);Fp.compareFunction=Nu;var Bp=new Ks,Op=new Zr,Hp=new os,bf=[],Tf=[],wf=new Float32Array(16),Af=new Float32Array(9),Rf=new Float32Array(4);function fr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=bf[i];if(s===void 0&&(s=new Float32Array(i),bf[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function kt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Vt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ul(r,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function f_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function d_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2fv(this.addr,e),Vt(t,e)}}function p_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;r.uniform3fv(this.addr,e),Vt(t,e)}}function m_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4fv(this.addr,e),Vt(t,e)}}function g_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Rf.set(n),r.uniformMatrix2fv(this.addr,!1,Rf),Vt(t,n)}}function x_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;Af.set(n),r.uniformMatrix3fv(this.addr,!1,Af),Vt(t,n)}}function __(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(kt(t,n))return;wf.set(n),r.uniformMatrix4fv(this.addr,!1,wf),Vt(t,n)}}function v_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function y_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2iv(this.addr,e),Vt(t,e)}}function M_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3iv(this.addr,e),Vt(t,e)}}function E_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4iv(this.addr,e),Vt(t,e)}}function S_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function b_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2uiv(this.addr,e),Vt(t,e)}}function T_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3uiv(this.addr,e),Vt(t,e)}}function w_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4uiv(this.addr,e),Vt(t,e)}}function A_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Fp:Np;t.setTexture2D(e||s,i)}function R_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Op,i)}function C_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Hp,i)}function P_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bp,i)}function L_(r){switch(r){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return E_;case 5125:return S_;case 36294:return b_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function I_(r,e){r.uniform1fv(this.addr,e)}function D_(r,e){let t=fr(e,this.size,2);r.uniform2fv(this.addr,t)}function U_(r,e){let t=fr(e,this.size,3);r.uniform3fv(this.addr,t)}function N_(r,e){let t=fr(e,this.size,4);r.uniform4fv(this.addr,t)}function F_(r,e){let t=fr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function B_(r,e){let t=fr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function O_(r,e){let t=fr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function H_(r,e){r.uniform1iv(this.addr,e)}function z_(r,e){r.uniform2iv(this.addr,e)}function G_(r,e){r.uniform3iv(this.addr,e)}function k_(r,e){r.uniform4iv(this.addr,e)}function V_(r,e){r.uniform1uiv(this.addr,e)}function W_(r,e){r.uniform2uiv(this.addr,e)}function X_(r,e){r.uniform3uiv(this.addr,e)}function q_(r,e){r.uniform4uiv(this.addr,e)}function Y_(r,e,t){let n=this.cache,i=e.length,s=Ul(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Np,s[o])}function Z_(r,e,t){let n=this.cache,i=e.length,s=Ul(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Op,s[o])}function J_(r,e,t){let n=this.cache,i=e.length,s=Ul(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Hp,s[o])}function K_(r,e,t){let n=this.cache,i=e.length,s=Ul(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bp,s[o])}function $_(r){switch(r){case 5126:return I_;case 35664:return D_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return B_;case 35676:return O_;case 5124:case 35670:return H_;case 35667:case 35671:return z_;case 35668:case 35672:return G_;case 35669:case 35673:return k_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L_(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$_(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Cf(r,e){r.seq.push(e),r.map[e.id]=e}function Q_(r,e,t){let n=r.name,i=n.length;for(pc.lastIndex=0;;){let s=pc.exec(n),o=pc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Cf(t,c===void 0?new vh(a,r,e):new yh(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Mh(a),Cf(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Q_(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Pf(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var j_=37297,ev=0;function tv(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function nv(r){let e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(r),n;switch(e===t?n="":e===Wr&&t===Vr?n="LinearDisplayP3ToLinearSRGB":e===Vr&&t===Wr&&(n="LinearSRGBToLinearDisplayP3"),r){case An:case Eo:return[n,"LinearTransferOETF"];case St:case Dl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Lf(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+tv(r.getShaderSource(e),o)}else return i}function iv(r,e){let t=nv(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function sv(r,e){let t;switch(e){case wl:t="Linear";break;case Al:t="Reinhard";break;case Rl:t="OptimizedCineon";break;case hr:t="ACESFilmic";break;case Cl:t="AgX";break;case sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function rv(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ws).join(`
`)}function ov(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ws).join(`
`)}function av(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ws(r){return r!==""}function If(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Df(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(r){return r.replace(cv,uv)}var hv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function uv(r,e){let t=it[e];if(t===void 0){let n=hv.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(r){return r.replace(fv,dv)}function dv(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Nf(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pv(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bu?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function mv(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ui:case Ri:e="ENVMAP_TYPE_CUBE";break;case ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gv(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ri:e="ENVMAP_MODE_REFRACTION";break}return e}function xv(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Mo:e="ENVMAP_BLENDING_MULTIPLY";break;case np:e="ENVMAP_BLENDING_MIX";break;case ip:e="ENVMAP_BLENDING_ADD";break}return e}function _v(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function vv(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=pv(t),c=mv(t),h=gv(t),u=xv(t),f=_v(t),d=t.isWebGL2?"":rv(t),m=ov(t),x=av(s),g=i.createProgram(),p,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ws).join(`
`),p.length>0&&(p+=`
`),v=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ws).join(`
`),v.length>0&&(v+=`
`)):(p=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),v=[d,Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?it.tonemapping_pars_fragment:"",t.toneMapping!==li?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Eh(o),o=If(o,t),o=Df(o,t),a=Eh(a),a=If(a,t),a=Df(a,t),o=Uf(o),a=Uf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+p+o,P=_+v+a,A=Pf(i,i.VERTEX_SHADER,E),w=Pf(i,i.FRAGMENT_SHADER,P);i.attachShader(g,A),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function V(U){if(r.debug.checkShaderErrors){let J=i.getProgramInfoLog(g).trim(),F=i.getShaderInfoLog(A).trim(),j=i.getShaderInfoLog(w).trim(),ee=!0,Se=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(ee=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,A,w);else{let Q=Lf(i,A,"vertex"),$=Lf(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+Q+`
`+$)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(F===""||j==="")&&(Se=!1);Se&&(U.diagnostics={runnable:ee,programLog:J,vertexShader:{log:F,prefix:p},fragmentShader:{log:j,prefix:v}})}i.deleteShader(A),i.deleteShader(w),M=new Ys(i,g),b=lv(i,g)}let M;this.getUniforms=function(){return M===void 0&&V(this),M};let b;this.getAttributes=function(){return b===void 0&&V(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,j_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}var yv=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Mv(r,e,t,n,i,s,o){let a=new $s,l=new Sh,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function g(M,b,D,U,J){let F=U.fog,j=J.geometry,ee=M.isMeshStandardMaterial?U.environment:null,Se=(M.isMeshStandardMaterial?t:e).get(M.envMap||ee),Q=Se&&Se.mapping===ur?Se.image.height:null,$=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let oe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=oe!==void 0?oe.length:0,X=0;j.morphAttributes.position!==void 0&&(X=1),j.morphAttributes.normal!==void 0&&(X=2),j.morphAttributes.color!==void 0&&(X=3);let L,z,N,Y;if($){let me=Un[$];L=me.vertexShader,z=me.fragmentShader}else L=M.vertexShader,z=M.fragmentShader,l.update(M),N=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let Z=r.getRenderTarget(),ie=J.isInstancedMesh===!0,ne=J.isBatchedMesh===!0,ae=!!M.map,O=!!M.matcap,T=!!Se,W=!!M.aoMap,K=!!M.lightMap,te=!!M.bumpMap,B=!!M.normalMap,le=!!M.displacementMap,ce=!!M.emissiveMap,S=!!M.metalnessMap,y=!!M.roughnessMap,G=M.anisotropy>0,pe=M.clearcoat>0,Te=M.iridescence>0,Ae=M.sheen>0,be=M.transmission>0,Pe=G&&!!M.anisotropyMap,Ue=pe&&!!M.clearcoatMap,Ge=pe&&!!M.clearcoatNormalMap,q=pe&&!!M.clearcoatRoughnessMap,k=Te&&!!M.iridescenceMap,re=Te&&!!M.iridescenceThicknessMap,se=Ae&&!!M.sheenColorMap,ye=Ae&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,Re=!!M.specularColorMap,ze=!!M.specularIntensityMap,_e=be&&!!M.transmissionMap,Oe=be&&!!M.thicknessMap,Be=!!M.gradientMap,Ie=!!M.alphaMap,H=M.alphaTest>0,De=!!M.alphaHash,Fe=!!M.extensions,Xe=!!j.attributes.uv1,I=!!j.attributes.uv2,he=!!j.attributes.uv3,ue=li;return M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ue=r.toneMapping),{isWebGL2:h,shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:L,fragmentShader:z,defines:M.defines,customVertexShaderID:N,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ne,instancing:ie,instancingColor:ie&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:An,map:ae,matcap:O,envMap:T,envMapMode:T&&Se.mapping,envMapCubeUVHeight:Q,aoMap:W,lightMap:K,bumpMap:te,normalMap:B,displacementMap:f&&le,emissiveMap:ce,normalMapObjectSpace:B&&M.normalMapType===Ep,normalMapTangentSpace:B&&M.normalMapType===Bi,metalnessMap:S,roughnessMap:y,anisotropy:G,anisotropyMap:Pe,clearcoat:pe,clearcoatMap:Ue,clearcoatNormalMap:Ge,clearcoatRoughnessMap:q,iridescence:Te,iridescenceMap:k,iridescenceThicknessMap:re,sheen:Ae,sheenColorMap:se,sheenRoughnessMap:ye,specularMap:Ee,specularColorMap:Re,specularIntensityMap:ze,transmission:be,transmissionMap:_e,thicknessMap:Oe,gradientMap:Be,opaque:M.transparent===!1&&M.blending===is,alphaMap:Ie,alphaTest:H,alphaHash:De,combine:M.combine,mapUv:ae&&x(M.map.channel),aoMapUv:W&&x(M.aoMap.channel),lightMapUv:K&&x(M.lightMap.channel),bumpMapUv:te&&x(M.bumpMap.channel),normalMapUv:B&&x(M.normalMap.channel),displacementMapUv:le&&x(M.displacementMap.channel),emissiveMapUv:ce&&x(M.emissiveMap.channel),metalnessMapUv:S&&x(M.metalnessMap.channel),roughnessMapUv:y&&x(M.roughnessMap.channel),anisotropyMapUv:Pe&&x(M.anisotropyMap.channel),clearcoatMapUv:Ue&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(M.sheenRoughnessMap.channel),specularMapUv:Ee&&x(M.specularMap.channel),specularColorMapUv:Re&&x(M.specularColorMap.channel),specularIntensityMapUv:ze&&x(M.specularIntensityMap.channel),transmissionMapUv:_e&&x(M.transmissionMap.channel),thicknessMapUv:Oe&&x(M.thicknessMap.channel),alphaMapUv:Ie&&x(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(B||G),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,vertexUv1s:Xe,vertexUv2s:I,vertexUv3s:he,pointsUvs:J.isPoints===!0&&!!j.attributes.uv&&(ae||Ie),fog:!!F,useFog:M.fog===!0,fogExp2:F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:X,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:ue,useLegacyLights:r._useLegacyLights,decodeVideoTexture:ae&&M.map.isVideoTexture===!0&&ft.getTransfer(M.map.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===Lt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Fe&&M.extensions.derivatives===!0,extensionFragDepth:Fe&&M.extensions.fragDepth===!0,extensionDrawBuffers:Fe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Fe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(b,M),_(b,M),b.push(r.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function E(M){let b=m[M.type],D;if(b){let U=Un[b];D=gi.clone(U.uniforms)}else D=M.uniforms;return D}function P(M,b){let D;for(let U=0,J=c.length;U<J;U++){let F=c[U];if(F.cacheKey===b){D=F,++D.usedTimes;break}}return D===void 0&&(D=new vv(r,b,M,s),c.push(D)),D}function A(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function V(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:P,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:V}}function Ev(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Sv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ff(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Bf(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Sv),n.length>1&&n.sort(f||Ff),i.length>1&&i.sort(f||Ff)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function bv(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Bf,r.set(n,[o])):i>=s.length?(o=new Bf,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Tv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new He};break;case"SpotLight":t={position:new R,direction:new R,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function wv(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Av=0;function Rv(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Cv(r,e){let t=new Tv,n=wv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new R);let s=new R,o=new Ke,a=new Ke;function l(h,u){let f=0,d=0,m=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let x=0,g=0,p=0,v=0,_=0,E=0,P=0,A=0,w=0,V=0,M=0;h.sort(Rv);let b=u===!0?Math.PI:1;for(let U=0,J=h.length;U<J;U++){let F=h[U],j=F.color,ee=F.intensity,Se=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)f+=j.r*ee*b,d+=j.g*ee*b,m+=j.b*ee*b;else if(F.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(F.sh.coefficients[$],ee);M++}else if(F.isDirectionalLight){let $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity*b),F.castShadow){let oe=F.shadow,de=n.get(F);de.shadowBias=oe.bias,de.shadowNormalBias=oe.normalBias,de.shadowRadius=oe.radius,de.shadowMapSize=oe.mapSize,i.directionalShadow[x]=de,i.directionalShadowMap[x]=Q,i.directionalShadowMatrix[x]=F.shadow.matrix,E++}i.directional[x]=$,x++}else if(F.isSpotLight){let $=t.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(j).multiplyScalar(ee*b),$.distance=Se,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,i.spot[p]=$;let oe=F.shadow;if(F.map&&(i.spotLightMap[w]=F.map,w++,oe.updateMatrices(F),F.castShadow&&V++),i.spotLightMatrix[p]=oe.matrix,F.castShadow){let de=n.get(F);de.shadowBias=oe.bias,de.shadowNormalBias=oe.normalBias,de.shadowRadius=oe.radius,de.shadowMapSize=oe.mapSize,i.spotShadow[p]=de,i.spotShadowMap[p]=Q,A++}p++}else if(F.isRectAreaLight){let $=t.get(F);$.color.copy(j).multiplyScalar(ee),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=$,v++}else if(F.isPointLight){let $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity*b),$.distance=F.distance,$.decay=F.decay,F.castShadow){let oe=F.shadow,de=n.get(F);de.shadowBias=oe.bias,de.shadowNormalBias=oe.normalBias,de.shadowRadius=oe.radius,de.shadowMapSize=oe.mapSize,de.shadowCameraNear=oe.camera.near,de.shadowCameraFar=oe.camera.far,i.pointShadow[g]=de,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=F.shadow.matrix,P++}i.point[g]=$,g++}else if(F.isHemisphereLight){let $=t.get(F);$.skyColor.copy(F.color).multiplyScalar(ee*b),$.groundColor.copy(F.groundColor).multiplyScalar(ee*b),i.hemi[_]=$,_++}}v>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=m;let D=i.hash;(D.directionalLength!==x||D.pointLength!==g||D.spotLength!==p||D.rectAreaLength!==v||D.hemiLength!==_||D.numDirectionalShadows!==E||D.numPointShadows!==P||D.numSpotShadows!==A||D.numSpotMaps!==w||D.numLightProbes!==M)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=v,i.point.length=g,i.hemi.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=A+w-V,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=V,i.numLightProbes=M,D.directionalLength=x,D.pointLength=g,D.spotLength=p,D.rectAreaLength=v,D.hemiLength=_,D.numDirectionalShadows=E,D.numPointShadows=P,D.numSpotShadows=A,D.numSpotMaps=w,D.numLightProbes=M,i.version=Av++)}function c(h,u){let f=0,d=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let E=h[v];if(E.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),f++}else if(E.isSpotLight){let P=i.spot[m];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let P=i.rectArea[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),a.identity(),o.copy(E.matrixWorld),o.premultiply(p),a.extractRotation(o),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let P=i.point[d];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:i}}function Of(r,e){let t=new Cv(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Pv(r,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new Of(r,e),t.set(s,[l])):o>=a.length?(l=new Of(r,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var jr=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Dv(r,e,t){let n=new as,i=new Ce,s=new Ce,o=new pt,a=new jr({depthPacking:Mp}),l=new eo,c={},h=t.maxTextureSize,u={[hi]:Lt,[Lt]:hi,[Pt]:Pt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Lv,fragmentShader:Iv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let p=this.type;this.render=function(A,w,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=r.getRenderTarget(),b=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Fn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let J=p!==kn&&this.type===kn,F=p===kn&&this.type!==kn;for(let j=0,ee=A.length;j<ee;j++){let Se=A[j],Q=Se.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",Se,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let $=Q.getFrameExtents();if(i.multiply($),s.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/$.x),i.x=s.x*$.x,Q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/$.y),i.y=s.y*$.y,Q.mapSize.y=s.y)),Q.map===null||J===!0||F===!0){let de=this.type!==kn?{minFilter:Et,magFilter:Et}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ft(i.x,i.y,de),Q.map.texture.name=Se.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();let oe=Q.getViewportCount();for(let de=0;de<oe;de++){let X=Q.getViewport(de);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),U.viewport(o),Q.updateMatrices(Se,de),n=Q.getFrustum(),E(w,V,Q.camera,Se,this.type)}Q.isPointLightShadow!==!0&&this.type===kn&&v(Q,V),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(M,b,D)};function v(A,w){let V=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ft(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(w,null,V,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(w,null,V,d,x,null)}function _(A,w,V,M){let b=null,D=V.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=V.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=b.uuid,J=w.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let j=F[J];j===void 0&&(j=b.clone(),F[J]=j,w.addEventListener("dispose",P)),b=j}if(b.visible=w.visible,b.wireframe=w.wireframe,M===kn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,V.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=r.properties.get(b);U.light=V}return b}function E(A,w,V,M,b){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld);let J=e.update(A),F=A.material;if(Array.isArray(F)){let j=J.groups;for(let ee=0,Se=j.length;ee<Se;ee++){let Q=j[ee],$=F[Q.materialIndex];if($&&$.visible){let oe=_(A,$,M,b);A.onBeforeShadow(r,A,w,V,J,oe,Q),r.renderBufferDirect(V,null,J,oe,A,Q),A.onAfterShadow(r,A,w,V,J,oe,Q)}}}else if(F.visible){let j=_(A,F,M,b);A.onBeforeShadow(r,A,w,V,J,j,null),r.renderBufferDirect(V,null,J,j,A,null),A.onAfterShadow(r,A,w,V,J,j,null)}}let U=A.children;for(let J=0,F=U.length;J<F;J++)E(U[J],w,V,M,b)}function P(A){A.target.removeEventListener("dispose",P);for(let V in c){let M=c[V],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Uv(r,e,t){let n=t.isWebGL2;function i(){let H=!1,De=new pt,Fe=null,Xe=new pt(0,0,0,0);return{setMask:function(I){Fe!==I&&!H&&(r.colorMask(I,I,I,I),Fe=I)},setLocked:function(I){H=I},setClear:function(I,he,ue,ve,me){me===!0&&(I*=ve,he*=ve,ue*=ve),De.set(I,he,ue,ve),Xe.equals(De)===!1&&(r.clearColor(I,he,ue,ve),Xe.copy(De))},reset:function(){H=!1,Fe=null,Xe.set(-1,0,0,0)}}}function s(){let H=!1,De=null,Fe=null,Xe=null;return{setTest:function(I){I?ne(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(I){De!==I&&!H&&(r.depthMask(I),De=I)},setFunc:function(I){if(Fe!==I){switch(I){case Jd:r.depthFunc(r.NEVER);break;case Kd:r.depthFunc(r.ALWAYS);break;case $d:r.depthFunc(r.LESS);break;case Nr:r.depthFunc(r.LEQUAL);break;case Qd:r.depthFunc(r.EQUAL);break;case jd:r.depthFunc(r.GEQUAL);break;case ep:r.depthFunc(r.GREATER);break;case tp:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Fe=I}},setLocked:function(I){H=I},setClear:function(I){Xe!==I&&(r.clearDepth(I),Xe=I)},reset:function(){H=!1,De=null,Fe=null,Xe=null}}}function o(){let H=!1,De=null,Fe=null,Xe=null,I=null,he=null,ue=null,ve=null,me=null;return{setTest:function(we){H||(we?ne(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(we){De!==we&&!H&&(r.stencilMask(we),De=we)},setFunc:function(we,Le,Ve){(Fe!==we||Xe!==Le||I!==Ve)&&(r.stencilFunc(we,Le,Ve),Fe=we,Xe=Le,I=Ve)},setOp:function(we,Le,Ve){(he!==we||ue!==Le||ve!==Ve)&&(r.stencilOp(we,Le,Ve),he=we,ue=Le,ve=Ve)},setLocked:function(we){H=we},setClear:function(we){me!==we&&(r.clearStencil(we),me=we)},reset:function(){H=!1,De=null,Fe=null,Xe=null,I=null,he=null,ue=null,ve=null,me=null}}}let a=new i,l=new s,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},m=new WeakMap,x=[],g=null,p=!1,v=null,_=null,E=null,P=null,A=null,w=null,V=null,M=new He(0,0,0),b=0,D=!1,U=null,J=null,F=null,j=null,ee=null,Se=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,$=0,oe=r.getParameter(r.VERSION);oe.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(oe)[1]),Q=$>=1):oe.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),Q=$>=2);let de=null,X={},L=r.getParameter(r.SCISSOR_BOX),z=r.getParameter(r.VIEWPORT),N=new pt().fromArray(L),Y=new pt().fromArray(z);function Z(H,De,Fe,Xe){let I=new Uint8Array(4),he=r.createTexture();r.bindTexture(H,he),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<Fe;ue++)n&&(H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY)?r.texImage3D(De,0,r.RGBA,1,1,Xe,0,r.RGBA,r.UNSIGNED_BYTE,I):r.texImage2D(De+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,I);return he}let ie={};ie[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),ie[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ie[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ie[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ne(r.DEPTH_TEST),l.setFunc(Nr),ce(!1),S(Cc),ne(r.CULL_FACE),B(Fn);function ne(H){f[H]!==!0&&(r.enable(H),f[H]=!0)}function ae(H){f[H]!==!1&&(r.disable(H),f[H]=!1)}function O(H,De){return d[H]!==De?(r.bindFramebuffer(H,De),d[H]=De,n&&(H===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=De),H===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=De)),!0):!1}function T(H,De){let Fe=x,Xe=!1;if(H)if(Fe=m.get(De),Fe===void 0&&(Fe=[],m.set(De,Fe)),H.isWebGLMultipleRenderTargets){let I=H.texture;if(Fe.length!==I.length||Fe[0]!==r.COLOR_ATTACHMENT0){for(let he=0,ue=I.length;he<ue;he++)Fe[he]=r.COLOR_ATTACHMENT0+he;Fe.length=I.length,Xe=!0}}else Fe[0]!==r.COLOR_ATTACHMENT0&&(Fe[0]=r.COLOR_ATTACHMENT0,Xe=!0);else Fe[0]!==r.BACK&&(Fe[0]=r.BACK,Xe=!0);Xe&&(t.isWebGL2?r.drawBuffers(Fe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Fe))}function W(H){return g!==H?(r.useProgram(H),g=H,!0):!1}let K={[bi]:r.FUNC_ADD,[Ud]:r.FUNC_SUBTRACT,[Nd]:r.FUNC_REVERSE_SUBTRACT};if(n)K[Ic]=r.MIN,K[Dc]=r.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(K[Ic]=H.MIN_EXT,K[Dc]=H.MAX_EXT)}let te={[Fd]:r.ZERO,[Bd]:r.ONE,[Od]:r.SRC_COLOR,[Ra]:r.SRC_ALPHA,[Wd]:r.SRC_ALPHA_SATURATE,[kd]:r.DST_COLOR,[zd]:r.DST_ALPHA,[Hd]:r.ONE_MINUS_SRC_COLOR,[Ca]:r.ONE_MINUS_SRC_ALPHA,[Vd]:r.ONE_MINUS_DST_COLOR,[Gd]:r.ONE_MINUS_DST_ALPHA,[Xd]:r.CONSTANT_COLOR,[qd]:r.ONE_MINUS_CONSTANT_COLOR,[Yd]:r.CONSTANT_ALPHA,[Zd]:r.ONE_MINUS_CONSTANT_ALPHA};function B(H,De,Fe,Xe,I,he,ue,ve,me,we){if(H===Fn){p===!0&&(ae(r.BLEND),p=!1);return}if(p===!1&&(ne(r.BLEND),p=!0),H!==Dd){if(H!==v||we!==D){if((_!==bi||A!==bi)&&(r.blendEquation(r.FUNC_ADD),_=bi,A=bi),we)switch(H){case is:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xn:r.blendFunc(r.ONE,r.ONE);break;case Pc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Lc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case is:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Pc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Lc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,P=null,w=null,V=null,M.set(0,0,0),b=0,v=H,D=we}return}I=I||De,he=he||Fe,ue=ue||Xe,(De!==_||I!==A)&&(r.blendEquationSeparate(K[De],K[I]),_=De,A=I),(Fe!==E||Xe!==P||he!==w||ue!==V)&&(r.blendFuncSeparate(te[Fe],te[Xe],te[he],te[ue]),E=Fe,P=Xe,w=he,V=ue),(ve.equals(M)===!1||me!==b)&&(r.blendColor(ve.r,ve.g,ve.b,me),M.copy(ve),b=me),v=H,D=!1}function le(H,De){H.side===Pt?ae(r.CULL_FACE):ne(r.CULL_FACE);let Fe=H.side===Lt;De&&(Fe=!Fe),ce(Fe),H.blending===is&&H.transparent===!1?B(Fn):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let Xe=H.stencilWrite;c.setTest(Xe),Xe&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),G(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ne(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function ce(H){U!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),U=H)}function S(H){H!==Pd?(ne(r.CULL_FACE),H!==J&&(H===Cc?r.cullFace(r.BACK):H===Ld?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),J=H}function y(H){H!==F&&(Q&&r.lineWidth(H),F=H)}function G(H,De,Fe){H?(ne(r.POLYGON_OFFSET_FILL),(j!==De||ee!==Fe)&&(r.polygonOffset(De,Fe),j=De,ee=Fe)):ae(r.POLYGON_OFFSET_FILL)}function pe(H){H?ne(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)}function Te(H){H===void 0&&(H=r.TEXTURE0+Se-1),de!==H&&(r.activeTexture(H),de=H)}function Ae(H,De,Fe){Fe===void 0&&(de===null?Fe=r.TEXTURE0+Se-1:Fe=de);let Xe=X[Fe];Xe===void 0&&(Xe={type:void 0,texture:void 0},X[Fe]=Xe),(Xe.type!==H||Xe.texture!==De)&&(de!==Fe&&(r.activeTexture(Fe),de=Fe),r.bindTexture(H,De||ie[H]),Xe.type=H,Xe.texture=De)}function be(){let H=X[de];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Pe(){try{r.compressedTexImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{r.compressedTexImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{r.texSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{r.texSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{r.texStorage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{r.texStorage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{r.texImage2D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{r.texImage3D.apply(r,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(H){N.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),N.copy(H))}function _e(H){Y.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),Y.copy(H))}function Oe(H,De){let Fe=u.get(De);Fe===void 0&&(Fe=new WeakMap,u.set(De,Fe));let Xe=Fe.get(H);Xe===void 0&&(Xe=r.getUniformBlockIndex(De,H.name),Fe.set(H,Xe))}function Be(H,De){let Xe=u.get(De).get(H);h.get(De)!==Xe&&(r.uniformBlockBinding(De,Xe,H.__bindingPointIndex),h.set(De,Xe))}function Ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},de=null,X={},d={},m=new WeakMap,x=[],g=null,p=!1,v=null,_=null,E=null,P=null,A=null,w=null,V=null,M=new He(0,0,0),b=0,D=!1,U=null,J=null,F=null,j=null,ee=null,N.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ne,disable:ae,bindFramebuffer:O,drawBuffers:T,useProgram:W,setBlending:B,setMaterial:le,setFlipSided:ce,setCullFace:S,setLineWidth:y,setPolygonOffset:G,setScissorTest:pe,activeTexture:Te,bindTexture:Ae,unbindTexture:be,compressedTexImage2D:Pe,compressedTexImage3D:Ue,texImage2D:Ee,texImage3D:Re,updateUBOMapping:Oe,uniformBlockBinding:Be,texStorage2D:se,texStorage3D:ye,texSubImage2D:Ge,texSubImage3D:q,compressedTexSubImage2D:k,compressedTexSubImage3D:re,scissor:ze,viewport:_e,reset:Ie}}function Nv(r,e,t,n,i,s,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,y){return d?new OffscreenCanvas(S,y):qr("canvas")}function x(S,y,G,pe){let Te=1;if((S.width>pe||S.height>pe)&&(Te=pe/Math.max(S.width,S.height)),Te<1||y===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let Ae=y?Ia:Math.floor,be=Ae(Te*S.width),Pe=Ae(Te*S.height);u===void 0&&(u=m(be,Pe));let Ue=G?m(be,Pe):u;return Ue.width=be,Ue.height=Pe,Ue.getContext("2d").drawImage(S,0,0,be,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+be+"x"+Pe+")."),Ue}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function g(S){return lh(S.width)&&lh(S.height)}function p(S){return a?!1:S.wrapS!==sn||S.wrapT!==sn||S.minFilter!==Et&&S.minFilter!==Ut}function v(S,y){return S.generateMipmaps&&y&&S.minFilter!==Et&&S.minFilter!==Ut}function _(S){r.generateMipmap(S)}function E(S,y,G,pe,Te=!1){if(a===!1)return y;if(S!==null){if(r[S]!==void 0)return r[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Ae=y;if(y===r.RED&&(G===r.FLOAT&&(Ae=r.R32F),G===r.HALF_FLOAT&&(Ae=r.R16F),G===r.UNSIGNED_BYTE&&(Ae=r.R8)),y===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(Ae=r.R8UI),G===r.UNSIGNED_SHORT&&(Ae=r.R16UI),G===r.UNSIGNED_INT&&(Ae=r.R32UI),G===r.BYTE&&(Ae=r.R8I),G===r.SHORT&&(Ae=r.R16I),G===r.INT&&(Ae=r.R32I)),y===r.RG&&(G===r.FLOAT&&(Ae=r.RG32F),G===r.HALF_FLOAT&&(Ae=r.RG16F),G===r.UNSIGNED_BYTE&&(Ae=r.RG8)),y===r.RGBA){let be=Te?kr:ft.getTransfer(pe);G===r.FLOAT&&(Ae=r.RGBA32F),G===r.HALF_FLOAT&&(Ae=r.RGBA16F),G===r.UNSIGNED_BYTE&&(Ae=be===xt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(Ae=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(Ae=r.RGB5_A1)}return(Ae===r.R16F||Ae===r.R32F||Ae===r.RG16F||Ae===r.RG32F||Ae===r.RGBA16F||Ae===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Ae}function P(S,y,G){return v(S,G)===!0||S.isFramebufferTexture&&S.minFilter!==Et&&S.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function A(S){return S===Et||S===Pa||S===Cr?r.NEAREST:r.LINEAR}function w(S){let y=S.target;y.removeEventListener("dispose",w),M(y),y.isVideoTexture&&h.delete(y)}function V(S){let y=S.target;y.removeEventListener("dispose",V),D(y)}function M(S){let y=n.get(S);if(y.__webglInit===void 0)return;let G=S.source,pe=f.get(G);if(pe){let Te=pe[y.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&b(S),Object.keys(pe).length===0&&f.delete(G)}n.remove(S)}function b(S){let y=n.get(S);r.deleteTexture(y.__webglTexture);let G=S.source,pe=f.get(G);delete pe[y.__cacheKey],o.memory.textures--}function D(S){let y=S.texture,G=n.get(S),pe=n.get(y);if(pe.__webglTexture!==void 0&&(r.deleteTexture(pe.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(G.__webglFramebuffer[Te]))for(let Ae=0;Ae<G.__webglFramebuffer[Te].length;Ae++)r.deleteFramebuffer(G.__webglFramebuffer[Te][Ae]);else r.deleteFramebuffer(G.__webglFramebuffer[Te]);G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer[Te])}else{if(Array.isArray(G.__webglFramebuffer))for(let Te=0;Te<G.__webglFramebuffer.length;Te++)r.deleteFramebuffer(G.__webglFramebuffer[Te]);else r.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&r.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let Te=0;Te<G.__webglColorRenderbuffer.length;Te++)G.__webglColorRenderbuffer[Te]&&r.deleteRenderbuffer(G.__webglColorRenderbuffer[Te]);G.__webglDepthRenderbuffer&&r.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let Te=0,Ae=y.length;Te<Ae;Te++){let be=n.get(y[Te]);be.__webglTexture&&(r.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(y[Te])}n.remove(y),n.remove(S)}let U=0;function J(){U=0}function F(){let S=U;return S>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+i.maxTextures),U+=1,S}function j(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function ee(S,y){let G=n.get(S);if(S.isVideoTexture&&le(S),S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){let pe=S.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(G,S,y);return}}t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+y)}function Se(S,y){let G=n.get(S);if(S.version>0&&G.__version!==S.version){N(G,S,y);return}t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+y)}function Q(S,y){let G=n.get(S);if(S.version>0&&G.__version!==S.version){N(G,S,y);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+y)}function $(S,y){let G=n.get(S);if(S.version>0&&G.__version!==S.version){Y(G,S,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+y)}let oe={[Tt]:r.REPEAT,[sn]:r.CLAMP_TO_EDGE,[Or]:r.MIRRORED_REPEAT},de={[Et]:r.NEAREST,[Pa]:r.NEAREST_MIPMAP_NEAREST,[Cr]:r.NEAREST_MIPMAP_LINEAR,[Ut]:r.LINEAR,[Tu]:r.LINEAR_MIPMAP_NEAREST,[Ci]:r.LINEAR_MIPMAP_LINEAR},X={[Sp]:r.NEVER,[Cp]:r.ALWAYS,[bp]:r.LESS,[Nu]:r.LEQUAL,[Tp]:r.EQUAL,[Rp]:r.GEQUAL,[wp]:r.GREATER,[Ap]:r.NOTEQUAL};function L(S,y,G){if(G?(r.texParameteri(S,r.TEXTURE_WRAP_S,oe[y.wrapS]),r.texParameteri(S,r.TEXTURE_WRAP_T,oe[y.wrapT]),(S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY)&&r.texParameteri(S,r.TEXTURE_WRAP_R,oe[y.wrapR]),r.texParameteri(S,r.TEXTURE_MAG_FILTER,de[y.magFilter]),r.texParameteri(S,r.TEXTURE_MIN_FILTER,de[y.minFilter])):(r.texParameteri(S,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(S,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY)&&r.texParameteri(S,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(y.wrapS!==sn||y.wrapT!==sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(S,r.TEXTURE_MAG_FILTER,A(y.magFilter)),r.texParameteri(S,r.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==Et&&y.minFilter!==Ut&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(r.texParameteri(S,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(S,r.TEXTURE_COMPARE_FUNC,X[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let pe=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===Et||y.minFilter!==Cr&&y.minFilter!==Ci||y.type===yn&&e.has("OES_texture_float_linear")===!1||a===!1&&y.type===un&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(r.texParameterf(S,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function z(S,y){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",w));let pe=y.source,Te=f.get(pe);Te===void 0&&(Te={},f.set(pe,Te));let Ae=j(y);if(Ae!==S.__cacheKey){Te[Ae]===void 0&&(Te[Ae]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Te[Ae].usedTimes++;let be=Te[S.__cacheKey];be!==void 0&&(Te[S.__cacheKey].usedTimes--,be.usedTimes===0&&b(y)),S.__cacheKey=Ae,S.__webglTexture=Te[Ae].texture}return G}function N(S,y,G){let pe=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pe=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pe=r.TEXTURE_3D);let Te=z(S,y),Ae=y.source;t.bindTexture(pe,S.__webglTexture,r.TEXTURE0+G);let be=n.get(Ae);if(Ae.version!==be.__version||Te===!0){t.activeTexture(r.TEXTURE0+G);let Pe=ft.getPrimaries(ft.workingColorSpace),Ue=y.colorSpace===vn?null:ft.getPrimaries(y.colorSpace),Ge=y.colorSpace===vn||Pe===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let q=p(y)&&g(y.image)===!1,k=x(y.image,q,!1,i.maxTextureSize);k=ce(y,k);let re=g(k)||a,se=s.convert(y.format,y.colorSpace),ye=s.convert(y.type),Ee=E(y.internalFormat,se,ye,y.colorSpace,y.isVideoTexture);L(pe,y,re);let Re,ze=y.mipmaps,_e=a&&y.isVideoTexture!==!0&&Ee!==Iu,Oe=be.__version===void 0||Te===!0,Be=P(y,k,re);if(y.isDepthTexture)Ee=r.DEPTH_COMPONENT,a?y.type===yn?Ee=r.DEPTH_COMPONENT32F:y.type===si?Ee=r.DEPTH_COMPONENT24:y.type===Ti?Ee=r.DEPTH24_STENCIL8:Ee=r.DEPTH_COMPONENT16:y.type===yn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===wi&&Ee===r.DEPTH_COMPONENT&&y.type!==Ll&&y.type!==si&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=si,ye=s.convert(y.type)),y.format===rs&&Ee===r.DEPTH_COMPONENT&&(Ee=r.DEPTH_STENCIL,y.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Ti,ye=s.convert(y.type))),Oe&&(_e?t.texStorage2D(r.TEXTURE_2D,1,Ee,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,Ee,k.width,k.height,0,se,ye,null));else if(y.isDataTexture)if(ze.length>0&&re){_e&&Oe&&t.texStorage2D(r.TEXTURE_2D,Be,Ee,ze[0].width,ze[0].height);for(let Ie=0,H=ze.length;Ie<H;Ie++)Re=ze[Ie],_e?t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,Re.width,Re.height,se,ye,Re.data):t.texImage2D(r.TEXTURE_2D,Ie,Ee,Re.width,Re.height,0,se,ye,Re.data);y.generateMipmaps=!1}else _e?(Oe&&t.texStorage2D(r.TEXTURE_2D,Be,Ee,k.width,k.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,k.width,k.height,se,ye,k.data)):t.texImage2D(r.TEXTURE_2D,0,Ee,k.width,k.height,0,se,ye,k.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_e&&Oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,Ee,ze[0].width,ze[0].height,k.depth);for(let Ie=0,H=ze.length;Ie<H;Ie++)Re=ze[Ie],y.format!==rn?se!==null?_e?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,Re.width,Re.height,k.depth,se,Re.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ie,Ee,Re.width,Re.height,k.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,Re.width,Re.height,k.depth,se,ye,Re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ie,Ee,Re.width,Re.height,k.depth,0,se,ye,Re.data)}else{_e&&Oe&&t.texStorage2D(r.TEXTURE_2D,Be,Ee,ze[0].width,ze[0].height);for(let Ie=0,H=ze.length;Ie<H;Ie++)Re=ze[Ie],y.format!==rn?se!==null?_e?t.compressedTexSubImage2D(r.TEXTURE_2D,Ie,0,0,Re.width,Re.height,se,Re.data):t.compressedTexImage2D(r.TEXTURE_2D,Ie,Ee,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,Re.width,Re.height,se,ye,Re.data):t.texImage2D(r.TEXTURE_2D,Ie,Ee,Re.width,Re.height,0,se,ye,Re.data)}else if(y.isDataArrayTexture)_e?(Oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,Ee,k.width,k.height,k.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,se,ye,k.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ee,k.width,k.height,k.depth,0,se,ye,k.data);else if(y.isData3DTexture)_e?(Oe&&t.texStorage3D(r.TEXTURE_3D,Be,Ee,k.width,k.height,k.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,se,ye,k.data)):t.texImage3D(r.TEXTURE_3D,0,Ee,k.width,k.height,k.depth,0,se,ye,k.data);else if(y.isFramebufferTexture){if(Oe)if(_e)t.texStorage2D(r.TEXTURE_2D,Be,Ee,k.width,k.height);else{let Ie=k.width,H=k.height;for(let De=0;De<Be;De++)t.texImage2D(r.TEXTURE_2D,De,Ee,Ie,H,0,se,ye,null),Ie>>=1,H>>=1}}else if(ze.length>0&&re){_e&&Oe&&t.texStorage2D(r.TEXTURE_2D,Be,Ee,ze[0].width,ze[0].height);for(let Ie=0,H=ze.length;Ie<H;Ie++)Re=ze[Ie],_e?t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,se,ye,Re):t.texImage2D(r.TEXTURE_2D,Ie,Ee,se,ye,Re);y.generateMipmaps=!1}else _e?(Oe&&t.texStorage2D(r.TEXTURE_2D,Be,Ee,k.width,k.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,ye,k)):t.texImage2D(r.TEXTURE_2D,0,Ee,se,ye,k);v(y,re)&&_(pe),be.__version=Ae.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function Y(S,y,G){if(y.image.length!==6)return;let pe=z(S,y),Te=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,S.__webglTexture,r.TEXTURE0+G);let Ae=n.get(Te);if(Te.version!==Ae.__version||pe===!0){t.activeTexture(r.TEXTURE0+G);let be=ft.getPrimaries(ft.workingColorSpace),Pe=y.colorSpace===vn?null:ft.getPrimaries(y.colorSpace),Ue=y.colorSpace===vn||be===Pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ge=y.isCompressedTexture||y.image[0].isCompressedTexture,q=y.image[0]&&y.image[0].isDataTexture,k=[];for(let Ie=0;Ie<6;Ie++)!Ge&&!q?k[Ie]=x(y.image[Ie],!1,!0,i.maxCubemapSize):k[Ie]=q?y.image[Ie].image:y.image[Ie],k[Ie]=ce(y,k[Ie]);let re=k[0],se=g(re)||a,ye=s.convert(y.format,y.colorSpace),Ee=s.convert(y.type),Re=E(y.internalFormat,ye,Ee,y.colorSpace),ze=a&&y.isVideoTexture!==!0,_e=Ae.__version===void 0||pe===!0,Oe=P(y,re,se);L(r.TEXTURE_CUBE_MAP,y,se);let Be;if(Ge){ze&&_e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,Re,re.width,re.height);for(let Ie=0;Ie<6;Ie++){Be=k[Ie].mipmaps;for(let H=0;H<Be.length;H++){let De=Be[H];y.format!==rn?ye!==null?ze?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H,0,0,De.width,De.height,ye,De.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H,Re,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H,0,0,De.width,De.height,ye,Ee,De.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H,Re,De.width,De.height,0,ye,Ee,De.data)}}}else{Be=y.mipmaps,ze&&_e&&(Be.length>0&&Oe++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Oe,Re,k[0].width,k[0].height));for(let Ie=0;Ie<6;Ie++)if(q){ze?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,k[Ie].width,k[Ie].height,ye,Ee,k[Ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,k[Ie].width,k[Ie].height,0,ye,Ee,k[Ie].data);for(let H=0;H<Be.length;H++){let Fe=Be[H].image[Ie].image;ze?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H+1,0,0,Fe.width,Fe.height,ye,Ee,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H+1,Re,Fe.width,Fe.height,0,ye,Ee,Fe.data)}}else{ze?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ye,Ee,k[Ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Re,ye,Ee,k[Ie]);for(let H=0;H<Be.length;H++){let De=Be[H];ze?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H+1,0,0,ye,Ee,De.image[Ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,H+1,Re,ye,Ee,De.image[Ie])}}}v(y,se)&&_(r.TEXTURE_CUBE_MAP),Ae.__version=Te.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function Z(S,y,G,pe,Te,Ae){let be=s.convert(G.format,G.colorSpace),Pe=s.convert(G.type),Ue=E(G.internalFormat,be,Pe,G.colorSpace);if(!n.get(y).__hasExternalTextures){let q=Math.max(1,y.width>>Ae),k=Math.max(1,y.height>>Ae);Te===r.TEXTURE_3D||Te===r.TEXTURE_2D_ARRAY?t.texImage3D(Te,Ae,Ue,q,k,y.depth,0,be,Pe,null):t.texImage2D(Te,Ae,Ue,q,k,0,be,Pe,null)}t.bindFramebuffer(r.FRAMEBUFFER,S),B(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,Te,n.get(G).__webglTexture,0,te(y)):(Te===r.TEXTURE_2D||Te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pe,Te,n.get(G).__webglTexture,Ae),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(S,y,G){if(r.bindRenderbuffer(r.RENDERBUFFER,S),y.depthBuffer&&!y.stencilBuffer){let pe=a===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(G||B(y)){let Te=y.depthTexture;Te&&Te.isDepthTexture&&(Te.type===yn?pe=r.DEPTH_COMPONENT32F:Te.type===si&&(pe=r.DEPTH_COMPONENT24));let Ae=te(y);B(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,pe,y.width,y.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,pe,y.width,y.height)}else r.renderbufferStorage(r.RENDERBUFFER,pe,y.width,y.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,S)}else if(y.depthBuffer&&y.stencilBuffer){let pe=te(y);G&&B(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,r.DEPTH24_STENCIL8,y.width,y.height):B(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe,r.DEPTH24_STENCIL8,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,S)}else{let pe=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let Te=0;Te<pe.length;Te++){let Ae=pe[Te],be=s.convert(Ae.format,Ae.colorSpace),Pe=s.convert(Ae.type),Ue=E(Ae.internalFormat,be,Pe,Ae.colorSpace),Ge=te(y);G&&B(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge,Ue,y.width,y.height):B(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ge,Ue,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Ue,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ne(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ee(y.depthTexture,0);let pe=n.get(y.depthTexture).__webglTexture,Te=te(y);if(y.depthTexture.format===wi)B(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pe,0,Te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pe,0);else if(y.depthTexture.format===rs)B(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pe,0,Te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function ae(S){let y=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ne(y.__webglFramebuffer,S)}else if(G){y.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[pe]),y.__webglDepthbuffer[pe]=r.createRenderbuffer(),ie(y.__webglDepthbuffer[pe],S,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=r.createRenderbuffer(),ie(y.__webglDepthbuffer,S,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function O(S,y,G){let pe=n.get(S);y!==void 0&&Z(pe.__webglFramebuffer,S,S.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&ae(S)}function T(S){let y=S.texture,G=n.get(S),pe=n.get(y);S.addEventListener("dispose",V),S.isWebGLMultipleRenderTargets!==!0&&(pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture()),pe.__version=y.version,o.memory.textures++);let Te=S.isWebGLCubeRenderTarget===!0,Ae=S.isWebGLMultipleRenderTargets===!0,be=g(S)||a;if(Te){G.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(a&&y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[Pe]=[];for(let Ue=0;Ue<y.mipmaps.length;Ue++)G.__webglFramebuffer[Pe][Ue]=r.createFramebuffer()}else G.__webglFramebuffer[Pe]=r.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)G.__webglFramebuffer[Pe]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Ae)if(i.drawBuffers){let Pe=S.texture;for(let Ue=0,Ge=Pe.length;Ue<Ge;Ue++){let q=n.get(Pe[Ue]);q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&B(S)===!1){let Pe=Ae?y:[y];G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Pe.length;Ue++){let Ge=Pe[Ue];G.__webglColorRenderbuffer[Ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[Ue]);let q=s.convert(Ge.format,Ge.colorSpace),k=s.convert(Ge.type),re=E(Ge.internalFormat,q,k,Ge.colorSpace,S.isXRRenderTarget===!0),se=te(S);r.renderbufferStorageMultisample(r.RENDERBUFFER,se,re,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ue,r.RENDERBUFFER,G.__webglColorRenderbuffer[Ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Te){t.bindTexture(r.TEXTURE_CUBE_MAP,pe.__webglTexture),L(r.TEXTURE_CUBE_MAP,y,be);for(let Pe=0;Pe<6;Pe++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let Ue=0;Ue<y.mipmaps.length;Ue++)Z(G.__webglFramebuffer[Pe][Ue],S,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ue);else Z(G.__webglFramebuffer[Pe],S,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);v(y,be)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){let Pe=S.texture;for(let Ue=0,Ge=Pe.length;Ue<Ge;Ue++){let q=Pe[Ue],k=n.get(q);t.bindTexture(r.TEXTURE_2D,k.__webglTexture),L(r.TEXTURE_2D,q,be),Z(G.__webglFramebuffer,S,q,r.COLOR_ATTACHMENT0+Ue,r.TEXTURE_2D,0),v(q,be)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let Pe=r.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?Pe=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Pe,pe.__webglTexture),L(Pe,y,be),a&&y.mipmaps&&y.mipmaps.length>0)for(let Ue=0;Ue<y.mipmaps.length;Ue++)Z(G.__webglFramebuffer[Ue],S,y,r.COLOR_ATTACHMENT0,Pe,Ue);else Z(G.__webglFramebuffer,S,y,r.COLOR_ATTACHMENT0,Pe,0);v(y,be)&&_(Pe),t.unbindTexture()}S.depthBuffer&&ae(S)}function W(S){let y=g(S)||a,G=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let pe=0,Te=G.length;pe<Te;pe++){let Ae=G[pe];if(v(Ae,y)){let be=S.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Pe=n.get(Ae).__webglTexture;t.bindTexture(be,Pe),_(be),t.unbindTexture()}}}function K(S){if(a&&S.samples>0&&B(S)===!1){let y=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],G=S.width,pe=S.height,Te=r.COLOR_BUFFER_BIT,Ae=[],be=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=n.get(S),Ue=S.isWebGLMultipleRenderTargets===!0;if(Ue)for(let Ge=0;Ge<y.length;Ge++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ge=0;Ge<y.length;Ge++){Ae.push(r.COLOR_ATTACHMENT0+Ge),S.depthBuffer&&Ae.push(be);let q=Pe.__ignoreDepthValues!==void 0?Pe.__ignoreDepthValues:!1;if(q===!1&&(S.depthBuffer&&(Te|=r.DEPTH_BUFFER_BIT),S.stencilBuffer&&(Te|=r.STENCIL_BUFFER_BIT)),Ue&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ge]),q===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[be]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[be])),Ue){let k=n.get(y[Ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,k,0)}r.blitFramebuffer(0,0,G,pe,0,0,G,pe,Te,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ue)for(let Ge=0;Ge<y.length;Ge++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ge]);let q=n.get(y[Ge]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ge,r.TEXTURE_2D,q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}}function te(S){return Math.min(i.maxSamples,S.samples)}function B(S){let y=n.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function le(S){let y=o.render.frame;h.get(S)!==y&&(h.set(S,y),S.update())}function ce(S,y){let G=S.colorSpace,pe=S.format,Te=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===La||G!==An&&G!==vn&&(ft.getTransfer(G)===xt?a===!1?e.has("EXT_sRGB")===!0&&pe===rn?(S.format=La,S.minFilter=Ut,S.generateMipmaps=!1):y=Yr.sRGBToLinear(y):(pe!==rn||Te!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}this.allocateTextureUnit=F,this.resetTextureUnits=J,this.setTexture2D=ee,this.setTexture2DArray=Se,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=O,this.setupRenderTarget=T,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=B}function zp(r,e,t){let n=t.isWebGL2;function i(s,o=vn){let a,l=ft.getTransfer(o);if(s===ci)return r.UNSIGNED_BYTE;if(s===Au)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Ru)return r.UNSIGNED_SHORT_5_5_5_1;if(s===op)return r.BYTE;if(s===ap)return r.SHORT;if(s===Ll)return r.UNSIGNED_SHORT;if(s===wu)return r.INT;if(s===si)return r.UNSIGNED_INT;if(s===yn)return r.FLOAT;if(s===un)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===lp)return r.ALPHA;if(s===rn)return r.RGBA;if(s===cp)return r.LUMINANCE;if(s===hp)return r.LUMINANCE_ALPHA;if(s===wi)return r.DEPTH_COMPONENT;if(s===rs)return r.DEPTH_STENCIL;if(s===La)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===up)return r.RED;if(s===Cu)return r.RED_INTEGER;if(s===fp)return r.RG;if(s===Pu)return r.RG_INTEGER;if(s===Lu)return r.RGBA_INTEGER;if(s===Ea||s===Sa||s===ba||s===Ta)if(l===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Ea)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Ea)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Sa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ba)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ta)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Nc||s===Fc||s===Bc||s===Oc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Nc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Fc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Oc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Iu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Hc||s===zc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Hc)return l===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===zc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Gc||s===kc||s===Vc||s===Wc||s===Xc||s===qc||s===Yc||s===Zc||s===Jc||s===Kc||s===$c||s===Qc||s===jc||s===eh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Gc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===kc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Vc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Wc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Xc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Zc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Jc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===$c)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Qc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===jc)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===eh)return l===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wa||s===th||s===nh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===wa)return l===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===th)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===nh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===dp||s===ih||s===sh||s===rh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===wa)return a.COMPRESSED_RED_RGTC1_EXT;if(s===ih)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===sh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===rh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ti?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var Fa=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mt=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fv={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Th=class extends Hn{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=t.getContextAttributes(),g=null,p=null,v=[],_=[],E=new Ce,P=null,A=new Nt;A.layers.enable(1),A.viewport=new pt;let w=new Nt;w.layers.enable(2),w.viewport=new pt;let V=[A,w],M=new Fa;M.layers.enable(1),M.layers.enable(2);let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let z=v[L];return z===void 0&&(z=new Ir,v[L]=z),z.getTargetRaySpace()},this.getControllerGrip=function(L){let z=v[L];return z===void 0&&(z=new Ir,v[L]=z),z.getGripSpace()},this.getHand=function(L){let z=v[L];return z===void 0&&(z=new Ir,v[L]=z),z.getHandSpace()};function U(L){let z=_.indexOf(L.inputSource);if(z===-1)return;let N=v[z];N!==void 0&&(N.update(L.inputSource,L.frame,c||o),N.dispatchEvent({type:L.type,data:L.inputSource}))}function J(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",F);for(let L=0;L<v.length;L++){let z=_[L];z!==null&&(_[L]=null,v[L].disconnect(z))}b=null,D=null,e.setRenderTarget(g),d=null,f=null,u=null,i=null,p=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",J),i.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let z={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,z),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Ft(d.framebufferWidth,d.framebufferHeight,{format:rn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let z=null,N=null,Y=null;x.depth&&(Y=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=x.stencil?rs:wi,N=x.stencil?Ti:si);let Z={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Z),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Ft(f.textureWidth,f.textureHeight,{format:rn,type:ci,depthTexture:new Qr(f.textureWidth,f.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let ie=e.properties.get(p);ie.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),X.setContext(i),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function F(L){for(let z=0;z<L.removed.length;z++){let N=L.removed[z],Y=_.indexOf(N);Y>=0&&(_[Y]=null,v[Y].disconnect(N))}for(let z=0;z<L.added.length;z++){let N=L.added[z],Y=_.indexOf(N);if(Y===-1){for(let ie=0;ie<v.length;ie++)if(ie>=_.length){_.push(N),Y=ie;break}else if(_[ie]===null){_[ie]=N,Y=ie;break}if(Y===-1)break}let Z=v[Y];Z&&Z.connect(N)}}let j=new R,ee=new R;function Se(L,z,N){j.setFromMatrixPosition(z.matrixWorld),ee.setFromMatrixPosition(N.matrixWorld);let Y=j.distanceTo(ee),Z=z.projectionMatrix.elements,ie=N.projectionMatrix.elements,ne=Z[14]/(Z[10]-1),ae=Z[14]/(Z[10]+1),O=(Z[9]+1)/Z[5],T=(Z[9]-1)/Z[5],W=(Z[8]-1)/Z[0],K=(ie[8]+1)/ie[0],te=ne*W,B=ne*K,le=Y/(-W+K),ce=le*-W;z.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ce),L.translateZ(le),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();let S=ne+le,y=ae+le,G=te-ce,pe=B+(Y-ce),Te=O*ae/y*S,Ae=T*ae/y*S;L.projectionMatrix.makePerspective(G,pe,Te,Ae,S,y),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}function Q(L,z){z===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(z.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;M.near=w.near=A.near=L.near,M.far=w.far=A.far=L.far,(b!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,D=M.far);let z=L.parent,N=M.cameras;Q(M,z);for(let Y=0;Y<N.length;Y++)Q(N[Y],z);N.length===2?Se(M,A,w):M.projectionMatrix.copy(A.projectionMatrix),$(L,M,z)};function $(L,z,N){N===null?L.matrix.copy(z.matrixWorld):(L.matrix.copy(N.matrixWorld),L.matrix.invert(),L.matrix.multiply(z.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(z.projectionMatrix),L.projectionMatrixInverse.copy(z.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Js*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(L){l=L,f!==null&&(f.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)};let oe=null;function de(L,z){if(h=z.getViewerPose(c||o),m=z,h!==null){let N=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let Y=!1;N.length!==M.cameras.length&&(M.cameras.length=0,Y=!0);for(let Z=0;Z<N.length;Z++){let ie=N[Z],ne=null;if(d!==null)ne=d.getViewport(ie);else{let O=u.getViewSubImage(f,ie);ne=O.viewport,Z===0&&(e.setRenderTargetTextures(p,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(p))}let ae=V[Z];ae===void 0&&(ae=new Nt,ae.layers.enable(Z),ae.viewport=new pt,V[Z]=ae),ae.matrix.fromArray(ie.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ie.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(ne.x,ne.y,ne.width,ne.height),Z===0&&(M.matrix.copy(ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Y===!0&&M.cameras.push(ae)}}for(let N=0;N<v.length;N++){let Y=_[N],Z=v[N];Y!==null&&Z!==void 0&&Z.update(Y,z,c||o)}oe&&oe(L,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let X=new Up;X.setAnimationLoop(de),this.setAnimationLoop=function(L){oe=L},this.dispose=function(){}}};function Bv(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dp(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,_,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,E)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Lt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Lt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let _=r._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*_,t(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),e.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ov(r,e,t,n){let i={},s={},o=[],a=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let E=_.program;n.uniformBlockBinding(v,E)}function c(v,_){let E=i[v.id];E===void 0&&(m(v),E=h(v),i[v.id]=E,v.addEventListener("dispose",g));let P=_.program;n.updateUBOMapping(v,P);let A=e.render.frame;s[v.id]!==A&&(f(v),s[v.id]=A)}function h(v){let _=u();v.__bindingPointIndex=_;let E=r.createBuffer(),P=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,P,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,E),E}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],E=v.uniforms,P=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let A=0,w=E.length;A<w;A++){let V=Array.isArray(E[A])?E[A]:[E[A]];for(let M=0,b=V.length;M<b;M++){let D=V[M];if(d(D,A,M,P)===!0){let U=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],F=0;for(let j=0;j<J.length;j++){let ee=J[j],Se=x(ee);typeof ee=="number"||typeof ee=="boolean"?(D.__data[0]=ee,r.bufferSubData(r.UNIFORM_BUFFER,U+F,D.__data)):ee.isMatrix3?(D.__data[0]=ee.elements[0],D.__data[1]=ee.elements[1],D.__data[2]=ee.elements[2],D.__data[3]=0,D.__data[4]=ee.elements[3],D.__data[5]=ee.elements[4],D.__data[6]=ee.elements[5],D.__data[7]=0,D.__data[8]=ee.elements[6],D.__data[9]=ee.elements[7],D.__data[10]=ee.elements[8],D.__data[11]=0):(ee.toArray(D.__data,F),F+=Se.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,_,E,P){let A=v.value,w=_+"_"+E;if(P[w]===void 0)return typeof A=="number"||typeof A=="boolean"?P[w]=A:P[w]=A.clone(),!0;{let V=P[w];if(typeof A=="number"||typeof A=="boolean"){if(V!==A)return P[w]=A,!0}else if(V.equals(A)===!1)return V.copy(A),!0}return!1}function m(v){let _=v.uniforms,E=0,P=16;for(let w=0,V=_.length;w<V;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,D=M.length;b<D;b++){let U=M[b],J=Array.isArray(U.value)?U.value:[U.value];for(let F=0,j=J.length;F<j;F++){let ee=J[F],Se=x(ee),Q=E%P;Q!==0&&P-Q<Se.boundary&&(E+=P-Q),U.__data=new Float32Array(Se.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=Se.storage}}}let A=E%P;return A>0&&(E+=P-A),v.__size=E,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var er=class{constructor(e={}){let{canvas:t=Lp(),context:n=null,depth:i=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;let _=this,E=!1,P=0,A=0,w=null,V=-1,M=null,b=new pt,D=new pt,U=null,J=new He(0),F=0,j=t.width,ee=t.height,Se=1,Q=null,$=null,oe=new pt(0,0,j,ee),de=new pt(0,0,j,ee),X=!1,L=new as,z=!1,N=!1,Y=null,Z=new Ke,ie=new Ce,ne=new R,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function O(){return w===null?Se:1}let T=n;function W(C,fe){for(let ge=0;ge<C.length;ge++){let Me=C[ge],xe=t.getContext(Me,fe);if(xe!==null)return xe}return null}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",De,!1),T===null){let fe=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&fe.shift(),T=W(fe,C),T===null)throw W(fe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&T instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),T.getShaderPrecisionFormat===void 0&&(T.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let K,te,B,le,ce,S,y,G,pe,Te,Ae,be,Pe,Ue,Ge,q,k,re,se,ye,Ee,Re,ze,_e;function Oe(){K=new s_(T),te=new Qx(T,K,e),K.init(te),Re=new zp(T,K,te),B=new Uv(T,K,te),le=new a_(T),ce=new Ev,S=new Nv(T,K,B,ce,te,Re,le),y=new e_(_),G=new i_(_),pe=new mm(T,te),ze=new Kx(T,K,pe,te),Te=new r_(T,pe,le,ze),Ae=new u_(T,Te,pe,le),se=new h_(T,te,S),q=new jx(ce),be=new Mv(_,y,G,K,te,ze,q),Pe=new Bv(_,ce),Ue=new bv,Ge=new Pv(K,te),re=new Jx(_,y,G,B,Ae,f,l),k=new Dv(_,Ae,te),_e=new Ov(T,le,te,B),ye=new $x(T,K,le,te),Ee=new o_(T,K,le,te),le.programs=be.programs,_.capabilities=te,_.extensions=K,_.properties=ce,_.renderLists=Ue,_.shadowMap=k,_.state=B,_.info=le}Oe();let Be=new Th(_,T);this.xr=Be,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(C){C!==void 0&&(Se=C,this.setSize(j,ee,!1))},this.getSize=function(C){return C.set(j,ee)},this.setSize=function(C,fe,ge=!0){if(Be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,ee=fe,t.width=Math.floor(C*Se),t.height=Math.floor(fe*Se),ge===!0&&(t.style.width=C+"px",t.style.height=fe+"px"),this.setViewport(0,0,C,fe)},this.getDrawingBufferSize=function(C){return C.set(j*Se,ee*Se).floor()},this.setDrawingBufferSize=function(C,fe,ge){j=C,ee=fe,Se=ge,t.width=Math.floor(C*ge),t.height=Math.floor(fe*ge),this.setViewport(0,0,C,fe)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(oe)},this.setViewport=function(C,fe,ge,Me){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,fe,ge,Me),B.viewport(b.copy(oe).multiplyScalar(Se).floor())},this.getScissor=function(C){return C.copy(de)},this.setScissor=function(C,fe,ge,Me){C.isVector4?de.set(C.x,C.y,C.z,C.w):de.set(C,fe,ge,Me),B.scissor(D.copy(de).multiplyScalar(Se).floor())},this.getScissorTest=function(){return X},this.setScissorTest=function(C){B.setScissorTest(X=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(C=!0,fe=!0,ge=!0){let Me=0;if(C){let xe=!1;if(w!==null){let Ye=w.texture.format;xe=Ye===Lu||Ye===Pu||Ye===Cu}if(xe){let Ye=w.texture.type,Je=Ye===ci||Ye===si||Ye===Ll||Ye===Ti||Ye===Au||Ye===Ru,$e=re.getClearColor(),je=re.getClearAlpha(),ot=$e.r,tt=$e.g,nt=$e.b;Je?(d[0]=ot,d[1]=tt,d[2]=nt,d[3]=je,T.clearBufferuiv(T.COLOR,0,d)):(m[0]=ot,m[1]=tt,m[2]=nt,m[3]=je,T.clearBufferiv(T.COLOR,0,m))}else Me|=T.COLOR_BUFFER_BIT}fe&&(Me|=T.DEPTH_BUFFER_BIT),ge&&(Me|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ue.dispose(),Ge.dispose(),ce.dispose(),y.dispose(),G.dispose(),Ae.dispose(),ze.dispose(),_e.dispose(),be.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",me),Be.removeEventListener("sessionend",we),Y&&(Y.dispose(),Y=null),Le.stop()};function Ie(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=le.autoReset,fe=k.enabled,ge=k.autoUpdate,Me=k.needsUpdate,xe=k.type;Oe(),le.autoReset=C,k.enabled=fe,k.autoUpdate=ge,k.needsUpdate=Me,k.type=xe}function De(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Fe(C){let fe=C.target;fe.removeEventListener("dispose",Fe),Xe(fe)}function Xe(C){I(C),ce.remove(C)}function I(C){let fe=ce.get(C).programs;fe!==void 0&&(fe.forEach(function(ge){be.releaseProgram(ge)}),C.isShaderMaterial&&be.releaseShaderCache(C))}this.renderBufferDirect=function(C,fe,ge,Me,xe,Ye){fe===null&&(fe=ae);let Je=xe.isMesh&&xe.matrixWorld.determinant()<0,$e=Ro(C,fe,ge,Me,xe);B.setMaterial(Me,Je);let je=ge.index,ot=1;if(Me.wireframe===!0){if(je=Te.getWireframeAttribute(ge),je===void 0)return;ot=2}let tt=ge.drawRange,nt=ge.attributes.position,It=tt.start*ot,gn=(tt.start+tt.count)*ot;Ye!==null&&(It=Math.max(It,Ye.start*ot),gn=Math.min(gn,(Ye.start+Ye.count)*ot)),je!==null?(It=Math.max(It,0),gn=Math.min(gn,je.count)):nt!=null&&(It=Math.max(It,0),gn=Math.min(gn,nt.count));let Xt=gn-It;if(Xt<0||Xt===1/0)return;ze.setup(xe,Me,$e,ge,je);let Kn,Mt=ye;if(je!==null&&(Kn=pe.get(je),Mt=Ee,Mt.setIndex(Kn)),xe.isMesh)Me.wireframe===!0?(B.setLineWidth(Me.wireframeLinewidth*O()),Mt.setMode(T.LINES)):Mt.setMode(T.TRIANGLES);else if(xe.isLine){let at=Me.linewidth;at===void 0&&(at=1),B.setLineWidth(at*O()),xe.isLineSegments?Mt.setMode(T.LINES):xe.isLineLoop?Mt.setMode(T.LINE_LOOP):Mt.setMode(T.LINE_STRIP)}else xe.isPoints?Mt.setMode(T.POINTS):xe.isSprite&&Mt.setMode(T.TRIANGLES);if(xe.isBatchedMesh)Mt.renderMultiDraw(xe._multiDrawStarts,xe._multiDrawCounts,xe._multiDrawCount);else if(xe.isInstancedMesh)Mt.renderInstances(It,Xt,xe.count);else if(ge.isInstancedBufferGeometry){let at=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Vl=Math.min(ge.instanceCount,at);Mt.renderInstances(It,Xt,Vl)}else Mt.render(It,Xt)};function he(C,fe,ge){C.transparent===!0&&C.side===Pt&&C.forceSinglePass===!1?(C.side=Lt,C.needsUpdate=!0,Wt(C,fe,ge),C.side=hi,C.needsUpdate=!0,Wt(C,fe,ge),C.side=Pt):Wt(C,fe,ge)}this.compile=function(C,fe,ge=null){ge===null&&(ge=C),g=Ge.get(ge),g.init(),v.push(g),ge.traverseVisible(function(xe){xe.isLight&&xe.layers.test(fe.layers)&&(g.pushLight(xe),xe.castShadow&&g.pushShadow(xe))}),C!==ge&&C.traverseVisible(function(xe){xe.isLight&&xe.layers.test(fe.layers)&&(g.pushLight(xe),xe.castShadow&&g.pushShadow(xe))}),g.setupLights(_._useLegacyLights);let Me=new Set;return C.traverse(function(xe){let Ye=xe.material;if(Ye)if(Array.isArray(Ye))for(let Je=0;Je<Ye.length;Je++){let $e=Ye[Je];he($e,ge,xe),Me.add($e)}else he(Ye,ge,xe),Me.add(Ye)}),v.pop(),g=null,Me},this.compileAsync=function(C,fe,ge=null){let Me=this.compile(C,fe,ge);return new Promise(xe=>{function Ye(){if(Me.forEach(function(Je){ce.get(Je).currentProgram.isReady()&&Me.delete(Je)}),Me.size===0){xe(C);return}setTimeout(Ye,10)}K.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let ue=null;function ve(C){ue&&ue(C)}function me(){Le.stop()}function we(){Le.start()}let Le=new Up;Le.setAnimationLoop(ve),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(C){ue=C,Be.setAnimationLoop(C),C===null?Le.stop():Le.start()},Be.addEventListener("sessionstart",me),Be.addEventListener("sessionend",we),this.render=function(C,fe){if(fe!==void 0&&fe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),fe.parent===null&&fe.matrixWorldAutoUpdate===!0&&fe.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(fe),fe=Be.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,fe,w),g=Ge.get(C,v.length),g.init(),v.push(g),Z.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),L.setFromProjectionMatrix(Z),N=this.localClippingEnabled,z=q.init(this.clippingPlanes,N),x=Ue.get(C,p.length),x.init(),p.push(x),Ve(C,fe,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Q,$),this.info.render.frame++,z===!0&&q.beginShadows();let ge=g.state.shadowsArray;if(k.render(ge,C,fe),z===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(x,C),g.setupLights(_._useLegacyLights),fe.isArrayCamera){let Me=fe.cameras;for(let xe=0,Ye=Me.length;xe<Ye;xe++){let Je=Me[xe];yt(x,C,Je,Je.viewport)}}else yt(x,C,fe);w!==null&&(S.updateMultisampleRenderTarget(w),S.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,fe),ze.resetDefaultState(),V=-1,M=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Ve(C,fe,ge,Me){if(C.visible===!1)return;if(C.layers.test(fe.layers)){if(C.isGroup)ge=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(fe);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||L.intersectsSprite(C)){Me&&ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let Je=Ae.update(C),$e=C.material;$e.visible&&x.push(C,Je,$e,ge,ne.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||L.intersectsObject(C))){let Je=Ae.update(C),$e=C.material;if(Me&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ne.copy(C.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),ne.copy(Je.boundingSphere.center)),ne.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray($e)){let je=Je.groups;for(let ot=0,tt=je.length;ot<tt;ot++){let nt=je[ot],It=$e[nt.materialIndex];It&&It.visible&&x.push(C,Je,It,ge,ne.z,nt)}}else $e.visible&&x.push(C,Je,$e,ge,ne.z,null)}}let Ye=C.children;for(let Je=0,$e=Ye.length;Je<$e;Je++)Ve(Ye[Je],fe,ge,Me)}function yt(C,fe,ge,Me){let xe=C.opaque,Ye=C.transmissive,Je=C.transparent;g.setupLightsView(ge),z===!0&&q.setGlobalState(_.clippingPlanes,ge),Ye.length>0&&ht(xe,Ye,fe,ge),Me&&B.viewport(b.copy(Me)),xe.length>0&&Bt(xe,fe,ge),Ye.length>0&&Bt(Ye,fe,ge),Je.length>0&&Bt(Je,fe,ge),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ht(C,fe,ge,Me){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;let Ye=te.isWebGL2;Y===null&&(Y=new Ft(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?un:ci,minFilter:Ci,samples:Ye?4:0})),_.getDrawingBufferSize(ie),Ye?Y.setSize(ie.x,ie.y):Y.setSize(Ia(ie.x),Ia(ie.y));let Je=_.getRenderTarget();_.setRenderTarget(Y),_.getClearColor(J),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear();let $e=_.toneMapping;_.toneMapping=li,Bt(C,ge,Me),S.updateMultisampleRenderTarget(Y),S.updateRenderTargetMipmap(Y);let je=!1;for(let ot=0,tt=fe.length;ot<tt;ot++){let nt=fe[ot],It=nt.object,gn=nt.geometry,Xt=nt.material,Kn=nt.group;if(Xt.side===Pt&&It.layers.test(Me.layers)){let Mt=Xt.side;Xt.side=Lt,Xt.needsUpdate=!0,_t(It,ge,Me,gn,Xt,Kn),Xt.side=Mt,Xt.needsUpdate=!0,je=!0}}je===!0&&(S.updateMultisampleRenderTarget(Y),S.updateRenderTargetMipmap(Y)),_.setRenderTarget(Je),_.setClearColor(J,F),_.toneMapping=$e}function Bt(C,fe,ge){let Me=fe.isScene===!0?fe.overrideMaterial:null;for(let xe=0,Ye=C.length;xe<Ye;xe++){let Je=C[xe],$e=Je.object,je=Je.geometry,ot=Me===null?Je.material:Me,tt=Je.group;$e.layers.test(ge.layers)&&_t($e,fe,ge,je,ot,tt)}}function _t(C,fe,ge,Me,xe,Ye){C.onBeforeRender(_,fe,ge,Me,xe,Ye),C.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),xe.onBeforeRender(_,fe,ge,Me,C,Ye),xe.transparent===!0&&xe.side===Pt&&xe.forceSinglePass===!1?(xe.side=Lt,xe.needsUpdate=!0,_.renderBufferDirect(ge,fe,Me,xe,C,Ye),xe.side=hi,xe.needsUpdate=!0,_.renderBufferDirect(ge,fe,Me,xe,C,Ye),xe.side=Pt):_.renderBufferDirect(ge,fe,Me,xe,C,Ye),C.onAfterRender(_,fe,ge,Me,xe,Ye)}function Wt(C,fe,ge){fe.isScene!==!0&&(fe=ae);let Me=ce.get(C),xe=g.state.lights,Ye=g.state.shadowsArray,Je=xe.state.version,$e=be.getParameters(C,xe.state,Ye,fe,ge),je=be.getProgramCacheKey($e),ot=Me.programs;Me.environment=C.isMeshStandardMaterial?fe.environment:null,Me.fog=fe.fog,Me.envMap=(C.isMeshStandardMaterial?G:y).get(C.envMap||Me.environment),ot===void 0&&(C.addEventListener("dispose",Fe),ot=new Map,Me.programs=ot);let tt=ot.get(je);if(tt!==void 0){if(Me.currentProgram===tt&&Me.lightsStateVersion===Je)return ys(C,$e),tt}else $e.uniforms=be.getUniforms(C),C.onBuild(ge,$e,_),C.onBeforeCompile($e,_),tt=be.acquireProgram($e,je),ot.set(je,tt),Me.uniforms=$e.uniforms;let nt=Me.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(nt.clippingPlanes=q.uniform),ys(C,$e),Me.needsLights=ct(C),Me.lightsStateVersion=Je,Me.needsLights&&(nt.ambientLightColor.value=xe.state.ambient,nt.lightProbe.value=xe.state.probe,nt.directionalLights.value=xe.state.directional,nt.directionalLightShadows.value=xe.state.directionalShadow,nt.spotLights.value=xe.state.spot,nt.spotLightShadows.value=xe.state.spotShadow,nt.rectAreaLights.value=xe.state.rectArea,nt.ltc_1.value=xe.state.rectAreaLTC1,nt.ltc_2.value=xe.state.rectAreaLTC2,nt.pointLights.value=xe.state.point,nt.pointLightShadows.value=xe.state.pointShadow,nt.hemisphereLights.value=xe.state.hemi,nt.directionalShadowMap.value=xe.state.directionalShadowMap,nt.directionalShadowMatrix.value=xe.state.directionalShadowMatrix,nt.spotShadowMap.value=xe.state.spotShadowMap,nt.spotLightMatrix.value=xe.state.spotLightMatrix,nt.spotLightMap.value=xe.state.spotLightMap,nt.pointShadowMap.value=xe.state.pointShadowMap,nt.pointShadowMatrix.value=xe.state.pointShadowMatrix),Me.currentProgram=tt,Me.uniformsList=null,tt}function Pn(C){if(C.uniformsList===null){let fe=C.currentProgram.getUniforms();C.uniformsList=Ys.seqWithValue(fe.seq,C.uniforms)}return C.uniformsList}function ys(C,fe){let ge=ce.get(C);ge.outputColorSpace=fe.outputColorSpace,ge.batching=fe.batching,ge.instancing=fe.instancing,ge.instancingColor=fe.instancingColor,ge.skinning=fe.skinning,ge.morphTargets=fe.morphTargets,ge.morphNormals=fe.morphNormals,ge.morphColors=fe.morphColors,ge.morphTargetsCount=fe.morphTargetsCount,ge.numClippingPlanes=fe.numClippingPlanes,ge.numIntersection=fe.numClipIntersection,ge.vertexAlphas=fe.vertexAlphas,ge.vertexTangents=fe.vertexTangents,ge.toneMapping=fe.toneMapping}function Ro(C,fe,ge,Me,xe){fe.isScene!==!0&&(fe=ae),S.resetTextureUnits();let Ye=fe.fog,Je=Me.isMeshStandardMaterial?fe.environment:null,$e=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:An,je=(Me.isMeshStandardMaterial?G:y).get(Me.envMap||Je),ot=Me.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,tt=!!ge.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),nt=!!ge.morphAttributes.position,It=!!ge.morphAttributes.normal,gn=!!ge.morphAttributes.color,Xt=li;Me.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Xt=_.toneMapping);let Kn=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Mt=Kn!==void 0?Kn.length:0,at=ce.get(Me),Vl=g.state.lights;if(z===!0&&(N===!0||C!==M)){let Tn=C===M&&Me.id===V;q.setState(Me,C,Tn)}let At=!1;Me.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Vl.state.version||at.outputColorSpace!==$e||xe.isBatchedMesh&&at.batching===!1||!xe.isBatchedMesh&&at.batching===!0||xe.isInstancedMesh&&at.instancing===!1||!xe.isInstancedMesh&&at.instancing===!0||xe.isSkinnedMesh&&at.skinning===!1||!xe.isSkinnedMesh&&at.skinning===!0||xe.isInstancedMesh&&at.instancingColor===!0&&xe.instanceColor===null||xe.isInstancedMesh&&at.instancingColor===!1&&xe.instanceColor!==null||at.envMap!==je||Me.fog===!0&&at.fog!==Ye||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==q.numPlanes||at.numIntersection!==q.numIntersection)||at.vertexAlphas!==ot||at.vertexTangents!==tt||at.morphTargets!==nt||at.morphNormals!==It||at.morphColors!==gn||at.toneMapping!==Xt||te.isWebGL2===!0&&at.morphTargetsCount!==Mt)&&(At=!0):(At=!0,at.__version=Me.version);let Hi=at.currentProgram;At===!0&&(Hi=Wt(Me,fe,xe));let Qu=!1,gr=!1,Wl=!1,jt=Hi.getUniforms(),zi=at.uniforms;if(B.useProgram(Hi.program)&&(Qu=!0,gr=!0,Wl=!0),Me.id!==V&&(V=Me.id,gr=!0),Qu||M!==C){jt.setValue(T,"projectionMatrix",C.projectionMatrix),jt.setValue(T,"viewMatrix",C.matrixWorldInverse);let Tn=jt.map.cameraPosition;Tn!==void 0&&Tn.setValue(T,ne.setFromMatrixPosition(C.matrixWorld)),te.logarithmicDepthBuffer&&jt.setValue(T,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&jt.setValue(T,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,gr=!0,Wl=!0)}if(xe.isSkinnedMesh){jt.setOptional(T,xe,"bindMatrix"),jt.setOptional(T,xe,"bindMatrixInverse");let Tn=xe.skeleton;Tn&&(te.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),jt.setValue(T,"boneTexture",Tn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}xe.isBatchedMesh&&(jt.setOptional(T,xe,"batchingTexture"),jt.setValue(T,"batchingTexture",xe._matricesTexture,S));let Xl=ge.morphAttributes;if((Xl.position!==void 0||Xl.normal!==void 0||Xl.color!==void 0&&te.isWebGL2===!0)&&se.update(xe,ge,Hi),(gr||at.receiveShadow!==xe.receiveShadow)&&(at.receiveShadow=xe.receiveShadow,jt.setValue(T,"receiveShadow",xe.receiveShadow)),Me.isMeshGouraudMaterial&&Me.envMap!==null&&(zi.envMap.value=je,zi.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),gr&&(jt.setValue(T,"toneMappingExposure",_.toneMappingExposure),at.needsLights&&Co(zi,Wl),Ye&&Me.fog===!0&&Pe.refreshFogUniforms(zi,Ye),Pe.refreshMaterialUniforms(zi,Me,Se,ee,Y),Ys.upload(T,Pn(at),zi,S)),Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Ys.upload(T,Pn(at),zi,S),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&jt.setValue(T,"center",xe.center),jt.setValue(T,"modelViewMatrix",xe.modelViewMatrix),jt.setValue(T,"normalMatrix",xe.normalMatrix),jt.setValue(T,"modelMatrix",xe.matrixWorld),Me.isShaderMaterial||Me.isRawShaderMaterial){let Tn=Me.uniformsGroups;for(let ql=0,jp=Tn.length;ql<jp;ql++)if(te.isWebGL2){let ju=Tn[ql];_e.update(ju,Hi),_e.bind(ju,Hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hi}function Co(C,fe){C.ambientLightColor.needsUpdate=fe,C.lightProbe.needsUpdate=fe,C.directionalLights.needsUpdate=fe,C.directionalLightShadows.needsUpdate=fe,C.pointLights.needsUpdate=fe,C.pointLightShadows.needsUpdate=fe,C.spotLights.needsUpdate=fe,C.spotLightShadows.needsUpdate=fe,C.rectAreaLights.needsUpdate=fe,C.hemisphereLights.needsUpdate=fe}function ct(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,fe,ge){ce.get(C.texture).__webglTexture=fe,ce.get(C.depthTexture).__webglTexture=ge;let Me=ce.get(C);Me.__hasExternalTextures=!0,Me.__hasExternalTextures&&(Me.__autoAllocateDepthBuffer=ge===void 0,Me.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Me.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,fe){let ge=ce.get(C);ge.__webglFramebuffer=fe,ge.__useDefaultFramebuffer=fe===void 0},this.setRenderTarget=function(C,fe=0,ge=0){w=C,P=fe,A=ge;let Me=!0,xe=null,Ye=!1,Je=!1;if(C){let je=ce.get(C);je.__useDefaultFramebuffer!==void 0?(B.bindFramebuffer(T.FRAMEBUFFER,null),Me=!1):je.__webglFramebuffer===void 0?S.setupRenderTarget(C):je.__hasExternalTextures&&S.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);let ot=C.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Je=!0);let tt=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[fe])?xe=tt[fe][ge]:xe=tt[fe],Ye=!0):te.isWebGL2&&C.samples>0&&S.useMultisampledRTT(C)===!1?xe=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?xe=tt[ge]:xe=tt,b.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else b.copy(oe).multiplyScalar(Se).floor(),D.copy(de).multiplyScalar(Se).floor(),U=X;if(B.bindFramebuffer(T.FRAMEBUFFER,xe)&&te.drawBuffers&&Me&&B.drawBuffers(C,xe),B.viewport(b),B.scissor(D),B.setScissorTest(U),Ye){let je=ce.get(C.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+fe,je.__webglTexture,ge)}else if(Je){let je=ce.get(C.texture),ot=fe||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,je.__webglTexture,ge||0,ot)}V=-1},this.readRenderTargetPixels=function(C,fe,ge,Me,xe,Ye,Je){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&($e=$e[Je]),$e){B.bindFramebuffer(T.FRAMEBUFFER,$e);try{let je=C.texture,ot=je.format,tt=je.type;if(ot!==rn&&Re.convert(ot)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let nt=tt===un&&(K.has("EXT_color_buffer_half_float")||te.isWebGL2&&K.has("EXT_color_buffer_float"));if(tt!==ci&&Re.convert(tt)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_TYPE)&&!(tt===yn&&(te.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!nt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}fe>=0&&fe<=C.width-Me&&ge>=0&&ge<=C.height-xe&&T.readPixels(fe,ge,Me,xe,Re.convert(ot),Re.convert(tt),Ye)}finally{let je=w!==null?ce.get(w).__webglFramebuffer:null;B.bindFramebuffer(T.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(C,fe,ge=0){let Me=Math.pow(2,-ge),xe=Math.floor(fe.image.width*Me),Ye=Math.floor(fe.image.height*Me);S.setTexture2D(fe,0),T.copyTexSubImage2D(T.TEXTURE_2D,ge,0,0,C.x,C.y,xe,Ye),B.unbindTexture()},this.copyTextureToTexture=function(C,fe,ge,Me=0){let xe=fe.image.width,Ye=fe.image.height,Je=Re.convert(ge.format),$e=Re.convert(ge.type);S.setTexture2D(ge,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,ge.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ge.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,ge.unpackAlignment),fe.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Me,C.x,C.y,xe,Ye,Je,$e,fe.image.data):fe.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Me,C.x,C.y,fe.mipmaps[0].width,fe.mipmaps[0].height,Je,fe.mipmaps[0].data):T.texSubImage2D(T.TEXTURE_2D,Me,C.x,C.y,Je,$e,fe.image),Me===0&&ge.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),B.unbindTexture()},this.copyTextureToTexture3D=function(C,fe,ge,Me,xe=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ye=C.max.x-C.min.x+1,Je=C.max.y-C.min.y+1,$e=C.max.z-C.min.z+1,je=Re.convert(Me.format),ot=Re.convert(Me.type),tt;if(Me.isData3DTexture)S.setTexture3D(Me,0),tt=T.TEXTURE_3D;else if(Me.isDataArrayTexture||Me.isCompressedArrayTexture)S.setTexture2DArray(Me,0),tt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Me.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Me.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Me.unpackAlignment);let nt=T.getParameter(T.UNPACK_ROW_LENGTH),It=T.getParameter(T.UNPACK_IMAGE_HEIGHT),gn=T.getParameter(T.UNPACK_SKIP_PIXELS),Xt=T.getParameter(T.UNPACK_SKIP_ROWS),Kn=T.getParameter(T.UNPACK_SKIP_IMAGES),Mt=ge.isCompressedTexture?ge.mipmaps[xe]:ge.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,Mt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Mt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,C.min.x),T.pixelStorei(T.UNPACK_SKIP_ROWS,C.min.y),T.pixelStorei(T.UNPACK_SKIP_IMAGES,C.min.z),ge.isDataTexture||ge.isData3DTexture?T.texSubImage3D(tt,xe,fe.x,fe.y,fe.z,Ye,Je,$e,je,ot,Mt.data):ge.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),T.compressedTexSubImage3D(tt,xe,fe.x,fe.y,fe.z,Ye,Je,$e,je,Mt.data)):T.texSubImage3D(tt,xe,fe.x,fe.y,fe.z,Ye,Je,$e,je,ot,Mt),T.pixelStorei(T.UNPACK_ROW_LENGTH,nt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,It),T.pixelStorei(T.UNPACK_SKIP_PIXELS,gn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Xt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Kn),xe===0&&Me.generateMipmaps&&T.generateMipmap(tt),B.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?S.setTextureCube(C,0):C.isData3DTexture?S.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?S.setTexture2DArray(C,0):S.setTexture2D(C,0),B.unbindTexture()},this.resetState=function(){P=0,A=0,w=null,B.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Dl?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===Eo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?Ai:Uu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ai?St:An}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ba=class extends er{};Ba.prototype.isWebGL1Renderer=!0;var Oa=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},tr=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xr,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new R,Ii=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},to=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fs,Mr=new R,Bs=new R,Os=new R,Hs=new Ce,Er=new Ce,Gp=new Ke,Qo=new R,Sr=new R,jo=new R,Hf=new Ce,mc=new Ce,zf=new Ce,Ha=class extends et{constructor(e=new to){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hs(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Ii(n,3,0,!1)),Fs.setAttribute("uv",new Ii(n,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-Os.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;ea(Qo.set(-.5,-.5,0),Os,o,Bs,i,s),ea(Sr.set(.5,-.5,0),Os,o,Bs,i,s),ea(jo.set(.5,.5,0),Os,o,Bs,i,s),Hf.set(0,0),mc.set(1,0),zf.set(1,1);let a=e.ray.intersectTriangle(Qo,Sr,jo,!1,Mr);if(a===null&&(ea(Sr.set(-.5,.5,0),Os,o,Bs,i,s),mc.set(0,1),a=e.ray.intersectTriangle(Qo,jo,Sr,!1,Mr),a===null))return;let l=e.ray.origin.distanceTo(Mr);l<e.near||l>e.far||t.push({distance:l,point:Mr.clone(),uv:oi.getInterpolation(Mr,Qo,Sr,jo,Hf,mc,zf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ea(r,e,t,n,i,s){Hs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Er.x=s*Hs.x-i*Hs.y,Er.y=i*Hs.x+s*Hs.y):Er.copy(Hs),r.copy(e),r.x+=Er.x,r.y+=Er.y,r.applyMatrix4(Gp)}var ta=new R,Gf=new R,za=class extends et{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ta.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(ta);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ta.setFromMatrixPosition(e.matrixWorld),Gf.setFromMatrixPosition(this.matrixWorld);let n=ta.distanceTo(Gf)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},kf=new R,Vf=new pt,Wf=new pt,Hv=new R,Xf=new Ke,na=new R,gc=new Yt,qf=new Ke,xc=new Pi,Ga=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingSphere.expandByPoint(na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(i),e.ray.intersectsSphere(gc)!==!1&&(qf.copy(i).invert(),xc.copy(e.ray).applyMatrix4(qf),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Vf.fromBufferAttribute(i.attributes.skinIndex,e),Wf.fromBufferAttribute(i.attributes.skinWeight,e),kf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Wf.getComponent(s);if(o!==0){let a=Vf.getComponent(s);Xf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Hv.copy(kf).applyMatrix4(Xf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},no=class extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends Gt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Et,h=Et,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new Ke,zv=new Ke,ka=class r{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:zv;Yf.multiplyMatrices(a,t[s]),Yf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bn(t,e,e,rn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new no),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},wt=class extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new Ke,Zf=new Ke,ia=[],Jf=new Jt,Gv=new Ke,br=new Ze,Tr=new Yt,Kt=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wt(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Jf.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Tr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,zs),Zf.multiplyMatrices(n,zs),br.matrixWorld=Zf,br.raycast(e,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=s,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};function kv(r,e){return r.z-e.z}function Vv(r,e){return e.z-r.z}var wh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}},Gs="batchId",Ei=new Ke,Kf=new Ke,Wv=new Ke,$f=new Ke,_c=new as,sa=new Jt,Xi=new Yt,wr=new R,vc=new wh,nn=new Ze,ra=[];function Xv(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,r.getComponent(s,o))}else e.array.set(r.array,t*n);e.needsUpdate=!0}var Va=class extends Ze{get maxGeometryCount(){return this._maxGeometryCount}constructor(e,t,n=t*2,i){super(new Qe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxGeometryCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Bn(t,e,e,rn,yn);this._matricesTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let l=e.getAttribute(a),{array:c,itemSize:h,normalized:u}=l,f=new c.constructor(n*h),d=new l.constructor(f,h,u);d.setUsage(l.usage),t.setAttribute(a,d)}if(e.getIndex()!==null){let a=n>65536?new Uint32Array(s):new Uint16Array(s);t.setIndex(new lt(a,1))}let o=i>65536?new Uint32Array(n):new Uint16Array(n);t.setAttribute(Gs,new lt(o,1)),this._geometryInitialized=!0}}_validateGeometry(e){if(e.getAttribute(Gs))throw new Error(`BatchedMesh: Geometry cannot use attribute "${Gs}"`);let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(n===Gs)continue;if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this._geometryCount,t=this.boundingBox,n=this._active;t.makeEmpty();for(let i=0;i<e;i++)n[i]!==!1&&(this.getMatrixAt(i,Ei),this.getBoundingBoxAt(i,sa).applyMatrix4(Ei),t.union(sa))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this._geometryCount,t=this.boundingSphere,n=this._active;t.makeEmpty();for(let i=0;i<e;i++)n[i]!==!1&&(this.getMatrixAt(i,Ei),this.getBoundingSphereAt(i,Xi).applyMatrix4(Ei),t.union(Xi))}addGeometry(e,t=-1,n=-1){if(this._initializeGeometry(e),this._validateGeometry(e),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");let i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},s=null,o=this._reservedRanges,a=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(s=o[o.length-1]),t===-1?i.vertexCount=e.getAttribute("position").count:i.vertexCount=t,s===null?i.vertexStart=0:i.vertexStart=s.vertexStart+s.vertexCount;let c=e.getIndex(),h=c!==null;if(h&&(n===-1?i.indexCount=c.count:i.indexCount=n,s===null?i.indexStart=0:i.indexStart=s.indexStart+s.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let u=this._visibility,f=this._active,d=this._matricesTexture,m=this._matricesTexture.image.data;u.push(!0),f.push(!0);let x=this._geometryCount;this._geometryCount++,Wv.toArray(m,x*16),d.needsUpdate=!0,o.push(i),a.push({start:h?i.indexStart:i.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new Jt,sphereInitialized:!1,sphere:new Yt});let g=this.geometry.getAttribute(Gs);for(let p=0;p<i.vertexCount;p++)g.setX(i.vertexStart+p,x);return g.needsUpdate=!0,this.setGeometryAt(x,e),x}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),a=this._reservedRanges[e];if(i&&o.count>a.indexCount||t.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.vertexCount;for(let d in n.attributes){if(d===Gs)continue;let m=t.getAttribute(d),x=n.getAttribute(d);Xv(m,x,l);let g=m.itemSize;for(let p=m.count,v=c;p<v;p++){let _=l+p;for(let E=0;E<g;E++)x.setComponent(_,E,0)}x.needsUpdate=!0}if(i){let d=a.indexStart;for(let m=0;m<o.count;m++)s.setX(d+m,l+o.getX(m));for(let m=o.count,x=a.indexCount;m<x;m++)s.setX(d+m,l);s.needsUpdate=!0}let h=this._bounds[e];t.boundingBox!==null?(h.box.copy(t.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,t.boundingSphere!==null?(h.sphere.copy(t.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;let u=this._drawRanges[e],f=t.getAttribute("position");return u.count=i?o.count:f.count,this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._active;return e>=t.length||t[e]===!1?this:(t[e]=!1,this._visibilityChanged=!0,this)}getBoundingBoxAt(e,t){if(this._active[e]===!1)return this;let i=this._bounds[e],s=i.box,o=this.geometry;if(i.boxInitialized===!1){s.makeEmpty();let a=o.index,l=o.attributes.position,c=this._drawRanges[e];for(let h=c.start,u=c.start+c.count;h<u;h++){let f=h;a&&(f=a.getX(f)),s.expandByPoint(wr.fromBufferAttribute(l,f))}i.boxInitialized=!0}return t.copy(s),t}getBoundingSphereAt(e,t){if(this._active[e]===!1)return this;let i=this._bounds[e],s=i.sphere,o=this.geometry;if(i.sphereInitialized===!1){s.makeEmpty(),this.getBoundingBoxAt(e,sa),sa.getCenter(s.center);let a=o.index,l=o.attributes.position,c=this._drawRanges[e],h=0;for(let u=c.start,f=c.start+c.count;u<f;u++){let d=u;a&&(d=a.getX(d)),wr.fromBufferAttribute(l,d),h=Math.max(h,s.center.distanceToSquared(wr))}s.radius=Math.sqrt(h),i.sphereInitialized=!0}return t.copy(s),t}setMatrixAt(e,t){let n=this._active,i=this._matricesTexture,s=this._matricesTexture.image.data,o=this._geometryCount;return e>=o||n[e]===!1?this:(t.toArray(s,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._active,i=this._matricesTexture.image.data,s=this._geometryCount;return e>=s||n[e]===!1?null:t.fromArray(i,e*16)}setVisibleAt(e,t){let n=this._visibility,i=this._active,s=this._geometryCount;return e>=s||i[e]===!1||n[e]===t?this:(n[e]=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._visibility,n=this._active,i=this._geometryCount;return e>=i||n[e]===!1?!1:t[e]}raycast(e,t){let n=this._visibility,i=this._active,s=this._drawRanges,o=this._geometryCount,a=this.matrixWorld,l=this.geometry;nn.material=this.material,nn.geometry.index=l.index,nn.geometry.attributes=l.attributes,nn.geometry.boundingBox===null&&(nn.geometry.boundingBox=new Jt),nn.geometry.boundingSphere===null&&(nn.geometry.boundingSphere=new Yt);for(let c=0;c<o;c++){if(!n[c]||!i[c])continue;let h=s[c];nn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(c,nn.matrixWorld).premultiply(a),this.getBoundingBoxAt(c,nn.geometry.boundingBox),this.getBoundingSphereAt(c,nn.geometry.boundingSphere),nn.raycast(e,ra);for(let u=0,f=ra.length;u<f;u++){let d=ra[u];d.object=this,d.batchId=c,t.push(d)}ra.length=0}nn.material=null,nn.geometry.index=null,nn.geometry.attributes={},nn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._drawRanges=e._drawRanges.map(t=>({...t})),this._reservedRanges=e._reservedRanges.map(t=>({...t})),this._visibility=e._visibility.slice(),this._active=e._active.slice(),this._bounds=e._bounds.map(t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()})),this._maxGeometryCount=e._maxGeometryCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._visibility,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,f=this.perObjectFrustumCulled;f&&($f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),_c.setFromProjectionMatrix($f,e.isWebGPURenderer?Zs:Nn));let d=0;if(this.sortObjects){Kf.copy(this.matrixWorld).invert(),wr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Kf);for(let g=0,p=l.length;g<p;g++)if(l[g]){this.getMatrixAt(g,Ei),this.getBoundingSphereAt(g,Xi).applyMatrix4(Ei);let v=!1;if(f&&(v=!_c.intersectsSphere(Xi)),!v){let _=wr.distanceTo(Xi.center);vc.push(u[g],_)}}let m=vc.list,x=this.customSort;x===null?m.sort(s.transparent?Vv:kv):x.call(this,m,n);for(let g=0,p=m.length;g<p;g++){let v=m[g];c[d]=v.start*a,h[d]=v.count,d++}vc.reset()}else for(let m=0,x=l.length;m<x;m++)if(l[m]){let g=!1;if(f&&(this.getMatrixAt(m,Ei),this.getBoundingSphereAt(m,Xi).applyMatrix4(Ei),g=!_c.intersectsSphere(Xi)),!g){let p=u[m];c[d]=p.start*a,h[d]=p.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}},$t=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qf=new R,jf=new R,ed=new Ke,yc=new Pi,oa=new Yt,qn=class extends et{constructor(e=new Qe,t=new $t){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Qf.fromBufferAttribute(t,i-1),jf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Qf.distanceTo(jf);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=s,e.ray.intersectsSphere(oa)===!1)return;ed.copy(i).invert(),yc.copy(e.ray).applyMatrix4(ed);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new R,h=new R,u=new R,f=new R,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let _=p,E=v-1;_<E;_+=d){let P=m.getX(_),A=m.getX(_+1);if(c.fromBufferAttribute(g,P),h.fromBufferAttribute(g,A),yc.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let V=e.ray.origin.distanceTo(f);V<e.near||V>e.far||t.push({distance:V,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=p,E=v-1;_<E;_+=d){if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),yc.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(f);A<e.near||A>e.far||t.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},td=new R,nd=new R,Rn=class extends qn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)td.fromBufferAttribute(t,i),nd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+td.distanceTo(nd);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends qn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},io=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new Ke,Ah=new Pi,aa=new Yt,la=new R,Xa=class extends et{constructor(e=new Qe,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(i),aa.radius+=s,e.ray.intersectsSphere(aa)===!1)return;id.copy(i).invert(),Ah.copy(e.ray).applyMatrix4(id);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);la.fromBufferAttribute(u,g),sd(la,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)la.fromBufferAttribute(u,m),sd(la,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function sd(r,e,t,n,i,s,o){let a=Ah.distanceSqToPoint(r);if(a<t){let l=new R;Ah.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Rh=class extends Gt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:Ut,this.magFilter=s!==void 0?s:Ut,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},Ch=class extends Gt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Et,this.minFilter=Et,this.generateMipmaps=!1,this.needsUpdate=!0}},nr=class extends Gt{constructor(e,t,n,i,s,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ph=class extends nr{constructor(e,t,n,i,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=sn}},Lh=class extends nr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ui),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},so=class extends Gt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],s=[],o=[],a=new R,l=new Ke;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ct(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Ct(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ir=class extends En{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new Ce,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qa=class extends ir{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var ca=new R,Mc=new Hu,Ec=new Hu,Sc=new Hu,fn=class extends En{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ca.subVectors(i[0],i[1]).add(i[0]),c=ca);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ca.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Mc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Sc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Mc.calc(l),Ec.calc(l),Sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function qv(r,e){let t=1-r;return t*t*e}function Yv(r,e){return 2*(1-r)*r*e}function Zv(r,e){return r*r*e}function Dr(r,e,t,n){return qv(r,e)+Yv(r,t)+Zv(r,n)}function Jv(r,e){let t=1-r;return t*t*t*e}function Kv(r,e){let t=1-r;return 3*t*t*r*e}function $v(r,e){return 3*(1-r)*r*r*e}function Qv(r,e){return r*r*r*e}function Ur(r,e,t,n,i){return Jv(r,e)+Kv(r,t)+$v(r,n)+Qv(r,i)}var ro=class extends En{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,i.x,s.x,o.x,a.x),Ur(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends En{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,i.x,s.x,o.x,a.x),Ur(e,i.y,s.y,o.y,a.y),Ur(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends En{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends En{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends En{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Dr(e,i.x,s.x,o.x),Dr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends En{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Dr(e,i.x,s.x,o.x),Dr(e,i.y,s.y,o.y),Dr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(rd(a,l.x,c.x,h.x,u.x),rd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:fn,CubicBezierCurve:ro,CubicBezierCurve3:Ya,EllipseCurve:ir,LineCurve:oo,LineCurve3:Za,QuadraticBezierCurve:ao,QuadraticBezierCurve3:lo,SplineCurve:co}),Ka=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ja[i.type]().fromJSON(i))}return this}},fi=class extends Ka{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ao(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new ro(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i),new Ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new ir(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class r extends Qe{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,f=new Ce,d=new R,m=new R,x=new R,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=t;v++){let _=n+v*h*i,E=Math.sin(_),P=Math.cos(_);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*E,u.y=e[A].y,u.z=e[A].x*P,o.push(u.x,u.y,u.z),f.x=v/t,f.y=A/(e.length-1),a.push(f.x,f.y);let w=l[3*A+0]*E,V=l[3*A+1],M=l[3*A+0]*P;c.push(w,V,M)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let E=_+v*e.length,P=E,A=E+e.length,w=E+e.length+1,V=E+1;s.push(P,A,V),s.push(w,V,A)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class r extends Yn{constructor(e=1,t=1,n=4,i=8){let s=new fi;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Cn=class r extends Qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new R,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qe=class r extends Qe{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function v(){let E=new R,P=new R,A=0,w=(t-e)/n;for(let V=0;V<=s;V++){let M=[],b=V/s,D=b*(t-e)+e;for(let U=0;U<=i;U++){let J=U/i,F=J*l+a,j=Math.sin(F),ee=Math.cos(F);P.x=D*j,P.y=-b*n+g,P.z=D*ee,u.push(P.x,P.y,P.z),E.set(j,w,ee).normalize(),f.push(E.x,E.y,E.z),d.push(J,1-b),M.push(m++)}x.push(M)}for(let V=0;V<i;V++)for(let M=0;M<s;M++){let b=x[M][V],D=x[M+1][V],U=x[M+1][V+1],J=x[M][V+1];h.push(b,D,J),h.push(D,U,J),A+=6}c.addGroup(p,A,0),p+=A}function _(E){let P=m,A=new Ce,w=new R,V=0,M=E===!0?e:t,b=E===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let D=m;for(let U=0;U<=i;U++){let F=U/i*l+a,j=Math.cos(F),ee=Math.sin(F);w.x=M*ee,w.y=g*b,w.z=M*j,u.push(w.x,w.y,w.z),f.push(0,b,0),A.x=j*.5+.5,A.y=ee*.5*b+.5,d.push(A.x,A.y),m++}for(let U=0;U<i;U++){let J=P+U,F=D+U;E===!0?h.push(F,F+1,J):h.push(F+1,F,J),V+=3}c.addGroup(p,V,E===!0?1:2),p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class r extends qe{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class r extends Qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new R,E=new R,P=new R;for(let A=0;A<t.length;A+=3)d(t[A+0],_),d(t[A+1],E),d(t[A+2],P),l(_,E,P,v)}function l(v,_,E,P){let A=P+1,w=[];for(let V=0;V<=A;V++){w[V]=[];let M=v.clone().lerp(E,V/A),b=_.clone().lerp(E,V/A),D=A-V;for(let U=0;U<=D;U++)U===0&&V===A?w[V][U]=M:w[V][U]=M.clone().lerp(b,U/D)}for(let V=0;V<A;V++)for(let M=0;M<2*(A-V)-1;M++){let b=Math.floor(M/2);M%2===0?(f(w[V][b+1]),f(w[V+1][b]),f(w[V][b])):(f(w[V][b+1]),f(w[V+1][b+1]),f(w[V+1][b]))}}function c(v){let _=new R;for(let E=0;E<s.length;E+=3)_.x=s[E+0],_.y=s[E+1],_.z=s[E+2],_.normalize().multiplyScalar(v),s[E+0]=_.x,s[E+1]=_.y,s[E+2]=_.z}function h(){let v=new R;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let E=g(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;o.push(E,1-P)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],E=o[v+2],P=o[v+4],A=Math.max(_,E,P),w=Math.min(_,E,P);A>.9&&w<.1&&(_<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,_){let E=v*3;_.x=e[E+0],_.y=e[E+1],_.z=e[E+2]}function m(){let v=new R,_=new R,E=new R,P=new R,A=new Ce,w=new Ce,V=new Ce;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),E.set(s[M+6],s[M+7],s[M+8]),A.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),V.set(o[b+4],o[b+5]),P.copy(v).add(_).add(E).divideScalar(3);let D=g(P);x(A,b+0,v,D),x(w,b+2,_,D),x(V,b+4,E,D)}}function x(v,_,E,P){P<0&&v.x===1&&(o[_]=v.x-1),E.x===0&&E.z===0&&(o[_]=P/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Qa=class r extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ha=new R,ua=new R,bc=new R,fa=new oi,ja=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ss*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=fa;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),fa.getNormal(bc),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,E=u[v],P=u[_],A=fa[h[v]],w=fa[h[_]],V=`${E}_${P}`,M=`${P}_${E}`;M in f&&f[M]?(bc.dot(f[M].normal)<=s&&(d.push(A.x,A.y,A.z),d.push(w.x,w.y,w.z)),f[M]=null):V in f||(f[V]={index0:c[v],index1:c[_],normal:bc.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];ha.fromBufferAttribute(a,x),ua.fromBufferAttribute(a,g),d.push(ha.x,ha.y,ha.z),d.push(ua.x,ua.y,ua.z)}this.setAttribute("position",new We(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},On=class extends fi{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new fi().fromJSON(i))}return this}},jv={triangulate:function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=kp(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=sy(r,e,s,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let m=t;m<i;m+=t)u=r[m],f=r[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return ho(s,o,t,a,l,d,0),o}};function kp(r,e,t,n,i){let s,o;if(i===my(r,e,t,n)>0)for(s=e;s<t;s+=n)o=od(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=od(s,r[s],r[s+1],o);return o&&Nl(o,o.next)&&(fo(o),o=o.next),o}function us(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Nl(t,t.next)||bt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(r,e,t,n,i,s,o){if(!r)return;!o&&s&&cy(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?ty(r,n,i,s):ey(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),fo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=ny(us(r),e,t),ho(r,e,t,n,i,s,2)):o===2&&iy(r,e,t,n,i,s):ho(us(r),e,t,n,i,s,1);break}}}function ey(r){let e=r.prev,t=r,n=r.next;if(bt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Xs(i,a,s,l,o,c,m.x,m.y)&&bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ty(r,e,t,n){let i=r.prev,s=r,o=r.next;if(bt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Ih(d,m,e,t,n),v=Ih(x,g,e,t,n),_=r.prevZ,E=r.nextZ;for(;_&&_.z>=p&&E&&E.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Xs(a,h,l,u,c,f,_.x,_.y)&&bt(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=d&&E.x<=x&&E.y>=m&&E.y<=g&&E!==i&&E!==o&&Xs(a,h,l,u,c,f,E.x,E.y)&&bt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Xs(a,h,l,u,c,f,_.x,_.y)&&bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=v;){if(E.x>=d&&E.x<=x&&E.y>=m&&E.y<=g&&E!==i&&E!==o&&Xs(a,h,l,u,c,f,E.x,E.y)&&bt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function ny(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Nl(i,s)&&Vp(i,n,n.next,s)&&uo(i,s)&&uo(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),fo(n),fo(n.next),n=r=s),n=n.next}while(n!==r);return us(n)}function iy(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fy(o,a)){let l=Wp(o,a);o=us(o,o.next),l=us(l,l.next),ho(o,e,t,n,i,s,0),ho(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function sy(r,e,t,n){let i=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=kp(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(uy(c));for(i.sort(ry),s=0;s<i.length;s++)t=oy(i[s],t);return t}function ry(r,e){return r.x-e.x}function oy(r,e){let t=ay(r,e);if(!t)return e;let n=Wp(t,r);return us(n,n.next),us(t,t.next)}function ay(r,e){let t=e,n=-1/0,i,s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===s))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&Xs(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),uo(t,r)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&ly(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function ly(r,e){return bt(r.prev,r,e.prev)<0&&bt(e.next,r,r.next)<0}function cy(r,e,t,n){let i=r;do i.z===0&&(i.z=Ih(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,hy(i)}function hy(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function Ih(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function uy(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Xs(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function fy(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!dy(r,e)&&(uo(r,e)&&uo(e,r)&&py(r,e)&&(bt(r.prev,r,e.prev)||bt(r,e.prev,e))||Nl(r,e)&&bt(r.prev,r,r.next)>0&&bt(e.prev,e,e.next)>0)}function bt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Nl(r,e){return r.x===e.x&&r.y===e.y}function Vp(r,e,t,n){let i=pa(bt(r,e,t)),s=pa(bt(r,e,n)),o=pa(bt(t,n,r)),a=pa(bt(t,n,e));return!!(i!==s&&o!==a||i===0&&da(r,t,e)||s===0&&da(r,n,e)||o===0&&da(t,r,n)||a===0&&da(t,e,n))}function da(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function pa(r){return r>0?1:r<0?-1:0}function dy(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Vp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function uo(r,e){return bt(r.prev,r,r.next)<0?bt(r,e,r.next)>=0&&bt(r,r.prev,e)>=0:bt(r,e,r.prev)<0||bt(r,r.next,e)<0}function py(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Wp(r,e){let t=new Dh(r.i,r.x,r.y),n=new Dh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function od(r,e,t,n){let i=new Dh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Dh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function my(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Wn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ad(e),ld(n,e);let o=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ld(n,t[l]);let a=jv.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ad(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function ld(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var el=class r extends Qe{constructor(e=new On([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:gy,_,E=!1,P,A,w,V;p&&(_=p.getSpacedPoints(h),E=!0,f=!1,P=p.computeFrenetFrames(h,!1),A=new R,w=new R,V=new R),f||(g=0,d=0,m=0,x=0);let M=a.extractPoints(c),b=M.shape,D=M.holes;if(!Wn.isClockWise(b)){b=b.reverse();for(let T=0,W=D.length;T<W;T++){let K=D[T];Wn.isClockWise(K)&&(D[T]=K.reverse())}}let J=Wn.triangulateShape(b,D),F=b;for(let T=0,W=D.length;T<W;T++){let K=D[T];b=b.concat(K)}function j(T,W,K){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),T.clone().addScaledVector(W,K)}let ee=b.length,Se=J.length;function Q(T,W,K){let te,B,le,ce=T.x-W.x,S=T.y-W.y,y=K.x-T.x,G=K.y-T.y,pe=ce*ce+S*S,Te=ce*G-S*y;if(Math.abs(Te)>Number.EPSILON){let Ae=Math.sqrt(pe),be=Math.sqrt(y*y+G*G),Pe=W.x-S/Ae,Ue=W.y+ce/Ae,Ge=K.x-G/be,q=K.y+y/be,k=((Ge-Pe)*G-(q-Ue)*y)/(ce*G-S*y);te=Pe+ce*k-T.x,B=Ue+S*k-T.y;let re=te*te+B*B;if(re<=2)return new Ce(te,B);le=Math.sqrt(re/2)}else{let Ae=!1;ce>Number.EPSILON?y>Number.EPSILON&&(Ae=!0):ce<-Number.EPSILON?y<-Number.EPSILON&&(Ae=!0):Math.sign(S)===Math.sign(G)&&(Ae=!0),Ae?(te=-S,B=ce,le=Math.sqrt(pe)):(te=ce,B=S,le=Math.sqrt(pe/2))}return new Ce(te/le,B/le)}let $=[];for(let T=0,W=F.length,K=W-1,te=T+1;T<W;T++,K++,te++)K===W&&(K=0),te===W&&(te=0),$[T]=Q(F[T],F[K],F[te]);let oe=[],de,X=$.concat();for(let T=0,W=D.length;T<W;T++){let K=D[T];de=[];for(let te=0,B=K.length,le=B-1,ce=te+1;te<B;te++,le++,ce++)le===B&&(le=0),ce===B&&(ce=0),de[te]=Q(K[te],K[le],K[ce]);oe.push(de),X=X.concat(de)}for(let T=0;T<g;T++){let W=T/g,K=d*Math.cos(W*Math.PI/2),te=m*Math.sin(W*Math.PI/2)+x;for(let B=0,le=F.length;B<le;B++){let ce=j(F[B],$[B],te);Z(ce.x,ce.y,-K)}for(let B=0,le=D.length;B<le;B++){let ce=D[B];de=oe[B];for(let S=0,y=ce.length;S<y;S++){let G=j(ce[S],de[S],te);Z(G.x,G.y,-K)}}}let L=m+x;for(let T=0;T<ee;T++){let W=f?j(b[T],X[T],L):b[T];E?(w.copy(P.normals[0]).multiplyScalar(W.x),A.copy(P.binormals[0]).multiplyScalar(W.y),V.copy(_[0]).add(w).add(A),Z(V.x,V.y,V.z)):Z(W.x,W.y,0)}for(let T=1;T<=h;T++)for(let W=0;W<ee;W++){let K=f?j(b[W],X[W],L):b[W];E?(w.copy(P.normals[T]).multiplyScalar(K.x),A.copy(P.binormals[T]).multiplyScalar(K.y),V.copy(_[T]).add(w).add(A),Z(V.x,V.y,V.z)):Z(K.x,K.y,u/h*T)}for(let T=g-1;T>=0;T--){let W=T/g,K=d*Math.cos(W*Math.PI/2),te=m*Math.sin(W*Math.PI/2)+x;for(let B=0,le=F.length;B<le;B++){let ce=j(F[B],$[B],te);Z(ce.x,ce.y,u+K)}for(let B=0,le=D.length;B<le;B++){let ce=D[B];de=oe[B];for(let S=0,y=ce.length;S<y;S++){let G=j(ce[S],de[S],te);E?Z(G.x,G.y+_[h-1].y,_[h-1].x+K):Z(G.x,G.y,u+K)}}}z(),N();function z(){let T=i.length/3;if(f){let W=0,K=ee*W;for(let te=0;te<Se;te++){let B=J[te];ie(B[2]+K,B[1]+K,B[0]+K)}W=h+g*2,K=ee*W;for(let te=0;te<Se;te++){let B=J[te];ie(B[0]+K,B[1]+K,B[2]+K)}}else{for(let W=0;W<Se;W++){let K=J[W];ie(K[2],K[1],K[0])}for(let W=0;W<Se;W++){let K=J[W];ie(K[0]+ee*h,K[1]+ee*h,K[2]+ee*h)}}n.addGroup(T,i.length/3-T,0)}function N(){let T=i.length/3,W=0;Y(F,W),W+=F.length;for(let K=0,te=D.length;K<te;K++){let B=D[K];Y(B,W),W+=B.length}n.addGroup(T,i.length/3-T,1)}function Y(T,W){let K=T.length;for(;--K>=0;){let te=K,B=K-1;B<0&&(B=T.length-1);for(let le=0,ce=h+g*2;le<ce;le++){let S=ee*le,y=ee*(le+1),G=W+te+S,pe=W+B+S,Te=W+B+y,Ae=W+te+y;ne(G,pe,Te,Ae)}}}function Z(T,W,K){l.push(T),l.push(W),l.push(K)}function ie(T,W,K){ae(T),ae(W),ae(K);let te=i.length/3,B=v.generateTopUV(n,i,te-3,te-2,te-1);O(B[0]),O(B[1]),O(B[2])}function ne(T,W,K,te){ae(T),ae(W),ae(te),ae(W),ae(K),ae(te);let B=i.length/3,le=v.generateSideWallUV(n,i,B-6,B-3,B-2,B-1);O(le[0]),O(le[1]),O(le[3]),O(le[1]),O(le[2]),O(le[3])}function ae(T){i.push(l[T*3+0]),i.push(l[T*3+1]),i.push(l[T*3+2])}function O(T){s.push(T.x),s.push(T.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ja[i.type]().fromJSON(i)),new r(n,e.options)}},gy={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Ce(s,o),new Ce(a,l),new Ce(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-u),new Ce(f,1-m),new Ce(x,1-p)]:[new Ce(a,1-l),new Ce(h,1-u),new Ce(d,1-m),new Ce(g,1-p)]}};function xy(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ui=class r extends Di{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},po=class r extends Di{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},tl=class r extends Qe{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new R,m=new Ce;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,_=v,E=v+n+1,P=v+n+2,A=v+1;a.push(_,E,A),a.push(E,P,A)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rr=class r extends Qe{constructor(e=new On([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(i,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(o,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Wn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];Wn.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=Wn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],_=v[0]+u,E=v[1]+u,P=v[2]+u;n.push(_,E,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _y(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function _y(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var dn=class r extends Qe{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,E=0;p===0&&o===0?E=.5/t:p===n&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){let A=P/t;u.x=-e*Math.cos(i+A*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+A*s)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(A+E,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],E=h[p][v],P=h[p+1][v],A=h[p+1][v+1];(p!==0||o>0)&&d.push(_,E,A),(p!==n-1||l<Math.PI)&&d.push(E,P,A)}this.setIndex(d),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},nl=class r extends Di{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Qt=class r extends Qe{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*s,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,v=(i+1)*d+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},il=class r extends Qe{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new R,f=new R,d=new R,m=new R,x=new R,g=new R,p=new R;for(let _=0;_<=n;++_){let E=_/n*s*Math.PI*2;v(E,s,o,e,d),v(E+.01,s,o,e,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let P=0;P<=i;++P){let A=P/i*Math.PI*2,w=-t*Math.cos(A),V=t*Math.sin(A);u.x=d.x+(w*p.x+V*x.x),u.y=d.y+(w*p.y+V*x.y),u.z=d.z+(w*p.z+V*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(P/i)}}for(let _=1;_<=n;_++)for(let E=1;E<=i;E++){let P=(i+1)*(_-1)+(E-1),A=(i+1)*_+(E-1),w=(i+1)*_+E,V=(i+1)*(_-1)+E;a.push(P,A,V),a.push(A,w,V)}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2));function v(_,E,P,A,w){let V=Math.cos(_),M=Math.sin(_),b=P/E*_,D=Math.cos(b);w.x=A*(2+D)*.5*V,w.y=A*(2+D)*M*.5,w.z=A*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},zn=class r extends Qe{constructor(e=new lo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new Ce,h=new R,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function x(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),v(),p()}function g(_){h=e.getPointAt(_/t,h);let E=o.normals[_],P=o.binormals[_];for(let A=0;A<=i;A++){let w=A/i*Math.PI*2,V=Math.sin(w),M=-Math.cos(w);l.x=M*E.x+V*P.x,l.y=M*E.y+V*P.y,l.z=M*E.z+V*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let E=1;E<=i;E++){let P=(i+1)*(_-1)+(E-1),A=(i+1)*_+(E-1),w=(i+1)*_+E,V=(i+1)*(_-1)+E;m.push(P,A,V),m.push(A,w,V)}}function v(){for(let _=0;_<=t;_++)for(let E=0;E<=i;E++)c.x=_/t,c.y=E/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},sl=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,s=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),v=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),s.fromBufferAttribute(o,v),cd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),cd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function cd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var hd=Object.freeze({__proto__:null,BoxGeometry:Ne,CapsuleGeometry:$a,CircleGeometry:Cn,ConeGeometry:sr,CylinderGeometry:qe,DodecahedronGeometry:Qa,EdgesGeometry:ja,ExtrudeGeometry:el,IcosahedronGeometry:Ui,LatheGeometry:Yn,OctahedronGeometry:po,PlaneGeometry:ut,PolyhedronGeometry:Di,RingGeometry:tl,ShapeGeometry:rr,SphereGeometry:dn,TetrahedronGeometry:nl,TorusGeometry:Qt,TorusKnotGeometry:il,TubeGeometry:zn,WireframeGeometry:sl}),rl=class extends Zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},or=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},di=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ar=class extends di{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ol=class extends Zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},al=class extends Zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ll=class extends Zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},cl=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends Zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new He(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},ul=class extends $t{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ns(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Xp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function qp(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Uh(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function zu(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}function vy(r,e,t,n,i=30){let s=r.clone();s.name=e;let o=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<t||m>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=ns(u,c.times.constructor),c.values=ns(f,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s}function yy(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,x;if(s<=a.times[0]){let p=h,v=u-h;x=a.values.slice(p,v)}else if(s>=a.times[m]){let p=m*u+h,v=p+u-h;x=a.values.slice(p,v)}else{let p=a.createInterpolant(),v=h,_=u-h;p.evaluate(s),x=p.resultBuffer.slice(v,_)}l==="quaternion"&&new Ht().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let p=0;p<g;++p){let v=p*d+f;if(l==="quaternion")Ht.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let _=d-f*2;for(let E=0;E<_;++E)c.values[v+E]-=x[E]}}}return r.blendMode=Du,r}var My={convertArray:ns,isTypedArray:Xp,getKeyframeOrder:qp,sortedArray:Uh,flattenJSON:zu,subclip:vy,makeClipAdditive:yy},fs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends fs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:es,endingEnd:es}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ts:s=e,a=2*t-n;break;case Gr:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ts:o=e,l=2*n-t;break;case Gr:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,E=d*g-d*x;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+v*o[c+P]+_*o[l+P]+E*o[u+P];return s}},mo=class extends fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},dl=class extends fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Xp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Aa,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=zr;var pi=class extends Sn{};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Hr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Sn{};go.prototype.ValueTypeName="color";var ds=class extends Sn{};ds.prototype.ValueTypeName="number";var pl=class extends fs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ni=class extends Sn{InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.DefaultInterpolation=zr;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends Sn{};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Hr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Sn{};ps.prototype.ValueTypeName="vector";var ms=class{constructor(e,t=-1,n,i=Il){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Sy(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Sn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=qp(l);l=Uh(l,1,h),c=Uh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ds(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];zu(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new ds(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(ps,d+".position",f,"pos",i),n(Ni,d+".quaternion",f,"rot",i),n(ps,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ey(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return go;case"quaternion":return Ni;case"bool":case"boolean":return pi;case"string":return mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Sy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ey(r.type);if(r.times===void 0){let t=[],n=[];zu(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var ai={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},xo=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Yp=new xo,on=class{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};on.DEFAULT_MATERIAL_NAME="__DEFAULT";var ni={},Nh=class extends Error{constructor(e,t){super(e),this.response=t}},Gn=class extends on{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ai.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ni[e]!==void 0){ni[e].push({onLoad:t,onProgress:n,onError:i});return}ni[e]=[],ni[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ni[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:E})=>{if(_)p.close();else{x+=E.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let A=0,w=h.length;A<w;A++){let V=h[A];V.onProgress&&V.onProgress(P)}p.enqueue(E),v()}})}}});return new Response(g)}else throw new Nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ai.add(e,c);let h=ni[e];delete ni[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete ni[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Fh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Gn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=ms.parse(e[n]);t.push(i)}return t}},Bh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=this,o=[],a=new nr,l=new Gn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let d=s.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Ut),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=s.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Ut),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},gs=class extends on{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ai.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=qr("img");function l(){h(),ai.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}},Oh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=new os;s.colorSpace=St;let o=new gs(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}},Hh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Bn,a=new Gn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:sn,o.wrapT=c.wrapT!==void 0?c.wrapT:sn,o.magFilter=c.magFilter!==void 0?c.magFilter:Ut,o.minFilter=c.minFilter!==void 0?c.minFilter:Ut,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0?o.colorSpace=c.colorSpace:c.encoding!==void 0&&(o.encoding=c.encoding),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Ci),c.mipmapCount===1&&(o.minFilter=Ut),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},zh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=new Gt,o=new gs(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Zn=class extends et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},lr=class extends Zn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Tc=new Ke,ud=new R,fd=new R,_o=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gh=class extends _o{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ml=class extends Zn{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dd=new Ke,Ar=new R,wc=new R,kh=class extends _o{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ar),wc.copy(n.position),wc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wc),n.updateMatrixWorld(),i.makeTranslation(-Ar.x,-Ar.y,-Ar.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}},Fi=class extends Zn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vh=class extends _o{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Zn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gl=class extends Zn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},xl=class extends Zn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},_l=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new R)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},vl=class extends Zn{constructor(e=new _l,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},yl=class r extends on{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,o=new Gn(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let i=r.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let o=e.uniforms[s];switch(i.uniforms[s]={},o.type){case"t":i.uniforms[s].value=n(o.value);break;case"c":i.uniforms[s].value=new He().setHex(o.value);break;case"v2":i.uniforms[s].value=new Ce().fromArray(o.value);break;case"v3":i.uniforms[s].value=new R().fromArray(o.value);break;case"v4":i.uniforms[s].value=new pt().fromArray(o.value);break;case"m3":i.uniforms[s].value=new rt().fromArray(o.value);break;case"m4":i.uniforms[s].value=new Ke().fromArray(o.value);break;default:i.uniforms[s].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new Ce().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}static createMaterialFromType(e){let t={ShadowMaterial:rl,SpriteMaterial:to,RawShaderMaterial:or,ShaderMaterial:gt,PointsMaterial:io,MeshPhysicalMaterial:ar,MeshStandardMaterial:di,MeshPhongMaterial:ol,MeshToonMaterial:al,MeshNormalMaterial:ll,MeshLambertMaterial:cl,MeshDepthMaterial:jr,MeshDistanceMaterial:eo,MeshBasicMaterial:zt,MeshMatcapMaterial:hl,LineDashedMaterial:ul,LineBasicMaterial:$t,Material:Zt};return new t[e]}},vo=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},_s=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ml=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Gn(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=s(d,g.buffer),v=ks(g.type,p),_=new hs(v,g.stride);return _.uuid=g.uuid,t[m]=_,_}function s(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new _s:new Qe,a=e.data.index;if(a!==void 0){let d=ks(a.type,a.array);o.setIndex(new lt(d,1))}let l=e.data.attributes;for(let d in l){let m=l[d],x;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);x=new Ii(g,m.itemSize,m.offset,m.normalized)}else{let g=ks(m.type,m.array),p=m.isInstancedBufferAttribute?wt:lt;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(d,x)}let c=e.data.morphAttributes;if(c)for(let d in c){let m=c[d],x=[];for(let g=0,p=m.length;g<p;g++){let v=m[g],_;if(v.isInterleavedBufferAttribute){let E=i(e.data,v.data);_=new Ii(E,v.itemSize,v.offset,v.normalized)}else{let E=ks(v.type,v.array);_=new lt(E,v.itemSize,v.normalized)}v.name!==void 0&&(_.name=v.name),x.push(_)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=e.data.boundingSphere;if(f!==void 0){let d=new R;f.center!==void 0&&d.fromArray(f.center),o.boundingSphere=new Yt(d,f.radius)}return e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Wh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=this,o=this.path===""?vo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new Gn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?vo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new Gn(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let o=await s.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,s,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,s),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new On().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=new ka().fromJSON(e[s],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Ml;for(let s=0,o=e.length;s<o;s++){let a,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in hd?a=hd[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new yl;s.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=ms.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function o(l){return n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:ks(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new xo(t);s=new gs(l),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new Bn(p.data,p.width,p.height)))}i[u.uuid]=new ri(d)}else{let d=a(u.url);i[u.uuid]=new ri(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:ks(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new gs(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=await s(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Bn(m.data,m.width,m.height)))}n[l.uuid]=new ri(h)}else{let h=await s(l.url);n[l.uuid]=new ri(h)}}}return n}parseTextures(e,t){function n(s,o){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),o[s])}let i={};if(e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=e[s];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,h;Array.isArray(c)?(h=new os,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Bn:h=new Gt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,by)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],pd),h.wrapT=n(a.wrap[1],pd)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.encoding!==void 0&&(h.encoding=a.encoding),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,md)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,md)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,s){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new cs,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new He(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new tr(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Oa(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity);break;case"PerspectiveCamera":o=new Nt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Li(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new gl(e.color,e.intensity);break;case"DirectionalLight":o=new xs(e.color,e.intensity);break;case"PointLight":o=new Fi(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new xl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new ml(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay);break;case"HemisphereLight":o=new lr(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new vl().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),o=new Ga(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),o=new Ze(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new Kt(h,u,f),o.instanceMatrix=new wt(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new wt(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),o=new Va(e.maxGeometryCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._visibility=e.visibility,o._active=e.active,o._bounds=e.bounds.map(x=>{let g=new Jt;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);let p=new Yt;return p.radius=x.sphereRadius,p.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:p}}),o._maxGeometryCount=e.maxGeometryCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._geometryCount=e.geometryCount,o._matricesTexture=c(e.matricesTexture.uuid);break;case"LOD":o=new za;break;case"Line":o=new qn(a(e.geometry),l(e.material));break;case"LineLoop":o=new Wa(a(e.geometry),l(e.material));break;case"LineSegments":o=new Rn(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Xa(a(e.geometry),l(e.material));break;case"Sprite":o=new Ha(l(e.material));break;case"Group":o=new mt;break;case"Bone":o=new no;break;default:o=new et}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,s))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(s[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}},by={UVMapping:Pl,CubeReflectionMapping:ui,CubeRefractionMapping:Ri,EquirectangularReflectionMapping:Fr,EquirectangularRefractionMapping:Br,CubeUVReflectionMapping:ur},pd={RepeatWrapping:Tt,ClampToEdgeWrapping:sn,MirroredRepeatWrapping:Or},md={NearestFilter:Et,NearestMipmapNearestFilter:Pa,NearestMipmapLinearFilter:Cr,LinearFilter:Ut,LinearMipmapNearestFilter:Tu,LinearMipmapLinearFilter:Ci},Xh=class extends on{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ai.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ai.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ai.add(e,l),s.manager.itemStart(e)}},ma,yo=class{static getContext(){return ma===void 0&&(ma=new(window.AudioContext||window.webkitAudioContext)),ma}static setContext(e){ma=e}},qh=class extends on{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Gn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);yo.getContext().decodeAudioData(c,function(u){t(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),s.manager.itemError(e)}}},gd=new Ke,xd=new Ke,qi=new Ke,Yh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Nt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Nt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,qi.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,o=t.near*Math.tan(ss*t.fov*.5)/t.zoom,a,l;xd.elements[12]=-i,gd.elements[12]=i,a=-o*t.aspect+s,l=o*t.aspect+s,qi.elements[0]=2*t.near/(l-a),qi.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(qi),a=-o*t.aspect-s,l=o*t.aspect-s,qi.elements[0]=2*t.near/(l-a),qi.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(qi)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(xd),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(gd)}},cr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_d(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=_d();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function _d(){return(typeof performance>"u"?Date:performance).now()}var Yi=new R,vd=new Ht,Ty=new R,Zi=new R,Zh=class extends et{constructor(){super(),this.type="AudioListener",this.context=yo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new cr}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Yi,vd,Ty),Zi.set(0,0,-1).applyQuaternion(vd),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Yi.x,i),t.positionY.linearRampToValueAtTime(Yi.y,i),t.positionZ.linearRampToValueAtTime(Yi.z,i),t.forwardX.linearRampToValueAtTime(Zi.x,i),t.forwardY.linearRampToValueAtTime(Zi.y,i),t.forwardZ.linearRampToValueAtTime(Zi.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(Yi.x,Yi.y,Yi.z),t.setOrientation(Zi.x,Zi.y,Zi.z,n.x,n.y,n.z)}},El=class extends et{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},Ji=new R,yd=new Ht,wy=new R,Ki=new R,Jh=class extends El{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ji,yd,wy),Ki.set(0,0,1).applyQuaternion(yd);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ji.x,n),t.positionY.linearRampToValueAtTime(Ji.y,n),t.positionZ.linearRampToValueAtTime(Ji.z,n),t.orientationX.linearRampToValueAtTime(Ki.x,n),t.orientationY.linearRampToValueAtTime(Ki.y,n),t.orientationZ.linearRampToValueAtTime(Ki.z,n)}else t.setPosition(Ji.x,Ji.y,Ji.z),t.setOrientation(Ki.x,Ki.y,Ki.z)}},Kh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Sl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ht.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;Ht.multiplyQuaternionsFlat(e,o,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Gu="\\[\\]\\.:\\/",Ay=new RegExp("["+Gu+"]","g"),ku="[^"+Gu+"]",Ry="[^"+Gu.replace("\\.","")+"]",Cy=/((?:WC+[\/:])*)/.source.replace("WC",ku),Py=/(WCOD+)?/.source.replace("WCOD",Ry),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Dy=new RegExp("^"+Cy+Py+Ly+Iy+"$"),Uy=["material","materials","bones","map"],$h=class{constructor(e,t,n){let i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ay,"")}static parseTrackName(e){let t=Dy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Uy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=$h;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,o=s.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=t[d];if(m===void 0){m=l++,t[d]=m,e.push(f);for(let x=0,g=o;x!==g;++x)s[x].push(new dt(f,n[x],i[x]))}else if(m<c){a=e[m];let x=--c,g=e[x];t[g.uuid]=m,e[m]=g,t[d]=x,e[x]=f;for(let p=0,v=o;p!==v;++p){let _=s[p],E=_[x],P=_[m];_[m]=E,P===void 0&&(P=new dt(f,n[p],i[p])),_[x]=P}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let u=s++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,m=i;d!==m;++d){let x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<s){let f=--s,d=e[f],m=--o,x=e[m];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let g=0,p=i;g!==p;++g){let v=n[g],_=v[f],E=v[m];v[u]=_,v[f]=E,v.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=s.length,n[e]=i,o.push(e),a.push(t),s.push(u);for(let f=h,d=l.length;f!==d;++f){let m=l[f];u[f]=new dt(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}},bl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:es,endingEnd:es};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=mp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Du:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Il:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===gp;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===pp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ts,i.endingEnd=ts):(e?i.endingStart=this.zeroSlopeAtStart?ts:es:i.endingStart=Gr,t?i.endingEnd=this.zeroSlopeAtEnd?ts:es:i.endingEnd=Gr)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Ny=new Float32Array(1),jh=class extends Hn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new Sl(dt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new mo(new Float32Array(2),new Float32Array(2),1,Ny),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?ms.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Il),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new bl(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?ms.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},eu=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},Fy=0,tu=class extends Hn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Fy++}),this.name="",this.usage=Xr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<s.length;o++)this.uniforms.push(s[o].clone())}return this}clone(){return new this.constructor().copy(this)}},nu=class extends hs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},iu=class{constructor(e,t,n,i,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},su=class{constructor(e,t,n=0,i=1/0){this.ray=new Pi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return ru(e,this,n,t),n.sort(Md),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ru(e[i],this,n,t);return n.sort(Md),n}};function Md(r,e){return r.distance-e.distance}function ru(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,o=i.length;s<o;s++)ru(i[s],e,t,!0)}}var ou=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},au=class{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Ed=new Ce,lu=class{constructor(e=new Ce(1/0,1/0),t=new Ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ed.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ed).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Sd=new R,ga=new R,cu=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Sd.subVectors(e,this.start),ga.subVectors(this.end,this.start);let n=ga.dot(ga),s=ga.dot(Sd)/n;return t&&(s=Ct(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},bd=new R,hu=class extends et{constructor(e,t){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Qe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new We(i,3));let s=new $t({fog:!1,toneMapped:!1});this.cone=new Rn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),bd.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(bd),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Si=new R,xa=new Ke,Ac=new Ke,uu=class extends Rn{constructor(e){let t=Zp(e),n=new Qe,i=[],s=[],o=new He(0,0,1),a=new He(0,1,0);for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new We(i,3)),n.setAttribute("color",new We(s,3));let l=new $t({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Ac.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(xa.multiplyMatrices(Ac,a.matrixWorld),Si.setFromMatrixPosition(xa),i.setXYZ(o,Si.x,Si.y,Si.z),xa.multiplyMatrices(Ac,a.parent.matrixWorld),Si.setFromMatrixPosition(xa),i.setXYZ(o+1,Si.x,Si.y,Si.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function Zp(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push.apply(e,Zp(r.children[t]));return e}var fu=class extends Ze{constructor(e,t,n){let i=new dn(t,4,2),s=new zt({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},By=new R,Td=new He,wd=new He,du=class extends et{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new po(t);i.rotateY(Math.PI*.5),this.material=new zt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),o=new Float32Array(s.count*3);i.setAttribute("color",new lt(o,3)),this.add(new Ze(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Td.copy(this.light.color),wd.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Td:wd;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(By.setFromMatrixPosition(this.light.matrixWorld).negate())}},pu=class extends Rn{constructor(e=10,t=10,n=4473924,i=8947848){n=new He(n),i=new He(i);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=f===s?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Qe;h.setAttribute("position",new We(l,3)),h.setAttribute("color",new We(c,3));let u=new $t({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},mu=class extends Rn{constructor(e=10,t=16,n=8,i=64,s=4473924,o=8947848){s=new He(s),o=new He(o);let a=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let x=u&1?s:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?s:o,d=e-e/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;a.push(g,0,p),l.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,a.push(g,0,p),l.push(f.r,f.g,f.b)}}let c=new Qe;c.setAttribute("position",new We(a,3)),c.setAttribute("color",new We(l,3));let h=new $t({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Ad=new R,_a=new R,Rd=new R,gu=class extends et{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Qe;i.setAttribute("position",new We([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new $t({fog:!1,toneMapped:!1});this.lightPlane=new qn(i,s),this.add(this.lightPlane),i=new Qe,i.setAttribute("position",new We([0,0,0,0,0,1],3)),this.targetLine=new qn(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Ad.setFromMatrixPosition(this.light.matrixWorld),_a.setFromMatrixPosition(this.light.target.matrixWorld),Rd.subVectors(_a,Ad),this.lightPlane.lookAt(_a),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(_a),this.targetLine.scale.z=Rd.length()}},va=new R,Rt=new js,xu=class extends Rn{constructor(e){let t=new Qe,n=new $t({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){l(m),l(x)}function l(m){i.push(0,0,0),s.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new We(i,3)),t.setAttribute("color",new We(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new He(16755200),h=new He(16711680),u=new He(43775),f=new He(16777215),d=new He(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,s){let a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,n=1,i=1;Rt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Dt("c",t,e,Rt,0,0,-1),Dt("t",t,e,Rt,0,0,1),Dt("n1",t,e,Rt,-n,-i,-1),Dt("n2",t,e,Rt,n,-i,-1),Dt("n3",t,e,Rt,-n,i,-1),Dt("n4",t,e,Rt,n,i,-1),Dt("f1",t,e,Rt,-n,-i,1),Dt("f2",t,e,Rt,n,-i,1),Dt("f3",t,e,Rt,-n,i,1),Dt("f4",t,e,Rt,n,i,1),Dt("u1",t,e,Rt,n*.7,i*1.1,-1),Dt("u2",t,e,Rt,-n*.7,i*1.1,-1),Dt("u3",t,e,Rt,0,i*2,-1),Dt("cf1",t,e,Rt,-n,0,1),Dt("cf2",t,e,Rt,n,0,1),Dt("cf3",t,e,Rt,0,-i,1),Dt("cf4",t,e,Rt,0,i,1),Dt("cn1",t,e,Rt,-n,0,-1),Dt("cn2",t,e,Rt,n,0,-1),Dt("cn3",t,e,Rt,0,-i,-1),Dt("cn4",t,e,Rt,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Dt(r,e,t,n,i,s,o){va.set(i,s,o).unproject(n);let a=e[r];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],va.x,va.y,va.z)}}var ya=new Jt,_u=class extends Rn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),s=new Qe;s.setIndex(new lt(n,1)),s.setAttribute("position",new lt(i,3)),super(s,new $t({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ya.setFromObject(this.object),ya.isEmpty())return;let t=ya.min,n=ya.max,i=this.geometry.attributes.position,s=i.array;s[0]=n.x,s[1]=n.y,s[2]=n.z,s[3]=t.x,s[4]=n.y,s[5]=n.z,s[6]=t.x,s[7]=t.y,s[8]=n.z,s[9]=n.x,s[10]=t.y,s[11]=n.z,s[12]=n.x,s[13]=n.y,s[14]=t.z,s[15]=t.x,s[16]=n.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=n.x,s[22]=t.y,s[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},vu=class extends Rn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Qe;s.setIndex(new lt(n,1)),s.setAttribute("position",new We(i,3)),super(s,new $t({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},yu=class extends qn{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Qe;o.setAttribute("position",new We(s,3)),o.computeBoundingSphere(),super(o,new $t({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Qe;l.setAttribute("position",new We(a,3)),l.computeBoundingSphere(),this.add(new Ze(l,new zt({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Cd=new R,Ma,Rc,Mu=class extends et{constructor(e=new R(0,0,1),t=new R(0,0,0),n=1,i=16776960,s=n*.2,o=s*.2){super(),this.type="ArrowHelper",Ma===void 0&&(Ma=new Qe,Ma.setAttribute("position",new We([0,0,0,0,1,0],3)),Rc=new qe(0,.5,1,5,1),Rc.translate(0,-.5,0)),this.position.copy(t),this.line=new qn(Ma,new $t({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ze(Rc,new zt({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Cd.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Cd,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Eu=class extends Rn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Qe;i.setAttribute("position",new We(t,3)),i.setAttribute("color",new We(n,3));let s=new $t({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new He,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Su=class{constructor(){this.type="ShapePath",this.color=new He,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new fi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let v=[];for(let _=0,E=p.length;_<E;_++){let P=p[_],A=new On;A.curves=P.curves,v.push(A)}return v}function n(p,v){let _=v.length,E=!1;for(let P=_-1,A=0;A<_;P=A++){let w=v[P],V=v[A],M=V.x-w.x,b=V.y-w.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(w=v[A],M=-M,V=v[P],b=-b),p.y<w.y||p.y>V.y)continue;if(p.y===w.y){if(p.x===w.x)return!0}else{let D=b*(p.x-w.x)-M*(p.y-w.y);if(D===0)return!0;if(D<0)continue;E=!E}}else{if(p.y!==w.y)continue;if(V.x<=p.x&&p.x<=w.x||w.x<=p.x&&p.x<=V.x)return!0}}return E}let i=Wn.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,l,c=[];if(s.length===1)return a=s[0],l=new On,l.curves=a.curves,c.push(l),c;let h=!i(s[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,v=s.length;p<v;p++)a=s[p],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new On,p:x},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:x[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,v=0;for(let _=0,E=f.length;_<E;_++)u[_]=[];for(let _=0,E=f.length;_<E;_++){let P=d[_];for(let A=0;A<P.length;A++){let w=P[A],V=!0;for(let M=0;M<f.length;M++)n(w.p,f[M].p)&&(_!==M&&v++,V?(V=!1,u[M].push(w)):p=!0);V&&u[_].push(w)}}v>0&&p===!1&&(d=u)}let g;for(let p=0,v=f.length;p<v;p++){l=f[p].s,c.push(l),g=d[p];for(let _=0,E=g.length;_<E;_++)l.holes.push(g[_].h)}return c}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);var Fl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Oy=new Li(-1,1,1,-1,0,1),Vu=class extends Qe{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},Hy=new Vu,Oi=class{constructor(e){this._mesh=new Ze(Hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Oy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Bl=class extends bn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gi.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Oi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bo=class extends bn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Ol=class extends bn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Hl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bl(Fl),this.copyPass.material.blending=Fn,this.clock=new cr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bo!==void 0&&(o instanceof bo?n=!0:o instanceof Ol&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zl=class extends bn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Jp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dr=class r extends bn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(s,o,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ft(s,o,{type:un});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ft(s,o,{type:un});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let a=Jp;this.highPassUniforms=gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ce(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Fl;this.copyUniforms=gi.clone(h.uniforms),this.blendMaterial=new gt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new zt,this.fsQuad=new Oi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};dr.BlurDirectionX=new Ce(1,0);dr.BlurDirectionY=new Ce(0,1);var Kp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Gl=class extends bn{constructor(){super();let e=Kp;this.uniforms=gi.clone(e.uniforms),this.material=new or({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Oi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cl&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function kl(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Qe,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=$p(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=$p(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function $p(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.array.length}let o=new e(s),a=0;for(let c=0;c<r.length;++c)o.set(r[c].array,a),a+=r[c].array.length;let l=new lt(o,t,n);return i!==void 0&&(l.gpuType=i),l}var pr=`
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*vnoise(p); p*=2.03; a*=0.5; } return v; }
`,vt={HALL:{x0:-2.5,x1:2.5,z0:-.8,z1:.8,deck:.5,roof:1.42},AXY:.62,CT:[[8.2,-2.4,1],[12.6,-.6,.94]],CHIM:[.4,-6.6],SUB:[6.6,34.6],LINE:[[5.2,3.9],[5.6,8.4],[6.3,13],[6.9,17.6],[7.2,22.4],[7.2,30.2],[6.9,33.4]],ROAD:[[9.7,5.2],[9.9,7.5],[10.5,13.5],[10.9,19.5],[11,24],[11,30],[10.7,34.5],[10.4,42],[10.2,60]]},pn=r=>26.9+1.1*Math.sin(r*.09+.5)+.5*Math.sin(r*.23+2),mn=2.3;function mr(r){let e=[0];for(let t=1;t<r.length;t++)e.push(e[t-1]+Math.hypot(r[t][0]-r[t-1][0],r[t][1]-r[t-1][1]));return{pts:r,len:e[e.length-1],at(t){t=Math.max(0,Math.min(e[e.length-1]-1e-6,t));let n=1;for(;e[n]<t;)n++;let i=(t-e[n-1])/(e[n]-e[n-1]),s=r[n-1],o=r[n],a=e[n]-e[n-1];return{x:s[0]+(o[0]-s[0])*i,z:s[1]+(o[1]-s[1])*i,dx:(o[0]-s[0])/a,dz:(o[1]-s[1])/a}}}}function Qp(r){let e=7,t=()=>(e=e*16807%2147483647)/2147483647,n=X=>{e=X},i=Math.min(8,r.capabilities.getMaxAnisotropy()),s=[],o={t:{value:0}},a={value:500},l=X=>(s.push(X),X);function c(X,L,z,N){let Y=document.createElement("canvas");Y.width=X,Y.height=L;let Z=Y.getContext("2d");z(Z,X,L);let ie=new so(Y);return N&&(ie.colorSpace=St),ie.anisotropy=i,s.push(ie),ie}let h=X=>l(new ar(X)),u=X=>l(new di(X)),f=(X,L,z,N)=>l(new zt(Object.assign({color:new He(X,L,z)},N||{}))),d=new R(0,1,0),m=new R,x=new Ht,g=new Ke,p=new R,v=new R,_=(()=>{let X=new Ne(1,1,.22);X.translate(0,0,-.39);let L=new Ne(.22,1,1);return L.translate(-.39,0,0),kl([X.toNonIndexed(),L.toNonIndexed()])})();function E(X,L,z,N,Y){let Z=N==="angle"?_:N==="box"?new Ne(1,1,1):new qe(1,1,1,Y||7,1,!0),ie=new Kt(Z,L,X.length);return X.forEach((ne,ae)=>{let O=ne[0],T=ne[1],W=ne[2]||z;m.set(T[0]-O[0],T[1]-O[1],T[2]-O[2]);let K=m.length();x.setFromUnitVectors(d,m.normalize()),p.set(W*(N?2:1),K,W*(N?2:1)),v.set((O[0]+T[0])/2,(O[1]+T[1])/2,(O[2]+T[2])/2),g.compose(v,x,p),ie.setMatrixAt(ae,g)}),ie.frustumCulled=!1,ie}function P(X,L,z,N,Y,Z,ie,ne){let ae=new Ze(new Ne(X,L,z),N);return ae.position.set(Y,Z,ie),ne&&ne.add(ae),ae}function A(X,L,z,N,Y,Z,ie,ne,ae){let O=new Ze(new qe(X,L,z,ae||24),N);return O.position.set(Y,Z,ie),ne&&ne.add(O),O}function w(){let X=new Map,L=new et;return{add(z,N,Y,Z,ie,ne,ae,O,T,W,K){L.position.set(Y||0,Z||0,ie||0),L.rotation.set(ne||0,ae||0,O||0),L.scale.set(T||1,W===void 0?T||1:W,K===void 0?T||1:K),L.updateMatrix();let te=z.index?z.toNonIndexed():z.clone();return te.applyMatrix4(L.matrix),["color","uv1","uv2"].forEach(B=>te.hasAttribute(B)&&te.deleteAttribute(B)),te.attributes.uv||te.setAttribute("uv",new lt(new Float32Array(te.attributes.position.count*2),2)),X.has(N)||X.set(N,[]),X.get(N).push(te),te},geo(z,N){z.index&&(z=z.toNonIndexed()),["color","uv1","uv2"].forEach(Y=>z.hasAttribute(Y)&&z.deleteAttribute(Y)),z.attributes.uv||z.setAttribute("uv",new lt(new Float32Array(z.attributes.position.count*2),2)),X.has(N)||X.set(N,[]),X.get(N).push(z)},flush(z){let N=[];return X.forEach((Y,Z)=>{let ie=kl(Y,!1);if(!ie)return;let ne=new Ze(ie,Z);z.add(ne),N.push(ne),Y.forEach(ae=>ae.dispose())}),X.clear(),N}}}function V(X,L,z,N,Y){let Z=new Kt(X,L,Math.max(1,z.length)),ie=new et;return z.forEach((ne,ae)=>{ie.position.set(ne[0],ne[1],ne[2]),ie.rotation.set(ne[4]||0,ne[5]||0,ne[6]||0),ie.scale.setScalar(ne[3]||Y||1),ie.updateMatrix(),Z.setMatrixAt(ae,ie.matrix)}),Z.count=z.length,Z.frustumCulled=!1,N&&N.add(Z),Z}let M=c(128,128,(X,L)=>{let z=X.createRadialGradient(L/2,L/2,0,L/2,L/2,L/2);z.addColorStop(0,"rgba(255,255,255,1)"),z.addColorStop(.25,"rgba(255,255,255,.35)"),z.addColorStop(1,"rgba(255,255,255,0)"),X.fillStyle=z,X.fillRect(0,0,L,L)},!1);function b(X,L,z){z=z||{};let N=Math.max(1,X.length),Y=new Float32Array(N*3),Z=new Float32Array(N),ie=new Float32Array(N*3),ne=new Float32Array(N),ae=new Float32Array(N);X.forEach((B,le)=>{Y.set([B[0],B[1],B[2]],le*3),Z[le]=B[3],ie.set([B[4]??1,B[5]??.75,B[6]??.45],le*3),ne[le]=B[7]??-1,ae[le]=B[8]??0});let O=new _s;O.setAttribute("position",new lt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),O.setIndex([0,1,2,0,2,3]);let T=new wt(Y,3),W=new wt(ie,3);z.dyn&&(T.setUsage(So),W.setUsage(So)),O.setAttribute("aP",T),O.setAttribute("aS",new wt(Z,1)),O.setAttribute("aC",W),O.setAttribute("aD",new wt(ne,1)),O.setAttribute("aB",new wt(ae,1)),O.instanceCount=X.length;let K=l(new gt({uniforms:{uK:{value:1},uLit:{value:2},uT:o.t,uMin:{value:z.min||0}},transparent:!0,depthWrite:!1,blending:Xn,fog:!1,vertexShader:`attribute vec3 aP; attribute float aS; attribute vec3 aC; attribute float aD; attribute float aB; uniform float uLit; uniform float uT; uniform float uMin; varying vec2 vUv; varying vec3 vC;
        void main(){ vUv = position.xy + 0.5; float on = 1.0;
          if (aD >= 0.0) { float k = clamp((uLit - aD) / 0.035, 0.0, 1.0); float fl = k < 1.0 ? step(0.45, fract(sin(floor(uT * 24.0) + aD * 913.0) * 43758.5)) : 1.0; on = k * fl; }
          if (aB > 0.0) on *= 0.06 + 0.94 * step(0.62, fract(uT * aB + aD * 7.31 + aP.x * 0.37));
          vC = aC * on; vec4 mv = modelViewMatrix * vec4(aP, 1.0); float sz = max(aS, uMin * -mv.z); mv.xy += position.xy * sz * step(0.001, on); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform float uK; varying vec2 vUv; varying vec3 vC; void main(){ float r = length(vUv - 0.5) * 2.0; float a = (exp(-r * r * 9.0) * 0.85 + exp(-r * r * 60.0) * 0.6) * smoothstep(1.0, 0.7, r); gl_FragColor = vec4(vC * a * uK, 1.0); }"})),te=new Ze(O,K);return te.frustumCulled=!1,te.renderOrder=5,L&&L.add(te),{mesh:te,mat:K,P:Y,C:ie,up(){T.needsUpdate=!0,W.needsUpdate=!0}}}function D(X,L,z,N,Y,Z){let ie=X.distanceTo(L),ne=new qe(z*.1,z,ie,24,1,!0);ne.translate(0,-ie/2,0);let ae=l(new gt({uniforms:{uC:{value:new He(N)},uK:{value:Y}},transparent:!0,depthWrite:!1,blending:Xn,side:Pt,fog:!1,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = -position.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform vec3 uC; uniform float uK; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.5); float q = clamp(vY / ${ie.toFixed(4)}, 0.0, 1.0); float d = exp(-q * 2.2) * smoothstep(1.0, 0.5, q) * smoothstep(0.0, 0.06, q); gl_FragColor = vec4(uC * f * d * uK, 1.0); }`})),O=new Ze(ne,ae);return O.position.copy(X),O.quaternion.setFromUnitVectors(new R(0,-1,0),L.clone().sub(X).normalize()),O.renderOrder=4,Z&&Z.add(O),O}let U=c(256,256,(X,L)=>{for(let z=0;z<70;z++){let N=t()*6.283,Y=Math.pow(t(),.8)*L*.27,Z=L/2+Math.cos(N)*Y,ie=L/2+Math.sin(N)*Y,ne=L*(.06+t()*.16),ae=X.createRadialGradient(Z,ie,0,Z,ie,ne);ae.addColorStop(0,"rgba(255,255,255,"+(.16+t()*.16)+")"),ae.addColorStop(1,"rgba(255,255,255,0)"),X.fillStyle=ae,X.fillRect(0,0,L,L)}},!1);function J(X,L,z){z=z||{};let N=new Float32Array(X*3),Y=new Float32Array(X),Z=new Float32Array(X),ie=new Float32Array(X);for(let te=0;te<X;te++)ie[te]=t()*6.283;let ne=new _s;ne.setAttribute("position",new lt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),ne.setIndex([0,1,2,0,2,3]);let ae=new wt(N,3),O=new wt(Y,1),T=new wt(Z,1);[ae,O,T].forEach(te=>te.setUsage(So)),ne.setAttribute("aP",ae),ne.setAttribute("aS",O),ne.setAttribute("aA",T),ne.setAttribute("aR",new wt(ie,1)),ne.instanceCount=X;let W=l(new gt({uniforms:{uMap:{value:U},uW:{value:new He(z.warm||16756848)},uC:{value:new He(z.cool||10467036)},uY0:{value:z.y0??0},uY1:{value:z.y1??8},uK:{value:z.k??1},uT:o.t,fogColor:{value:new He},fogNear:{value:1},fogFar:{value:100}},transparent:!0,depthWrite:!1,fog:!0,vertexShader:`attribute vec3 aP; attribute float aS; attribute float aA; attribute float aR; uniform float uT; varying vec2 vUv; varying float vA; varying float vY; varying float vFd;
        void main(){ float a = aR + uT * 0.05 * (fract(aR) - 0.5); mat2 r = mat2(cos(a), -sin(a), sin(a), cos(a)); vUv = r * position.xy + 0.5; vA = aA; vY = aP.y;
          vec4 mv = modelViewMatrix * vec4(aP, 1.0); mv.xy += position.xy * aS; vFd = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uW; uniform vec3 uC; uniform float uY0; uniform float uY1; uniform float uK; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
        varying vec2 vUv; varying float vA; varying float vY; varying float vFd;
        void main(){ vec4 t = texture2D(uMap, vUv); float h = clamp((vY - uY0) / (uY1 - uY0), 0.0, 1.0);
          vec3 c = mix(uW, uC, smoothstep(0.0, 0.7, h)) * uK; float a = t.a * vA;
          float f = smoothstep(fogNear, fogFar, vFd); c = mix(c, fogColor, f);
          gl_FragColor = vec4(c, a); }`})),K=new Ze(ne,W);return K.frustumCulled=!1,K.renderOrder=6,L&&L.add(K),{mesh:K,mat:W,P:N,S:Y,A:Z,n:X,up(){ae.needsUpdate=!0,O.needsUpdate=!0,T.needsUpdate=!0}}}function F(X,L,z,N){let Y=[];for(let Z=0;Z<=N;Z++){let ie=Z/N;Y.push(new R(X.x+(L.x-X.x)*ie,X.y+(L.y-X.y)*ie-4*z*ie*(1-ie),X.z+(L.z-X.z)*ie))}return Y}function j(X,L,z){let N=new fn(X,!1,"centripetal",.5);return new zn(N,Math.max(8,X.length*3),L,z||6,!1)}let ee={concrete:u({color:9276294,roughness:.92}),concDark:u({color:5591887,roughness:.95}),steel:u({color:9081756,metalness:.75,roughness:.4}),steelD:u({color:3817544,metalness:.6,roughness:.5}),galv:u({color:10134440,metalness:.8,roughness:.45}),yellow:u({color:14725152,metalness:.3,roughness:.45}),red:u({color:10691610,metalness:.2,roughness:.5}),white:u({color:14278112,metalness:.05,roughness:.6}),dark:u({color:1382428,metalness:.3,roughness:.7}),black:f(.004,.005,.007),pipe:u({color:12107974,metalness:.9,roughness:.28}),green:u({color:3038798,metalness:.25,roughness:.5}),blue:u({color:2837102,metalness:.35,roughness:.45}),lime:u({color:12185903,metalness:.1,roughness:.45,emissive:2767368}),porc:u({color:7035468,metalness:.1,roughness:.25}),glassI:h({color:10467023,metalness:0,roughness:.05,transparent:!0,opacity:.16,depthWrite:!1,envMapIntensity:1.2}),coal:u({color:1118483,roughness:.85,metalness:.1,flatShading:!0}),soil:u({color:2302237,roughness:1})},Se={warm:f(4,3.1,1.9),sodium:f(5,2.8,.9),red:f(6,.25,.15),white:f(5,5,5),cool:f(3.2,4,5),amber:f(5,2.4,.5),green:f(.5,4,1),lime:f(2.6,4.2,.7)};function Q(X,L,z,N,Y){return c(X,L,Z=>{Z.fillStyle=z,Z.fillRect(0,0,X,L);for(let ie=0;ie<X;ie+=8)Z.fillStyle="rgba(0,0,0,.16)",Z.fillRect(ie,0,2,L),Z.fillStyle="rgba(255,255,255,.06)",Z.fillRect(ie+3,0,1,L);for(let ie=0;ie<L;ie+=L/6)Z.fillStyle="rgba(0,0,0,.18)",Z.fillRect(0,ie,X,1.5);Y&&(Z.fillStyle=Y,Z.fillRect(0,L*.86,X,L*.05));for(let ie=0;ie<X*L/60;ie++)Z.fillStyle=t()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.03)",Z.fillRect(t()*X,t()*L,2,2+t()*6)},!0)}let $=c(512,256,(X,L,z)=>{X.fillStyle="#0b0d10",X.fillRect(0,0,L,z),X.fillStyle="#f2f4f6",X.font="800 "+(z*.6|0)+"px Helvetica, Arial, sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText("EQ",L*.5,z*.5),X.fillStyle="#B9F12F",X.fillRect(L*.18,z*.88,L*.64,z*.05)},!0),oe=c(512,256,(X,L,z)=>{X.clearRect(0,0,L,z),X.fillStyle="#eef1f3",X.font="800 "+(z*.66|0)+"px Helvetica, Arial, sans-serif",X.textAlign="center",X.textBaseline="middle",X.fillText("EQ",L*.5,z*.46),X.fillStyle="#B9F12F",X.fillRect(L*.2,z*.84,L*.6,z*.07)},!0);return{THREE:Jn,P:vt,path:mr,riverZ:pn,RIVW:mn,NOISE:pr,U:o,UK:a,KEEP:s,keep:l,rnd:t,reseed:n,CV:c,phys:h,std:u,basic:f,members:E,box:P,cyl:A,merger:w,dots:V,glowT:M,halos:b,beam:D,puffs:J,sag:F,tubeG:j,M:ee,LITE:Se,clad:Q,eqT:$,eqA:oe,BLINK:[],MAXA:i,mergeGeometries:kl}}function Wu(r){let{std:e,keep:t,rnd:n,reseed:i,CV:s,halos:o,dots:a,M:l,merger:c}=r,h=new mt;i(101);let u=vt.HALL,f=`
    float rivZ(float x){ return 26.9 + 1.1 * sin(x * 0.09 + 0.5) + 0.5 * sin(x * 0.23 + 2.0); }
    vec3 groundCol(vec2 p){
      vec2 q = vec2(p.x * 0.96 + p.y * 0.28, p.y * 0.96 - p.x * 0.28);
      vec2 cs = vec2(2.9, 1.9); float row = floor(q.y / cs.y); q.x += hash(vec2(row, 3.7)) * cs.x; cs.x *= 0.7 + 0.6 * hash(vec2(row, 9.1));
      vec2 c = floor(q / cs); vec2 f = fract(q / cs);
      float h = hash(c), h2 = hash(c + 17.3);
      vec3 a = h < 0.3 ? vec3(0.050, 0.058, 0.034) : h < 0.55 ? vec3(0.060, 0.052, 0.040) : h < 0.85 ? vec3(0.040, 0.054, 0.032) : vec3(0.070, 0.064, 0.050);
      a *= 0.85 + 0.3 * h2;
      float fr = sin((h2 < 0.5 ? f.x * cs.x : f.y * cs.y) * 80.0) * 0.5 + 0.5; a *= 0.93 + 0.08 * fr;
      float edge = min(min(f.x, 1.0 - f.x) * cs.x, min(f.y, 1.0 - f.y) * cs.y); a *= mix(0.6, 1.0, smoothstep(0.01, 0.07, edge));
      float big = fbm(p * 0.045 + 3.0); a *= 0.55 + 0.9 * big; a = mix(a, vec3(0.045, 0.05, 0.038) * (0.6 + 0.8 * big), 0.35);
      a *= 0.9 + 0.2 * (vnoise(p * 2.3) - 0.5);
      // river banks: wet dark earth then pale sand at the water
      float d = abs(p.y - rivZ(p.x)) - ${(mn/2).toFixed(3)};
      a = mix(a, vec3(0.13, 0.115, 0.09), smoothstep(0.35, 0.05, d) * 0.85);
      a = mix(a, vec3(0.03, 0.03, 0.028), smoothstep(0.08, 0.0, d));
      return a;
    }
`,d=e({color:16777215,roughness:.97});d.onBeforeCompile=Q=>{Q.vertexShader=`varying vec3 vWq;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWq = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Q.fragmentShader=`varying vec3 vWq;
`+pr+f+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= groundCol(vWq.xz) * 2.1;`)};let m=new ut(520,520,2,2);m.rotateX(-Math.PI/2);let x=new Ze(m,d);x.position.set(10,0,20),h.add(x);let g=s(1024,1024,(Q,$)=>{Q.fillStyle="#6f6d68",Q.fillRect(0,0,$,$);for(let oe=0;oe<2600;oe++){let de=n();Q.fillStyle=de<.5?"rgba(0,0,0,.06)":"rgba(255,255,255,.04)",Q.fillRect(n()*$,n()*$,3+n()*20,3+n()*20)}for(let oe=0;oe<40;oe++){let de=n()*$,X=n()*$,L=10+n()*50,z=Q.createRadialGradient(de,X,0,de,X,L);z.addColorStop(0,"rgba(10,10,10,.28)"),z.addColorStop(1,"rgba(10,10,10,0)"),Q.fillStyle=z,Q.fillRect(de-L,X-L,2*L,2*L)}Q.strokeStyle="rgba(20,20,20,.45)",Q.lineWidth=2;for(let oe=0;oe<=$;oe+=64)Q.beginPath(),Q.moveTo(oe,0),Q.lineTo(oe,$),Q.stroke(),Q.beginPath(),Q.moveTo(0,oe),Q.lineTo($,oe),Q.stroke()},!0);g.wrapS=g.wrapT=Tt,g.repeat.set(11,7);let p=e({map:g,roughness:.9,color:13224393}),v=new Ze(new ut(31,17),p);v.rotation.x=-Math.PI/2,v.position.set(.5,.003,-1.6),h.add(v);let _=s(64,512,(Q,$,oe)=>{Q.fillStyle="#1c1d20",Q.fillRect(0,0,$,oe);for(let de=0;de<900;de++)Q.fillStyle=n()<.5?"rgba(0,0,0,.25)":"rgba(255,255,255,.05)",Q.fillRect(n()*$,n()*oe,1.5,1.5);Q.fillStyle="rgba(220,220,210,.75)",Q.fillRect(2,0,2,oe),Q.fillRect($-4,0,2,oe);for(let de=0;de<oe;de+=64)Q.fillRect($/2-1,de,2,34)},!0);_.wrapS=_.wrapT=Tt;let E=e({map:_,roughness:.75,color:12566463,polygonOffset:!0,polygonOffsetFactor:-2});function P(Q,$,oe,de){let X=mr(Q),L=Math.max(2,Math.ceil(X.len/.25)),z=[],N=[],Y=[];for(let ie=0;ie<=L;ie++){let ne=X.len*ie/L,ae=X.at(ne),O=-ae.dz,T=ae.dx;if(z.push(ae.x+O*$/2,oe,ae.z+T*$/2,ae.x-O*$/2,oe,ae.z-T*$/2),N.push(0,ne/de,1,ne/de),ie){let W=ie*2;Y.push(W-2,W-1,W,W-1,W+1,W)}}let Z=new Qe;return Z.setAttribute("position",new We(z,3)),Z.setAttribute("uv",new We(N,2)),Z.setIndex(Y),Z.computeVertexNormals(),Z}let A=mr(vt.ROAD);h.add(new Ze(P(vt.ROAD,.34,.006,1.2),E));let w=[[9.7,5.2],[3,5.2],[-9.5,5.2]],V=[[5.9,5.2],[5.9,-1.4],[5.9,-7.5]];h.add(new Ze(P(w,.2,.007,.8),E)),h.add(new Ze(P(V,.2,.0075,.8),E));let M=[],b=[],D=(Q,$,oe,de,X)=>{for(let L=$;L<oe;L+=de){let z=Q.at(L),N=z.x-z.dz*X,Y=z.z+z.dx*X;M.push([N-z.dz*-.05*Math.sign(X),.32,Y+z.dx*-.05*Math.sign(X),.22,1,.6,.22]),b.push([N,Y])}};D(mr(w),.2,13,.75,.16),D(mr(V),.4,12.6,.75,-.16),D(A,.3,5,.9,.22),D(A,17.5,23.5,.6,-.22),D(A,26,99,.9,-.22);{let Q=c(),$=new qe(.006,.008,.32,5),oe=new Ne(.06,.006,.006),de=new Ne(.04,.012,.02);b.forEach((L,z)=>{let N=M[z];Q.add($,l.galv,L[0],.16,L[1]);let Y=(N[0]+L[0])/2,Z=(N[2]+L[1])/2,ie=Math.atan2(N[2]-L[1],N[0]-L[0]);Q.add(oe,l.galv,Y,.325,Z,0,-ie,0),Q.add(de,l.steelD,N[0],.322,N[2],0,-ie,0)}),Q.flush(h);let X=o(M,h);X.mat.uniforms.uK.value=.95,a(new dn(.012,8,6),r.LITE.sodium,M.map(L=>[L[0],L[1]-.008,L[2]]),h)}let U=46,J=[];for(let Q=0;Q<U;Q++)J.push({d:n()*A.len,v:(.55+n()*.35)*(Q%2?1:-1),lane:(Q%2?-1:1)*(.05+(n()<.5?0:.07)),truck:n()<.3});let F=o(Array.from({length:U*2},()=>[0,-9,0,.1,1,1,1]),h,{dyn:!0});F.mat.uniforms.uK.value=1.1;let j=new Kt(new Ne(1,1,1),e({color:2764341,metalness:.6,roughness:.35}),U);j.frustumCulled=!1,h.add(j);let ee=new et;{let $=[],oe=[];for(let ne=0;ne<=360;ne++){let ae=-90+200*ne/360,O=pn(ae);if($.push(ae,.012,O-mn/2-.05,ae,.012,O+mn/2+.05),ne){let T=ne*2;oe.push(T-2,T,T-1,T-1,T,T+1)}}let L=new Qe;L.setAttribute("position",new We($,3)),L.setIndex(oe),L.computeVertexNormals();let z=e({color:726566,roughness:.05,metalness:0,envMapIntensity:1.3});z.onBeforeCompile=ne=>{ne.uniforms.uT=r.U.t,ne.vertexShader=`varying vec3 vWr;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWr = (modelMatrix * vec4(transformed, 1.0)).xyz;`),ne.fragmentShader=`uniform float uT; varying vec3 vWr;
`+pr+ne.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        { vec2 p = vWr.xz; float e = 0.04; float a = vnoise(p * 3.0 + vec2(uT * 0.25, 0.0)) + 0.5 * vnoise(p * 9.0 - vec2(uT * 0.4, uT * 0.1));
          float bx = vnoise((p + vec2(e, 0.0)) * 3.0 + vec2(uT * 0.25, 0.0)) + 0.5 * vnoise((p + vec2(e, 0.0)) * 9.0 - vec2(uT * 0.4, uT * 0.1));
          float bz = vnoise((p + vec2(0.0, e)) * 3.0 + vec2(uT * 0.25, 0.0)) + 0.5 * vnoise((p + vec2(0.0, e)) * 9.0 - vec2(uT * 0.4, uT * 0.1));
          float fw = length(fwidth(p)); float k = 0.05 * (1.0 - smoothstep(0.01, 0.08, fw));
          vec3 nW = normalize(vec3(-(bx - a) / e * k, 1.0, -(bz - a) / e * k)); normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz); }`)};let N=new Ze(L,z);h.add(N);let Y=pn(11)-mn/2-.5,Z=pn(11)+mn/2+.5,ie=c();ie.add(new Ne(.46,.05,Z-Y),l.concrete,11,.1,(Y+Z)/2);for(let ne=Y+.5;ne<Z-.3;ne+=.75)ie.add(new Ne(.34,.1,.08),l.concDark,11,.04,ne);[-.22,.22].forEach(ne=>ie.add(new Ne(.02,.03,Z-Y),l.concrete,11+ne,.14,(Y+Z)/2)),ie.add(new Ne(.34,.006,Z-Y),t(new di({map:_,roughness:.75})),11,.126,(Y+Z)/2),ie.flush(h)}{let Q=[],$=vt.HALL,oe=vt.LINE,de=(ae,O)=>{let T=1e9;for(let W=0;W<oe.length-1;W++){let[K,te]=oe[W],[B,le]=oe[W+1],ce=B-K,S=le-te,y=Math.max(0,Math.min(1,((ae-K)*ce+(O-te)*S)/(ce*ce+S*S)));T=Math.min(T,Math.hypot(ae-K-ce*y,O-te-S*y))}return T},X=(ae,O)=>{if(ae>-15&&ae<16.5&&O>-10.5&&O<6.7||de(ae,O)<2.6||Math.abs(O-pn(ae))<mn/2+.25||O>33&&ae>-14&&ae<30)return!1;let T=A;for(let W=0;W<vt.ROAD.length-1;W++){let K=vt.ROAD[W],te=vt.ROAD[W+1];if(O>=Math.min(K[1],te[1])-.3&&O<=Math.max(K[1],te[1])+.3&&Math.abs(ae-(K[0]+(te[0]-K[0])*((O-K[1])/(te[1]-K[1]||1))))<.32)return!1}for(let W=0;W<vt.LINE.length;W++)if(Math.hypot(ae-vt.LINE[W][0],O-vt.LINE[W][1])<.55)return!1;return!0};for(let ae=0;ae<34;ae++){let O=-40+n()*90,T=-30+n()*90,W=.8+n()*2.4;for(let K=0;K<26*W;K++){let te=n()*6.28,B=Math.sqrt(n())*W,le=O+Math.cos(te)*B,ce=T+Math.sin(te)*B*.7;X(le,ce)&&Q.push([le,ce,.09+n()*.09])}}for(let ae=0;ae<1500;ae++){let O=-30+n()*70,T=-18+n()*70,W=[O*.96+T*.28,T*.96-O*.28],K=W[0]/2.9-Math.floor(W[0]/2.9),te=W[1]/1.9-Math.floor(W[1]/1.9);(K<.03||te<.04)&&X(O,T)&&Q.push([O,T,.06+n()*.07])}for(let ae=-40;ae<60;ae+=.22){if(n()<.55)continue;let O=n()<.5?-1:1,T=pn(ae)+O*(mn/2+.3+n()*.4);X(ae,T)&&Q.push([ae,T,.07+n()*.08])}let L=(ae,O,T,W,K)=>{let te=new Ui(ae,1),B=te.attributes.position;for(let le=0;le<B.count;le++){let ce=B.getX(le),S=B.getY(le),y=B.getZ(le),G=1+.16*Math.sin(ce*7.1+S*5.3+K)+.12*Math.cos(y*6.7-S*4.1+K);B.setXYZ(le,ce*G+O,S*G*.88+T,y*G+W)}return te.computeVertexNormals(),te},z=r.mergeGeometries([L(.72,0,1.05,0,0),L(.55,.42,.85,.18,1.3),L(.5,-.36,.9,-.24,2.1),L(.48,.05,1.55,.1,3.7)]),N=new qe(.08,.12,.6,5);N.translate(0,.3,0);let Y=r.mergeGeometries([z,N.toNonIndexed()]),Z=e({color:2899238,roughness:.95}),ie=new Kt(Y,Z,Q.length),ne=new He;Q.forEach((ae,O)=>{ee.position.set(ae[0],0,ae[1]),ee.rotation.set(0,n()*6.28,0),ee.scale.set(ae[2]*(.85+n()*.3),ae[2]*(.9+n()*.5),ae[2]*(.85+n()*.3)),ee.updateMatrix(),ie.setMatrixAt(O,ee.matrix),ne.setHSL(.24+n()*.08,.35,.35+n()*.3),ie.setColorAt(O,ne)}),ie.frustumCulled=!1,h.add(ie)}{let Q=[],$=[];[[-6,12],[-14,20],[16,9],[20,18],[-3,24],[24,4],[-18,3],[18,28],[-10,32]].forEach(z=>{let N=10+(n()*14|0);for(let Y=0;Y<N;Y++){let Z=n()*6.28,ie=Math.sqrt(n())*.9,ne=z[0]+Math.cos(Z)*ie,ae=z[1]+Math.sin(Z)*ie;if(Math.abs(ae-pn(ne))<mn/2+.3)continue;let O=.08+n()*.08,T=.05+n()*.06;Q.push([ne,ae,O,T,n()*3]),n()<.55&&$.push([ne+(n()-.5)*O,T*.5,ae+(n()-.5)*O,.07+n()*.05,1,.66,.34])}$.push([z[0],.22,z[1],.2,1,.58,.2])});let de=new Ne(1,1,1);de.translate(0,.5,0);let X=new Kt(de,e({color:6182992,roughness:.9}),Q.length);Q.forEach((z,N)=>{ee.position.set(z[0],0,z[1]),ee.rotation.set(0,z[4],0),ee.scale.set(z[2],z[3],z[2]*.8),ee.updateMatrix(),X.setMatrixAt(N,ee.matrix)}),X.frustumCulled=!1,h.add(X);let L=o($,h);L.mat.uniforms.uK.value=.85}{let $=[],oe=[];for(let L=0;L<=256;L++){let z=L/256*Math.PI*2,N=190,Y=N+30*Math.sin(z*3+1),Z=1.5+4.5*Math.pow(.5+.5*Math.sin(z*5+.7),3)+1.2*Math.sin(z*13+2)+.6*Math.sin(z*31)+.3*Math.sin(z*67);if($.push(Math.cos(z)*(Y+30)+10,-1,Math.sin(z)*(Y+30)+20,Math.cos(z)*Y+10,Math.max(1,Z),Math.sin(z)*Y+20),L){let ie=L*2;oe.push(ie-2,ie-1,ie,ie-1,ie+1,ie)}}let de=new Qe;de.setAttribute("position",new We($,3)),de.setIndex(oe),de.computeVertexNormals();let X=e({color:790552,roughness:1,side:Pt});h.add(new Ze(de,X))}function Se(Q){let $=Q.RM?0:Q.tt;for(let oe=0;oe<U;oe++){let de=J[oe],X=(de.d+$*de.v)%A.len;X<0&&(X+=A.len);let L=A.at(X),z=-L.dz,N=L.dx,Y=L.x+z*de.lane,Z=L.z+N*de.lane,ie=de.v>0?1:-1,ne=de.v<0,ae=Z>pn(11)-mn/2-.5&&Z<pn(11)+mn/2+.5?.15:.03;for(let O=0;O<2;O++){let T=(O?1:-1)*.018,W=(oe*2+O)*3,K=L.dx*ie*.03,te=L.dz*ie*.03;F.P[W]=Y+z*T+(ne?K:-K),F.P[W+1]=ae,F.P[W+2]=Z+N*T+(ne?te:-te),ne?F.C.set([1,.95,.82],W):F.C.set([1,.08,.04],W)}ee.position.set(Y,ae-.012,Z),ee.rotation.set(0,Math.atan2(L.dx,L.dz),0),ee.scale.set(.04,.025,de.truck?.14:.07),ee.updateMatrix(),j.setMatrixAt(oe,ee.matrix)}j.instanceMatrix.needsUpdate=!0,F.up()}return{group:h,update:Se}}function Xu(r){let{std:e,phys:t,basic:n,members:i,merger:s,dots:o,halos:a,beam:l,M:c,LITE:h,CV:u,rnd:f,reseed:d,keep:m,eqT:x,tubeG:g}=r,p=new mt;d(202);let v=vt.HALL,_=v.x0,E=v.x1,P=v.z0,A=v.z1,w=v.deck,V=v.roof,M=V+.1,b=vt.AXY,D=E-_,U=s(),J=Math.PI,F=(I,he,ue)=>{let ve=I.attributes.uv;for(let me=0;me<ve.count;me++)ve.setXY(me,ve.getX(me)*he,ve.getY(me)*ue);return I},j=u(1024,256,(I,he,ue)=>{I.fillStyle="#8c98a4",I.fillRect(0,0,he,ue);for(let me=0;me<he;me+=6)I.fillStyle="rgba(0,0,0,.17)",I.fillRect(me,0,1.5,ue),I.fillStyle="rgba(255,255,255,.07)",I.fillRect(me+2.5,0,1,ue);let ve=(.95-.5)/.95*ue;I.fillStyle="#4f5a66",I.fillRect(0,ve-4,he,8),I.fillStyle="#B9F12F",I.fillRect(0,6,he,3);for(let me=0;me<he;me+=205)I.fillStyle="rgba(0,0,0,.25)",I.fillRect(me,0,4,ue);for(let me=0;me<12;me++){let we=30+me*82;I.fillStyle="#151a20",I.fillRect(we,ue-72,46,26),I.fillRect(we,ve-46,46,24)}for(let me=0;me<900;me++)I.fillStyle=f()<.5?"rgba(0,0,0,.06)":"rgba(255,255,255,.04)",I.fillRect(f()*he,f()*ue,1,4+f()*14);I.fillStyle="rgba(0,0,0,.25)",I.fillRect(0,ue-10,he,10)},!0),ee=u(1024,256,(I,he,ue)=>{I.fillStyle="#000",I.fillRect(0,0,he,ue);let ve=(.95-.5)/.95*ue;for(let me=0;me<12;me++){let we=30+me*82;f()<.8&&(I.fillStyle=f()<.75?"#ffcf8a":"#cfe2ff",I.fillRect(we+2,ue-70,42,22)),f()<.7&&(I.fillStyle="#ffd9a0",I.fillRect(we+2,ve-44,42,20))}},!0),Se=e({map:j,emissiveMap:ee,emissive:16777215,emissiveIntensity:1.4,roughness:.55,metalness:.35}),Q=r.clad(256,256,"#8c98a4");Q.wrapS=Q.wrapT=Tt;let $=e({map:Q,roughness:.55,metalness:.35}),oe=r.clad(256,256,"#b9c0c7");oe.wrapS=oe.wrapT=Tt;let de=e({map:oe,roughness:.7,metalness:.2}),X=r.clad(256,256,"#4a525b");X.wrapS=X.wrapT=Tt;let L=e({map:X,roughness:.6,metalness:.5}),z=e({map:oe,color:9410205,roughness:.8,metalness:.2}),N=e({color:5202808,metalness:.45,roughness:.45}),Y=e({color:10727612,metalness:.3,roughness:.52}),Z=e({color:7174790,metalness:.4,roughness:.45}),ie=e({color:1915484,metalness:.4,roughness:.45}),ne=e({color:14673128,metalness:1,roughness:.16}),ae=e({color:14146785,metalness:1,roughness:.22,side:Pt}),O=c.yellow,T=e({color:790033,roughness:.9}),W=e({color:3820134,roughness:.55,metalness:0,transparent:!0,opacity:.9,side:Pt,emissive:3163758,emissiveIntensity:.55,envMapIntensity:.4}),K=t({color:12375790,metalness:0,roughness:.06,transparent:!0,opacity:.09,depthWrite:!1,side:Pt,envMapIntensity:.8}),te=u(2048,656,(I,he,ue)=>{let ve=he/D;I.fillStyle="#6a7075",I.fillRect(0,0,he,ue);for(let Le=0;Le<6e3;Le++){I.fillStyle=f()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.035)";let Ve=4+f()*30;I.fillRect(f()*he,f()*ue,Ve,Ve*.6)}let me=Le=>(Le-P)/(A-P)*ue,we=Le=>(Le-_)*ve;I.fillStyle="#34483f",I.fillRect(0,me(.44),he,me(.74)-me(.44)),I.fillRect(0,me(-.74),he,me(-.44)-me(-.74)),I.fillStyle="#e0b31c",[.44,.74,-.44,-.74].forEach(Le=>I.fillRect(0,me(Le)-3,he,6)),I.strokeStyle="#e0b31c",I.lineWidth=6,I.setLineDash([26,18]),I.strokeRect(we(1.95),me(-.36),we(2.42)-we(1.95),me(.36)-me(-.36)),I.setLineDash([]);for(let Le=we(1.97);Le<we(2.4);Le+=34)I.fillStyle="rgba(224,179,28,.5)",I.beginPath(),I.moveTo(Le,me(-.34)),I.lineTo(Le+18,me(-.34)),I.lineTo(Le+18+60,me(.34)),I.lineTo(Le+60,me(.34)),I.fill();for(let Le=0;Le<9;Le++){let Ve=we(-2.3+Le*.52),yt=me(Le%2?.5:-.62);I.fillStyle="#575d62",I.fillRect(Ve,yt,70,46),I.strokeStyle="rgba(0,0,0,.5)",I.lineWidth=2,I.strokeRect(Ve,yt,70,46);for(let ht=0;ht<70;ht+=7)for(let Bt=0;Bt<46;Bt+=7)I.fillStyle="rgba(255,255,255,.08)",I.fillRect(Ve+ht+2,yt+Bt+2,3,1.5)}I.strokeStyle="rgba(0,0,0,.18)",I.lineWidth=1.5;for(let Le=0;Le<he;Le+=ve*.25)I.beginPath(),I.moveTo(Le,0),I.lineTo(Le,ue),I.stroke()},!0),B=e({map:te,roughness:.3,metalness:0,envMapIntensity:.8}),le=-2.17,ce=1.8,S=.37,y=(I,he,ue,ve)=>{let me=new ut(he-I,ve-ue);me.rotateX(-J/2),me.translate((I+he)/2,w,(ue+ve)/2);let we=me.attributes.position,Le=me.attributes.uv;for(let Ve=0;Ve<we.count;Ve++)Le.setXY(Ve,(we.getX(Ve)-_)/D,1-(we.getZ(Ve)-P)/(A-P));U.geo(me,B)};y(_,E,S,A),y(_,E,P,-S),y(_,le,-S,S),y(ce,E,-S,S),U.add(new Ne(D,.04,A-P),c.concDark,0,w-.022,0),U.add(new ut(ce-le,2*S),T,(le+ce)/2,w-.16,0,-J/2),[[S,J],[-S,0]].forEach(he=>U.add(new ut(ce-le,.16),c.concDark,(le+ce)/2,w-.16/2,he[0],0,he[1],0)),[[le,J/2],[ce,-J/2]].forEach(he=>U.add(new ut(2*S,.16),c.concDark,he[0],w-.16/2,0,0,he[1],0)),[[S],[-S]].forEach(he=>U.add(new Ne(ce-le,.008,.012),O,(le+ce)/2,w+.004,he[0]+Math.sign(he[0])*.006));{let I=[],he=[.046,.024];[S+.012,-S-.012].forEach(ue=>{for(let ve=le+.04;ve<ce;ve+=.2)I.push([[ve,w,ue],[ve,w+he[0],ue],.0028]);he.forEach(ve=>I.push([[le+.04,w+ve,ue],[ce-.04,w+ve,ue],.0024]))}),[le-.012].forEach(ue=>{for(let ve=-S;ve<=S+.01;ve+=.185)I.push([[ue,w,ve],[ue,w+he[0],ve],.0028]);he.forEach(ve=>I.push([[ue,w+ve,-S],[ue,w+ve,S],.0024]))}),p.add(i(I,O,.003,null,6))}let G=.95,pe=1.32;[[A,0],[P,J]].forEach(([I,he])=>{let ue=Math.sign(I),ve=new ut(D,G);U.add(ve,Se,0,G/2,I+ue*.012,0,he,0),U.add(F(new ut(D,V-pe),10,.25),$,0,(pe+V)/2,I+ue*.012,0,he,0),U.add(F(new ut(D,G-w),10,.9),de,0,(w+G)/2,I-ue*.012,0,he+J,0),U.add(F(new ut(D,V-pe+.02),10,.25),de,0,(pe+V)/2,I-ue*.012,0,he+J,0),U.add(new ut(D,.09),N,0,w+.045,I-ue*.0135,0,he+J,0);let me=new Ze(new ut(D,pe-G),W);me.position.set(0,(G+pe)/2,I),me.renderOrder=3,p.add(me);for(let we=_;we<=E+1e-6;we+=.25)U.add(new Ne(.014,pe-G,.03),N,we,(G+pe)/2,I);U.add(new Ne(D,.012,.035),N,0,(G+pe)/2+.03,I),U.add(new Ne(D,.018,.06),N,0,G,I),U.add(new Ne(D,.018,.05),N,0,pe,I),U.add(new Ne(D+.06,.03,.04),c.steelD,0,V+.005,I+ue*.03)});let Te=.42,Ae=1.12;function be(I){let he=new On;if(he.moveTo(P,0),he.lineTo(A,0),he.lineTo(A,V),he.lineTo(0,M),he.lineTo(P,V),he.lineTo(P,0),I){let ue=new fi;ue.moveTo(-Te,w),ue.lineTo(-Te,Ae),ue.lineTo(Te,Ae),ue.lineTo(Te,w),ue.lineTo(-Te,w),he.holes.push(ue)}return new rr(he)}[[_,!1],[E,!0]].forEach(([I,he])=>{let ue=Math.sign(I),ve=be(he),me=ve.attributes.uv,we=ve.attributes.position;for(let ht=0;ht<we.count;ht++)me.setXY(ht,we.getX(ht)*2,we.getY(ht)*2);U.add(ve,$,I+ue*.012,0,0,0,ue>0?J/2:-J/2,0);let Le=be(he),Ve=Le.attributes.uv,yt=Le.attributes.position;for(let ht=0;ht<yt.count;ht++)Ve.setXY(ht,yt.getX(ht)*2,yt.getY(ht)*2);U.add(Le,de,I-ue*.012,0,0,0,ue>0?-J/2:J/2,0)}),U.add(new Ne(.05,.035,2*Te+.08),O,E,Ae+.017,0),[-1,1].forEach(I=>U.add(new Ne(.05,Ae-w,.04),O,E,(w+Ae)/2,I*(Te+.02)));{let I=new qe(.035,.035,2*Te+.06,20);I.rotateX(J/2),U.add(I,c.steelD,E-.05,Ae+.06,0)}{let I=new Ze(new ut(.42,.21),m(new zt({map:x,color:new He(1.9,1.9,1.9)})));I.position.set(E-.024,1.29,0),I.rotation.y=-J/2,p.add(I),U.add(new Ne(.01,.23,.44),c.steelD,E-.012,1.29,0);let he=new Ze(new ut(.5,.25),m(new zt({map:x,color:new He(1.7,1.7,1.7)})));he.position.set(E+.016,1.27,0),he.rotation.y=J/2,p.add(he)}{let I=Math.hypot(A,M-V),he=Math.atan2(M-V,A);[[1],[-1]].forEach(([ue])=>{U.add(F(new ut(D+.08,I+.04),10,1.6),L,0,(V+M)/2+.012,ue*A/2,-J/2+ue*he,0,0),U.add(F(new ut(D,I),10,1.6),z,0,(V+M)/2-.004,ue*A/2,J/2+ue*he,0,J)});for(let ue=_+.4;ue<E;ue+=.6)U.add(new Ne(.3,.05,.12),c.steelD,ue,M+.03,0)}let Pe=1.16;for(let I=0;I<=10;I++){let he=_+I*.5;[A-.035,P+.035].forEach(ue=>{let ve=V-w,me=(V+w)/2,we=Math.min(E-.03,Math.max(_+.03,he));U.add(new Ne(.05,ve,.008),N,we,me,ue-.024),U.add(new Ne(.05,ve,.008),N,we,me,ue+.024),U.add(new Ne(.008,ve,.05),N,we,me,ue),U.add(new Ne(.05,.04,.06),N,we,Pe-.05,ue-Math.sign(ue)*.03),U.add(new Ne(.07,.012,.07),c.steelD,we,w+.006,ue)})}[A-.065,P+.065].forEach(I=>{U.add(new Ne(D,.06,.035),N,0,Pe,I),U.add(new Ne(D,.012,.012),c.steel,0,Pe+.036,I)});{let I=[],he=me=>V-.012+(M-V)*(1-Math.abs(me)/A)-.012;for(let me=1;me<=9;me++){let we=_+me*.5,Le=[];for(let Ve=0;Ve<=8;Ve++)Le.push(P+.03+Ve*(A-P-.06)/8);I.push([[we,1.37,Le[0]],[we,1.37,Le[8]],.009]);for(let Ve=0;Ve<8;Ve++)I.push([[we,he(Le[Ve]),Le[Ve]],[we,he(Le[Ve+1]),Le[Ve+1]],.009]),I.push([[we,1.37,Le[Ve]],[we,he(Le[Ve]),Le[Ve]],.005]),I.push(Ve<8/2?[[we,1.37,Le[Ve]],[we,he(Le[Ve+1]),Le[Ve+1]],.005]:[[we,he(Le[Ve]),Le[Ve]],[we,1.37,Le[Ve+1]],.005]);I.push([[we,1.37,Le[8]],[we,he(Le[8]),Le[8]],.005])}for(let me=0;me<=8;me++){let we=P+.03+me*(A-P-.06)/8;I.push([[_,he(we)+.006,we],[E,he(we)+.006,we],.006])}[-.3,.3].forEach(me=>I.push([[_,1.37,me],[E,1.37,me],.004]));for(let me=0;me<10;me+=3){let we=_+me*.5;I.push([[we,1.37,-.3],[we+.5,he(0),0],.004]),I.push([[we,1.37,.3],[we+.5,he(0),0],.004])}p.add(i(I,N,.006,"angle"))}let Ue=[],Ge=e({color:2764597,metalness:.7,roughness:.3,side:Pt});for(let I=0;I<10;I++)for(let he of[-.36,.36]){let ue=_+.25+I*.5,ve=1.3;U.add(new qe(.0025,.0025,1.37-ve,4),c.steelD,ue,(1.37+ve)/2+.02,he),U.add(new qe(.018,.022,.03,16),c.steelD,ue,ve+.012,he),U.add(new qe(.022,.045,.03,20,1,!0),Ge,ue,ve-.012,he),Ue.push([ue,ve-.022,he])}{let I=new Cn(.04,20);I.rotateX(J/2),o(I,n(3.2,2.9,2.5),Ue,p);let he=a(Ue.map(ue=>[ue[0],ue[1]-.005,ue[2],.16,1,.9,.76]),p);he.mat.uniforms.uK.value=.5,Ue.forEach((ue,ve)=>{ve%2||l(new R(ue[0],ue[1],ue[2]),new R(ue[0],w,ue[2]*.9),.32,16770756,.026,p)})}let q=new mt;q.position.set(0,b,0),p.add(q);let k=s(),re=I=>(I.rotateZ(-J/2),I),se=(I,he,ue,ve)=>{U.add(re(new qe(ue,ue,he-I,48)),ve,(I+he)/2,b,0)},ye=(I,he,ue,ve,me)=>{U.add(re(new qe(ue,he,Math.abs(ve),40)),me,I+ve/2,b,0)},Ee=(I,he,ue,ve)=>{U.add(re(new qe(he,he,ue,48)),ve,I,b,0)};function Re(I,he,ue){let ve=[];return[-1,1].forEach(me=>{U.add(new Ne(he-I,.022,.03),Z,(I+he)/2,b,me*(ue+.012));for(let we=I+.02;we<he-.01;we+=.03)ve.push([we,b+.013,me*(ue+.014)])}),ve}let ze=[],_e=(I,he,ue,ve)=>{se(I+.05,he-.05,ue,Y),ye(I+.05,ue,ve,-.05,Y),ye(he-.05,ue,ve,.05,Y),Ee(I+.05,ue+.006,.012,Z),Ee(he-.05,ue+.006,.012,Z),Ee(he-.09,ue+.003,.014,c.lime),ze.push(...Re(I+.03,he-.03,ue)),U.add(new Ne(he-I-.06,b-w+.16,2*ue*.9),Z,(I+he)/2,(b+w-.16)/2-.02,0)};_e(-2.05,-1.6,.15,.07),_e(-1.5,-1,.19,.08);let Oe=.3;[[-.92,-.24,!0],[-.14,.54,!1]].forEach(([I,he,ue])=>{let ve=(I+he)/2,me=he-I;U.add(new Ne(me,b-w+.16,2*Oe+.06),Z,ve,(b+w-.16)/2,0),U.add(new Ne(me+.02,.026,2*Oe+.1),Y,ve,b,0);for(let we=I+.02;we<he;we+=.03)[-1,1].forEach(Le=>ze.push([we,b+.016,Le*(Oe+.04)]));if(U.add(new Ne(me-.04,.012,.012),c.lime,ve,b+.02,Oe+.05),[I,he].forEach(we=>{let Le=new Cn(Oe+.004,40,0,J);Le.rotateY(we<ve?-J/2:J/2),U.add(Le,Y,we,b,0);for(let Ve=.25;Ve<J;Ve+=.32)U.add(new Ne(.03,Oe*.9,.014),Z,we+(we<ve?-.012:.012),b+Math.sin(Ve)*Oe*.48,Math.cos(Ve)*Oe*.48,-(Ve-J/2),0,0)}),ue){let we=new Ze(re(new qe(Oe,Oe,me,64,1,!0,J,J)),K);we.position.set(ve,b,0),we.renderOrder=3,p.add(we);for(let ct=I+.005;ct<=he;ct+=me/6)U.add(new Qt(Oe+.004,.009,8,48,J),Z,ct,b,0,0,J/2,0);U.add(re(new qe(Oe-.002,Oe-.002,me,48,1,!0,0,J)),e({color:724240,metalness:0,roughness:.85,side:Lt,envMapIntensity:.15}),ve,b-.001,0),[I,he].forEach(ct=>{let C=new Ze(new Cn(Oe,40,0,J).rotateY(ct<ve?-J/2:J/2),K);C.position.set(ct,b,0),p.add(C)}),k.add(re(new qe(.075,.075,me-.02,32)),ne,ve,0,0);let Le=new Ne(1,1,.08,1,8,1);Le.translate(0,.5,0);{let ct=Le.attributes.position;for(let C=0;C<ct.count;C++){let fe=ct.getY(C),ge=.25+fe*1.05,Me=ct.getX(C),xe=ct.getZ(C);ct.setXYZ(C,Me*Math.cos(ge)-xe*Math.sin(ge),fe,Me*Math.sin(ge)+xe*Math.cos(ge))}Le.computeVertexNormals()}let Ve=[[.045,.06],[.09,.078],[.14,.1],[.195,.135],[.255,.18]],yt=44,ht=[];Ve.forEach(([ct,C])=>[-1,1].forEach(fe=>{let ge=ve+fe*ct;k.add(re(new qe(.095,.095,.022,32)),ne,ge,0,0);for(let Me=0;Me<yt;Me++)ht.push([ge,C,Me/yt*J*2+ct*9,fe])}));let Bt=new Kt(Le,ae,ht.length),_t=new et,Wt=new et;ht.forEach((ct,C)=>{_t.position.set(ct[0],0,0),_t.rotation.set(ct[2],0,0),_t.updateMatrix(),Wt.position.set(0,.092,0),Wt.rotation.set(0,0,0),Wt.scale.set(.024+ct[1]*.12,ct[1],.06*ct[3]),Wt.updateMatrix(),_t.matrix.multiply(Wt.matrix),Bt.setMatrixAt(C,_t.matrix)}),Bt.frustumCulled=!1,q.add(Bt);let Pn=[];Ve.forEach(([ct,C],fe)=>[-1,1].forEach(ge=>{let Me=ve+ge*(ct+.024);for(let xe=0;xe<yt/2;xe++)Pn.push([Me,C*.9,J+.07+xe/(yt/2)*(J-.14),-ge])}));let ys=new Kt(Le,e({color:10134186,metalness:.9,roughness:.35,side:Pt}),Pn.length);Pn.forEach((ct,C)=>{_t.position.set(ct[0],b,0),_t.rotation.set(ct[2],0,0),_t.updateMatrix(),Wt.position.set(0,.1+0,0),Wt.scale.set(.02+ct[1]*.1,ct[1],.05*ct[3]),Wt.updateMatrix(),_t.matrix.multiply(Wt.matrix),ys.setMatrixAt(C,_t.matrix)}),ys.frustumCulled=!1,p.add(ys);let Ro=new Fi(13624319,.45,.6,2);Ro.position.set(ve,b+.22,.05),p.add(Ro);let Co=[];for(let ct=I+.04;ct<he;ct+=.04)[-1,1].forEach(C=>Co.push([ct,b+.012,C*(Oe-.01)]));o(new Ne(.02,.004,.006),n(.9,1.3,1.8),Co,p)}else{let we=new qe(Oe,Oe,me,48,1,!0,J,J);U.add(re(we),Y,ve,b,0);for(let Le=.5;Le<J;Le+=.55)U.add(re(new qe(.035,.035,.012,20)),Z,ve+(Le-1.5)*.25,b+Math.sin(Le)*(Oe+.004),Math.cos(Le)*(Oe+.004),Le-J/2,0,0);for(let Le=I+.06;Le<he;Le+=.11)U.add(new Qt(Oe+.005,.006,6,48,J),Z,Le,b,0,0,J/2,0)}});{se(.68+.05,1.36-.05,.215,ie),ye(.68+.05,.215,.12,-.05,ie),ye(1.36-.05,.215,.12,.05,ie);let ve=e({color:1520208,metalness:.5,roughness:.3});for(let we=.68+.09;we<1.36-.06;we+=.075)Ee(we,.215+.007,.014,ve);Ee(1.36-.1,.215+.009,.016,c.lime),U.add(new Ne(1.36-.68,b-w+.16,.36),Z,(.68+1.36)/2,(b+w-.16)/2-.05,0),[-.1,.1].forEach((we,Le)=>{let Ve=1.02+we*1.6;U.add(new Ne(.17,.07,.26),ie,Ve,b+.215+.02,0);for(let yt=-.11;yt<=.111;yt+=.022)U.add(new Ne(.15,.004,.006),c.steelD,Ve,b+.215+.056,yt)});let me=new Ze(new ut(.15,.075),m(new zt({map:x,color:new He(1.15,1.15,1.15)})));me.position.set((.68+1.36)/2-.12,b+.03,.215+.016),p.add(me),U.add(new Ne(.17,.09,.02),c.steelD,(.68+1.36)/2-.12,b+.03,.215+.004),se(1.46,1.68,.095,e({color:6253431,metalness:.5,roughness:.35})),ye(1.68,.095,.05,.03,c.steelD),Ee(1.5,.1,.01,c.lime),U.add(new Ne(.26,b-w+.1,.2),Z,1.57,(b+w-.1)/2-.03,0)}{let I=e({color:9344927,metalness:.9,roughness:.3});[[-2.15,-2.05],[-1.6,-1.5],[-1,-.92],[-.24,-.14],[.54,.68],[1.36,1.46],[1.71,1.76]].forEach(([ue,ve])=>{let me=(ue+ve)/2;if(k.add(re(new qe(.038,.038,ve-ue+.04,24)),ne,me,0,0),ve-ue>.08){k.add(re(new qe(.068,.068,.022,32)),I,me,0,0),k.add(new Ne(.024,.02,.012),c.lime,me,.062,0);for(let we=0;we<10;we++){let Le=we/10*J*2;k.add(re(new qe(.006,.006,.03,8)),c.steelD,me,Math.cos(Le)*.052,Math.sin(Le)*.052)}U.add(new Ne(ve-ue-.02,b-w+.1,.26),Z,me,(b+w-.1)/2-.04,0),U.add(re(new qe(.062,.062,ve-ue-.035,24,1,!1,0,J)),Y,me,b+.001,0,J,0,0)}})}{let I=e({color:13028561,metalness:.85,roughness:.3});[[-1.97,-1],[-1.7,1]].forEach(([me,we])=>{U.add(new qe(.065,.065,.22,32),Y,me,w+.12,-.31),U.add(new qe(.07,.07,.02,32),Z,me,w+.23,-.31),U.add(new Ne(.06,.08,.06),Z,me,w+.28,-.31),U.add(new qe(.018,.018,.1,12),O,me,w+.32,-.31),U.add(new qe(.042,.042,.2,20),I,me,w-.08,-.31),U.geo(g([new R(me,w+.08,-.31),new R(me+.02*we,w+.12,-.31*.8),new R(-1.84+we*.04,b+.1,-.15),new R(-1.83+we*.06,b+.14,-.04)],.032,12),I)});let he=[.1,-.1],ue=[-.58,.2],ve=1.03;he.forEach((me,we)=>{let Le=ue[we],Ve=b+Oe-.01,yt=[[-1.25,b+.17,me],[-1.25,.93,me],[-1.22,ve-.02,me],[-1.12,ve,me],[Le-.15,ve,me],[Le-.03,ve-.03,me],[Le,ve-.12,me],[Le,Ve,me]].map(ht=>new R(...ht));U.geo(g(yt,.052,18),I),[[-1.25,.86,0],[-.98+we*.3,ve,1],[Le,ve-.2,0]].forEach(([ht,Bt,_t])=>{let Wt=new Qt(.056,.006,6,24);_t?Wt.rotateY(J/2):Wt.rotateX(J/2);for(let Pn=-1;Pn<=1;Pn++)U.add(Wt,Z,ht+(_t?Pn*.012:0),Bt+(_t?0:Pn*.012),me)});for(let ht=-1.05;ht<Le-.1;ht+=.28)U.add(new qe(.003,.003,1.37-ve,4),c.steelD,ht,(1.37+ve)/2,me)}),[S-.03,-S+.03].forEach(me=>{U.add(re(new qe(.008,.008,ce-le-.1,8)),O,(le+ce)/2,w-.03,me),U.add(re(new qe(.006,.006,ce-le-.1,8)),c.steel,(le+ce)/2,w-.055,me)})}o(re(new qe(.006,.006,.01,6)).rotateZ(J/2),c.steelD,ze,p);let Ie=new mt;p.add(Ie);let H=.15;{let I=s(),he=A-P-.1;[-.075,.075].forEach(we=>{I.add(new Ne(.05,.085,he),O,H+we,Pe+.09,0),I.add(new Ne(.06,.008,he),O,H+we,Pe+.136,0),I.add(new Ne(.06,.008,he),O,H+we,Pe+.046,0)}),[A-.065,P+.065].forEach(we=>{I.add(new Ne(.34,.06,.05),O,H,Pe+.07,we),[-.13,.13].forEach(Le=>I.add(new qe(.018,.018,.03,16).rotateX(J/2),c.steelD,H+Le,Pe+.05,we))}),I.add(new Ne(.06,.006,he),c.steelD,H+.12,Pe+.06,0),I.add(new Ne(.22,.05,.18),O,H,Pe+.165,-.05),[-.04,.04].forEach(we=>I.add(new qe(.025,.025,.14,16).rotateX(J/2),c.steelD,H+we,Pe+.2,-.05)),I.add(new Ne(.06,.04,.05),c.steelD,H+.09,Pe+.2,-.05),I.add(new Ne(.09,.08,.08),O,H+.04,Pe+0,P+.16),I.add(new Ne(.092,.035,.07),n(1.5,1.15,.75),H+.04,Pe+.005,P+.16),I.flush(Ie);let ue=new mt;ue.position.set(H,Pe+.14,-.05),Ie.add(ue);let ve=s();[-.012,.012].forEach(we=>[-.012,.012].forEach(Le=>ve.add(new qe(.0015,.0015,.26,4),c.steel,we,-.13,Le))),ve.add(new Ne(.05,.05,.035),O,0,-.28,0),ve.add(new Qt(.016,.006,8,16,J*1.5),c.steelD,0,-.32,0),ve.flush(ue),Ie.userData.hk=ue;let me=a([[H+.1,Pe+.15,A-.1,.06,1,.55,.1,.3,1.1],[H+.1,Pe+.15,P+.1,.06,1,.55,.1,.8,1.1]],p);me.mat.uniforms.uK.value=1.2}{[A-.03,P+.03].forEach(ve=>{U.add(new Ne(D,.006,.05),c.galv,0,.9,ve-Math.sign(ve)*.03),U.add(new Ne(D,.018,.004),c.galv,0,.91,ve-Math.sign(ve)*.054)});let I=[],he=e({color:12962768,metalness:.3,roughness:.5});for(let ve=0;ve<9;ve++){let me=-1.6+ve*.13,we=P+.06;U.add(new Ne(.11,.2,.06),he,me,w+.1,we),U.add(new Ne(.005,.18,.062),c.steelD,me+.055,w+.1,we);for(let Le=0;Le<4;Le++)I.push([me-.03+Le*.018,w+.17,we+.031,1,0,0,0,Le])}let ue=new Ne(.008,.008,.002);[h.green,h.red,h.amber,h.green].forEach((ve,me)=>o(ue,ve,I.filter(we=>we[7]===me),p));for(let ve=1;ve<10;ve+=2){let me=_+ve*.5+.06;U.add(new Ne(.05,.07,.025),c.red,me,w+.16,A-.07),U.add(new qe(.022,.022,.01,16).rotateX(J/2),c.steelD,me,w+.16,A-.084)}U.add(new Ne(.24,.12,.14),e({color:3825482,metalness:.3,roughness:.5}),1.95,w+.06,A-.18);for(let ve=0;ve<4;ve++)U.add(new qe(.012,.012,.14,10),c.steel,1.85+ve*.06,w+.19,A-.18)}{let I=E+.012,he=E+.62,ue=.5;U.add(new Ne(he-I,.03,2*ue),c.galv,(I+he)/2,w-.015,0);let ve=[];[[he,-ue,he,ue],[I,ue,he,ue],[I,-ue,he-.25,-ue]].forEach(([Le,Ve,yt,ht])=>{let Bt=Math.max(1,Math.round(Math.hypot(yt-Le,ht-Ve)/.2));for(let _t=0;_t<=Bt;_t++)ve.push([[Le+(yt-Le)*_t/Bt,w,Ve+(ht-Ve)*_t/Bt],[Le+(yt-Le)*_t/Bt,w+.046,Ve+(ht-Ve)*_t/Bt],.0028]);[.046,.024].forEach(_t=>ve.push([[Le,w+_t,Ve],[yt,w+_t,ht],.0024]))}),p.add(i(ve,O,.003,null,6));for(let Le=0;Le<14;Le++){let Ve=Le/13;U.add(new Ne(.05,.006,.16),c.galv,he-.3+0-Ve*0+0+(1-Ve)*0+Ve*.55,w-.03-Ve*(w-.03),-ue-.08)}U.add(new Ne(.6,.012,.012),c.galv,he-.3+.275,w/2,-ue-0,0,0,-Math.atan2(w,.55)),[[I+.08,.15],[he-.08,.15]].forEach(([Le])=>U.add(new Ne(.02,w,.02),c.steelD,Le,w/2-.015,ue-.02)),U.add(new Ne(.02,w,.02),c.steelD,he-.03,w/2-.015,-ue+.02);let me=[[E+.05,Ae+.1,-.3,.2,1,.82,.6],[E+.05,Ae+.1,.3,.2,1,.82,.6]];o(new Ne(.05,.02,.03),h.warm,me,p);let we=a(me,p);we.mat.uniforms.uK.value=1}U.flush(p),k.flush(q);let De=[[-1.6,1.2,.25],[0,1.2,-.1],[1.6,1.2,.25]].map(I=>{let he=new Fi(16769474,1.3,2.6,2);return he.position.set(...I),p.add(he),he}),Fe=new Fi(16766888,.8,1.6,2);Fe.position.set(E+.3,Ae,0),p.add(Fe);function Xe(I){q.rotation.x=I.RM?.4:I.tt*2.6;let he=Ie.userData.hk;he.rotation.z=I.RM?0:Math.sin(I.tt*.9)*.025,he.rotation.x=I.RM?0:Math.sin(I.tt*.7+1)*.02;let ue=.35+.65*I.inside;De.forEach(ve=>ve.intensity=1.3*ue)}return{group:p,update:Xe}}function qu(r){let{std:e,basic:t,members:n,merger:i,halos:s,puffs:o,CV:a,rnd:l,reseed:c,keep:h,eqA:u,M:f}=r,d=new mt;c(303);let m=Math.PI,x=a(2048,1024,(M,b,D)=>{M.fillStyle="#a29d95",M.fillRect(0,0,b,D);for(let J=0;J<9e3;J++)M.fillStyle=l()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)",M.fillRect(l()*b,l()*D,2+l()*10,2+l()*6);for(let J=0;J<D;J+=D/64)M.fillStyle="rgba(0,0,0,"+(.06+l()*.06)+")",M.fillRect(0,J,b,1.6);for(let J=0;J<1400;J++){let F=l()*b,j=Math.pow(l(),1.6)*D*.85,ee=20+l()*l()*D*.5,Se=M.createLinearGradient(0,j,0,j+ee);Se.addColorStop(0,"rgba(40,38,36,"+(.08+l()*.16)+")"),Se.addColorStop(1,"rgba(40,38,36,0)"),M.fillStyle=Se,M.fillRect(F,j,1+l()*4,ee)}let U=M.createLinearGradient(0,0,0,D*.18);U.addColorStop(0,"rgba(30,28,26,.55)"),U.addColorStop(1,"rgba(30,28,26,0)"),M.fillStyle=U,M.fillRect(0,0,b,D*.18)},!0);x.wrapS=Tt;let g=[],p=[],v=[];vt.CT.forEach(([M,b,D],U)=>{let J=1.9*D,F=5.8*D,j=.34*D,ee=.6*J,Se=.8*F,Q=Se/Math.sqrt((J/ee)**2-1),$=te=>ee*Math.sqrt(1+((te-Se)/Q)**2),oe=new mt;oe.position.set(M,0,b),d.add(oe);let de=i(),X=60,L=[],z=[];for(let te=0;te<=X;te++){let B=j+(F-j)*te/X;L.push(new Ce($(B),B)),z.push(new Ce($(B)-.03*D,B))}let N=e({map:x,roughness:.92,metalness:0,color:14210252}),Y={uEQ:{value:u},uOn:{value:U===0?1:0},uA:{value:new Ce(0,0)},uY:{value:new Ce(0,0)},uK:{value:1}};if(U===0){let te=3.4-M,B=1.6-b,le=Math.atan2(te,B),ce=.62/$(F*.6);Y.uA.value.set(le-ce,le+ce),Y.uY.value.set(F*.6-.3*D,F*.6+.32*D)}N.onBeforeCompile=te=>{Object.assign(te.uniforms,Y),te.vertexShader=`varying vec3 vLp;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLp = position;`),te.fragmentShader=`uniform sampler2D uEQ; uniform float uOn; uniform vec2 uA; uniform vec2 uY; uniform float uK; varying vec3 vLp;
`+te.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          float phi = atan(vLp.x, vLp.z); vec4 L = vec4(0.0);
          if (uOn > 0.5) { float u = (phi - uA.x) / (uA.y - uA.x), v = (vLp.y - uY.x) / (uY.y - uY.x); if (u > 0.0 && u < 1.0 && v > 0.0 && v < 1.0) L = texture2D(uEQ, vec2(u, v)); }
          diffuseColor.rgb = mix(diffuseColor.rgb, L.rgb * 1.1, L.a * 0.92);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          { float base = exp(-(vLp.y - ${j.toFixed(3)}) / ${(.9*D).toFixed(3)}); float spots = 0.55 + 0.45 * pow(0.5 + 0.5 * cos(phi * 7.0), 3.0);
            totalEmissiveRadiance += vec3(1.0, 0.62, 0.32) * base * spots * 0.075 * uK * diffuseColor.rgb * 3.0;
            totalEmissiveRadiance += L.rgb * L.a * 0.05; }`)};let Z=new Ze(new Yn(L,128),N);oe.add(Z);let ie=e({color:1316378,roughness:1,side:Lt});oe.add(new Ze(new Yn(z,64),ie)),de.add(new Qt($(F)-.012*D,.03*D,8,96),f.concrete,0,F,0,m/2,0,0),de.add(new Qt($(j),.035*D,8,96),f.concrete,0,j+.01,0,m/2,0,0);let ne=[],ae=40,O=$(j);for(let te=0;te<ae;te++){let B=te/ae*m*2,le=m/ae,ce=Math.sin(B)*J*1.02,S=Math.cos(B)*J*1.02;[B-le,B+le].forEach(y=>ne.push([[ce,0,S],[Math.sin(y)*O,j,Math.cos(y)*O],.024*D]))}oe.add(n(ne,f.concrete,.024,null,8)),de.add(new qe(J+.16,J+.16,.08,96,1,!0),f.concrete,0,.04,0),de.add(new Qt(J+.16,.012,6,96),f.concrete,0,.08,0,m/2,0,0);let T=new Ze(new Cn(J+.15,96).rotateX(-m/2),e({color:396050,roughness:.55,envMapIntensity:.12}));T.position.y=.035,oe.add(T);let W=new Ze(new qe(O*.97,O*.99,j-.04,96,1,!0),h(new gt({uniforms:{uT:r.U.t},transparent:!0,depthWrite:!1,blending:Xn,side:Pt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uT; varying vec2 vUv; float h(float x){ return fract(sin(x * 91.7) * 43758.5); }
        void main(){ float c = floor(vUv.x * 900.0); float sp = 0.6 + h(c) * 0.8; float y = fract(vUv.y * 2.0 + uT * sp + h(c + 3.0));
          float s = smoothstep(0.0, 0.25, y) * smoothstep(1.0, 0.6, y) * step(0.45, h(c + 7.0)); float glow = 0.35 + 0.65 * smoothstep(0.0, 0.8, 1.0 - vUv.y);
          gl_FragColor = vec4(vec3(0.55, 0.62, 0.7) * s * 0.16 * glow + vec3(0.9, 0.6, 0.35) * 0.012, 1.0); }`})));W.position.y=j/2+.02,oe.add(W);let K=Math.atan2(-M,1-b);[-.15,.15].forEach(te=>{let B=K+te,le=Math.sin(B),ce=Math.cos(B);de.add(new qe(.07*D,.07*D,1,20).rotateZ(m/2).rotateY(-B+m/2),f.steelD,le*(J+.6),.12,ce*(J+.6))}),de.flush(oe);for(let te=0;te<4;te++){let B=te/4*m*2+.4;v.push([M+Math.sin(B)*$(F),F+.04,b+Math.cos(B)*$(F),.32*D,1,.12,.06,.1+te*.05+U*.3,.55]),v.push([M+Math.sin(B+.4)*$(F*.55),F*.55,b+Math.cos(B+.4)*$(F*.55),.22*D,1,.12,.06,.6+te*.05+U*.3,.55])}for(let te=0;te<9;te++){let B=te/9*m*2+.2,le=J+.45;v.push([M+Math.sin(B)*le,.22,b+Math.cos(B)*le,.24,1,.66,.32])}g.push({cx:M,cz:b,sz:D,Ht:F,rTop:$(F),shM:N,eqU:Y})});let _=s(v,d);_.mat.uniforms.uK.value=1.1;{let M=i(),b=new qe(.006,.008,.22,5);v.forEach(D=>{D[1]<.3&&M.add(b,f.galv,D[0],.11,D[2])}),M.flush(d)}let E=90,P=[.11,.045],A=o(E*g.length,d,{warm:12166287,cool:9215164,y0:4.5,y1:13,k:1}),w=[];for(let M=0;M<A.n;M++)w.push([l(),l()*6.28,Math.sqrt(l()),l(),l()]);function V(M){let b=M.RM?30:M.tt;g.forEach((D,U)=>{for(let F=0;F<E;F++){let j=U*E+F,ee=w[j],Se=(b/24+ee[0])%1,Q=Se*D.Ht*1.15,$=D.rTop*.75*ee[2],oe=Math.sin(b*.3+ee[1])*.15*Se;A.P[j*3]=D.cx+Math.cos(ee[1])*$*(1+Se*.6)+P[0]*Se*24+oe,A.P[j*3+1]=D.Ht+.15+Q+Math.sin(ee[1]*3)*.1,A.P[j*3+2]=D.cz+Math.sin(ee[1])*$*(1+Se*.6)+P[1]*Se*24,A.S[j]=D.rTop*(1.25+Se*2.6)*(.8+ee[3]*.4),A.A[j]=Math.min(1,Se/.06)*Math.pow(1-Se,1.4)*(.42+.2*ee[4])}}),A.up()}return{group:d,update:V,TOWERS:g}}function Yu(r){let{std:e,basic:t,members:n,merger:i,dots:s,halos:o,puffs:a,sag:l,tubeG:c,CV:h,rnd:u,reseed:f,keep:d,M:m,LITE:x}=r,g=new mt;f(404);let p=Math.PI,v=i(),_=vt.HALL,E=[],P=(q,k,re,se)=>E.push([q,k,re,se||.09,1,.84,.6]),A=(q,k,re,se)=>E.push([q,k,re,se||.1,1,.58,.22]),w=(q,k,re,se,ye)=>E.push([q,k,re,se||.18,1,.1,.05,ye||0,.55]);function V(q,k,re,se,ye){let Re=Math.max(64,Math.round(512*k/q*.6)),ze=[],_e=h(512,Re,Ie=>{Ie.fillStyle=re,Ie.fillRect(0,0,512,Re);for(let Fe=0;Fe<512;Fe+=5)Ie.fillStyle="rgba(0,0,0,.14)",Ie.fillRect(Fe,0,1.2,Re);let H=512/q,De=Re/k;for(let Fe=0;Fe<k;Fe++){Ie.fillStyle="rgba(0,0,0,.25)",Ie.fillRect(0,Fe*De+De*.9,512,1.5);for(let Xe=0;Xe<q;Xe++){let I=u()<se;ze.push(I),Ie.fillStyle="#161b21",Ie.fillRect(Xe*H+H*.15,Fe*De+De*.3,H*.7,De*.36)}}},!0),Oe=0,Be=h(512,Re,Ie=>{Ie.fillStyle="#000",Ie.fillRect(0,0,512,Re);let H=512/q,De=Re/k;for(let Fe=0;Fe<k;Fe++)for(let Xe=0;Xe<q;Xe++)ze[Oe++]&&(Ie.fillStyle=u()<(ye??.8)?"#ffcf8f":"#d4e6ff",Ie.fillRect(Xe*H+H*.17,Fe*De+De*.32,H*.66,De*.32))},!0);return _e.wrapS=Be.wrapS=Tt,e({map:_e,emissiveMap:Be,emissive:16777215,emissiveIntensity:1.5,roughness:.6,metalness:.3})}let M=(q,k,re,se,ye,Ee,Re)=>v.add(new Ne(k-q,se-re,Ee-ye),Re,(q+k)/2,(re+se)/2,(ye+Ee)/2);M(_.x0,_.x1,0,1.95,-1.55,_.z0-.035,V(22,7,"#87929e",.22)),M(_.x0-.02,_.x1+.02,1.95,1.99,-1.57,_.z0-.015,m.steelD);let b=-2.2,D=2.2,U=-3.95,J=-1.55,F=3.75;M(-1.55,1.55,0,3.35,-3.6,-1.9,e({color:2764339,metalness:.5,roughness:.6})),M(b,D,2.7,F,U,J,V(26,3,"#7e8996",.16)),M(b-.03,D+.03,F,F+.04,U-.03,J+.03,m.steelD),M(-.6,.6,F+.04,F+.3,-3.2,-2.3,V(6,2,"#7e8996",.5));{let q=[],k=[],re=[],se=[];for(let _e=b;_e<=D+1e-6;_e+=.55)k.push(_e);for(let _e=U;_e<=J+1e-6;_e+=.6)re.push(_e);for(let _e=.38;_e<2.7;_e+=.38)se.push(_e);let ye=[];k.forEach(_e=>{ye.push([_e,U]),ye.push([_e,J])}),re.forEach(_e=>{ye.push([b,_e]),ye.push([D,_e])}),ye.forEach(([_e,Oe])=>q.push([[_e,0,Oe],[_e,2.7,Oe],.022])),se.forEach(_e=>{q.push([[b,_e,U],[D,_e,U],.012]),q.push([[b,_e,J],[D,_e,J],.012]),q.push([[b,_e,U],[b,_e,J],.012]),q.push([[D,_e,U],[D,_e,J],.012])});for(let _e=0;_e<k.length-1;_e+=2)[U,J].forEach(Oe=>{for(let Be=0;Be<se.length-1;Be+=2)q.push([[k[_e],se[Be],Oe],[k[_e+1],se[Be+1],Oe],.007]),q.push([[k[_e+1],se[Be],Oe],[k[_e],se[Be+1],Oe],.007])});for(let _e=0;_e<re.length-1;_e++)[b,D].forEach(Oe=>{for(let Be=1;Be<se.length-1;Be+=2)q.push([[Oe,se[Be],re[_e]],[Oe,se[Be+1],re[_e+1]],.007]),q.push([[Oe,se[Be+1],re[_e]],[Oe,se[Be],re[_e+1]],.007])});g.add(n(q,e({color:6122360,metalness:.5,roughness:.5}),.01,"box"));let Ee=h(128,128,(_e,Oe)=>{_e.fillStyle="#4b5258",_e.fillRect(0,0,Oe,Oe),_e.strokeStyle="rgba(0,0,0,.5)";for(let Be=0;Be<Oe;Be+=8)_e.beginPath(),_e.moveTo(Be,0),_e.lineTo(Be,Oe),_e.stroke()},!0);Ee.wrapS=Ee.wrapT=Tt,Ee.repeat.set(6,3);let Re=e({map:Ee,metalness:.5,roughness:.6}),ze=[];se.forEach((_e,Oe)=>{if(!(Oe%2)){[[b,D,U,-3.6],[b,D,-1.9,J],[b,-1.55,-3.6,-1.9],[1.55,D,-3.6,-1.9]].forEach(([Be,Ie,H,De])=>M(Be,Ie,_e-.01,_e,H,De,Re)),[[b,U,D,U],[b,J,D,J],[b,U,b,J],[D,U,D,J]].forEach(([Be,Ie,H,De])=>ze.push([[Be,_e+.045,Ie],[H,_e+.045,De],.0025]));for(let Be=b+.27;Be<D;Be+=.55)u()<.75&&(u()<.55?P:A)(Be,_e+.05,J+.01),u()<.6&&(u()<.5?P:A)(Be,_e+.05,U-.01);for(let Be=U+.3;Be<J;Be+=.6)u()<.7&&P(b-.01,_e+.05,Be),u()<.7&&A(D+.01,_e+.05,Be)}}),g.add(n(ze,m.yellow,.003,null,5)),M(D,D+.38,0,3,-2.7,-2.1,V(2,12,"#8a95a1",.55,.3)),M(D-.01,D+.39,3,3.04,-2.71,-2.09,m.steelD),[-.9,-.5,.5,.9].forEach((_e,Oe)=>v.add(new qe(.035,.035,2.8,14),Oe%2?m.pipe:e({color:9341568,metalness:.6,roughness:.4}),_e,1.4,J+.08)),w(0,F+.32,-2.75,.2,.2)}let j=e({color:7305088,metalness:.45,roughness:.55});[-1.05,1.05].forEach(q=>{v.add(new Ne(.55,.42,.7),j,q,3,U-.3),v.add(new Ne(.55,1.4,.42),j,q,2.2,U-.55,0)});let ee=-5.8,Se=-4.1,Q=h(256,128,(q,k,re)=>{q.fillStyle="#7d858c",q.fillRect(0,0,k,re);for(let se=0;se<k;se+=16)q.fillStyle="rgba(0,0,0,.22)",q.fillRect(se,0,3,re),q.fillStyle="rgba(255,255,255,.06)",q.fillRect(se+4,0,2,re);for(let se=0;se<500;se++)q.fillStyle="rgba(0,0,0,.06)",q.fillRect(u()*k,u()*re,2,8)},!0);Q.wrapS=Q.wrapT=Tt,Q.repeat.set(4,1);let $=e({map:Q,metalness:.45,roughness:.6});[[-2.1,-.1],[.1,2.1]].forEach(([q,k])=>{M(q,k,.62,1.95,ee,Se,$),M(q-.03,k+.03,1.95,2,ee-.03,Se+.03,m.steelD);for(let re=0;re<4;re++)for(let se=0;se<2;se++){let ye=q+(re+.5)*(k-q)/4,Ee=ee+(se+.5)*(Se-ee)/2;v.add(new sr(.34,.36,4,1).rotateY(p/4),$,ye,.44,Ee,p,0,0),v.add(new qe(.03,.03,.2,8),m.steelD,ye,.17,Ee)}for(let re=0;re<=4;re++)[ee,Se].forEach(se=>v.add(new Ne(.04,.62,.04),m.steelD,q+re*(k-q)/4,.31,se));for(let re=0;re<6;re++)for(let se=0;se<3;se++)v.add(new Ne(.12,.1,.14),m.white,q+.2+re*(k-q-.4)/5,2.06,ee+.35+se*.5);for(let re=q+.2;re<k;re+=.45)A(re,1.3,Se+.02),P(re+.1,.7,ee-.02)});let[oe,de]=vt.CHIM;[-1.1,1.1].forEach(q=>{v.geo(c([new R(q,1.2,ee-.05),new R(q*.8,1.1,ee-.4),new R(oe+q*.25,.95,de+.25)],.2,16),j),v.add(new qe(.26,.26,.24,24).rotateZ(p/2),m.blue,q*.9,.36,ee-.4),v.add(new Ne(.3,.12,.2),m.steelD,q*.9+.3*Math.sign(q),.18,ee-.4)});let X=9.2,L=.46,z=.27;{let q=h(512,2048,(se,ye,Ee)=>{se.fillStyle="#a19d96",se.fillRect(0,0,ye,Ee);for(let _e=0;_e<4e3;_e++)se.fillStyle=u()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.04)",se.fillRect(u()*ye,u()*Ee,3,3+u()*10);for(let _e=0;_e<Ee;_e+=Ee/90)se.fillStyle="rgba(0,0,0,.08)",se.fillRect(0,_e,ye,1.5);let Re=Ee*1.4/X;for(let _e=0;_e<7;_e++)se.fillStyle=_e%2?"#e9e7e2":"#b4271c",se.fillRect(0,_e*Re/7,ye,Re/7+1);let ze=se.createLinearGradient(0,0,0,Ee*.08);ze.addColorStop(0,"rgba(20,18,16,.6)"),ze.addColorStop(1,"rgba(20,18,16,0)"),se.fillStyle=ze,se.fillRect(0,0,ye,Ee*.08)},!0),k=new qe(z,L,X,64,1,!0),re=new Ze(k,e({map:q,roughness:.9}));re.position.set(oe,X/2,de),g.add(re),v.add(new qe(z-.03,z-.03,.05,32),m.black,oe,X-.02,de),[.42,.66,.985].forEach((se,ye)=>{let Ee=X*se,Re=L+(z-L)*se;v.add(new qe(Re+.09,Re+.09,.02,48),m.galv,oe,Ee,de),v.add(new Qt(Re+.09,.004,4,48),m.yellow,oe,Ee+.05,de,p/2,0,0);for(let ze=0;ze<4;ze++){let _e=ze/4*p*2+ye*.4;w(oe+Math.sin(_e)*(Re+.1),Ee+.07,de+Math.cos(_e)*(Re+.1),.3,.15*ye+ze*.02)}}),v.add(new qe(L+.2,L+.25,.25,48),m.concrete,oe,.125,de),v.add(new Ne(.03,X,.012),m.galv,oe,X/2,de+(L+z)/2+.01,(L-z)/X,0,0)}let N=a(42,g,{warm:9077368,cool:7305872,y0:X,y1:X+6,k:.9}),Y=[];for(let q=0;q<N.n;q++)Y.push([u(),u()*6.28,u()]);let Z=h(512,512,(q,k)=>{q.fillStyle="#121214",q.fillRect(0,0,k,k);for(let re=0;re<16e3;re++){let se=u();q.fillStyle=se<.5?"rgba(0,0,0,.4)":se<.9?"rgba(70,70,76,.25)":"rgba(160,160,170,.18)",q.fillRect(u()*k,u()*k,1+u()*3,1+u()*3)}},!0);Z.wrapS=Z.wrapT=Tt,Z.repeat.set(6,12);let ie=e({map:Z,roughness:.75,metalness:.15,color:13684944});function ne(q,k,re,se,ye,Ee){f(Ee);let Re=40,ze=120,_e=new ut(se*2.4,re-k,Re,ze);_e.rotateX(-p/2);let Oe=_e.attributes.position,Be=Array.from({length:14},()=>[u()*(re-k)-(re-k)/2,.85+u()*.3]);for(let H=0;H<Oe.count;H++){let De=Oe.getX(H),Fe=Oe.getZ(H),Xe=Math.min(1,((re-k)/2-Math.abs(Fe))/(se*1.1)),I=1;Be.forEach(ue=>{I*=1+(ue[1]-1)*Math.exp(-Math.pow((Fe-ue[0])/.5,2))});let he=Math.max(0,ye*I*Math.min(1,Xe)*(1-Math.pow(Math.abs(De)/se,1.25)))+(Math.sin(De*37+Fe*11)*.006+Math.sin(Fe*23)*.006)*(Math.abs(De)<se?1:0);Oe.setY(H,Math.max(.004,he))}_e.computeVertexNormals();let Ie=new Ze(_e,ie);Ie.position.set(q,0,(k+re)/2),g.add(Ie)}ne(-6.3,-6.2,2.4,.72,.55,11),ne(-9.1,-6.2,2.4,.72,.5,12);let ae=-7.7,O=-1.4;[ae-.12,ae+.12].forEach(q=>v.add(new Ne(.012,.012,9),m.steel,q,.01,-1.9)),v.add(new Ne(.1,.06,9),e({color:3488320,roughness:.7}),ae,.05,-1.9);{let q=new mt;q.position.set(ae,0,O),g.add(q);let k=i(),re=m.yellow;k.add(new Ne(.34,.12,.4),re,0,.1,0),[-.14,.14].forEach(Oe=>[-.15,.15].forEach(Be=>k.add(new qe(.03,.03,.05,12).rotateZ(p/2),m.steelD,Oe,.035,Be))),k.add(new qe(.15,.17,.08,24),re,0,.2,0),k.add(new Ne(.26,.22,.22),re,0,.35,0),k.add(new Ne(.1,.07,.1),x.warm,.12,.42,.06);let se=1.45,ye=-.12,Ee=[Math.cos(ye)*se,.45+Math.sin(ye)*se,0],Re=[];[[.06,.06],[.06,-.06],[-.04,.06],[-.04,-.06]].forEach(([Oe,Be])=>Re.push([[.1,.42+Oe,Be],[Ee[0],Ee[1]+Oe*.6,Be*.6],.008]));for(let Oe=0;Oe<10;Oe++){let Be=Oe/10,Ie=(Oe+1)/10,H=.1+(Ee[0]-.1)*Be,De=.42+(Ee[1]-.42)*Be,Fe=.1+(Ee[0]-.1)*Ie,Xe=.42+(Ee[1]-.42)*Ie,I=1-Be*.4;Re.push([[H,De+.06*I,.06*I],[Fe,Xe-.04*I,-.06*I],.004]),Re.push([[H,De-.04*I,.06*I],[Fe,Xe+.06*I,.06*I],.004]),Re.push([[H,De+.06*I,-.06*I],[Fe,Xe-.04*I,-.06*I],.004])}Re.push([[-.1,.45,0],[-.75,.5,0],.016]),Re.push([[0,.62,0],[Ee[0]*.6,Ee[1]+.02,0],.004]),Re.push([[0,.62,0],[-.7,.52,0],.004]),k.add(new Ne(.03,.2,.03),re,0,.55,0),q.add(n(Re,re,.006,"box")),k.add(new Ne(.2,.16,.2),m.concDark,-.78,.45,0);let ze=new mt;ze.position.set(Ee[0]+.04,Ee[1]-.02,.1),q.add(ze);let _e=i();_e.add(new Qt(.13,.012,8,32),re,0,0,0);for(let Oe=0;Oe<10;Oe++){let Be=Oe/10*p*2;_e.add(new Ne(.05,.04,.05),m.steelD,Math.cos(Be)*.15,Math.sin(Be)*.15,0,0,0,Be),_e.add(new Ne(.008,.26,.008),re,0,0,0,0,0,Be)}_e.flush(ze),q.userData.wheel=ze,k.flush(q),A(ae+Ee[0]*.5,.55,O,.12),A(ae+Ee[0],Ee[1]+.1,O,.12),w(ae,.68,O,.12,.4),E.push([ae,.72,O,.14,1,.55,.08,.2,1.3]),g.userData.sr=q}let T=h(256,64,(q,k,re)=>{q.fillStyle="#8d969f",q.fillRect(0,0,k,re);for(let se=0;se<k;se+=6)q.fillStyle="rgba(0,0,0,.18)",q.fillRect(se,0,1.5,re);q.fillStyle="#151a20";for(let se=4;se<k;se+=22)q.fillRect(se,re*.35,12,re*.22)},!0),W=h(256,64,(q,k,re)=>{q.fillStyle="#000",q.fillRect(0,0,k,re);for(let se=4;se<k;se+=22)u()<.8&&(q.fillStyle="#ffcf8f",q.fillRect(se+1,re*.37,10,re*.18))},!0);T.wrapS=W.wrapS=Tt,T.repeat.x=W.repeat.x=8;let K=e({map:T,emissiveMap:W,emissive:16777215,emissiveIntensity:1.4,roughness:.6,metalness:.35});function te(q,k,re,se){let ye=new R(...q),Ee=new R(...k),Re=Ee.clone().sub(ye),ze=Re.length(),_e=new Ne(ze,se,re),Oe=new Ze(_e,K);Oe.position.copy(ye).add(Ee).multiplyScalar(.5),Oe.quaternion.setFromUnitVectors(new R(1,0,0),Re.clone().normalize()),g.add(Oe);let Be=[],Ie=Math.floor(ze/.7);for(let H=1;H<Ie;H++){let De=ye.clone().lerp(Ee,H/Ie);De.y<.15||[-1,1].forEach(Fe=>{let Xe=new R(-Re.z,0,Re.x).normalize().multiplyScalar(Fe*re*.7);Be.push([[De.x+Xe.x,0,De.z+Xe.z],[De.x,De.y-se/2,De.z],.012])})}Be.length&&g.add(n(Be,m.steelD,.012,"box"))}M(ae-.25,ae+.25,0,.75,2.7,3.2,V(3,3,"#8d969f",.6)),M(-5.2,-4.4,0,1.45,2.6,3.4,V(5,6,"#8d969f",.3)),te([ae+.25,.62,2.95],[-5.2,1.2,3],.18,.16),te([-4.4,1.32,2.9],[_.x0-.02,1.86,-1.2],.18,.16),A(ae,.8,2.95),A(-4.8,1.52,3),P(-4.8,.6,3.42);let B=1.7,le=5.6,ce=1.3,S=4.3;{let q=h(256,256,(se,ye)=>{se.fillStyle="#57554f",se.fillRect(0,0,ye,ye);for(let Ee=0;Ee<9e3;Ee++)se.fillStyle=u()<.5?"rgba(0,0,0,.25)":"rgba(255,255,255,.12)",se.fillRect(u()*ye,u()*ye,2,2)},!0);q.wrapS=q.wrapT=Tt,q.repeat.set(8,6);let k=new Ze(new ut(le-B+.4,S-ce+.3),e({map:q,roughness:1}));k.rotation.x=-p/2,k.position.set((B+le)/2,.006,(ce+S)/2),g.add(k);let re=[];[[B-.2,ce-.15,le+.2,ce-.15],[le+.2,ce-.15,le+.2,S+.15],[le+.2,S+.15,B-.2,S+.15],[B-.2,S+.15,B-.2,ce-.15]].forEach(([se,ye,Ee,Re])=>{let ze=Math.round(Math.hypot(Ee-se,Re-ye)/.25);for(let _e=0;_e<=ze;_e++)re.push([[se+(Ee-se)*_e/ze,0,ye+(Re-ye)*_e/ze],[se+(Ee-se)*_e/ze,.09,ye+(Re-ye)*_e/ze],.003]);[.03,.06,.09].forEach(_e=>re.push([[se,_e,ye],[Ee,_e,Re],.0012]))}),g.add(n(re,m.galv,.003,null,4))}let y=(()=>{let q=[];q.push(new Ce(.001,0));for(let se=0;se<=9;se++){let ye=.16*se/9;q.push(new Ce(.012,ye)),se<9&&q.push(new Ce(.021,ye+.16/9*.45))}return q.push(new Ce(.001,.16)),new Yn(q,14)})(),G=[];{M(1.25-.2,1.25+.2,.02,.32,1.38-.14,1.38+.14,e({color:5925726,metalness:.35,roughness:.5}));for(let re=0;re<9;re++)[-1,1].forEach(se=>v.add(new Ne(.006,.24,.08),e({color:5596762,metalness:.35,roughness:.55}),1.25-.16+re*.04,.17,1.38+se*.19));v.add(new qe(.045,.045,.3,20).rotateZ(p/2),e({color:5925726,metalness:.35,roughness:.5}),1.25,.44,1.38-.08),[-.1,.1].forEach(re=>v.add(new Ne(.015,.1,.015),m.steelD,1.25+re,.37,1.38-.08)),[-.12,0,.12].forEach(re=>G.push([1.25+re,.32,1.38+.06,1.3])),[1.25-.32,1.25+.32].forEach(re=>M(re-.02,re+.02,0,.42,1.38-.25,1.38+.25,m.concrete)),[-.12,0,.12].forEach(re=>{v.add(new qe(.028,.028,.6,14).rotateX(p/2),m.galv,1.25+re,.5,1.05),v.add(new Ne(.02,.5,.02),m.steelD,1.25+re,.25,.95)}),P(1.25,.55,1.38+.3,.12)}let pe=.78,Te=1.75,Ae=3.95,be=[2.1,3.25,4.4,5.2],Pe=(q,k,re,se)=>{let ye=new R(...q),Ee=new R(...k),Re=Ee.clone().sub(ye),ze=Re.length(),_e=Math.max(2,Math.round(ze/(re*1.3))),Oe=Math.abs(Re.y)>Math.abs(Re.x)+Math.abs(Re.z)?new R(1,0,0):new R(0,1,0),Be=Re.clone().normalize().cross(Oe).normalize(),Ie=Be.clone().cross(Re.clone().normalize()).normalize(),H=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([De,Fe])=>Ie.clone().multiplyScalar(De*re/2).add(Be.clone().multiplyScalar(Fe*re/2)));H.forEach(De=>se.push([ye.clone().add(De).toArray(),Ee.clone().add(De).toArray(),.006]));for(let De=0;De<_e;De++){let Fe=ye.clone().lerp(Ee,De/_e),Xe=ye.clone().lerp(Ee,(De+1)/_e);for(let I=0;I<4;I++){let he=H[I],ue=H[(I+1)%4];se.push([Fe.clone().add(he).toArray(),Xe.clone().add(ue).toArray(),.0035]),se.push([Xe.clone().add(he).toArray(),Xe.clone().add(ue).toArray(),.003])}}};{let q=[];[Te,Ae].forEach(k=>{be.forEach(re=>Pe([re,0,k],[re,pe,k],.06,q)),Pe([be[0]-.03,pe,k],[be[3]+.03,pe,k],.05,q)}),g.add(n(q,m.galv,.004,"angle"));for(let k=0;k<3;k++){let re=(be[k]+be[k+1])/2;[-.14,0,.14].forEach(se=>{let ye=re+se;[[2.25,.9],[2.75,1.2],[3.25,.9],[3.6,1]].forEach(([Ee,Re],ze)=>{let _e=.2+(ze===1?.05:0);v.add(new Ne(.035,_e,.035),m.galv,ye,_e/2,Ee),G.push([ye,_e,Ee,Re]),ze===1&&v.add(new qe(.03,.03,.07,12),m.galv,ye,_e+.16*Re+.03,Ee)})})}}{let q=s(y,m.porc,G.map(re=>[re[0],re[1],re[2],1]),g),k=new et;G.forEach((re,se)=>{k.position.set(re[0],re[1],re[2]),k.scale.set(1,re[3],1),k.updateMatrix(),q.setMatrixAt(se,k.matrix)}),q.instanceMatrix.needsUpdate=!0}{let q=[],k=[-.14,0,.14];for(let se=0;se<3;se++){let ye=(be[se]+be[se+1])/2;k.forEach(Ee=>{let Re=ye+Ee;q.push(l(new R(Re,pe-.04,Te),new R(Re,pe-.04,Ae),.08,16)),q.push([new R(Re,pe-.04,Te+.3),new R(Re,.45,2.75)]),q.push([new R(Re,pe-.04,Ae-.25),new R(Re,.38,3.6)])})}k.forEach((se,ye)=>q.push(l(new R(1.25+(ye-1)*.12,.5,1.44),new R((be[0]+be[1])/2+se,pe-.04,Te),.03,10)));let re=i();q.forEach(se=>re.geo(new zn(new fn(se),se.length*2,.0025,4,!1),m.galv)),re.flush(g)}[[B-.1,S+.05],[3.7,S+.05],[-6,4],[-10.3,-3.2],[-5.2,-6.9],[3.4,-6.6]].forEach(([q,k],re)=>{let se=re<2?1.1:1.6;v.add(new qe(.012,.022,se,8),m.galv,q,se/2,k),v.add(new Qt(.07,.008,6,16),m.galv,q,se,k,p/2,0,0);for(let ye=0;ye<6;ye++){let Ee=ye/6*p*2;(re<2?P:A)(q+Math.cos(Ee)*.07,se+.01,k+Math.sin(Ee)*.07,.2)}}),M(-4.4,-2.9,0,.42,3.9,4.7,V(10,2,"#9aa3ab",.55)),M(-4.42,-2.88,.42,.45,3.88,4.72,m.steelD),M(7.2,9,0,.36,3.3,4.6,V(12,3,"#b7b2a8",.7)),M(7.18,9.02,.36,.39,3.28,4.62,m.steelD);{let q=[];for(let ye=0;ye<14;ye++)u()<.75&&q.push([7.25+ye*.12,.018,2.95,1,0,u()<.5?0:p,0]);let k=new Ne(.045,.028,.085),re=s(k,e({color:5922920,metalness:.6,roughness:.35}),q,g),se=new He;q.forEach((ye,Ee)=>{se.setHSL(u(),.15+u()*.3,.2+u()*.35),re.setColorAt(Ee,se)})}[[7.4,3],[8.8,3],[-3.6,4.85]].forEach(([q,k])=>{v.add(new qe(.005,.007,.3,5),m.galv,q,.15,k),P(q,.31,k,.18)}),v.flush(g);let Ue=o(E,g);Ue.mat.uniforms.uK.value=1,s(new dn(.008,6,4),x.warm,E.filter(q=>!q[8]).map(q=>[q[0],q[1],q[2]]),g);function Ge(q){let k=q.RM?20:q.tt,re=g.userData.sr;re&&(re.userData.wheel.rotation.z=q.RM?0:-k*.8);for(let se=0;se<N.n;se++){let ye=Y[se],Ee=(k/30+ye[0])%1;N.P[se*3]=oe+Ee*3.2+Math.cos(ye[1])*.08,N.P[se*3+1]=X+.1+Ee*2.6,N.P[se*3+2]=de+Ee*1.1+Math.sin(ye[1])*.08,N.S[se]=.32+Ee*1.8,N.A[se]=Math.min(1,Ee/.05)*Math.pow(1-Ee,1.6)*.22}N.up()}return{group:g,update:Ge}}function Zu(r){let{std:e,basic:t,members:n,merger:i,dots:s,halos:o,sag:a,CV:l,rnd:c,reseed:h,M:u,LITE:f}=r,d=new mt;h(505);let m=Math.PI,x=i(),g=(N,Y,Z)=>new R(N,Y,Z),p=[],v=[],_=[],E=vt.LINE,P=E.length,A=N=>{let Y=E[Math.max(0,N-1)],Z=E[Math.min(P-1,N+1)];return Math.atan2(Z[0]-Y[0],Z[1]-Y[1])};function w(N,Y,Z,ie){let ne=ie/2.1,ae=.23*ne,O=.075*ne,T=.058*ne,W=.55*ie,K=Math.cos(Z),te=Math.sin(Z),B=(be,Pe,Ue)=>[N+be*K+Ue*te,Pe,Y-be*te+Ue*K],le=be=>be<=W?ae+(O-ae)*(be/W):O+(T-O)*((be-W)/(ie-W)),ce=[];for(let be=0;be<=7;be++)ce.push(W*Math.pow(be/7,.85));let S=[.6,.75,.9].map(be=>be*ie);[W+(S[0]-W)*.5,S[0],(S[0]+S[1])/2,S[1],(S[1]+S[2])/2,S[2],ie].forEach(be=>ce.push(be));let G=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let be=0;be<ce.length-1;be++){let Pe=ce[be],Ue=ce[be+1],Ge=le(Pe),q=le(Ue);G.forEach(([k,re])=>p.push([B(k*Ge,Pe,re*Ge),B(k*q,Ue,re*q),(Pe<W?.011:.008)*ne]));for(let k=0;k<4;k++){let[re,se]=G[k],[ye,Ee]=G[(k+1)%4];if(p.push([B(re*q,Ue,se*q),B(ye*q,Ue,Ee*q),.0045*ne]),p.push([B(re*Ge,Pe,se*Ge),B(ye*q,Ue,Ee*q),.0035*ne]),p.push([B(ye*Ge,Pe,Ee*Ge),B(re*q,Ue,se*q),.0035*ne]),Ue-Pe>.2*ne){let Re=(Pe+Ue)/2,ze=le(Re);p.push([B(re*ze,Re,se*ze),B(ye*ze,Re,Ee*ze),.0025*ne])}}be%2===0&&p.push([B(q,Ue,q),B(-q,Ue,-q),.0028*ne])}let pe=[],Te=[.44,.52,.44].map(be=>be*ne);S.forEach((be,Pe)=>[-1,1].forEach(Ue=>{let Ge=le(be),q=Ue*(Ge+Te[Pe]),k=.085*ne;p.push([B(Ue*Ge,be,Ge),B(q,be,0),.0065*ne]),p.push([B(Ue*Ge,be,-Ge),B(q,be,0),.0065*ne]),p.push([B(Ue*Ge,be+k,0),B(q,be+.004,0),.006*ne]),p.push([B(Ue*Ge,be+k,Ge*.9),B(Ue*Ge,be+k,-Ge*.9),.004*ne]);for(let ye=1;ye<5;ye++){let Ee=ye/5,Re=Ue*Ge+(q-Ue*Ge)*Ee,ze=Ge*(1-Ee),_e=be+k*(1-Ee);p.push([B(Re,be,ze),B(Re,be,-ze),.0025*ne]),p.push([B(Re,be,ze),B(Re,_e,0),.0025*ne]),p.push([B(Re,be,-ze),B(Re,_e,0),.0025*ne]);let Oe=(ye-1)/5,Be=Ue*Ge+(q-Ue*Ge)*Oe,Ie=Ge*(1-Oe);p.push([B(Be,be,Ie),B(Re,be,-ze),.0022*ne])}let re=13,se=.15*ne;for(let ye=0;ye<re;ye++)v.push(B(q,be-.02*ne-ye*se/re,0));pe.push({side:Ue,lvl:Pe,p:g(...B(q,be-.025*ne-se,0))})}));let Ae=[];return[-1,1].forEach(be=>{let Pe=be*.2*ne;p.push([B(be*T,ie,T),B(Pe,ie+.06*ne,0),.004*ne]),p.push([B(be*T,ie,-T),B(Pe,ie+.06*ne,0),.004*ne]),Ae.push(g(...B(Pe,ie+.055*ne,0)))}),G.forEach(([be,Pe])=>{let Ue=B(be*ae,0,Pe*ae);x.add(new Ne(.06*ne,.05,.06*ne),u.concrete,Ue[0],.02,Ue[2],0,Z,0)}),pe.sort((be,Pe)=>be.side-Pe.side||be.lvl-Pe.lvl),{ph:pe.map(be=>be.p),pk:Ae,top:g(...B(0,ie+.06*ne,0)),Ht:ie}}let V=[];for(let N=1;N<P-1;N++){let Y=N===P-3||N===P-2;V.push(w(E[N][0],E[N][1],A(N),Y?3.1:2.1))}let M=.74,b=[3.685,3.825,3.965,4.66,4.8,4.94].map((N,Y)=>g(N,M,3.95)),D=[];{let[N,Y]=E[P-1],Z=new mt;d.add(Z);let ie=[N-.8,N-.25,N+.25,N+.8],ne=[];ie.forEach(le=>{ne.push([[le,0,Y],[le,M+.04,Y],.022])}),ne.push([[ie[0],M+.04,Y],[ie[3],M+.04,Y],.02]),d.add(n(ne,u.galv,.02,"box")),[-.66,-.52,-.38,.38,.52,.66].forEach(le=>D.push(g(N+le,M,Y))),[-.45,.45].forEach(le=>{x.add(new Ne(.3,.26,.22),e({color:5925726,metalness:.35,roughness:.5}),N+le,.13,Y+.75);for(let ce=0;ce<7;ce++)[-1,1].forEach(S=>x.add(new Ne(.006,.2,.06),e({color:5596762,metalness:.35,roughness:.55}),N+le-.12+ce*.04,.13,Y+.75+S*.15))}),x.add(new Ne(.8,.22,.4),e({color:11051672,roughness:.8}),N,.11,Y+1.4),x.add(new Ne(.6,.06,.005),t(2.2,1.7,1),N,.13,Y+1.6);let ae=[],O=N-1,T=N+1,W=Y-.25,K=Y+1.75;[[O,W,T,W],[T,W,T,K],[T,K,O,K],[O,K,O,W]].forEach(([le,ce,S,y])=>{let G=Math.round(Math.hypot(S-le,y-ce)/.25);for(let pe=0;pe<=G;pe++)ae.push([[le+(S-le)*pe/G,0,ce+(y-ce)*pe/G],[le+(S-le)*pe/G,.09,ce+(y-ce)*pe/G],.003]);[.045,.09].forEach(pe=>ae.push([[le,pe,ce],[S,pe,y],.0012]))}),d.add(n(ae,u.galv,.003,null,4));let te=l(64,64,(le,ce)=>{le.fillStyle="#56544e",le.fillRect(0,0,ce,ce);for(let S=0;S<600;S++)le.fillStyle=c()<.5?"rgba(0,0,0,.25)":"rgba(255,255,255,.1)",le.fillRect(c()*ce,c()*ce,1,1)},!0);te.wrapS=te.wrapT=Tt,te.repeat.set(6,6);let B=new Ze(new ut(2,2),e({map:te,roughness:1}));B.rotation.x=-m/2,B.position.set(N,.007,Y+.75),d.add(B),[[O,W],[T,K]].forEach(([le,ce])=>{x.add(new qe(.008,.012,.6,6),u.galv,le,.3,ce);for(let S=0;S<3;S++)_.push([le+(S-1)*.04,.61,ce,.18,1,.86,.62])})}let U=[];for(let N=0;N<6;N++){let Y=[b[N]];V.forEach(Z=>Y.push(Z.ph[N])),Y.push(D[N]),U.push(Y)}let J=[0,1].map(N=>V.map(Y=>Y.pk[N])),F=e({color:3817800,metalness:.85,roughness:.38}),j={uF:{value:-99},uT:r.U.t,uK:{value:0}};F.onBeforeCompile=N=>{Object.assign(N.uniforms,j),N.vertexShader=`varying vec3 vWz;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWz = (modelMatrix * vec4(transformed, 1.0)).xyz;`),N.fragmentShader=`uniform float uF; uniform float uT; uniform float uK; varying vec3 vWz;
`+N.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float on = smoothstep(uF + 0.05, uF - 0.6, vWz.z); float band = pow(0.5 + 0.5 * sin((vWz.z - uT * 3.2) * 1.9), 24.0);
        totalEmissiveRadiance += vec3(0.55, 0.82, 1.0) * on * (0.06 + 1.5 * band) * uK; }`)};let ee=[];U.forEach((N,Y)=>{let Z=[];for(let ie=0;ie<N.length-1;ie++){let ne=N[ie],ae=N[ie+1],O=Math.hypot(ae.x-ne.x,ae.z-ne.z),T=O*(ie===0||ie===N.length-2?.02:.042),W=Math.max(10,Math.round(O*6)),K=g(ae.x-ne.x,0,ae.z-ne.z).normalize(),te=g(-K.z,0,K.x).multiplyScalar(.0085),B=a(ne,ae,T,W);if([-1,1].forEach(le=>{let ce=B.map(S=>S.clone().addScaledVector(te,le));x.geo(new zn(new fn(ce),W*2,.0021,4,!1),F)}),ie>0&&ie<N.length-2)for(let le=1;le<6;le++){let ce=B[Math.round(W*le/6)];x.add(new Ne(.004,.004,.022),u.galv,ce.x,ce.y,ce.z,0,Math.atan2(K.x,K.z)+m/2,0)}B.forEach((le,ce)=>{(ie===0||ce>0)&&Z.push(le)})}ee.push(Z)}),J.forEach(N=>{for(let Y=0;Y<N.length-1;Y++){let Z=N[Y],ie=N[Y+1],ne=Z.distanceTo(ie),ae=Math.round(ne*5),O=a(Z,ie,ne*.03,ae);if(x.geo(new zn(new fn(O),ae*2,.0016,4,!1),F),Y===N.length-2)for(let T=1;T<8;T++){let W=O[Math.round(ae*T/8)];x.add(new dn(.035,14,10),T%2?u.white:e({color:13781274,roughness:.5}),W.x,W.y-.03,W.z)}}}),s(new qe(.014,.014,.0045,12),e({color:5208692,metalness:.2,roughness:.12,envMapIntensity:1.2}),v,d),d.add(n(p,u.galv,.006,"angle")),V.forEach(N=>{N.Ht>2.5&&_.push([N.top.x,N.top.y+.03,N.top.z,.34,1,.1,.05,N.top.z*.01,.5])});let Se=ee.map(N=>{let Y=[0];for(let Z=1;Z<N.length;Z++)Y.push(Y[Z-1]+N[Z].distanceTo(N[Z-1]));return Y}),Q=9,$=o(Array.from({length:6*Q+6},()=>[0,-9,0,.1,.6,.85,1]),d,{dyn:!0});$.mat.uniforms.uK.value=1.3;{let N=$.mesh.geometry.attributes.aS;for(let Y=0;Y<6;Y++){for(let Z=0;Z<Q;Z++)N.array[Y*Q+Z]=.1;N.array[6*Q+Y]=.19}N.needsUpdate=!0}let oe=(N,Y)=>{let Z=Se[N],ie=ee[N];Y=Math.max(0,Math.min(Z[Z.length-1],Y));let ne=1;for(;ne<Z.length-1&&Z[ne]<Y;)ne++;let ae=(Y-Z[ne-1])/Math.max(1e-6,Z[ne]-Z[ne-1]);return ie[ne-1].clone().lerp(ie[ne],ae)},de=ee[0][0].z,X=ee[0][ee[0].length-1].z;x.flush(d);let L=o(_,d);L.mat.uniforms.uK.value=1.1;function z(N){let Y=N.front,Z=N.RM?0:N.tt;j.uF.value=Y<=0?-99:Y>=1?999:de+(X-de)*Y,j.uK.value=Math.min(1,Y*4);for(let ie=0;ie<6;ie++){let ne=Se[ie][Se[ie].length-1],ae=ne*Y;for(let T=0;T<Q;T++){let W=(ie*Q+T)*3,K=(Z*3.2+T*ne/Q+ie*.7)%ne;if(Y>.01&&K<ae-.2){let B=oe(ie,K);$.P[W]=B.x,$.P[W+1]=B.y,$.P[W+2]=B.z;let le=Math.min(1,(ae-K)/1.5);$.C.set([.6*le,.85*le,1*le],W)}else $.P[W+1]=-50}let O=(6*Q+ie)*3;if(Y>.005&&Y<.995){let T=oe(ie,ae);$.P[O]=T.x,$.P[O+1]=T.y,$.P[O+2]=T.z,$.C.set([.9,1,1],O)}else $.P[O+1]=-50}$.up()}return{group:d,update:z,PATHS:ee}}function Ju(r){let{std:e,halos:t,rnd:n,reseed:i,dots:s,M:o}=r,a=new mt;i(606);let l=Math.PI,c=-14.8,h=30.6,u=2.1,f=1.7,d=.26,m=21,x=17,[g,p]=vt.SUB,v=[8.6,45],_=(O,T)=>{let W=Math.sin(O*12.9898+T*78.233)*43758.5453;return W-Math.floor(W)},E=(O,T)=>({x0:c+O*u+d/2,x1:c+(O+1)*u-d/2,z0:h+T*f+d/2,z1:h+(T+1)*f-d/2}),P=new Float32Array(m*x).fill(-1),A=new Uint8Array(m*x),w=0;for(let O=0;O<m;O++)for(let T=0;T<x;T++){let W=E(O,T),K=(W.x0+W.x1)/2,te=(W.z0+W.z1)/2,B=Math.max(pn(W.x0),pn(W.x1),pn(K))+mn/2+.6;if(W.z0<B||W.x1>g-1.4&&W.x0<g+1.4&&W.z0<p+1.6)continue;let le=Math.hypot((K-v[0])/1.25,te-v[1]);le>17+3*Math.sin(O*1.3+T)||(A[O+T*m]=_(O,T)<.07&&le>4?2:1,w=Math.max(w,Math.hypot(K-g,te-p)))}for(let O=0;O<m;O++)for(let T=0;T<x;T++){if(!A[O+T*m])continue;let W=E(O,T),K=(W.x0+W.x1)/2,te=(W.z0+W.z1)/2;P[O+T*m]=Math.min(.96,Math.hypot(K-g,te-p)/w*.86+_(T+7,O+3)*.08)}let V=(O,T)=>{let W=Math.floor((O-c)/u),K=Math.floor((T-h)/f);return W<0||K<0||W>=m||K>=x?-2:P[W+K*m]},M=new Bn(new Float32Array(m*x*4).map((O,T)=>T%4===0?P[T/4]:0),m,x,rn,yn);M.magFilter=M.minFilter=Et,M.needsUpdate=!0,r.KEEP.push(M);let b={uLit:{value:0},uT:r.U.t},D=[];for(let O=0;O<m;O++)for(let T=0;T<x;T++){if(A[O+T*m]!==1)continue;let W=E(O,T),K=P[O+T*m],te=(W.x0+W.x1)/2,B=(W.z0+W.z1)/2,le=Math.hypot((te-v[0])/1.25,B-v[1]),ce=le<4.5?0:le<10?1:2,S=ce===0?1+(n()<.5):2+(n()*2|0),y=ce===0?1+(n()<.4):1+(n()*2|0),G=.06;for(let pe=0;pe<S;pe++)for(let Te=0;Te<y;Te++){let Ae=W.x0+(W.x1-W.x0)*pe/S,be=W.x0+(W.x1-W.x0)*(pe+1)/S,Pe=W.z0+(W.z1-W.z0)*Te/y,Ue=W.z0+(W.z1-W.z0)*(Te+1)/y,Ge=be-Ae-G*2-n()*.12,q=Ue-Pe-G*2-n()*.12;if(Ge<.18||q<.18)continue;let k=(Ae+be)/2+(n()-.5)*.04,re=(Pe+Ue)/2+(n()-.5)*.04,se,ye;ce===0?(se=1+Math.pow(n(),1.6)*3.6*(1-le/6),ye=n()<.7?1:0):ce===1?(se=.3+Math.pow(n(),2)*1.3*(1.2-le/12),ye=n()<.2?1:0):(se=.1+n()*.28,ye=n()<.6?2:0),ye===1&&se>1.4&&n()<.7?(D.push([k,re,Ge,q,.24+n()*.1,0,K]),D.push([k,re,Ge*(.55+n()*.2),q*(.55+n()*.2),se,1,K]),n()<.5&&D.push([k,re,Ge*.3,q*.3,se+.12+n()*.2,1,K])):D.push([k,re,Ge,q,Math.max(.1,se),ye,K])}}let U=new Ne(1,1,1);U.translate(0,.5,0),U.deleteAttribute("uv");let J=D.length,F=new Float32Array(J),j=new Float32Array(J),ee=new Float32Array(J),Se=e({color:16777215,roughness:.82,metalness:.05,envMapIntensity:.35});Se.onBeforeCompile=O=>{Object.assign(O.uniforms,b),O.vertexShader=`attribute float aD; attribute float aR; attribute float aT; varying float vD; varying float vR; varying float vT; varying vec3 vLoc; varying vec3 vNo;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLoc = vec3((position.x + 0.5) * sc.x, position.y * sc.y, (position.z + 0.5) * sc.z); vNo = normal; vD = aD; vR = aR; vT = aT;`),O.fragmentShader=`uniform float uLit; uniform float uT; varying float vD; varying float vR; varying float vT; varying vec3 vLoc; varying vec3 vNo;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`+O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float wall = 1.0 - step(0.5, abs(vNo.y));
        float along = abs(vNo.x) > 0.5 ? vLoc.z : vLoc.x; float side = abs(vNo.x) > 0.5 ? (vNo.x > 0.0 ? 1.0 : 2.0) : (vNo.z > 0.0 ? 3.0 : 4.0);
        float glass = step(0.5, vT) * (1.0 - step(1.5, vT)), house = step(1.5, vT);
        float FH = mix(0.12, 0.11, glass), CW = mix(0.12, 0.065, glass); CW = mix(CW, 0.16, house);
        float fl = floor(vLoc.y / FH), fy = fract(vLoc.y / FH), col = floor(along / CW), fx = fract(along / CW);
        float wx = mix(0.2, 0.06, glass), wy0 = mix(0.26, 0.12, glass), wy1 = mix(0.78, 0.9, glass);
        float win = step(wx, fx) * step(fx, 1.0 - wx) * step(wy0, fy) * step(fy, wy1) * wall * step(0.5, fl);
        float rr = h21(vec2(fl * 1.7 + side * 31.0 + vR * 97.0, col * 1.3 + vR * 53.0 + side));
        float onW = step(rr, mix(mix(0.42, 0.62, glass), 0.5, house));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.022, 0.03), win * mix(0.9, 0.75, glass));
        diffuseColor.rgb *= mix(1.0, 0.45, (1.0 - wall));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.16, glass * wall); roughnessFactor = mix(roughnessFactor, 0.25, win * (1.0 - glass));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, 0.55, glass * wall);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float k = clamp((uLit - vD) / 0.03, 0.0, 1.0); float flick = k < 1.0 ? step(0.45, fract(sin(floor(uT * 22.0) + vD * 731.0) * 43758.5)) : 1.0; float on = k * flick;
          vec3 wc = mix(vec3(1.0, 0.7, 0.4), vec3(0.78, 0.88, 1.0), step(mix(0.75, 0.35, glass), h21(vec2(rr * 7.0, vR))));
          totalEmissiveRadiance += wc * win * onW * on * (0.55 + 0.75 * rr);
          float shop = wall * (1.0 - step(0.5, fl)) * step(0.25, fy) * step(fy, 0.85) * (1.0 - house) * step(0.3, h21(vec2(col, vR * 9.0 + side)));
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.5) * shop * on * 0.9;
         }`)};let Q=new Kt(U,Se,J),$=new et,oe=new He;D.forEach((O,T)=>{$.position.set(O[0],0,O[1]),$.rotation.set(0,0,0),$.scale.set(O[2],O[4],O[3]),$.updateMatrix(),Q.setMatrixAt(T,$.matrix),F[T]=O[6]+n()*.012,j[T]=n(),ee[T]=O[5],O[5]===1?oe.setHSL(.58+n()*.05,.14+n()*.1,.13+n()*.07):O[5]===2?oe.setHSL(.06+n()*.06,.16+n()*.16,.2+n()*.08):oe.setHSL(.08+n()*.06,.04+n()*.1,.17+n()*.1),Q.setColorAt(T,oe)}),U.setAttribute("aD",new wt(F,1)),U.setAttribute("aR",new wt(j,1)),U.setAttribute("aT",new wt(ee,1)),Q.frustumCulled=!1,a.add(Q);{let O=[],T=[],W=[];D.forEach(B=>{let[le,ce,S,y,G,pe]=B;if(pe===1){G>1&&T.push([le+(n()-.5)*S*.3,G,ce+(n()-.5)*y*.3,1,S*.3,.08,y*.3]);return}let Te=pe===2?n()<.8?1:2:1+(n()*3|0);for(let Ae=0;Ae<Te;Ae++)O.push([le+(n()-.5)*(S-.08),G,ce+(n()-.5)*(y-.08),.022+n()*.01]);if(pe===0&&n()<.7&&T.push([le+(n()-.5)*S*.5,G,ce+(n()-.5)*y*.5,1,.09+n()*.05,.05,.07+n()*.04]),pe===0)for(let Ae=0;Ae<2;Ae++)W.push([le+(n()-.5)*(S-.06),G,ce+(n()-.5)*(y-.06),1,.03,.018,.025])});let K=new qe(1,1,1.25,10);K.translate(0,.625,0),s(K,e({color:1382170,roughness:.55}),O,a);let te=(B,le)=>{let ce=new Ne(1,1,1);ce.translate(0,.5,0);let S=new Kt(ce,le,Math.max(1,B.length)),y=new et;B.forEach((G,pe)=>{y.position.set(G[0],G[1],G[2]),y.rotation.set(0,0,0),y.scale.set(G[4],G[5],G[6]),y.updateMatrix(),S.setMatrixAt(pe,y.matrix)}),S.count=B.length,S.frustumCulled=!1,a.add(S)};te(T,e({color:2762790,roughness:.9})),te(W,e({color:5592922,roughness:.6,metalness:.3}))}let de=c-.4,X=c+m*u+.4,L=h-.2,z=h+x*f+.4,N=e({color:16777215,roughness:.9});N.onBeforeCompile=O=>{Object.assign(O.uniforms,b,{uDel:{value:M}}),O.vertexShader=`varying vec3 vWc;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWc = (modelMatrix * vec4(transformed, 1.0)).xyz;`),O.fragmentShader=`uniform float uLit; uniform float uT; uniform sampler2D uDel; varying vec3 vWc;
      float delOf(vec2 p){ vec2 ij = floor((p - vec2(${c.toFixed(3)}, ${h.toFixed(3)})) / vec2(${u.toFixed(3)}, ${f.toFixed(3)}));
        if (ij.x < 0.0 || ij.y < 0.0 || ij.x > ${(m-1).toFixed(1)} || ij.y > ${(x-1).toFixed(1)}) return -1.0; return texture2D(uDel, (ij + 0.5) / vec2(${m.toFixed(1)}, ${x.toFixed(1)})).r; }
      `+O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec2 q = (vWc.xz - vec2(${c.toFixed(3)}, ${h.toFixed(3)})) / vec2(${u.toFixed(3)}, ${f.toFixed(3)}); vec2 f = fract(q) * vec2(${u.toFixed(3)}, ${f.toFixed(3)});
        float sx = min(f.x, ${u.toFixed(3)} - f.x), sz = min(f.y, ${f.toFixed(3)} - f.y); float st = 1.0 - step(${(d/2).toFixed(3)}, min(sx, sz));
        float dl = delOf(vWc.xz); float inCity = step(-0.5, dl) + st * step(-0.5, max(max(delOf(vWc.xz + vec2(0.2, 0.0)), delOf(vWc.xz - vec2(0.2, 0.0))), max(delOf(vWc.xz + vec2(0.0, 0.2)), delOf(vWc.xz - vec2(0.0, 0.2)))));
        if (inCity < 0.5) discard;
        vec3 pave = vec3(0.32, 0.31, 0.3), asph = vec3(0.07, 0.075, 0.08);
        float curb = smoothstep(0.03, 0.0, abs(min(sx, sz) - ${(d/2).toFixed(3)}));
        vec3 c = mix(pave, asph, st); c = mix(c, vec3(0.45), curb * 0.6);
        float dash = st * step(0.5, fract((sx < sz ? vWc.z : vWc.x) * 3.0)) * smoothstep(0.008, 0.0, abs(min(sx, sz)));
        c = mix(c, vec3(0.6, 0.58, 0.5), dash * 0.6);
        diffuseColor.rgb = c;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float dn = max(max(delOf(vWc.xz + vec2(0.15, 0.0)), delOf(vWc.xz - vec2(0.15, 0.0))), max(delOf(vWc.xz + vec2(0.0, 0.15)), delOf(vWc.xz - vec2(0.0, 0.15))));
          float d = dl >= 0.0 ? dl : dn; float on = clamp((uLit - d) / 0.03, 0.0, 1.0) * step(-0.5, d);
          float along = sx < sz ? vWc.z : vWc.x; float pool = pow(0.5 + 0.5 * cos(along / 0.55 * 6.2832), 3.0) * smoothstep(0.22, 0.0, min(sx, sz));
          totalEmissiveRadiance += vec3(1.0, 0.62, 0.3) * pool * on * 0.22 + vec3(1.0, 0.7, 0.45) * on * st * 0.015; }`)};let Y=new Ze(new ut(X-de,z-L).rotateX(-l/2),N);Y.position.set((de+X)/2,.009,(L+z)/2),a.add(Y);let Z=[];for(let O=0;O<=m;O++){let T=c+O*u;for(let W=h;W<h+x*f;W+=.55)[-1,1].forEach(K=>{let te=Math.max(V(T+.3,W),V(T-.3,W));te>=0&&Z.push([T+K*(d/2-.02),.14,W+(K>0?.27:0),.13,1,.66,.34,te+.01])})}for(let O=0;O<=x;O++){let T=h+O*f;for(let W=c;W<c+m*u;W+=.55)[-1,1].forEach(K=>{let te=Math.max(V(W,T+.3),V(W,T-.3));te>=0&&Z.push([W+(K>0?.27:0),.14,T+K*(d/2-.02),.13,n()<.3?.9:1,n()<.3?.9:.66,n()<.3?.85:.34,te+.01])})}D.forEach(O=>{O[4]>2.2&&O[5]===1&&Z.push([O[0],O[4]+.04,O[1],.3,1,.1,.05,O[6]+.02,.5])});let ie=t(Z,a);ie.mat.uniforms.uK.value=.55,ie.mat.uniforms.uLit=b.uLit;{let O=[];for(let B=0;B<m;B++)for(let le=0;le<x;le++){if(A[B+le*m]!==2)continue;let ce=E(B,le);for(let S=0;S<40;S++)O.push([ce.x0+.1+n()*(ce.x1-ce.x0-.2),.08,ce.z0+.1+n()*(ce.z1-ce.z0-.2),.06+n()*.05])}let T=new Ui(1,1);s(T,e({color:2043164,roughness:.95}),O,a);let W=new ut(1,1).rotateX(-l/2),K=[];for(let B=0;B<m;B++)for(let le=0;le<x;le++)if(A[B+le*m]===2){let ce=E(B,le);K.push([(ce.x0+ce.x1)/2,.012,(ce.z0+ce.z1)/2,1])}let te=s(W,e({color:1582106,roughness:1}),K,a);K.forEach((B,le)=>{let ce=E(0,0),S=new Ke().compose(new R(B[0],B[1],B[2]),new Ht,new R(ce.x1-ce.x0,1,ce.z1-ce.z0));te.setMatrixAt(le,S)})}let ne=t([[v[0],2.5,v[1],46,1,.55,.25,.35],[g+1,1.5,p+6,24,1,.6,.3,.12]],a);ne.mat.uniforms.uK.value=.09,ne.mat.uniforms.uLit=b.uLit,ne.mesh.renderOrder=1;function ae(O){b.uLit.value=O.lit>0?O.lit*1.02:-1}return{group:a,update:ae,count:J}}var To=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,vs=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r)),wo=r=>Math.max(0,Math.min(1,r)),Ao=(r,e,t)=>r+(e-r)*t,Ku=new R(.8,0,-.6).normalize(),$u=new He().setRGB(.052,.078,.15,An);function zy(r){let e=new er({canvas:r,antialias:!0,powerPreference:"high-performance"}),n=Math.min(2,typeof window<"u"&&window.devicePixelRatio||1);e.setPixelRatio(n),e.outputColorSpace=St,e.toneMapping=hr,e.toneMappingExposure=1,e.info.autoReset=!1;let i=Qp(e),{U:s,UK:o,keep:a,rnd:l,parts:c,halos:h}=i,u=new cs;u.background=$u.clone();let f=new Nt(50,1,.015,400);u.fog=new tr($u,18,230);let d=new mt;u.add(d);let m="varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",x="varying vec3 vD; uniform vec3 uG; uniform float uK; uniform float uCl;"+pr+`
    void main(){ vec3 d = normalize(vD); float h = d.y; vec2 dh = normalize(d.xz + 1e-5); float g = max(0.0, dot(dh, uG.xz));
      vec3 zen = vec3(0.008, 0.02, 0.075), mid = vec3(0.025, 0.065, 0.19), hor = vec3(0.15, 0.21, 0.36);
      vec3 c = mix(hor, mid, smoothstep(0.0, 0.22, h)); c = mix(c, zen, smoothstep(0.2, 0.85, h));
      float hb = exp(-max(h, 0.0) * 9.0);
      c += vec3(0.62, 0.3, 0.12) * pow(g, 3.0) * hb * 0.9 + vec3(0.9, 0.42, 0.14) * pow(g, 14.0) * exp(-max(h, 0.0) * 22.0) * 0.8;
      c += vec3(0.1, 0.05, 0.12) * pow(max(0.0, -dot(dh, uG.xz)), 2.0) * exp(-max(h, 0.0) * 6.0);
      if (h > 0.015 && uCl > 0.0) { vec2 p = d.xz / (h + 0.06) * 1.6; float n = fbm(p * 0.9 + vec2(3.1, 7.7)) * 0.65 + fbm(p * 2.7) * 0.35;
        float cl = smoothstep(0.5, 0.78, n) * smoothstep(0.015, 0.08, h) * smoothstep(0.65, 0.25, h) * uCl;
        vec3 cc = mix(vec3(0.05, 0.07, 0.14), vec3(0.75, 0.38, 0.2), pow(g, 2.0) * exp(-h * 5.0)) + vec3(0.1, 0.06, 0.12) * (1.0 - g) * 0.4;
        c = mix(c, cc, cl * 0.8); }
      if (h < 0.0) c = mix(hor * 0.7, vec3(0.03, 0.045, 0.08), smoothstep(0.0, -0.2, h));
      gl_FragColor = vec4(c * uK, 1.0); }`,g={uG:{value:Ku},uK:{value:1},uCl:{value:1}},p=new Ze(new dn(300,64,32),a(new gt({uniforms:g,vertexShader:m,fragmentShader:x,side:Lt,depthWrite:!1,fog:!1})));p.renderOrder=-10,u.add(p);{let y=new cs;y.add(new Ze(new dn(10,48,24),a(new gt({uniforms:{uG:{value:Ku},uK:{value:1.4},uCl:{value:.5}},vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:x,side:Lt}))));let G=new Ze(new Cn(9,32),new zt({color:new He(.02,.025,.035)}));G.rotation.x=-Math.PI/2,G.position.y=-.4,y.add(G);let pe=new ls(e),Te=pe.fromScene(y,.03).texture;u.environment=Te,i.KEEP.push(Te),pe.dispose()}let v=(()=>{let G=[];for(let Te=0;Te<420;Te++){let Ae=l()*Math.PI*2,be=.35+Math.pow(l(),.6)*1.2,Pe=280,Ue=.25+l()*.6;G.push([Math.cos(Ae)*Math.cos(be)*Pe,Math.sin(be)*Pe,Math.sin(Ae)*Math.cos(be)*Pe,.5+l()*l()*1.6,Ue*.9,Ue,Ue*1.15])}let pe=h(G,u);return pe.mat.uniforms.uK.value=.55,pe.mesh.renderOrder=-9,pe})(),_=new lr(6126520,855828,1);u.add(_);let E=new xs(16753514,.35);E.position.copy(Ku).multiplyScalar(30).setY(4),u.add(E);let P=new xs(9086696,.35);P.position.set(-10,30,12),u.add(P);let A=Wu(i,{});d.add(A.group);let w=Xu(i,{});d.add(w.group);let V=Yu(i,{});d.add(V.group);let M=qu(i,{});d.add(M.group);let b=Zu(i,{});d.add(b.group);let D=Ju(i,{});d.add(D.group);let U=[A,w,V,M,b,D];u.traverse(y=>{y.material&&y.material.uniforms&&y.material.uniforms.fogColor&&(y.material.uniforms.fogColor.value.copy($u),y.material.uniforms.fogNear.value=u.fog.near,y.material.uniforms.fogFar.value=u.fog.far)});let J=new Hl(e,new Ft(4,4,{type:un,samples:e.capabilities.isWebGL2?4:0}));J.addPass(new zl(u,f));let F=new dr(new Ce(256,256),.6,.55,1);J.addPass(F),J.addPass(new Gl);let j=vt.HALL.deck,ee=[[0,[-2.32,j+.085,.5],[.9,j+.2,-.12],56],[.08,[-1.55,j+.2,.5],[1.6,j+.3,-.02],54],[.17,[.4,j+.33,.34],[3.6,j+.42,.05],52],[.25,[2.95,j+.42,.1],[7.2,1.4,-1],52],[.35,[5,.62,1.55],[9.4,3,-2],54],[.4,[5.7,1,2.9],[8.8,1.25,8.6],52],[.45,[6.6,1.5,4.8],[6.2,1.5,12],48],[.56,[4.4,1.9,8.9],[6.6,1.4,17.5],44],[.7,[4.5,2.05,12.9],[7.2,1.35,23],42],[.84,[-1.5,6.2,17],[7.6,.7,30],42],[1,[-4,10.5,21],[10.2,0,38],40]],Se=new fn(ee.map(y=>new R(...y[1])),!1,"centripetal"),Q=new fn(ee.map(y=>new R(...y[2])),!1,"centripetal"),$=new R,oe=new R;function de(y){y=wo(y);let G=0;for(;G<ee.length-2&&y>ee[G+1][0];)G++;let pe=(y-ee[G][0])/(ee[G+1][0]-ee[G][0]);return{i:G,f:wo(pe)}}let X=.62,L=1,z=1,N=!0,Y=0,Z=0,ie=1.33,ne=null;function ae(y,G,pe){if(ne){f.position.set(...ne[0]),f.lookAt(...ne[1]),f.fov!==ne[2]&&(f.fov=ne[2],T(y)),f.updateMatrixWorld();return}let Te=de(y),Ae=(Te.i+Te.f)/(ee.length-1);Se.getPoint(Ae,$),Q.getPoint(Ae,oe);let be=Ao(ee[Te.i][3],ee[Te.i+1][3],vs(Te.f));if(ie<1.2){let Ge=2*Math.atan(Math.tan(be*Math.PI/360)*1.33)*.7;be=Math.min(66,Math.max(be,2*Math.atan(Math.tan(Ge/2)/ie)*180/Math.PI));let q=vs((y-.84)/.16),k=1+.06*vs((y-.3)/.3)-.16*q;$.sub(oe).multiplyScalar(k).add(oe),oe.x+=2.8*q,oe.z+=.8*q,$.x+=1.2*q}if(!To){let Ge=.3+y*1.2;$.x+=Math.sin(G*.21)*.012*Ge,$.y+=Math.sin(G*.17+1)*.008*Ge}let Pe=pe<0?-pe:0,Ue=pe>1?pe-1:0;$.y+=Ue*5,oe.y+=Ue*4.5,$.y+=Pe*.12,oe.y+=Pe*.12,f.position.copy($),f.lookAt(oe),Math.abs(f.fov-be)>.01&&(f.fov=be,T(y)),f.updateMatrixWorld()}let O=-1;function T(y){let G=vs((y-.8)/.18),pe=N?-L*.1*G:0,Te=N?0:z*.05*G;f.setViewOffset(L,z,pe,Te,L,z),f.updateProjectionMatrix(),O=y,o.value=z*n/(2*Math.tan(Bu.degToRad(f.fov/2)))}function W(y,G,pe){L=y,z=G,N=pe,ie=y/G,e.setSize(y,G,!1),J.setSize(y,G),F.resolution.set(y/2,G/2),X=pe?.62:.5,f.aspect=ie,T(Y)}let K=0,te=0;function B(y){if(K+=y,te++,te<45)return;let G=K/te;K=0,te=0,G>1/42&&n>1&&(n=Math.max(1,n-.25),e.setPixelRatio(n),J.setPixelRatio(n),J.setSize(L,z),T(Y))}function le(y,G){let pe=To?0:G/1e3,Te=G/1e3,Ae=Math.min(.06,Z?(G-Z)/1e3:.016);Z=G,s.t.value=To?0:Te,B(Ae),e.info.reset();let be=wo(y);Y=To||ne?be:Y+(be-Y)*Math.min(1,Ae*5);let Pe=y>1?y-1:0;Math.abs(Y-O)>.002&&T(Y),ae(Y,pe,y);let Ue=vs((Y-.58)/.2),Ge=wo((Y-.74)/.24),q={tt:Te,t:pe,RM:To,S:Y,front:Ue,lit:Ge,cam:f,inside:wo(1-(Y-.2)/.06)};U.forEach(k=>k.update&&k.update(q)),_.intensity=Ao(1,.5,q.inside),P.intensity=Ao(.35,.12,q.inside),F.strength=X*(1-Pe*.9)*Ao(.75,1,vs((Y-.2)/.2)),e.toneMappingExposure=Ao(.95,1.05,vs((Y-.25)/.2)),J.render()}function ce(){i.KEEP.forEach(y=>y.dispose&&y.dispose()),u.traverse(y=>{y.geometry&&y.geometry.dispose()}),J.dispose&&J.dispose(),e.dispose()}let S={size:W,frame:le,dispose:ce,get S(){return Y}};return S.__free=y=>{ne=y,O=-1},S.__parts=U,S.__scene=u,S.__info=()=>({calls:e.info.render.calls,tris:e.info.render.triangles}),S}window.POWER3D={create:zy};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
