const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/menu-Bm7luVet.js","assets/entry-B8xB078m.js","assets/language-8JvP5TGH.js","assets/entry-B1UfqdNK.css","assets/districts-OKyWeoN4.js","assets/menu-CijDFHMO.css","assets/crew-Cmm-gGJp.js","assets/preview-Ls1XbCVp.js","assets/build-BEnSG9kt.js","assets/build-Dyjhw2HT.js","assets/build-2EIpJF11.js","assets/build-B7u3ZBFR.css","assets/build-B6M7ZLyz.js","assets/build-BwbCqeLx.css","assets/build-D5gkk29d.js","assets/build-RFjqt9VN.css"])))=>i.map(i=>d[i]);
import{n as d,t as x}from"./language-8JvP5TGH.js";import{a as M,c as re,i,l as a,n as o,o as s,r as c,s as l,t as u}from"./entry-B8xB078m.js";import{$ as e,$i as f,$n as p,$t as m,A as h,An as g,Ar as _,At as v,Bi as y,Bn as b,Bt as t,Ci as S,Cn as C,Cr as w,Ct as T,Dr as E,Dt as D,E as O,En as k,Er as A,Et as j,Fn as ee,Fr as te,Ft as n,Gn as ne,Gt as r,Hi as N,Hn as ie,Ht as ae,I as oe,Ii as se,In as ce,It as le,J as ue,Ji as de,Jn as fe,Jt as pe,Ki as me,Kn as he,Kt as ge,L as _e,Ln as ve,Lt as ye,Mi as be,Mt as xe,Ni as Se,Nn as Ce,Nt as we,On as Te,Pi as Ee,Pn as et,Pr as tt,Pt as nt,Qi as rt,Qn as it,Qt as at,Ri as ot,Rn as st,Si as ct,Sn as lt,Sr as ut,St as P,Ti as dt,Tr as ft,Tt as pt,Ui as F,Un as mt,Ut as I,Vi as ht,Vn as gt,Vt as L,Wi as _t,Wn as R,Wt as vt,Xi as br,Xn as bt,Xt as xt,Y as St,Yi as Ct,Yn as wt,Yt as Tt,Z as Et,Zi as en,Zn as tn,Zt as nn,_ as rn,_i as an,_n as on,_t as sn,aa,an as ln,bn as un,br as dn,c as fn,ca as pn,cn as mn,cr as hn,da as z,di,dn as _n,dr as vn,ea as yn,en as bn,fi,fn as Sn,fr as Cn,ft as B,gi as wn,gn as Tn,gr as En,hi,hn as tr,hr,ht as rr,i as V,ia,in as ar,ir as or,ji as sr,jn as cr,jt as bi,ki as _i,kn as dr,kt as fr,l as H,la as U,ln as ti,lr,lt as Sr,m as gr,mn as _r,mr,n as xn,na,nn as Ti,nr,o as Cr,oa,on as Tr,pi,pn as ei,pr,qi as ni,qn as ri,r as ii,ra,rn as oi,rr as si,s as ci,sa as W,sn as li,st as ui,t as gn,ta,tn as Er,tr as mi,ua,un as gi,ur,v as vi,vn as yi,vr,vt as xi,wi,wn as G,wr,wt as Si,xr,xt as Ei,yn as ea,yr,yt,zi as ai,zn as ir,zt as cn}from"./districts-OKyWeoN4.js";function Ci(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sa(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ca=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new b(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dr(5,5,5),i=new dt({name:`CubemapFromEquirect`,uniforms:Ct(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new En(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=lr),new st(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},la=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new st(1,10,null),this._boxMesh=new En(new dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pa(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fa(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pa(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fa(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function er(e,t,n){return new ca(e,{minFilter:ur,generateMipmaps:t,type:nr,colorSpace:Cn,depthBuffer:n})}function da(e,t,n){return new dt({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fa(e){return da(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pa(e){return da(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ma=256,ha=256,ga=512,_a=class{constructor(e){this._cubeMapGenerator=new la(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(f(6/i),16),ma),o=Math.min(2*a,ha),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=er(a,!1,!1),n.texture.minFilter=lr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=da(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(f(n),ha),ga);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=er(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new ce(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mr},alphaMap:{value:null},alphaMapTransform:{value:new mr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mr}},envmap:{envMap:{value:null},envMapRotation:{value:new mr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mr},normalScale:{value:new N(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ce(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mr},alphaTest:{value:0},uvTransform:{value:new mr}},sprite:{diffuse:{value:new ce(0xffffff)},opacity:{value:1},center:{value:new N(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mr},alphaMap:{value:null},alphaMapTransform:{value:new mr},alphaTest:{value:0}}},va={basic:{uniforms:ra([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:ra([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:ra([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:ra([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:ra([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new ce(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:ra([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:ra([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:ra([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:ra([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:ra([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:ra([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new mr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mr}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:ra([q.common,q.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:ra([q.lights,q.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};va.physical={uniforms:ra([va.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mr},clearcoatNormalScale:{value:new N(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mr},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mr},transmissionSamplerSize:{value:new N},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mr},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mr},anisotropyVector:{value:new N},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mr}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var ya={r:0,b:0,g:0},ba=new hr,xa=new mr;xa.set(-1,0,0,0,1,0,0,0,1);function Sa(e,t,n,r,i,a){let o=new ce(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _a(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ya,ta(e)),n.buffers.color.setClear(ya.r,ya.g,ya.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new En(new dr(1,1,1),new dt({name:`BackgroundCubeMaterial`,uniforms:Ct(va.backgroundCube.uniforms),vertexShader:va.backgroundCube.vertexShader,fragmentShader:va.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ba.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xa),l.material.toneMapped=ve.getTransfer(i.colorSpace)!==S,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new En(new E(2,2),new dt({name:`BackgroundMaterial`,uniforms:Ct(va.background.uniforms),vertexShader:va.background.vertexShader,fragmentShader:va.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ve.getTransfer(i.colorSpace)!==S,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Ca(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wa(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ta(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(aa(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&aa(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&aa(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ea(e){let t=this,n=null,r=0,i=!1,a=!1,o=new A,s=new mr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eo=256,to=3,no=20,ro=256,io=16,ao=3,oo=new F,so=new ce,co=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new la(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(so));let h=new st(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eo,f(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?eo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=er(e,!1,!1),n=Math.log2(e)-to;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=er(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=da(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ro}u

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
	`),this._integrationMaterial=da(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:io}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/io);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ao)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ro*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=da(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${no}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new co(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new co(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ca(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&oa(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?be:sr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function po(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:rt(`WebGLInfo: Unknown draw mode:`,r)}}}}function ho(e,t,n){let r=new WeakMap,i=new _t;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ie(h,p,m,u);g.type=tn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new N(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function go(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _o={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vo(e,t,n,r,i,a){let o=new ni(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cr;u.setAttribute(`position`,new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new bt([0,2,0,0,2,0],2));let d=new pi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new En(u,d),p=new wr(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ni(t,n,{type:nr,depthBuffer:!1,stencilBuffer:!1}),c=new ni(t,n,{type:nr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new he(t,n),a===!0&&(l.format=ne,l.type=se)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ve.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_o[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var yo=new _i,bo=new he(1,1),xo=new ir(1),So=new ie,Co=new gt,wo=new b,To=[],Eo=[],es=new Float32Array(16),ts=new Float32Array(9),ns=new Float32Array(4);function rs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=To[i];if(a===void 0&&(a=new Float32Array(i),To[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function is(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function as(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function os(e,t){let n=Eo[t];n===void 0&&(n=new Int32Array(t),Eo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ss(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(is(n,t))return;e.uniform2fv(this.addr,t),as(n,t)}}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(is(n,t))return;e.uniform3fv(this.addr,t),as(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(is(n,t))return;e.uniform4fv(this.addr,t),as(n,t)}}function ds(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(is(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),as(n,t)}else{if(is(n,r))return;ns.set(r),e.uniformMatrix2fv(this.addr,!1,ns),as(n,r)}}function fs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(is(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),as(n,t)}else{if(is(n,r))return;ts.set(r),e.uniformMatrix3fv(this.addr,!1,ts),as(n,r)}}function ps(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(is(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),as(n,t)}else{if(is(n,r))return;es.set(r),e.uniformMatrix4fv(this.addr,!1,es),as(n,r)}}function ms(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(is(n,t))return;e.uniform2iv(this.addr,t),as(n,t)}}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(is(n,t))return;e.uniform3iv(this.addr,t),as(n,t)}}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(is(n,t))return;e.uniform4iv(this.addr,t),as(n,t)}}function vs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(is(n,t))return;e.uniform2uiv(this.addr,t),as(n,t)}}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(is(n,t))return;e.uniform3uiv(this.addr,t),as(n,t)}}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(is(n,t))return;e.uniform4uiv(this.addr,t),as(n,t)}}function Ss(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cs(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ss(bo):yo,n.setTexture2D(t||a,i)}function ws(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Co,i)}function Ts(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ss(xo):wo,n.setTextureCube(t||a,i)}function Es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||So,i)}function ec(e,t){e.uniform1fv(this.addr,t)}function tc(e,t){let n=rs(t,this.size,2);e.uniform2fv(this.addr,n)}function nc(e,t){let n=rs(t,this.size,3);e.uniform3fv(this.addr,n)}function rc(e,t){let n=rs(t,this.size,4);e.uniform4fv(this.addr,n)}function ic(e,t){let n=rs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ac(e,t){let n=rs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function oc(e,t){let n=rs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sc(e,t){e.uniform1iv(this.addr,t)}function cc(e,t){e.uniform2iv(this.addr,t)}function lc(e,t){e.uniform3iv(this.addr,t)}function uc(e,t){e.uniform4iv(this.addr,t)}function dc(e,t){e.uniform1uiv(this.addr,t)}function fc(e,t){e.uniform2uiv(this.addr,t)}function pc(e,t){e.uniform3uiv(this.addr,t)}function mc(e,t){e.uniform4uiv(this.addr,t)}function hc(e,t,n){let r=this.cache,i=t.length,a=os(n,i),o;is(r,a)||(e.uniform1iv(this.addr,a),as(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ss(bo):yo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function gc(e,t,n){let r=this.cache,i=t.length,a=os(n,i);is(r,a)||(e.uniform1iv(this.addr,a),as(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Co,a[e])}function _c(e,t,n){let r=this.cache,i=t.length,a=os(n,i),o;is(r,a)||(e.uniform1iv(this.addr,a),as(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ss(xo):wo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function vc(e,t,n){let r=this.cache,i=t.length,a=os(n,i);is(r,a)||(e.uniform1iv(this.addr,a),as(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||So,a[e])}var yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ss;case 35664:return cs;case 35665:return ls;case 35666:return us;case 35674:return ds;case 35675:return fs;case 35676:return ps;case 5124:case 35670:return ms;case 35667:case 35671:return hs;case 35668:case 35672:return gs;case 35669:case 35673:return _s;case 5125:return vs;case 36294:return ys;case 36295:return bs;case 36296:return xs;case 35678:case 36198:case 36298:case 36306:case 35682:return Cs;case 35679:case 36299:case 36307:return ws;case 35680:case 36300:case 36308:case 36293:return Ts;case 36289:case 36303:case 36311:case 36292:return Es}}(t.type)}},bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ec;case 35664:return tc;case 35665:return nc;case 35666:return rc;case 35674:return ic;case 35675:return ac;case 35676:return oc;case 5124:case 35670:return sc;case 35667:case 35671:return cc;case 35668:case 35672:return lc;case 35669:case 35673:return uc;case 5125:return dc;case 36294:return fc;case 36295:return pc;case 36296:return mc;case 35678:case 36198:case 36298:case 36306:case 35682:return hc;case 35679:case 36299:case 36307:return gc;case 35680:case 36300:case 36308:case 36293:return _c;case 36289:case 36303:case 36311:case 36292:return vc}}(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Cc(e,t){e.seq.push(t),e.map[t.id]=t}function wc(e,t,n){let r=e.name,i=r.length;for(Sc.lastIndex=0;;){let a=Sc.exec(r),o=Sc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cc(n,l===void 0?new yc(s,e,t):new bc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xc(s),Cc(n,e)),n=e}}}var Tc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ec(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var el=37297,tl=0,nl=new mr;function rl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var il={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},al=new F;function ol(e){return e!==``}function sl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ll=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(e){return e.replace(ll,dl)}function dl(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ul(n)}var fl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pl(e){return e.replace(fl,ml)}function ml(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hl(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_l={302:`ENVMAP_MODE_REFRACTION`},vl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_l[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:vl[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ol).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ol).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ol).join(`
`)).length>0&&(g+=`
`)):(h=[hl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ol).join(`
`),g=[hl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=il[t];return n===void 0?(aa(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=function(e){ve._getMatrix(nl,ve.workingColorSpace,e);let t=`mat3( ${nl.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(e)){case pr:return[t,`LinearTransferOETF`];case S:return[t,`sRGBTransferOETF`];default:return aa(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ve.getLuminanceCoefficients(al),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${al.x.toFixed(4)}, ${al.y.toFixed(4)}, ${al.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ol).join(`
`)),o=ul(o),o=sl(o,n),o=cl(o,n),s=ul(s),s=sl(s,n),s=cl(s,n),o=pl(o),s=pl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ec(i,i.VERTEX_SHADER,v),x=Ec(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rl(i,b,`vertex`),n=rl(i,x,`fragment`);rt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):aa(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),w=new Tc(i,m),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,el)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var bl=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=bl++,this.code=e,this.usedTimes=0}};function Cl(e,t,n,r,i,a){let o=new hn,s=new xl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&aa(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=va[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,ie=N&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=pe&&!!i.anisotropyMap,Ce=me&&!!i.clearcoatMap,we=me&&!!i.clearcoatNormalMap,Te=me&&!!i.clearcoatRoughnessMap,Ee=he&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,P=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pt=e.toneMapping);let F=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:Se,clearcoat:me,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:he,diffuseRoughnessMap:Ee,dispersion:ge,retroreflection:_e,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:P,alphaHash:dt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ve.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ve.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=va[t];n=Se.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wl(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Tl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function El(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function eu(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Tl),r.length>1&&r.sort(t||El),i.length>1&&i.sort(t||El)}}}function tu(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new eu,e.set(t,[i])):n>=r.length?(i=new eu,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function nu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new F,color:new ce};break;case`SpotLight`:n={position:new F,direction:new F,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new ce,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new ce,groundColor:new ce};break;case`RectAreaLight`:n={color:new ce,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}var ru=0;function iu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function au(e){let t=new nu,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new N,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,a=new hr,o=new hr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(iu);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ru++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ou(e){let t=new au(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function su(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ou(e),t.set(n,[a])):r>=i.length?(a=new ou(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lu=`uniform sampler2D shadow_pass;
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
}`,uu=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],du=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],fu=new hr,pu=new F,mu=new F;function hu(e,t,n){let r=new it,i=new N,a=new N,o=new _t,s=new vr,c=new yr,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new N},radius:{value:4}},vertexShader:cu,fragmentShader:lu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cr;m.setAttribute(`position`,new g(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new En(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(aa(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){aa(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){aa(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ni(i.x,i.y,{format:di,type:nr,minFilter:lr,magFilter:lr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new he(i.x,i.y,tn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=R,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xr,d.map.depthTexture.magFilter=xr}else l.isPointLight?(d.map=new ca(i.x),d.map.depthTexture=new ir(i.x,ot)):(d.map=new ni(i.x,i.y),d.map.depthTexture=new he(i.x,i.y,ot)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=R,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=lr,d.map.depthTexture.magFilter=lr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xr,d.map.depthTexture.magFilter=xr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pu.setFromMatrixPosition(l.matrixWorld),e.position.copy(pu),mu.copy(e.position),mu.add(uu[t]),e.up.copy(du[t]),e.lookAt(mu),e.updateMatrixWorld(),n.makeTranslation(-pu.x,-pu.y,-pu.z),fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ni(i.x,i.y,{format:di,type:nr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gu(e,t){let n=new function(){let t=!1,n=new _t,r=null,i=new _t(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ce(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new _t().fromArray(ne),ie=new _t().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),se(e.CULL_FACE),fe(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:rt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:rt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:rt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?se(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ce(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _u(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new N,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):en(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),aa(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&aa(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];aa(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||aa(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pr:ve.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,aa(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function O(e){A(e.target)}function k(e){j(e.target)}function A(e){e.removeEventListener(`dispose`,O),D(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function j(t){t.removeEventListener(`dispose`,k),D(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&A(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)aa(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)aa(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ve.getPrimaries(ve.workingColorSpace),r=o.colorSpace===``?null:ve.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=T(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ne,o.type),E){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){w&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?aa(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,w&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ae={[wn]:e.REPEAT,[ee]:e.CLAMP_TO_EDGE,[dn]:e.MIRRORED_REPEAT},oe={[xr]:e.NEAREST,[w]:e.NEAREST_MIPMAP_NEAREST,[ut]:e.NEAREST_MIPMAP_LINEAR,[lr]:e.LINEAR,[vn]:e.LINEAR_MIPMAP_NEAREST,[ur]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&oa(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=xr,s=s!==1003&&s!==1006&&a.mipmaps.length>0?w:xr),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ve.getPrimaries(ve.workingColorSpace),r=o.colorSpace===``?null:ve.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=be(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,E=u.dataReady,D=T(o,r);if(o.isDepthTexture)h=C(o.format===ne,o.type),w&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&w&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(w&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=yn(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else aa(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&w&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?aa(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=yn(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(w&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(w){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(w||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&w){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(w){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=_e(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ve.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&aa(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):rt(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&aa(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):A(t))}m.clear(),d.clear()}}function vu(e,t){return{convert:function(n,r=``){let i,a=ve.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bu=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:yu,fragmentShader:bu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new En(new E(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends fe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new xu,g={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new N,w=null,T=null,E=new ft;E.viewport=new _t;let D=new ft;D.viewport=new _t;let O=[E,D],k=new Te,A=null,j=null;function ee(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,ee),r.removeEventListener(`selectstart`,ee),r.removeEventListener(`selectend`,ee),r.removeEventListener(`squeeze`,ee),r.removeEventListener(`squeezestart`,ee),r.removeEventListener(`squeezeend`,ee),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new de,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new de,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new de,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&aa(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&aa(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ee),r.addEventListener(`selectstart`,ee),r.addEventListener(`selectend`,ee),r.addEventListener(`squeeze`,ee),r.addEventListener(`squeezestart`,ee),r.addEventListener(`squeezeend`,ee),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,M),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?ne:R,a=v.stencil?se:ot);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new ni(d.textureWidth,d.textureHeight,{format:tt,type:Ee,depthTexture:new he(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ni(f.framebufferWidth,f.framebufferHeight,{format:tt,type:Ee,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;re(k,i);for(let e=0;e<a.length;e++)re(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ie=null,ae=new Ci;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new ft,o.layers.enable(n),o.viewport=new _t,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new wt,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},Cu=new hr,wu=new mr;wu.set(-1,0,0,0,1,0,0,0,1);function Tu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ta(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Eu(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?aa(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):aa(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),td=null,nd=class{constructor(e={}){let{canvas:t=br(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ee}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=f,g=new Set([te,fi,hi]),_=new Set([Ee,ot,ht,se,ai,y]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,C=null,w=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,k=null,A=null,j=null,M=null;this._outputColorSpace=ct;let ne=0,re=0,N=null,ie=-1,ae=null,oe=new _t,le=new _t,ue=null,de=new ce(0),fe=0,pe=t.width,he=t.height,ge=1,_e=null,ye=null,be=new _t(0,0,pe,he),xe=new _t(0,0,pe,he),Se=!1,Ce=new it,we=new p,Te=!1,et=!1,tt=new hr,nt=new F,at=new _t,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return N===null?ge:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,gt,L,R,vt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),rt(`WebGLRenderer: `+e.message),e}function dn(){ft=new uo(P),ft.init(),sn=new vu(P,ft),pt=new Ta(P,ft,e,sn),I=new gu(P,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),A=P.createFramebuffer(),j=P.createFramebuffer(),M=P.createFramebuffer(),gt=new mo(P),L=new wl,R=new _u(P,ft,I,L,pt,sn,gt),vt=new lo(D),bt=new sa(P),ln=new Ca(P,bt),xt=new fo(P,bt,gt,ln),St=new go(P,xt,bt,ln,gt),rn=new ho(P,pt,R),en=new Ea(L),Ct=new Cl(D,vt,ft,pt,ln,en),wt=new Tu(D,L),Tt=new tu,Et=new su(ft),nn=new Sa(D,vt,I,St,m,s),tn=new hu(D,St,pt),un=new Eu(P,gt,pt,I),an=new wa(P,ft,gt),on=new po(P,ft,gt),gt.programs=Ct.programs,D.capabilities=pt,D.extensions=ft,D.properties=L,D.renderLists=Tt,D.shadowMap=tn,D.state=I,D.info=gt}h!==1009&&(E=new vo(h,t.width,t.height,o,r,i));let fn=new Su(D,P);function pn(e){e.preventDefault(),na(`WebGLRenderer: Context Lost.`),O=!0}function mn(){na(`WebGLRenderer: Context Restored.`),O=!1;let e=gt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;dn(),gt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function hn(e){rt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function z(e){let t=e.target;t.removeEventListener(`dispose`,z),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),L.remove(e)}(t)}function _n(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),Te===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rr(e,t,r),e.side=0,e.needsUpdate=!0,rr(e,t,r),e.side=2):rr(e,t,r)}this.xr=fn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(pe,he,!1))},this.getSize=function(e){return e.set(pe,he)},this.setSize=function(e,n,r=!0){fn.isPresenting?aa(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)rt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){aa(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),I.viewport(oe.copy(be).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),I.scissor(le.copy(xe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){I.setScissorTest(Se=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=g.has(t)}if(e){let e=N.texture.type,t=_.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferuiv(P.COLOR,0,v)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,P.clearBufferiv(P.COLOR,0,b))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),E!==null&&E.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),R.dispose(),L.dispose(),vt.dispose(),St.dispose(),xt.dispose(),ln.dispose(),un.dispose(),Ct.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),Sn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=st),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?D.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ve.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=vt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=C.state.lights;if(Te===!0&&(et===!0||e!==ae)){let t=e===ae&&r.id===ie;en.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let w=v.currentProgram;(b===!0||S===!0)&&(w=S===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):rr(r,t,i),k&&r.isNodeMaterial&&k.onUpdateProgram(r,w,v));let T=!1,E=!1,O=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(O=E=T=!0),r.id!==ie&&(ie=r.id,E=!0),T||ae!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,nt.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,O=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,R),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&rn.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(td===null&&(td=new mt(ed,16,16,di,nr),td.name=`DFG_LUT`,td.minFilter=lr,td.magFilter=lr,td.wrapS=ee,td.wrapT=ee,td.generateMipmaps=!1,td.needsUpdate=!0),td)),E){if(A.setValue(P,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,O),a&&r.fog===!0&&wt.refreshFogUniforms(j,a),wt.refreshMaterialUniforms(j,r,ge,he,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}Tc.upload(P,V(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Tc.upload(P,V(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,w),un.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=xt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=bt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?bt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),C=Et.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),et=this.localClippingEnabled,(Te=en.init(this.clippingPlanes,et))===!0&&en.setGlobalState(this.clippingPlanes,t),k!==null&&tn.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),C=T.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){Sn.stop()}function bn(){Sn.start()}let Sn=new Ci;function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=St.update(e),a=e.material;a.visible&&S.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,at.z,s,t)}}else a.visible&&S.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function B(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),Te===!0&&en.setGlobalState(D.clippingPlanes,n),r&&I.viewport(oe.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new ni(1,1,{generateMipmaps:!0,type:e?nr:Ee,minFilter:ur,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(de),(fe=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),lt&&nn.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),Te===!0&&en.setGlobalState(D.clippingPlanes,r),Tn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(de,fe),d!==void 0&&(r.viewport=d),D.toneMapping=u}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rr(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Ct.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,D),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function V(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Tc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}Sn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){rt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;k!==null&&k.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=E!==null&&(N===null||n)&&E.begin(D,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,N),C=Et.get(e,T.length),C.init(t),C.state.textureUnits=R.getTextureUnits(),T.push(C),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(tt,me,t.reversedDepth),et=this.localClippingEnabled,Te=en.init(this.clippingPlanes,et),S=Tt.get(e,w.length),S.init(),w.push(S),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,D.sortObjects)}Cn(e,t,0,D.sortObjects),S.finish(),k!==null&&k.updateLights(C.state.lightsArray),D.sortObjects===!0&&S.sort(_e,ye),(lt=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&nn.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&en.beginShadows();let i=C.state.shadowsArray;if(tn.render(i,e,t),Te===!0&&en.endShadows(),(r&&E.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);lt&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];B(S,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),lt&&nn.render(e),B(S,e,t)}N!==null&&re===0&&(R.updateMultisampleRenderTarget(N),R.updateRenderTargetMipmap(N)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),ln.resetDefaultState(),ie=-1,ae=null,T.pop(),T.length>0?(C=T[T.length-1],R.setTextureUnits(C.state.textureUnits),Te===!0&&en.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,k!==null&&k.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,I.viewport(oe),I.scissor(le),I.setScissorTest(ue),ie=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else oe.copy(be).multiplyScalar(ge).round(),le.copy(xe).multiplyScalar(ge).round(),ue=Se;if(n!==0&&(r=A),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(oe),I.scissor(le),I.setScissorTest(ue),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ie=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ia(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,j),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ne=0,re=0,N=null,I.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return me}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=ve._getUnpackColorSpace()}};function rd(e){return e.onUpdate=()=>{let t=e.source.data;typeof ImageBitmap<`u`&&t instanceof ImageBitmap&&(e.source.data={width:t.width,height:t.height},t.close())},e}var id={x:66,z:-236,face:-.74},ad={a:30,b:15,y:56},od={a:28,b:13.5,y:68.5};function sd(e,t,n=0){let r=0,i=0,a=.004*Math.sign(t||1);for(;i<Math.abs(t);)i+=Math.hypot(e.a*Math.cos(r),e.b*Math.sin(r))*Math.abs(a),r+=a;let o=Math.sin(r)/e.a,s=Math.cos(r)/e.b,c=Math.atan2(o,s);return{x:e.a*Math.sin(r)+Math.sin(c)*n,z:e.b*Math.cos(r)+Math.cos(c)*n,a:c}}var cd=[{ch:`B`,font:`anton`,plate:`bone`,ink:`ink`,cap:8.6,dy:.2,rot:.045},{ch:`U`,font:`tight`,plate:`ink`,ink:`bone`,cap:7.6,dy:.9,rot:-.05},{ch:`R`,font:`wide`,plate:`bone`,ink:`red`,cap:6.5,dy:.5,rot:.03},{ch:`A`,font:`anton`,plate:`ink`,ink:`bone`,cap:9,dy:.1,rot:-.03},{ch:`K`,font:`tight`,plate:`bone`,ink:`ink`,cap:7.9,dy:.6,rot:.06}],ld=[{ch:`E`,font:`tight`,plate:`ink`,ink:`bone`,cap:7,dy:.3,rot:.03},{ch:`R`,font:`anton`,plate:`bone`,ink:`ink`,cap:7.6,dy:.2,rot:-.045},{ch:`D`,font:`anton`,plate:`ink`,ink:`bone`,cap:7.2,dy:.5,rot:.025},{ch:`E`,font:`anton`,plate:`bone`,ink:`red`,cap:7.9,dy:0,rot:.05},{ch:`M`,font:`tight`,plate:`bone`,ink:`ink`,cap:6.4,dy:.6,rot:-.03},{ch:`C`,font:`anton`,plate:`ink`,ink:`bone`,cap:7.6,dy:.3,rot:.04},{ch:`I`,font:`anton`,plate:`bone`,ink:`ink`,cap:7.8,dy:.1,rot:-.03,pad:1.5}],ud=e=>e===`ink`?{top:`g2`,lit:`g1`,mid:`ink`,dark:`ink`,under:`ink`,edge:`bone`,w:.13}:{top:`g3`,lit:`g3`,mid:`g2`,dark:`g1`,under:`g1`,edge:`ink`,w:.16};function dd(e,t,n,r,i,a){let o=U(i),s=t.map(e=>{let t=pe(e.ch,e.font,e.cap);return{c:e,g:t,w:t.w+1.3+(e.pad??0)}}),c=s.reduce((e,t)=>e+t.w+r,-r),l=-c/2;return s.forEach(({c:t,g:i,w:s},c)=>{let{x:u,z:d,a:f}=sd(n,l+s/2);l+=s+r;let p=a+c*fd.step;e.when({t0:p,t1:p+.018,from:[0,30,0]},()=>{e.at(u,n.y+1.15+t.dy,d,f,.05,t.rot).local(()=>{let n=t.cap,r=()=>o.r(-.28,.28),a=[[-s/2+r(),-.62+r()],[s/2+r(),-.62+r()],[s/2+r(),n+.62+r()],[-s/2+r(),n+.62+r()]];e.word=!0,e.extrude(a,[],1.15,ud(t.plate),{front:t.plate,edges:!0,back:!0,w:.17}),e.at(-i.w/2,0,1.15).local(()=>{for(let n of i.islands)e.extrude(n.outer,n.holes,.75,t.ink===`ink`?{top:`g2`,lit:`g2`,mid:`g1`,dark:`ink`,under:`ink`,edge:`ink`,w:.1}:{top:`g3`,lit:`g3`,mid:`g2`,dark:`g1`,under:`g1`,edge:`ink`,w:.1},{front:t.ink,edges:!0,w:.1})}),e.word=!1;for(let t of[-1,1])e.beam([t*s*.28,-1.3,-.25],[t*s*.28,n*.95,-.25],.34,G.steel,{edges:!0}),e.beam([t*s*.28,n*.8,-.3],[t*s*.28,-.9,-4.6],.26,G.steel)})})}),c}var fd={erdemci:.408,burak:.4196,step:.0036},pd={z:-300,deck:23,x0:470,x1:1028},md={z0:-278,z1:-236},hd=(e,t)=>({t0:e,t1:e+t,grow:[0,1,0],pivot:[0,0,0]}),gd={x:25.4,y:4.1};function _d(e,t,n,r,i,a){let o=U(i);e.at(t,0,n,o()*3).local(()=>{e.beam([0,0,0],[0,r*.3,0],.3,G.ink),e.lathe([[0,r*.12],[r*.07,r*.22],[r*.1,r*.42],[r*.085,r*.62],[r*.045,r*.83],[0,r]],7,a,{rings:!1})})}function vd(e,t,n,r,i,a){let o=U(i);e.at(t,0,n,o()*3).local(()=>{e.beam([0,0,0],[0,r*.5,0],.32,G.ink),e.lathe([[0,r*.34],[r*.27,r*.42],[r*.36,r*.6],[r*.26,r*.84],[0,r]],8,a,{rings:!1})})}var yd={x0:858,x1:902},bd={hold:0,press:.05,dive:.128,build:.25,name:.4,ride:.55,site:.69},xd=[.02,.085,.29,.47,.545,.588,.5995,.614,V.work,V.call,V.inside,.999,1.06,1.107,1.248,1.3,1.407,1.455,1.516,1.575,1.685,1.6995,1.712,1.768,1.811,1.8365,1.94,2.03];xd.push(H.hold,H.tools,ci.hold,Cr.away,Cr.read,Cr.end);var Sd=.074,Cd=270/on,wd=Math.hypot(Tn[0]-tr[0],Tn[1]-tr[1]),Td=[tr[0]+(Tn[0]-tr[0])/wd*Cd,tr[1]+(Tn[1]-tr[1])/wd*Cd],Ed=.128,ef=[[.52,380,!0],[.548,560],[.584,692],[.618,742],[.65,830],[.7,pd.x1-47.5,!0]],tf=new Ei(ef.map(e=>e[0]),ef.map(e=>[e[1]]),ef.map(e=>!!e[2])),nf=e=>tf.at(e)[0],rf=(e,t,n)=>()=>[e,t,n],af={tall:!1},of=()=>af.tall?36:22,sf=e=>t=>cf(e())(t),cf=e=>t=>[nf(t)+e,pd.deck+.16+4.12,pd.z+.55],lf=(()=>{let e=sd(od,13.2,1.7),t=Math.cos(id.face),n=Math.sin(id.face);return[id.x+e.x*t+e.z*n,78.3,id.z-e.x*n+e.z*t]})(),uf=(e,t=0)=>{let n=v[e];return rf(...ge(n.x+t,n.y,n.z+1.5))},df=e=>ge(pt.x,pt.y+we(Math.max(e,pt.up+.022)),pt.z),ff=rf(657.6,pd.deck+.05,pd.z+3.2),pf={hop:null};function mf(){let e=pf.hop;return e===null||e<.1||e>.7?0:25.6*((e-.1)/.6)*(1-(e-.1)/.6)}function hf(e){let t=Math.min(1,Math.max(0,(e-D+6e-4)/.004));return 2.1*t*(2-t)}var gf=e=>ge(v[0].x,v[0].y-hf(e),v[0].z+1),_f=V.play,vf=.0078;sn.at=Et;var yf=[{p0:.306,p1:.332,a:rf(-26,15.1,-74.6),b:rf(-4.5,15.1,-77.4),how:`run`},{p0:.332,p1:.352,a:rf(-4.5,15.1,-77.4),b:rf(2.2,.08,-64),how:`jump`,apex:3,lead:.1,settle:.16},{p0:.352,p1:.391,a:rf(2.2,.08,-64),b:rf(5,.08,-100),how:`run`},{p0:.391,p1:.458,a:rf(5,.08,-100),b:rf(...lf),how:`jump`,apex:17,lead:.085,settle:.09},{p0:.458,p1:.486,a:rf(...lf),b:rf(...lf),how:`stand`},{p0:.486,p1:.532,a:rf(...lf),b:ff,how:`jump`,apex:30,lead:.135,settle:.1},{p0:.532,p1:.555,a:ff,b:ff,how:`stand`},{p0:.555,p1:.574,a:ff,b:cf(10.5),how:`jump`,apex:3.4,lead:.12,settle:.16},{p0:.574,p1:.587,a:cf(10.5),b:cf(10.5),how:`surf`},{p0:.587,p1:.616,a:cf(10.5),b:sf(of),how:`run`},{p0:.616,p1:.646,a:sf(of),b:sf(of),how:`surf`},{p0:.646,p1:.686,a:sf(of),b:cf(41.3),how:`run`},{p0:.686,p1:.72,a:cf(41.3),b:df,how:`jump`,apex:8,lead:.13,settle:.18},{p0:.72,p1:D+.0012,a:df,b:gf,how:`stomp`,apex:16,lead:.13,settle:.03},{p0:D+.0012,p1:_f,a:gf,b:gf,how:`stand`},{p0:_f,p1:_f+vf,a:gf,b:uf(1),how:`jump`,apex:5.5,lead:.16,settle:.17},{p0:_f+vf,p1:_f+2*vf,a:uf(1),b:uf(2),how:`jump`,apex:5.5,lead:.12,settle:.17},{p0:_f+2*vf,p1:_f+3*vf,a:uf(2),b:uf(3,-1.4),how:`jump`,apex:6,lead:.12,settle:.2},{p0:_f+3*vf,p1:1.008,a:uf(3,-1.4),b:uf(3,-1.4),how:`proud`},...yt(uf(3,-1.4),_e),...St()];yf[yf.length-1].p1=H.start,yf.push(...vi()),yf[yf.length-1].p1=ci.lift,yf.push(...fn());function bf(e,t){let n=z(t,e.p0,e.p1),r=e.a(t),i=e.b(t);if(e.how!==`jump`&&e.how!==`stomp`)return[pn(r[0],i[0],n),pn(r[1],i[1],n),pn(r[2],i[2],n)];let a=xf(e,n),o=Math.max(r[1],i[1])+(e.apex??2),s=Math.sqrt(o-r[1]),c=s/(s+Math.sqrt(o-i[1])),l=a<c?o-(o-r[1])*(1-a/c)**2:o-(o-i[1])*((a-c)/(1-c))**2;return[pn(r[0],i[0],a),l,pn(r[2],i[2],a)]}var xf=(e,t)=>z(t,e.lead??0,1-(e.settle??0)),Sf=e=>yf.find(t=>e>=t.p0&&e<t.p1),Cf=e=>bf(Sf(e)??yf[0],e),wf=new Ei([.391,.45,.555,.574,.69,.772,B.leap,B.seat],[[2.9],[4.2],[4.2],[3.5],[3.5],[6.3],[6.3],[Sr*2]],[!0,!0,!0,!0,!0,!0,!0,!0]),Tf=e=>wf.at(e)[0]+6.6*gr(e),Ef=ge;function ep(e){let[[t,n],[r,i],[a,o],[s,c]]=e,l=t-r+a-s,u=n-i+o-c,d=(r-a)*(c-o)-(s-a)*(i-o),f=(l*(c-o)-(s-a)*u)/d,p=((r-a)*u-l*(i-o))/d;return new mr().set(r-t+f*r,s-t+p*s,t,i-n+f*i,c-n+p*c,n,f,p,1)}var tp=e=>{let t=e.elements.map(t=>(t/e.elements[8]).toFixed(9));return`matrix3d(${t[0]},${t[1]},0,${t[2]},${t[3]},${t[4]},0,${t[5]},0,0,1,0,${t[6]},${t[7]},0,${t[8]})`},np=[{a:0,b:.044,drift:.01},{a:.272,b:.299},{a:.459,b:.489},{a:.538,b:.549},{a:.586,b:.612},{a:V.work,b:V.test},{a:V.call,b:V.wait},{a:V.inside,b:V.back},{a:.992,b:1.001,text:!0},{a:1.055,b:1.0705},{a:1.101,b:1.1105},{a:1.147,b:1.153},{a:1.242,b:1.254},{a:1.292,b:1.317,text:!0},{a:1.446,b:1.461,text:!0},{a:1.5105,b:1.5215},{a:O.w.text[0]+.0075,b:O.w.text[1]-.002,text:!0},{a:e(1.524),b:e(1.5455),text:!0},{a:O.m.hush[1],b:O.m.ready,text:!0,one:!0},{a:e(1.559),b:e(1.564)},{a:1.7655,b:1.7705},{a:1.805,b:1.8165,text:!0},{a:e(1.7445),b:e(1.7475)},{a:e(1.768),b:e(1.829),text:!0,hand:[e(1.7725),1.9678],done:e(1.8288)},{a:H.open,b:H.leave,text:!0},{a:H.tools,b:H.go,text:!0},{a:ci.lit,b:ci.leave,text:!0},{a:Cr.room,b:Cr.away,text:!0},{a:Cr.answer,b:Cr.read},{a:Cr.line,b:Cr.end,text:!0}],rp=np.flatMap(e=>e.hand?[{...e,b:e.hand[0]},{a:e.done??e.hand[1],b:e.b,text:e.text}]:[e]),ip=[[O.m.give,e(1.559)]],ap=np.flatMap(e=>e.hand?[e.hand]:[]),op=[...rp,...xn.filter(e=>!np.some(t=>e.hold>=t.a&&e.hold<=t.b)).map(e=>({a:e.hold-.002,b:e.hold+.002,text:!0})),...np.some(e=>e.b>=ii)?[]:[{a:ii,b:ii}]].sort((e,t)=>e.a-t.a),sp={size:[1536,884],at:{head:[4,4,425,470],hare:[435,4,672,420],blue:[1113,4,385,400],orange:[4,480,450,400],fox:[460,480,304,260],sweet:[770,480,235,200],wrong:[1011,480,234,200]}},cp=s.world,lp=s.line,up=s.last,dp=`BURAK ERDEMCI`,fp=s.job,pp=.02,mp=xt(lp,`anton`,1,.018),hp=1.3,gp=1.27918,_p={W:{width:.84,path:[[.012,1],[.18,1],[.255,.37],[.342,1],[.498,1],[.585,.37],[.66,1],[.828,1],[.695,0],[.51,0],[.42,.55],[.33,0],[.145,0]]},L:{width:.55,path:[[.04,0],[.04,1],[.285,1],[.285,.235],[.525,.235],[.525,0]]}};function vp(e,t){if(M&&_p[e]){let{width:n,path:r}=_p[e];return{w:n*t,islands:[{outer:r.map(([e,n])=>[e*t,n*t]),holes:[]}]}}if(M&&e===`O`){let e=(e,n,r)=>Array.from({length:96},(i,a)=>{let o=a*Math.PI/48,s=e=>Math.sign(e)*Math.abs(e)**r;return[t*(.39+e*s(Math.cos(o))),t*(.5+n*s(Math.sin(o)))]});return{w:.78*t,islands:[{outer:e(.36,.508,.73),holes:[e(.21,.285,.91)]}]}}let n=pe(e,`anton`,t);return e===`Ü`?{w:n.w,islands:n.islands.map(e=>{let r=e.outer.map(e=>e[0]),i=Math.min(...e.outer.map(e=>e[1]));if(i<t)return e;let a=Math.min(...r)>n.w/2?Math.min(...r):Math.max(...r),o=(n.w/2+a)/2+(a>n.w/2?1:-1)*t*.02;return{holes:e.holes,outer:e.outer.map(([e,r])=>[o+(e-o)*hp+(a>n.w/2?1:-1)*t*.012,i+(r-i)*hp])}})}:n}var yp=M?[...cp].reduce((e,t)=>e+vp(t,1).w+pp,-.02):xt(cp,`anton`,1,pp),bp=[Sd+.0035,.1235],xp=(e,t)=>Math.max(0,2.16-t/e);function Sp(e,t,n){let r=e/t<.9;if(M){let i=r?16:Math.max(26,e*.026),a=r?e-i:n.x+757*n.s,o=n.y+458*n.s,s=Math.min((a-i)/yp,r?Math.min(t*.154,(e-36)*.275):(o-t*.026)/1.665),c=r?(e-yp*s)/2:Math.max(i,a-yp*s),l=s*.3,u=s*(r?.23:.175),d=r?Math.max(76,t*.095)+s*1.67:o,f=d+s*.19+u,p=r?{x:c,y:f+42,cap:17,job:15.5}:{x:c,y:f+s*.36,cap:s*.125,job:s*.092};return{tall:r,x:c,cap:s,base:d,line:{y:d-s*(r?1.19:1.21),cap:l},last:{y:f,cap:u},name:p,W:e,H:t}}if(r){let i=e>600?26:18,a=e>600?n.x+905*n.s-i:e-2*i,o=e>600?a/(yp+.05):Math.min(a/mp*3.75,106*Math.max(1,t/844))*(1-.3*xp(e,t)),s=a/mp*.96,c=Math.max(80,t*.095)+s,l=c+24+gp*o,u=l+18+o*.4;return{tall:r,x:i,cap:o,base:l,line:{y:c,cap:s},last:{y:u,cap:o*.4},name:e>600?{x:i,y:42,cap:21,job:17}:{x:i,y:u+42,cap:17,job:15.5},W:e,H:t}}let i=n.x+727*n.s,a=Math.max(26,e*.03),o=n.y+458*n.s,s=Math.min((i-a)/(yp+.05),(o-t*.026)/1.665),c=Math.max(a,i-(yp+.05)*s),l=s*yp/mp*.955,u=o+s*.555;return{tall:r,x:c,cap:s,base:o,line:{y:o-s*1.42,cap:l},last:{y:u,cap:s*.4},name:{x:c,y:u+s*.36,cap:s*.125,job:s*.092},W:e,H:t}}var Cp=`#0A0A0A`,wp=`#F4F1EA`;function Tp(e,t,n,r,i,a,o){e.beginPath();let s=i;for(let i of t){let c=t.length===1?vp(i,r):pe(i,n,r);for(let t of c.islands)for(let n of[t.outer,...t.holes])n.forEach(([t,n],r)=>r?e.lineTo(s+t,a-n):e.moveTo(s+t,a-n)),e.closePath();s+=c.w+o*r}return s-o*r}var Ep=`
  uniform vec2 uView, uKick; uniform vec4 uBox, uUv; uniform vec3 uSpin; varying vec2 vUv, vP, vQ;
  // uBox: middle and size. uSpin: turn, and the letter's own offset.
  void main() {
    vQ = position.xy; vUv = uUv.xy + position.xy * uUv.zw; vec2 q = (position.xy - 0.5) * uBox.zw; float s = sin(uSpin.x), c = cos(uSpin.x);
    vP = uBox.xy + vec2(c * q.x - s * q.y, s * q.x + c * q.y); vec2 px = vP + uKick;
    gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
  }`,em=`varying vec2 vUv, vP, vQ; const vec3 INK = vec3(0.0392), BONE = vec3(0.957, 0.945, 0.918), RED = vec3(0.91, 0.0, 0.11);`,tm=`
  uniform sampler2D uMask; uniform vec4 uCell, uMaskUv; uniform float uId, uCap, uWide, uTime, uLit, uHot; uniform vec2 uLook;
  float hash(float n) { return fract(sin(n * 91.17) * 4371.3); }
  vec3 fan(vec2 q, vec2 o, float n, float turn, vec3 a, vec3 b) { vec2 d = q - o; if (length(d) < 0.035) return b; float t = atan(d.y, d.x) / 6.28318 * n + turn, w = fwidth(t); w = w > 0.5 ? 0.02 : w; return mix(a, b, smoothstep(-w, w, abs(fract(t) - 0.5) - 0.25)); }
  vec3 world(vec2 q) {
    if (uId < 0.5) {
      // The projector's wheel.
      vec2 d = q - vec2(${M?`0.42`:`0.13`}, 0.5) + uLook * 0.01;
      ${M?`d *= 0.92;`:``}
      float r = length(d), a = atan(d.y, d.x) + uTime * 0.5, w = 1.2 / uCap; vec3 c = RED;
      float teeth = step(0.5, fract(a / 6.28318 * 18.0)) * 0.03; c = mix(c, INK, smoothstep(w, -w, r - 0.52 - teeth)); c = mix(c, BONE, smoothstep(w, -w, r - 0.505)); c = mix(c, INK, smoothstep(w, -w, abs(r - 0.465) - 0.026));
      if (abs(r - 0.465) < 0.017 && fract(a / 6.28318 * 56.0) > 0.42) c = BONE;
      float k = a / 6.28318 * 15.0; vec2 h = vec2((fract(k) - 0.5) * 6.28318 / 15.0 * 0.39, r - 0.39); c = mix(c, RED, smoothstep(w, -w, length(h) - 0.02)); c = mix(c, INK, smoothstep(w, -w, abs(r - 0.33) - 0.003)); c = mix(c, RED, smoothstep(w, -w, r - ${M?`0.048`:`0.17`}));
      return c;
    }
    if (uId < 1.5) {
      bool sweet = q.x < uWide * 0.5 + (q.y - 0.5) * 0.10 + (q.y > 1.0 ? 0.0 : 0.018 * (step(0.5, fract(q.y * 4.3)) - 0.5));
      if (q.y > 1.0) return sweet ? vec3(1.0, 0.94, 0.93) : INK;
      if (!sweet) return fan(q, vec2(uWide * 0.5, 0.12), 26.0, uTime * 0.05, INK, RED);
      vec3 c = q.y > 0.62 ? vec3(0.808, 0.753, 0.996) : q.y > 0.36 ? vec3(0.92, 0.80, 0.98) : vec3(1.0, 0.77, 0.885);
      vec2 g = abs(fract(q * 9.0) - 0.5); if (max(g.x, g.y) > 0.475) c = mix(c, vec3(1.0), 0.4);
      vec2 s = abs(q - vec2(0.12, 0.76 + 0.01 * sin(uTime * 1.3))); if (sqrt(s.x) + sqrt(s.y) < 0.24) c = vec3(1.0, 0.885, 0.55); s = abs(q - vec2(0.17, 0.47)); if (sqrt(s.x) + sqrt(s.y) < 0.17) c = vec3(1.0);
      return c;
    }
    if (uId < 2.5) {
      float b = floor(q.y * 15.0), off = (hash(b + floor(uTime * 1.6) * 0.37) - 0.5) * 0.07; bool ours = q.x < uWide * 0.5 - (q.y - 0.5) * 0.16 + off;
      vec3 c = ours ? vec3(0.12, 0.28, 1.0) : vec3(1.0, 0.32, 0.05); vec3 e = ours ? vec3(0.5, 0.88, 1.0) : vec3(1.0, 0.82, 0.3);
      vec2 d = q - vec2(ours ? 0.0 : uWide, 1.05); float t = atan(d.y, d.x) / 0.16 + uTime * 0.12; float w = clamp(fwidth(t), 0.0, 0.3); return mix(c, e, smoothstep(0.06 + w, 0.06, abs(fract(t) - 0.5)));
    }
    ${M?`
    if (uId < 3.5) {
      // The stem under his cloak is lit from the floor of the gold hall.
      vec2 origin = vec2(0.1625, 0.235);
      vec3 gold = fan(q, origin, 22.0, 0.03 * uTime, vec3(1., .91, .64), vec3(.96, .68, .20));
      float dx = abs(q.x - origin.x);
      if (q.y > 0.235) {
        if (q.y >= 0.55) return gold;
        if (abs(q.y - 0.405 - dx * 0.25) < 0.013 && dx < 0.075) return gold;
        if (dx < 0.015 && q.y > 0.39) return vec3(.64, .34, 1.);
        if (dx < min(0.025, (q.y - 0.235) * 0.7)) return q.x < origin.x ? BONE : vec3(.64, .34, 1.);
        return dx < 0.078 + (q.y - 0.235) * 0.22 ? INK : gold;
      }
      vec2 tile = vec2((q.x - origin.x) / (0.36 - q.y), 0.51 / (0.36 - q.y));
      return min(fract(tile.x), fract(tile.y)) < 0.044 ? vec3(.65, .36, .08) : mix(gold, BONE, .4);
    }`:``}
    if (uId < 3.5 && q.y < 0.36) {
      // The rest of him is cloak, and the sword he leans on.
      float x = abs(q.x - uWide * 0.5 - 0.008); return x < 0.007 || (x < 0.02 && fract(q.y * 11.0) < 0.22) ? vec3(0.545, 0.235, 0.94) : x > 0.036 && x < 0.052 ? vec3(0.984, 0.914, 0.753) : INK;
    }
    if (uId < 3.5) return fan(q, vec2(uWide * 0.5, 0.60), 24.0, uTime * 0.03, vec3(0.984, 0.914, 0.753), vec3(0.91, 0.66, 0.18));
    // The land out of the paper book, and the road through it.
    vec3 c = q.y > 0.80 ? vec3(0.525, 0.749, 0.862) : q.y > 0.66 ? vec3(0.64, 0.815, 0.894) : vec3(0.76, 0.886, 0.925);
    if (q.y < 0.55 + 0.03 * sin(q.x * 13.0)) c = vec3(0.725, 0.85, 0.54); if (q.y < 0.42 + 0.025 * sin(q.x * 9.0 + 2.0)) c = vec3(0.56, 0.773, 0.4);
    float x = q.x - uWide * 0.5, h = 0.56 - q.y; if (h > 0.0) { float half_ = 0.018 + h * 0.34; if (abs(x) < half_) c = vec3(0.54, 0.54, 0.59); if (abs(abs(x) - half_) < 0.006 + h * 0.03) c = BONE; if (abs(x) < 0.004 + h * 0.02 && fract(0.5 / (h + 0.09) + uTime * 0.9) > 0.5) c = BONE; }
    return c;
  }`,nm={transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205},rm=new E(1,1).translate(.5,.5,0),im=M?new E(1.12,1.12).translate(.5,.5,0):rm,am=class{group=new mi;shards=new mi;lit=[1,1,1,1,1];alone=0;view={uView:{value:new N(1,1)},uKick:{value:new N}};clock={uTime:{value:0},uHot:{value:0},uLook:{value:new N}};plate=this.canvas();mask=this.canvas();text=this.canvas();map={value:null};letters=[];cast=[];words;caret;L;pad=0;rt=null;shot=!1;su={uMap:{value:null},uT:{value:0},uView:this.view.uView,uPx:{value:1},uFrom:{value:new N}};glass=new cr;canvas(){let e=document.createElement(`canvas`);e.width=e.height=4;let t=new Ce(e);return t.flipY=!1,t.premultiplyAlpha=!0,t.generateMipmaps=!1,t.minFilter=lr,{c:e,t}}mesh(e,t,n,r=rm){let i=new En(r,new dt({...nm,uniforms:e,vertexShader:Ep,fragmentShader:em+t}));return i.frustumCulled=!1,i.renderOrder=n,this.group.add(i),i}uni(){return{...this.view,uBox:{value:new _t},uUv:{value:new _t(0,0,1,1)},uSpin:{value:new F}}}constructor(){let e=M?22.1:20.2;this.words={...this.uni(),uMap:{value:this.text.t}},this.mesh(this.words,`uniform sampler2D uMap; void main() { gl_FragColor = texture2D(uMap, vUv); }`,e),this.caret={...this.uni(),uC:{value:new _t(1,1,1,1)}},this.mesh(this.caret,`uniform vec4 uC; void main() { gl_FragColor = uC; }`,e+.01);for(let t=0;t<5;t++){let n=e+.1+(4-t)*.1,r={...this.uni(),...this.clock,uMask:{value:this.mask.t},uId:{value:t},uCap:{value:1},uWide:{value:1},uLit:{value:1},uFoot:{value:new N}};this.mesh(r,`${tm.replace(`uniform vec4 uCell, uMaskUv;`,``)} uniform vec2 uFoot;
        void main() {
          if (texture2D(uMask, vUv).a < 0.5) discard;
          vec2 q = vec2(vP.x - uFoot.x, uFoot.y - vP.y) / uCap; float s = q.x * 0.45 + 1.25 - q.y, e = uLit * 1.75 - s;
          // Until somebody has thought it, a letter is only a letter.
          vec3 c = e < 0.0 ? BONE : e < 0.05 && uLit < 1.0 ? INK : world(q + uLook * vec2(-0.012, 0.012));
          gl_FragColor = vec4(c, 1.0);
        }`,n);let i={...this.uni(),uMap:{value:this.plate.t}};this.mesh(i,`uniform sampler2D uMap; void main() { gl_FragColor = texture2D(uMap, vUv); }`,n+.05),this.letters.push({x:0,w:0,cell:[0,0,1,1],world:r,frame:i,hop:0})}let t=`uniform sampler2D uMap, uMask; uniform vec4 uCellBox, uCellUv, uFree; uniform float uLit, uRim, uTo; uniform vec2 uSide; uniform vec2 uStep;
      ${M?`
      // The outline can reach past the gutter into the next drawing on the sheet.
      uniform vec4 uUv;
      float rimAlpha(vec2 uv) {
        vec2 inset = min(uv - uUv.xy, uUv.xy + uUv.zw - uv);
        return texture2D(uMap, uv).a * step(0.0, min(inset.x, inset.y));
      }`:``}
      vec4 pic() {
        vec4 t = texture2D(uMap, vUv); if (min(min(vQ.x, vQ.y), min(1.0 - vQ.x, 1.0 - vQ.y)) < 0.0) t = vec4(0.0);
        if (uRim > 0.0 && t.a < 0.99) {
          float o = 0.0;
          for (int i = 0; i < 12; i++) {
            float a = float(i) * 0.5236;
            vec2 uv = vUv + vec2(cos(a), sin(a)) * uStep * uRim;
            o = max(o, ${M?`rimAlpha(uv)`:`texture2D(uMap, uv).a`});
          }
          t += vec4(BONE, 1.0) * smoothstep(0.35, 0.65, o) * (1.0 - t.a);
        }
        return t;
      }`,n=(n,r,i,a=0)=>{let[o,s,c,l]=sp.at[n],[u,d]=sp.size,f=new _t(o/u,s/d,c/u,l/d),p=e+.1+(4-r)*.1+.02+a,m={...this.uni(),uUv:{value:f},uMap:this.map,uMask:{value:this.mask.t},uCellBox:{value:new _t},uCellUv:{value:new _t},uFree:{value:new _t},uLit:{value:1},uRim:{value:0},uTo:{value:1e5},uSide:{value:new N(-1e5,1e5)},uStep:{value:new N(1/u,1/d)}},h=M&&r===1,g={who:n,id:r,m:this.mesh(m,h?`${t} void main() {
        vec2 p = (vP - uFree.xy) / uFree.z;
        if (uLit < 0.72 || vP.x < uSide.x || vP.x > uSide.y) discard;
        float lid = 0.169 * uFree.w * (1.0 - pow(abs(p.x) / 0.191, 1.65));
        if (abs(p.y) > lid) discard;
        vec4 paint = pic();
        float edge = smoothstep(0.007, 0.019, lid - abs(p.y));
        gl_FragColor = mix(vec4(BONE, 1.0), paint, edge);
      }`:`${t} void main() { vec2 q = (vP - uCellBox.xy) / uCellBox.zw; if (min(q.x, q.y) < 0.0 || max(q.x, q.y) > 1.0 || uLit < 0.72 || vP.y > uTo || vP.x < uSide.x || vP.x > uSide.y || texture2D(uMask, uCellUv.xy + q * uCellUv.zw).a < 0.5) discard; vec4 t = pic(); if (t.a < 0.01) discard; gl_FragColor = t; }`,p+(h?.06:0)),u:m};if(i){let r={...m,uRim:{value:0}};g.out={u:r,m:this.mesh(r,`${t} void main() { if (uLit < 0.72 || vP.x < uFree.x || vP.y < uFree.y || vP.x > uFree.z || vP.y > uFree.w) discard; vec4 t = pic(); if (t.a < 0.01) discard; gl_FragColor = t; }`,e+.7+a,n===`hare`||n===`fox`?im:rm)}}this.cast.push(g)};n(`hare`,0,!0,.005),n(`sweet`,1,!1),n(`wrong`,1,!1),n(`blue`,2,!1),n(`orange`,2,!1,.001),n(`head`,3,!0),n(`fox`,4,!0,.006);for(let e of[0,1]){let t=new En(this.glass,new dt({...nm,uniforms:{...this.su,uFront:{value:e}},vertexShader:`attribute vec2 aC, aV; attribute vec3 aX, aB; attribute vec4 aM; uniform vec2 uView, uFrom; uniform float uT, uFront; varying vec2 vS; varying vec3 vB; varying float vE;
        vec3 turn(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }
        void main() {
          float t = clamp((uT - aM.x) / (1.0 - aM.x), 0.0, 1.0); vE = smoothstep(aM.x * 0.45, aM.x * 0.45 + 0.03, uT); if ((t > 0.16) != (uFront > 0.5)) { gl_Position = vec4(2.0); return; } float a = aM.y * (t + 0.05 * (1.0 - exp(-t * 30.0))); vS = (aC + position.xy) / uView; vB = aB;
          vec3 w = turn(vec3(position.xy, 0.0), aX, a); float f = uView.y * 1.1;
          // Thrown at him who looks: they grow, pass the lens and are gone.
          vec2 c = aC + aV * (0.09 * (1.0 - exp(-t * 26.0)) + t * 0.45 + t * t * 0.55); c.y += uView.y * 0.5 * t * t; float z = f / max(f * 0.08, f - w.z - f * aM.z * t * (0.35 + 0.65 * t));
          vec2 px = uFrom + (c - uFrom) * mix(1.0, z, 0.45) + w.xy * z * (1.0 - smoothstep(0.8, 1.0, t));
          gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
        }`,fragmentShader:`varying vec2 vS; varying vec3 vB; varying float vE; uniform sampler2D uMap; uniform float uT, uPx;
        void main() {
          vec4 t = texture2D(uMap, vec2(vS.x, 1.0 - vS.y)); if (t.a < 0.02) discard;
          vec3 q = vB / max(fwidth(vB), vec3(1e-6)); float e = min(q.x, min(q.y, q.z)) / uPx;
          t.rgb = mix(vec3(0.957, 0.945, 0.918) * t.a, t.rgb, max(1.0 - vE, clamp(e - 0.9, 0.0, 1.0)));
          gl_FragColor = t;
        }`}));t.frustumCulled=!1,t.renderOrder=e?29:21.5,this.shards.add(t)}this.shards.visible=!1}async load(e){let t=await createImageBitmap(await(await fetch(`/art/first.webp`)).blob(),{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`});e&&(t=await createImageBitmap(t,{premultiplyAlpha:`none`,resizeWidth:t.width>>1,resizeHeight:t.height>>1,resizeQuality:`high`}));let n=rd(new _i(t));return n.flipY=!1,n.premultiplyAlpha=!1,n.generateMipmaps=!0,n.minFilter=ur,n.anisotropy=4,n.needsUpdate=!0,this.map.value=n,n}resize(e,t,n,r){let i=this.L=Sp(e,t,n),{cap:a}=i,o=Math.max(2.4,a*.021),s=o+Math.max(1.6,a*.013),c=Math.max(5,a*.06),l=this.pad=Math.ceil(s+c+3);this.shot=!1,this.view.uView.value.set(e,t),this.su.uPx.value=r;let u=i.x,d=0,f=Math.ceil(gp*a+2*l),p=[];this.letters.forEach((e,t)=>{let n=vp(cp[t],a);e.x=u,e.w=n.w,p.push(d),e.cell=[d,0,Math.ceil(n.w+2*l),f],d+=e.cell[2]+2,u+=n.w+pp*a});let m=(e,t,n,r)=>{e.c.width=Math.ceil(t*r),e.c.height=Math.ceil(n*r),e.t.dispose(),e.t.needsUpdate=!0;let i=e.c.getContext(`2d`);return i.setTransform(r,0,0,r,0,0),i.lineJoin=`round`,i},h=m(this.plate,d,f,r),g=m(this.mask,d,f,Math.min(1,r));this.letters.forEach((e,t)=>{let n=p[t]+l,r=gp*a+l,i=cp[t];h.strokeStyle=h.fillStyle=Cp,h.lineWidth=2*s,M&&i===`W`&&(h.fillRect(n+.13*a,r-a,.58*a,a*.65),h.fillRect(n+.27*a,r-a*.55,a*.3,a*.55));for(let e=c;e>=0;e-=.75)Tp(h,i,`anton`,a,n-e*.55,r+e,0),h.stroke(),h.fill(`evenodd`);h.beginPath();for(let e of vp(i,a).islands)e.outer.forEach(([e,t],i)=>i?h.lineTo(n+e,r-t):h.moveTo(n+e,r-t)),h.closePath();h.fill(),Tp(h,i,`anton`,a,n,r,0),h.strokeStyle=wp,h.lineWidth=2*o,h.stroke(),h.globalCompositeOperation=`destination-out`,h.fill(`evenodd`),h.globalCompositeOperation=`source-over`,Tp(g,i,`anton`,a,n,r,0),g.fillStyle=g.strokeStyle=`#fff`,g.lineWidth=o,g.fill(`evenodd`),g.stroke();for(let t of[e.world,e.frame])t.uUv.value.set(e.cell[0]/d,0,e.cell[2]/d,1);e.world.uCap.value=a,e.world.uWide.value=e.w/a});let _=this.rest(),v=m(this.text,_.w,_.h,r);v.translate(-_.x,-_.y);{v.font=`680 ${i.name.job.toFixed(1)}px Archivo`;let e=i.name.cap,t=e*.5,n=Math.max(xt(dp,`anton`,e,.02),v.measureText(fp).width),r=i.name.y-e-t,a=i.name.y+i.name.job*1.45+t*.95,o=Math.max(3,e*.16),s=(e,o)=>{v.beginPath(),v.moveTo(i.name.x-t+e,r+o),v.lineTo(i.name.x+n+t*1.35+e,r-t*.22+o),v.lineTo(i.name.x+n+t+e,a+o),v.lineTo(i.name.x-t*.75+e,a+t*.2+o),v.closePath()};v.fillStyle=Cp;for(let e=o;e>0;e-=.75)s(-e*.55,e),v.fill();s(0,0),v.fillStyle=wp,v.fill(),v.strokeStyle=Cp,v.lineWidth=Math.max(1.5,e*.07),v.stroke()}v.fillStyle=Cp,Tp(v,dp,`anton`,i.name.cap,i.name.x,i.name.y,.02),v.fill(`evenodd`),v.font=`680 ${i.name.job.toFixed(1)}px Archivo`,v.fillText(fp,i.name.x,i.name.y+i.name.job*1.45);{let e=i.line.cap,t=e*.36,n=xt(lp,`anton`,e,.018),r=i.line.y;v.beginPath(),v.moveTo(i.x-t,r-e-t*1.15),v.lineTo(i.x+n+t*1.5,r-e-t*1.55),v.lineTo(i.x+n+t*1.1,r+t*1.2),v.lineTo(i.x-t*.7,r+t*1.45),v.closePath(),v.fillStyle=Cp,v.fill(),Tp(v,lp,`anton`,e,i.x,r,.018),v.fillStyle=wp,v.fill(`evenodd`)}{let e=i.last.cap;if(M){let t=i.x+xt(up,`anton`,e,pp)+e*.49;v.beginPath(),v.moveTo(i.x-e*.3,i.last.y-e*1.27),v.lineTo(t,i.last.y-e*1.34),v.lineTo(t-e*.05,i.last.y+e*.27),v.lineTo(i.x-e*.21,i.last.y+e*.36),v.closePath(),v.fillStyle=Cp,v.fill()}for(let t=e*.1;t>0;t-=.75)Tp(v,up,`anton`,e,i.x-t*.55,i.last.y+t,.02),v.fillStyle=Cp,v.fill(`evenodd`);Tp(v,up,`anton`,e,i.x,i.last.y,.02),v.fillStyle=wp,v.fill(`evenodd`)}this.words.uBox.value.set(_.x+_.w/2,_.y+_.h/2,_.w,_.h),this.cut(e,t,n)}rest(){let e=this.L,t=Math.min(e.line.y-e.line.cap*1.75,e.name.y-e.name.cap*2);return{x:0,y:t,w:Math.ceil(e.x+Math.max(yp*e.cap,mp*e.line.cap)+e.cap*.2),h:Math.ceil(Math.max(e.name.y+e.name.job*2.2,e.last.y+e.last.cap*(M?.4:.2))-t)}}hid=[!1,!1];ghost(e){e?(this.hid=[this.group.visible,this.shards.visible],this.group.visible=this.shards.visible=!1):[this.group.visible,this.shards.visible]=this.hid}box(){let e=this.rest();return new DOMRect(this.L.x-8,e.y,e.w-this.L.x+8,e.h)}cut(e,t,n){let r=U(604),i=this.L,a=this.rest(),o=[n.x+236*n.s,n.y+440*n.s],s=[],c=[],l={position:[],aC:[],aV:[],aX:[],aB:[],aM:[]};i.tall&&(o[0]=i.x+i.cap*1.1,o[1]=i.base);for(let e=i.cap*.2;e<Math.hypot(a.w,a.h)*1.3;e*=1.55)c.push(e),s.push(Array.from({length:15},(t,n)=>{let i=(n+r.r(-.32,.32))/15*6.28319,a=e*r.r(.84,1.18);return[o[0]+Math.cos(i)*a,o[1]+Math.sin(i)*a]}));let u=(n,i)=>{if(n.every(e=>e[0]<a.x)||n.every(e=>e[0]>a.x+a.w)||n.every(e=>e[1]<a.y)||n.every(e=>e[1]>a.y+a.h))return;let s=n.reduce((e,t)=>e+t[0],0)/n.length,c=n.reduce((e,t)=>e+t[1],0)/n.length,u=s-o[0],d=c-o[1],f=Math.hypot(u,d)||1,p=r.r(.55,1.2),m=[u/f*e*.34*p+e*.16,d/f*t*.5*p-t*.1],h=new F(r.r(-1,1),r.r(-1,1),r.r(-.5,.5)).normalize(),g=Math.min(.34,.02+i*.05+r.r(0,.05)),_=r.r(2,6)*(r.chance(.5)?1:-1),v=r.r(.3,.9);for(let e=1;e<n.length-1;e++)for(let[t,r]of[[0,0],[e,1],[e+1,2]])l.position.push(n[t][0]-s,n[t][1]-c,0),l.aC.push(s,c),l.aV.push(...m),l.aX.push(h.x,h.y,h.z),l.aM.push(g,_,v,0),l.aB.push(+(r===0),+(r===1||e<n.length-2),+(r===2||e>1))};for(let e=0;e<15;e++)u([o,s[0][e],s[0][(e+1)%15]],0);for(let e=0;e<s.length-1;e++)for(let t=0;t<15;t++){let n=(t+1)%15,i=s[e][t],a=s[e+1][t],o=s[e+1][n],c=s[e][n],l=r();l<.3?(u([i,a,o],e),u([i,o,c],e)):l<.6?(u([i,a,c],e),u([a,o,c],e)):u([i,a,o,c],e)}this.su.uFrom.value.set(...o);let d=this.glass;d.dispose();for(let e in l)d.setAttribute(e,new bt(l[e],e===`aM`?4:e===`aC`||e===`aV`?2:3))}update(e,t,n,r,i,a){let o=this.L,{cap:s}=o,c=this.pad,l=e>=bp[0];if(this.group.visible=e<bp[0],this.shards.visible=l&&e<bp[1],this.su.uT.value=z(e,...bp),e>=bp[1])return;this.clock.uTime.value=t,this.clock.uHot.value=r,this.clock.uLook.value.copy(n),this.view.uKick.value.copy(a);let u=ua(z(e,.05,.068)),d=this.tour();this.letters.forEach((e,n)=>{let a=-i((4-n)*.045)*s*.085-r*s*.012*(1+Math.sin(t*9+n*1.7))+u*s*.02,l=e.x-c,d=o.base-gp*s-c+a;e.hop=a;for(let t of[e.world,e.frame])t.uBox.value.set(l+e.cell[2]/2,d+e.cell[3]/2,e.cell[2],e.cell[3]);e.world.uFoot.value.set(e.x,o.base+a),e.world.uLit.value=this.lit[n]});let f=(e,t,n,r,i=0,a,l=1)=>{let[,,u,d]=sp.at[e.who],f=this.letters[e.id];return e.u.uBox.value.set(t,n,r*u/d*l,r),e.u.uSpin.value.x=i,e.u.uLit.value=this.lit[e.id],e.u.uCellBox.value.set(f.x-c,o.base-gp*s-c+f.hop,f.cell[2],f.cell[3]),e.u.uCellUv.value.copy(f.frame.uUv.value),e.out&&(e.out.m.visible=!!a,a&&e.u.uFree.value.set(...a)),d/r},p=e=>this.letters[e].x+this.letters[e].w/2,m=e=>o.base+this.letters[e].hop,[h,g,_,v,y,b,x]=this.cast,S=n.x,C=n.y;if(M){let e=t*7.5,n=f(h,p(0)+s*(.258+.018*S+.02*r),m(0)-s*(.243+.023*Math.abs(Math.sin(e))),s*.486,-.1+.04*Math.sin(e),[0,0,o.W,o.H]);h.out.u.uRim.value=n*s*.012;let i=p(1),a=m(1)-s*.5,c=t%4.3>4.17?.09:1;for(let e of[g,_]){let[t,n]=e===g?[-5,29]:[6,24],r=s*.825;f(e,i+t*r/200+S*s*.018,a+n*r/200+C*s*.018,r),e.u.uFree.value.set(i,a,s,c)}g.u.uSide.value.y=_.u.uSide.value.x=i}else{{let e=t*7.5,n=Math.sin(e),i=.03*Math.sin(t*.9),a=f(h,p(0)+s*(.13+i+.03*S+.05*r),m(0)-s*(.42+.034*Math.abs(n)),s*.5,-.05+.06*Math.sin(e+.7),[p(0)-s*.34,0,p(0)+s*.62,o.H]);h.out.u.uRim.value=a*s*.012}{let e=m(1)-s*1.16309,n=s*.14,r=W(S,-1,1)*s*.034,i=W(C,-1,1)*s*.026,a=s*.52,o=e=>t%e>e-.13?.12:1;f(g,p(1)-n+r+a*.007,e+i+a*.135*o(4.3),a*o(4.3)),f(_,p(1)+n+r,e+i+a*.125,a),g.u.uSide.value.y=_.u.uSide.value.x=p(1),g.u.uTo.value=_.u.uTo.value=m(1)-s*1.01}}f(v,this.letters[2].x+s*(.13+.012*S),m(2)-s*(.63+.012*Math.sin(t*3.1)),s*.8,.03*Math.sin(t*3.1)),f(y,this.letters[2].x+this.letters[2].w-s*(.12-.012*S),m(2)-s*(.4+.012*Math.sin(t*3.1+1.6)),s*.8,-.03*Math.sin(t*3.1+1.6));{let e=.02*Math.sin(t*1.1)+.05*r+.03*i(.1),n=m(3)-s*((M?.8:.7)+e);f(b,(M?this.letters[3].x+s*.1625:p(3))+S*s*.008,n,s*(M?.64:.8),0,[p(3)-s*.5,0,p(3)+s*.5,n+s*.092])}{let e=.004*Math.sin(t*34),n=p(4)-s*(.005-.012*S),r=m(4)-s*(M?.68:o.tall?.66:.4+e),i=s*.36;if(!d)f(x,n,r,i,0,[0,0,o.W,o.H]);else{let[e,a]=d,c=o.base-s*.1;f(x,a<0?pn(n,o.W*.62,e):pn(-s*.4,n,e),pn(c,r,a<0?1-ua(z(e,0,.12)):ua(z(e,.9,1)))-Math.abs(Math.sin(t*17))*s*.012,i*.92,.03*Math.sin(t*17),[-o.W,0,o.W,o.H])}x.out.u.uRim.value=sp.at.fox[3]/i*s*.012}{let n=o.last.cap,i=o.x+xt(up,`anton`,n,.02)+n*.16,a=r>.5||e>.045||t%1.2<.72?1:.22,s=n*(.09+.05*r);this.caret.uBox.value.set(i+s/2,o.last.y-n*.46,s,n*1.16),this.caret.uC.value.set(.957*a,.945*a,.918*a,a)}}tour(){let e=this.alone<10?-1:(this.alone-10)%16;return e<0||e>5.2?null:e<1.1?[(e/1.1)**2,-1]:e<2?[1,-1]:[1-(1-(e-2)/3.2)**1.7,1]}get gone(){let e=this.tour();return e?e[1]<0?pn(.3,1.4,e[0]):pn(-1.6,.5,e[0]):null}shoot(e,t,n){if(n>.3){this.rt?.dispose(),this.rt=null;return}let r=e.getDrawingBufferSize(new N);this.rt&&this.rt.width===r.x&&this.rt.height===r.y||(this.rt?.dispose(),this.rt=new ni(r.x,r.y,{depthBuffer:!1,generateMipmaps:!1}),e.initRenderTarget(this.rt),this.shot=!1),this.su.uMap.value=this.rt.texture,this.shards.visible?this.shot||(this.shot=!0,this.group.visible=!0,e.setRenderTarget(this.rt),e.setClearColor(0,0),e.clear(),e.render(this.group,t),e.setRenderTarget(null),this.group.visible=!1):this.shot=!1}},om=`#F4F1EA`,sm=`#0A0A0A`,cm=[{word:s.sound,on:!0,fill:`#E8001C`,ink:om,cap:[[1400,1903],[1537,1862],[1731,1937],[1593,2e3]],hull:[[1400,1903],[1537,1860],[1733,1935],[1744,1974],[1600,2048],[1586,2046],[1386,1944]]},{word:s.silent,on:!1,fill:sm,ink:om,cap:[[1547,1832],[1649,1793],[1874,1859],[1779,1914]],hull:[[1547,1832],[1649,1791],[1876,1857],[1886,1892],[1800,1960],[1780,1954],[1540,1858]]}],lm=e=>{let t=e.cap.map(e=>e[0]/2),n=e.cap.map(e=>e[1]/2);return{x:(Math.min(...t)+Math.max(...t))/2,y:(Math.min(...n)+Math.max(...n))/2,w:Math.max(...t)-Math.min(...t),h:Math.max(...n)-Math.min(...n)}},um=`
  uniform vec2 uPick; uniform vec4 uRectK;
  const vec2 HULL[14] = vec2[14](${cm.flatMap(e=>e.hull.map(([e,t])=>`vec2(${(e/2).toFixed(1)}, ${(t/2).toFixed(1)})`)).join(`, `)});
  bool inKey(int k, vec2 p) { bool ok = true; for (int i = 0; i < 7; i++) { vec2 a = HULL[k * 7 + i], b = HULL[k * 7 + (i + 1) % 7], e = b - a, r = p - a; if (e.x * r.y - e.y * r.x < 0.0) ok = false; } return ok; }
  /** Where to read the drawing for point p. z: 1 when the point is in the opened well. */
  vec3 pressed(vec2 p) {
    for (int k = 0; k < 2; k++) if (uPick[k] > 0.002 && inKey(k, p)) { vec2 q = p - vec2(0.0, uPick[k] * ${9 .toFixed(1)}); return vec3(q, inKey(k, q) ? 0.0 : 1.0); }
    return vec3(p, 0.0);
  }`,dm=[[1839,1936],[1937,1878],[2182,1956],[2080,2039]],fm=[[1839,1933],[1937,1875],[2184,1953],[2200,1998],[2096,2048],[2072,2048],[1826,1973]],pm=`#0A0A0A`,mm=`#E8001C`,hm=`
  uniform float uPlay;
  const vec2 PLAYHULL[7] = vec2[7](${fm.map(([e,t])=>`vec2(${(e/2).toFixed(1)}, ${(t/2).toFixed(1)})`).join(`, `)});
  bool inPlay(vec2 p) { bool ok = true; for (int i = 0; i < 7; i++) { vec2 a = PLAYHULL[i], b = PLAYHULL[(i + 1) % 7], e = b - a, r = p - a; if (e.x * r.y - e.y * r.x < 0.0) ok = false; } return ok; }
  vec3 play(vec2 p) { if (!inPlay(p)) return vec3(p, 0.0); vec2 q = p - vec2(0.0, uPlay * ${9 .toFixed(1)}); return vec3(q, inPlay(q) ? 0.0 : 1.0); }`,gm={uView:{value:new N(1,1)},uF:{value:new N(...Td)},uFs:{value:new N},uS:{value:1},uZ:{value:1},uRot:{value:0},uKick:{value:new N},uXray:{value:0},uNear:Sn.uNear,uC:Sn.uC,uArc:Sn.uArc,uT:Sn.uT,uTs:Sn.uTs,uD:Sn.uD,uOpen:Sn.uOpen,uBurst:{value:9},uGlint:{value:-9},uHot:{value:0},uPick:{value:new N},uPlay:{value:0}},_m=`
  uniform vec2 uView, uF, uFs, uKick; uniform float uS, uZ, uRot;
  vec4 place(vec2 a, float depth, vec2 par) {
    vec2 d = (a - uF) * uS * pow(uZ, depth); float c = cos(uRot), s = sin(uRot);
    vec2 px = uFs + uKick + par + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
    return vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
  }`,vm=`
  ${_m}
  uniform vec2 uPivot, uOff, uPar, uLs; uniform vec4 uRect; uniform float uDepth, uLr;
  varying vec2 vUv, vA, vL, vC;
  void main() {
    vUv = position.xy; vL = uRect.xy + position.xy * uRect.zw;
    vec2 a = (vL - uPivot) * uLs; float c = cos(uLr), s = sin(uLr);
    vA = vec2(c * a.x - s * a.y, s * a.x + c * a.y) + uPivot + uOff;
    // The crack is one place on the screen, however near a layer is.
    vC = uF + (vA - uF) * pow(uZ, uDepth - 1.0);
    gl_Position = place(vA, uDepth, uPar);
  }`,ym=`
  ${gi} ${_n} ${um} ${hm}
  uniform sampler2D uTex; uniform float uS, uZ, uCut, uXray, uSolid, uBurst, uGlint, uHot, uLegend, uFace, uPicks; uniform vec2 uTexel;
  varying vec2 vUv, vA, vL, vC;
  float lens(vec2 p, vec2 c, vec2 r) { return length((p - c) / r); }
  void main() {
    // First second: the picture bursts out of the key along the same torn edge the crack will use.
    float rim = 1e3;
    if (uSolid > 0.5 && uBurst < 3.0) {
      vec2 d = vA - vec2(728.0, 884.0); float an = atan(d.y, d.x) / 6.2832 * 46.0, i = floor(an), f = fract(an);
      vec2 nd = mod(vec2(i, i + 1.0), 46.0), hh = vec2(h1(nd.x), h1(nd.y)) * mix(vec2(1.0), vec2(0.25), mod(nd, 2.0));
      float spike = mix(hh.x, hh.y, f);
      float R = uBurst * 1500.0 * (0.42 + 1.2 * spike) - 14.0;
      rim = R - length(d);
      if (rim < 0.0) discard;
    }
    vec4 t = crisp(uTex, vUv);
    if (uPicks > 0.5 && uPick.x + uPick.y > 0.002) { vec3 k = pressed(vL); t = k.z > 0.5 ? vec4(INK * t.a, t.a) : crisp(uTex, (k.xy - uRectK.xy) / uRectK.zw); }
    if (uPicks > 0.5 && uPlay > 0.002) { vec3 k = play(vL); if (k.z > 0.5) t = vec4(INK * t.a, t.a); else if (k.y != vL.y) t = crisp(uTex, (k.xy - uRectK.xy) / uRectK.zw); }
    if (uXray > 0.5) {
      vec2 e = uTexel * 1.5; vec4 L = vec4(0.3, 0.59, 0.11, 0.6);
      float g = length(vec2(dot(texture2D(uTex, vUv + vec2(e.x, 0.0)) - texture2D(uTex, vUv - vec2(e.x, 0.0)), L), dot(texture2D(uTex, vUv + vec2(0.0, e.y)) - texture2D(uTex, vUv - vec2(0.0, e.y)), L)));
      float k = clamp(g * 1.7 - 0.12, 0.0, 1.0);
      // Construction grid that belongs to the picture, not to the screen.
      vec2 q = abs(fract(vA / 48.0 - 0.5) - 0.5) * 48.0 * uS * uZ; k = max(k, uSolid * 0.2 * (1.0 - clamp(min(q.x, q.y), 0.0, 1.0)));
      gl_FragColor = vec4(vec3(0.957, 0.945, 0.918) * k, max(k, t.a * 0.55));
      return;
    }
    if (t.a < 0.004) discard;
    if (uSolid > 0.5) {
      vec2 k = clamp((t.rg - vec2(0.48, 0.5)) / max(fwidth(t.rg) * 1.1, vec2(0.02)) + 0.5, 0.0, 1.0);
      t.rgb = mix(INK, mix(RED, BONE, k.y), k.x);
      if (rim < 9.0) t.rgb = BONE; else if (rim < 15.0) t.rgb = INK;
    }
    if (uFace > 0.5) {
      // A hard reflection crosses both lenses.
      float l = min(lens(vL, vec2(1067.5, 179.0), vec2(30.5, 27.0)), lens(vL, vec2(1154.6, 203.6), vec2(29.0, 27.0)));
      float x = (vL.x + vL.y * 0.75 - 1246.0) / 60.0, g = max(step(abs(x - uGlint), 0.13), step(abs(x - uGlint - 0.34), 0.05));
      t.rgb = mix(t.rgb, BONE, g * (1.0 - smoothstep(0.94, 1.0, l)) * t.a);
    }
    if (uLegend > 0.5) {
      // Return, printed in the plane of the keycap.
      vec2 d = vL - vec2(732.0, 886.6), X = vec2(75.5, 3.15), Y = vec2(6.0, 22.5); float det = X.x * Y.y - X.y * Y.x;
      vec2 q = vec2(d.x * Y.y - d.y * Y.x, X.x * d.y - X.y * d.x) / det / (uHot < 0.0 ? 1.0 : 1.22);
      float elbow = max(abs(q.x - .35) - .092, abs(q.y + .23) - .49);
      float bar = max(abs(q.x - .05) - .39, abs(q.y - .10) - .16);
      float head = max(q.x + .18, abs(q.y - .10) * .58 - q.x - .56);
      float s = min(min(elbow, bar), head), aa = fwidth(s) + 1e-4;
      // Under a hand the whole cap answers.
      t.rgb = mix(t.rgb, RED * t.a, max(uHot, 0.0) * smoothstep(0.62, 0.74, t.g));
      t.rgb = mix(t.rgb, (uHot < 0.0 ? INK : mix(RED, BONE, uHot)) * t.a, (1.0 - clamp(s / aa + 0.5, 0.0, 1.0)) * t.a);
    }
    if (uCut > 0.5) { vec4 c = torn(vC, t.rgb / t.a, uS * uZ); if (c.a < 0.5) discard; t.rgb = c.rgb * t.a; }
    gl_FragColor = t;
  }`,bm={back:{depth:1,cut:!0,order:20,par:0},body:{depth:2.1,cut:!0,order:22,par:-5},keyboard:{depth:1,cut:!0,order:23,par:0},key:{depth:1,cut:!0,order:24,par:0},"keyboard-front":{depth:1,cut:!0,order:25,par:0},impact:{depth:1.05,cut:!1,order:26,par:0},hand:{depth:2.5,cut:!1,order:27,par:-6},"shards-front":{depth:2.9,cut:!1,order:28,par:-16}},xm=new cr;xm.setAttribute(`position`,new bt([0,0,0,1,0,0,1,1,0,0,1,0],3)),xm.setIndex([0,1,2,0,2,3]);var Sm={blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201};async function Cm(e,t,n,r,i={}){let a=await createImageBitmap(await(await fetch(e)).blob()),o=a.width,c=new OffscreenCanvas(384,256).getContext(`2d`,{willReadFrequently:!0});c.drawImage(a,0,0,384,256);let l=c.getImageData(0,0,384,256).data,u=384,d=256,f=0,p=0;for(let e=0;e<256;e++)for(let t=0;t<384;t++)l[(e*384+t)*4+3]>0&&(u=Math.min(u,t),f=Math.max(f,t),d=Math.min(d,e),p=Math.max(p,e));u=Math.max(0,u-2),d=Math.max(0,d-2),f=Math.min(384,f+3),p=Math.min(256,p+3);let m=o/384,h=u*m,g=d*m,_=(f-u)*m,v=(p-d)*m,y=r?.5:1,b=await createImageBitmap(a,h,g,_,v,{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`,resizeWidth:Math.round(_*y),resizeHeight:Math.round(v*y),resizeQuality:`high`});if(i.picks){let e=new OffscreenCanvas(b.width,b.height),t=e.getContext(`2d`);t.drawImage(b,0,0),b.close(),t.scale(3072/o*y,3072/o*y),t.translate(-h*3072/o,-g*3072/o),function(e){for(let t of cm){let[n,r,i,a]=t.cap,o=o=>{let s=[(n[0]+r[0]+i[0]+a[0])/4,(n[1]+r[1]+i[1]+a[1])/4];e.beginPath(),t.cap.forEach(([t,n],r)=>{let i=s[0]+(t-s[0])*o,a=s[1]+(n-s[1])*o;r?e.lineTo(i,a):e.moveTo(i,a)}),e.closePath()};e.save(),e.globalCompositeOperation=`source-atop`,o(1.03),e.save(),e.clip(),e.globalCompositeOperation=`multiply`,e.fillStyle=t.fill,e.fillRect(n[0]-40,r[1]-40,460,260),e.restore(),e.globalCompositeOperation=`source-atop`,t.fill===sm&&(o(.97),e.strokeStyle=om,e.lineWidth=8,e.lineJoin=`round`,e.stroke());let s=[(i[0]-r[0]+a[0]-n[0])/2,(i[1]-r[1]+a[1]-n[1])/2],c=[(n[0]-r[0]+a[0]-i[0])/2,(n[1]-r[1]+a[1]-i[1])/2],l=Math.hypot(...s),u=Math.hypot(...c);e.transform(s[0]/l,s[1]/l,c[0]/u,c[1]/u,(n[0]+r[0]+i[0]+a[0])/4,(n[1]+r[1]+i[1]+a[1])/4),e.fillStyle=t.ink,e.textAlign=`center`,e.textBaseline=`alphabetic`,e.font=`800 100px Archivo`;let d=e.measureText(t.word),f=e.measureText(`S`),p=l*.84/d.width,m=u*.6/f.actualBoundingBoxAscent;e.scale(p,m),e.fillText(t.word,0,f.actualBoundingBoxAscent/2),e.restore()}}(t),function(e){let[t,n,r,i]=dm,a=[(r[0]-n[0]+i[0]-t[0])/2,(r[1]-n[1]+i[1]-t[1])/2],o=[(t[0]-n[0]+i[0]-r[0])/2,(t[1]-n[1]+i[1]-r[1])/2],c=Math.hypot(...a),l=Math.hypot(...o);e.save(),e.globalCompositeOperation=`source-atop`,e.transform(a[0]/c,a[1]/c,o[0]/l,o[1]/l,(t[0]+n[0]+r[0]+i[0])/4,(t[1]+n[1]+r[1]+i[1])/4),e.strokeStyle=pm,e.lineWidth=8,e.strokeRect(-c*.47,-l*.44,c*.94,l*.88);let u=-c*.425,d=c*.2,f=l*.3;e.translate(0,-l*.05),e.fillStyle=mm,e.beginPath(),e.moveTo(u,-f),e.lineTo(u+d,0),e.lineTo(u,f),e.closePath(),e.fill(),e.fillStyle=pm,e.font=`900 100px Archivo`,e.textAlign=`left`,e.textBaseline=`alphabetic`;let p=e.measureText(s.play),m=e.measureText(`O`).actualBoundingBoxAscent;e.translate(u+d+c*.035,0),e.scale(c*.54/p.width,l*.56/m),e.fillText(s.play,0,m/2),e.restore()}(t),b=await createImageBitmap(e,{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`})}a.close();let x=rd(new _i(b));x.flipY=!1,x.premultiplyAlpha=!1,x.generateMipmaps=!0,x.minFilter=ur,x.anisotropy=8,x.needsUpdate=!0;let S=1536/o,C=new _t(h*S,g*S,_*S,v*S),w={...gm,uTex:{value:x},uRect:{value:C},uPivot:{value:new N(t[0]*S,t[1]*S)},uOff:{value:new N},uPar:{value:new N},uLs:{value:new N(1,1)},uLr:{value:0},uDepth:{value:n.depth},uCut:{value:+!!n.cut},uSolid:{value:+!!i.solid},uTexel:{value:new N(1/b.width,1/b.height)},uLegend:{value:+!!i.legend},uFace:{value:+!!i.face},uPicks:{value:+!!i.picks},uRectK:{value:C}},T=new En(xm,new dt({uniforms:w,vertexShader:vm,fragmentShader:ym,transparent:!0,depthTest:!1,depthWrite:!1,side:2,...Sm}));return T.frustumCulled=!1,T.renderOrder=n.order,{mesh:T,u:w,rect:C,opt:n,tex:x}}var wm=Sd+.0045,Tm=-47,Em=e=>{let t=(e%3.4+3.4)%3.4,n=t<.34?t/.34:t>.4&&t<.8?(t-.4)/.4:0;return Math.sin(n*Math.PI)**1.6},eh=class e{group=new mi;s={};bits=function(){let e=U(61),t=[],n=[],r=[],i=[];[[92,640,54],[250,560,34],[560,330,26],[40,830,40],[1290,300,44],[1330,560,30],[1420,150,36],[860,90,24],[700,480,20],[430,470,16],[1230,90,20],[1400,420,22],[180,760,20]].forEach(([a,o,s],c)=>{let l=e()*6.28,u=e.r(1.9,3.8),d=Math.atan2(o-655,a-785),f=[];for(let t=0;t<4;t++){let n=[u,.25,-u*.8,-.1][t]*e.r(.85,1.1)+l*.03,r=[.1,.62,-.05,-.55][t]*e.r(.8,1.2);f.push([(n*Math.cos(d)-r*Math.sin(d))*s*.5,(n*Math.sin(d)+r*Math.cos(d))*s*.5])}let p=e.r(1.5,3.4),m=e(),h=c%4==1?1:c%3==0?2:0;for(let[e,s]of[[1,h===2?0:2],[.8,h]])for(let c=1;c<3;c++)for(let l of[f[0],f[c],f[c+1]])t.push(l[0]*e,l[1]*e,0),n.push(a,o),r.push(p,m),i.push(s)});let a=new cr;a.setAttribute(`position`,new bt(t,3)),a.setAttribute(`aM`,new bt(n,2)),a.setAttribute(`aD`,new bt(r,2)),a.setAttribute(`aC`,new bt(i,1));let o={...gm,uTime:{value:0},uPtr:{value:new N},uFly:{value:0},uIn:{value:1}},s=new En(a,new dt({uniforms:o,depthTest:!1,depthWrite:!1,transparent:!0,side:2,vertexShader:`${_m} attribute vec2 aM, aD; attribute float aC; uniform float uTime, uFly, uIn; uniform vec2 uPtr; varying float vC;
      void main() {
        float w = aD.y * 6.28, a = 0.16 * sin(uTime * (0.35 + aD.y * 0.3) + w) + uFly * (aD.y - 0.5) * 2.2; vC = aC;
        // One of them lies where the full stop is; it only appears when the word has gone.
        vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * (abs(aM.x - 92.0) < 1.0 ? uFly : 1.0), out1 = normalize(aM - vec2(728.0, 884.0));
        vec2 c = aM + vec2(sin(uTime * 0.41 + w), cos(uTime * 0.53 + w * 2.0)) * 5.0 * (aD.x - 1.0) + out1 * (uFly * 90.0 * aD.x - (1.0 - uIn) * 700.0 * (1.2 - aD.y * 0.4));
        gl_Position = place(c + p, aD.x, uPtr * -11.0 * (aD.x - 1.0));
      }`,fragmentShader:`varying float vC; uniform float uXray; void main() { vec3 c = vC < 0.5 ? vec3(0.0392) : vC < 1.5 ? vec3(0.91, 0.0, 0.11) : vec3(0.957, 0.945, 0.918); gl_FragColor = uXray > 0.5 ? vec4(vec3(0.957, 0.945, 0.918) * step(1.5, vC) * 0.6, 1.0) : vec4(c, 1.0); }`}));return s.frustumCulled=!1,s.renderOrder=20.1,{m:s,u:o}}();first=new am;present;palm=[107,235];focus=new N;intro={burst:1,man:1,knock:0,bits:1};hot=!1;warm=0;was=0;hand={x:0,y:0,at:-1e9};look=new N;async load(e){let t=this.first.load(e);await document.fonts.load(`800 40px Archivo`,s.sound+s.silent+s.play).catch(()=>{});let n=await(await fetch(`/art/manifest.json`)).json(),r=Object.keys(n.layers),i=await Promise.all(r.map(t=>Cm(`/art/`+n.layers[t].src,n.layers[t].pivot,bm[t]??{...bm.body,order:20+n.layers[t].z},e,{solid:t===`back`,legend:t===`key`,face:t===`body`,picks:t===`keyboard`||t===`keyboard-front`})));r.forEach((e,t)=>{this.s[e]=i[t],this.group.add(i[t].mesh)}),this.group.add(this.bits.m,this.first.group,this.first.shards);for(let[e,t,n]of[[`back`,Sn.uBack,Sn.uBackR],[`keyboard`,Sn.uKeys,Sn.uKeysR],[`keyboard-front`,Sn.uFront,Sn.uFrontR],[`key`,Sn.uCap,Sn.uCapR]])t.value=this.s[e].tex,n.value.copy(this.s[e].rect);this.present=await Cm(`/art/`+n.present.src,n.present.pivot,{depth:1,cut:!1,order:31,par:0},e),await t;let a=1536/n.present.canvas[0];this.palm=[n.present.palm[0]*a,n.present.palm[1]*a]}static fit(e,t){let n=e/t>=.9?54:M?Math.max(76,t*.095)+Math.min((e-36)*.72,t*.34):e>600?54:e*(.487+.2*xp(e,t))+Math.max(0,390-e)*.5,r=Math.min((t-n)/1004,e/600),i=e+12-1536*r,a=e/2-912*r;return{s:r,x:e/t<.9?Math.max(i,a):i,y:t+(M&&e/t<.9?3:12)-1024*r}}static field(t,n){let r=e.fit(t,n),i=t/n<.9,a=Math.min(0,-r.x/r.s)-24,o=Math.max(1536,(t-r.x)/r.s)+24,s=Math.min(0,-r.y/r.s)-24,c=Math.max(1024,(n-r.y)/r.s)+24,l=i?1.42:Math.max((o-a)/1536,(c-s)/1024);return{k:l,x:i?330:W(0,o-1536*l,a),y:i?c-1024*l:W(0,c-1024*l,s)}}update(t,n,r,i,a,o,s,c){let l=e.fit(r,i),u=this.intro,d=t<.128?1:Math.max(1,o/a),f=l.x+Td[0]*l.s,p=l.y+Td[1]*l.s,m=1-d**-1.35;this.focus.set(pn(f,r/2,m),pn(p,i/2,m)),Sn.uD.value=t<.076?0:2600*(1-(1-z(t,Sd+.002,.121))**1.9),Sn.uOpen.value=t<.118?pn(4,9,z(t,Sd,.118)):t<.196?pn(9,11.5,ua(z(t,.118,Ed))):11.5+500*z(t,.196,.246)**3,Sn.uPaint.value=ua(z(t,.186,.225));let h=function(e,t,n){let r=pn(Tm+Math.sin(t*1.5)*2.4,-2,Math.max(Em(t),n));return e<.052?pn(r,Tm,ua(z(e,.03,.052))):e<.069?pn(Tm,-59,ua(z(e,.052,.066))):e<wm?pn(-59,10,z(e,.069,wm)**2.2):pn(10,5,ua(z(e,.088,.105)))}(t,n,u.knock)+(t<.052?this.warm*22*(1-Math.max(Em(n),u.knock))*(1-ua(z(t,.03,.052))):0);Sn.uCapY.value=W(h,0,9.5),gm.uView.value.set(r,i),gm.uFs.value.copy(this.focus),gm.uS.value=l.s,gm.uZ.value=d,gm.uRot.value=(s-yi)*Math.PI/180;let g=this.s.back,_=g.u.uPivot.value;{let{k:n,x:a,y:o}=e.field(r,i),s=_.x*(1-n),c=_.y*(1-n),l=1+.045*Math.exp(-Math.max(0,t-Sd)/.012)*(t>.074&&t<.128)*(1-z(t,.115,Ed));g.u.uLs.value.set(n*l,n*l),g.u.uOff.value.set(a-s,o-c),Sn.uBackT.value.set(a,o,n,n)}if(this.group.visible=t<.2&&d<9,this.sentence(t,n),!this.group.visible)return;let v=t<Ed;for(let e of[`back`,`keyboard`,`key`,`keyboard-front`])this.s[e].mesh.visible=v||e!==`back`&&t<.163;let y=t>wm&&t<.12?Math.exp(-(t-wm)/.0065)*Math.cos((t-wm)/.0021):0;gm.uKick.value.set(y*5*l.s,y*17*l.s),gm.uBurst.value=u.burst>=1?9:u.burst*1.6,gm.uGlint.value=-2.2+4.4*z((n+1.2)%5.7,0,.75),gm.uHot.value=t>=.1?-1:+(this.warm>.5||t>.066||t<.03&&Math.max(Em(n),u.knock)>.55);let b=1-ua(z(t,.1,Ed));for(let e in this.s)this.s[e].u.uPar.value.set(c.x*this.s[e].opt.par*b,c.y*this.s[e].opt.par*.6*b);let x=this.s,S=Math.sin(n*1.5),C=(1-u.man)*760,w=u.man>0;for(let e of[`body`,`hand`,`keyboard`,`keyboard-front`,`key`,`shards-front`])w?(e===`body`||e===`hand`||e===`shards-front`)&&(x[e].mesh.visible=!0):x[e].mesh.visible=!1;x.body.u.uLs.value.set(1,1+.0035*S),x.body.u.uOff.value.set(0,C+Math.max(0,h)*.35);let T=t<.069?ua(z(t,.052,.066)):1-z(t,.069,wm);x.hand.u.uOff.value.set(T*4,h+C*1.12),x.hand.u.uLr.value=t<.052?.006*S:-.035*T,x.key.u.uOff.value.set(0,Sn.uCapY.value+W(h+6,0,4)*+(t<.05)+C*.7);for(let e of[`keyboard`,`keyboard-front`])x[e].u.uOff.value.set(0,C*.7);let E=t<.075?0:(.3+.75*(1-(1-z(t,Sd+.001,Sd+.009))**3))*(1-ua(z(t,.09,.112))),D=t<.03?.2*ua(z(Math.max(Em(n),u.knock),.5,.95)):0,O=Math.max(E,D);x.impact.mesh.visible=O>.001,x.impact.u.uLs.value.set(O,O);let k=1-(1-z(t,Sd,.12))**3;x[`shards-front`].u.uLs.value.setScalar(.9+.75*k),x[`shards-front`].u.uOff.value.set(-20*k,30*(1-k)+Math.sin(n*.8)*5+C*1.6-60*k),x[`shards-front`].u.uLr.value=.02*Math.sin(n*.6)-.08*k;let A=this.bits.u;A.uTime.value=n,A.uPtr.value.copy(c).multiplyScalar(b),A.uFly.value=k,A.uIn.value=u.bits,this.bits.m.visible=u.bits>.05}sentence(e,t){let n=W(t-this.was,0,.1),r=this.first;this.was=t,(e<.012||e>.1)&&(this.warm+=(+!!this.hot-this.warm)*(n?1-Math.exp(-n*14):1)),r.alone=e>.02||this.hot?0:t-this.hand.at>9e3?r.alone+n:W(t-this.hand.at,0,9e3);let i=t-this.hand.at>4,a=r.gone,o=a===null?this.hot||e>.03?[1,1]:i?t%7>4.2?[.95,.95]:[.25,.1]:[W((this.hand.x+.45)*1.3,-1,1),W((this.hand.y+.55)*1.3,-1,1)]:[a,.9],s=n?1-Math.exp(-n*12):1;this.look.x+=(o[0]-this.look.x)*s,this.look.y+=(o[1]-this.look.y)*s,r.update(e,t,this.look,this.warm,n=>e<.03?Math.max(Em(t-n),this.intro.knock):0,gm.uKick.value)}placePresent(e,t,n,r,i,a){let o=this.present.u;this.present.mesh.visible=a,a&&(o.uView={value:new N(e,t)},o.uF={value:new N(...this.palm)},o.uFs={value:new N(r,i)},o.uS={value:n},o.uZ={value:1},o.uRot={value:0},o.uKick={value:new N})}get cap(){return gm.uPlay}get picks(){return gm.uPick.value}xray(e){gm.uXray.value=+!!e,this.first.ghost(e)}},th=e=>document.querySelector(e),nh=0,rh=0;function ih(e,t){if(e/t<.9){let n=Math.round(rh?W(t-rh-78,Math.min(t*.46,Math.max(76,t-rh-62)),t*.64):t*.56),r=Math.min(.27,t*.31/1024);return{tall:!0,a:[0,n+26],b:[e,n-14],s:r,top:n,palmX:e-1330*r,palmY:n+30-789*r,off:[0,t*.62],x:22,y:n+46,w:e-44}}let n=Math.min(t*.575/1024,e*.53/1330,nh?(t-nh-18)/1008:1),r=e*.452,i=.085*t;return{tall:!1,a:[r+i*1.12,0],b:[r-i*.88,t],s:n,top:0,palmX:r-6*n,palmY:t+8-789*n,off:[e*.66,0],x:r+i*1.12+e*.045,y:t*.15,w:e*.41}}var ah=0;function oh(e,t){if(e/t<.9){let n=Math.round(ah?W(t-ah-74,Math.min(t*.4,Math.max(76,t-ah-58)),t*.66):t*.55);return{tall:!0,q:[[-300,n+24],[e+300,n-22],[e+300,t+300],[-300,t+300]],x:22,y:n+42,w:e-44}}return{tall:!1,q:[[-300,-300],[e*.462,-300],[e*.372,t+300],[-300,t+300]],x:Math.max(30,e*.05),y:Math.max(26,(t-(ah||t*.7))*.46),w:e*.325}}var sh=[.948,.978],ch=e=>1-(1-z(e,...sh))**3,lh=class{root;para;words=[];parts=[];constructor(e){this.root=th(e),this.para=this.root.querySelector(`p`);let t=!0;for(let e of this.para.childNodes){let n=e instanceof HTMLElement?e.lang:``;for(let r of e.textContent.match(/\s+|\S+/g)??[]){if(/^\s/.test(r)){t=!0;continue}t&&this.words.push([]),t=!1;let e=this.words[this.words.length-1];if(n){let t=document.createElement(`span`);t.lang=n,t.textContent=r,e.push(t)}else e.push(r)}}}lines(){let e=this.para;e.replaceChildren(...this.words.flatMap((e,t)=>{let n=document.createElement(`span`);return n.append(...e),e.length>1&&(n.style.whiteSpace=`nowrap`),t?[` `,n]:[n]}));let t=[],n=NaN;for(let r of e.children)(Math.abs(r.offsetTop-n)>2||!t.length)&&(t.push([]),n=r.offsetTop),t[t.length-1].push(r);return this.parts=t.map(e=>{let t=document.createElement(`span`);t.className=`ln`;for(let n of e)t.append(...n.childNodes,` `);return t.normalize(),t}),e.replaceChildren(...this.parts),this.parts.push(...this.root.querySelectorAll(`.vesper, .acts a, .qr`)),this.root.getBoundingClientRect()}show(e,t,n,r=0){let i=e>t-.001&&e<n+r*this.parts.length;!i&&this.root.contains(document.activeElement)&&th(`#plain`).focus({preventScroll:!0}),this.root.style.visibility=i?`visible`:`hidden`,this.root.classList.contains(`reader`)&&(this.root.classList.toggle(`reading`,i),!i&&this.root.scrollTop&&(this.root.scrollTop=0)),this.parts.forEach((a,o)=>{let s=z(e,t+o*.0018,t+.004+o*.0018);a.style.visibility=i&&s>0&&e<n+r*(o+1)?`visible`:`hidden`,a.style.transform=`translateX(${((1-s)**3*22).toFixed(1)}px)`})}},uh=class{i;root;parts;box=null;held=``;captions;onWall=!1;constructor(e){this.i=e,this.root=th(oe[e].sel),this.parts=[...this.root.querySelectorAll(`p,a`)],this.captions=this.parts.filter(e=>e.dataset.wall).map(e=>({el:e,full:e.textContent,short:e.dataset.wall}));let t=this.root.style;t.width=oe[e].w+`px`,t.height=oe[e].h+`px`}show(e,t){let{from:n,w:r,h:i,...a}=oe[this.i],o=t===`slab`?a.slabTo??a.to:a.to,s=!!t&&e>n&&e<o;if(!s&&this.root.contains(document.activeElement)&&th(`#plain`).focus({preventScroll:!0}),this.root.style.visibility=s?`visible`:`hidden`,this.parts.forEach((t,r)=>{let i=z(e,n+r*.0013,n+.003+r*.0013);t.style.visibility=s&&i>0?`visible`:`hidden`,t.style.translate=`${((1-i)**3*22).toFixed(1)}px`}),this.root.classList.toggle(`down`,s&&t!==`slab`&&!!a.down?.(e)),!s){this.box=null;return}let c=t!==`slab`&&e<O.m.hush[0];if(this.captions.length&&this.onWall!==c){this.onWall=c;for(let{el:e,full:t,short:n}of this.captions)e.textContent=c?n:t}let l=t===`slab`?``:tp(ep(t).multiply(ep([[0,0],[r,0],[r,i],[0,i]]).invert()));if(l!==this.held){this.root.style.transform=this.held=l;let e=t!==`slab`&&t.some(([e,t])=>e<0||t<0||e>innerWidth||t>innerHeight)&&this.parts.some(e=>{if(e.tagName!==`A`)return!1;let t=e.getBoundingClientRect();return t.left<0||t.top<0||t.right>innerWidth||t.bottom>innerHeight});e&&this.root.contains(document.activeElement)&&th(`#plain`).focus({preventScroll:!0}),this.root.inert!==e&&(this.root.inert=e)}if(t===`slab`)this.box=this.root.getBoundingClientRect();else{let e=t.map(e=>e[0]),n=t.map(e=>e[1]);this.box=new DOMRect(Math.min(...e),Math.min(...n),Math.max(...e)-Math.min(...e),Math.max(...n)-Math.min(...n))}}},dh=class{menuLeft=1;boards=oe.map((e,t)=>new uh(t));board(e,t,n){this.boards[e].show(t,n)}rode=``;ride(e){if(e===this.rode)return;this.rode=e;let t=this.pages[1].root,n=t.offsetLeft,r=t.offsetTop;e&&t.contains(document.activeElement)&&th(`#plain`).focus({preventScroll:!0}),t.inert=!!e,t.style.transform=e?`translate(${-n}px,${-r}px) ${e} translate(${n}px,${r}px)`:``}words(e){return[...e?[e]:[],...this.boxes.filter(e=>e.el.style.visibility!==`hidden`).map(e=>e.box),...this.boards.flatMap(e=>e.box?[e.box]:[])]}row(){let e=th(`nav`);if(e.classList.remove(`packed`),e.style.width=``,!this.tall&&document.documentElement.lang===`tr`&&(e.classList.add(`measuring`),e.style.width=e.getBoundingClientRect().width+`px`,e.classList.replace(`measuring`,`packed`)),this.menuLeft=e.getBoundingClientRect().left,this.boxes[0]){let t=document.createRange();t.selectNodeContents(e),this.boxes[0].box=t.getBoundingClientRect()}}boxes=[];pages=[new lh(`#gama`),new lh(`#pop`)];lede=th(`.lede`);start=th(`#start`);tall=!1;resize(e,t){this.ride(``),nh=rh=ah=0;for(let{root:e}of this.pages)e.classList.remove(`reader`,`reading`,`no-code`);let n=document.documentElement.style,r=(e,t)=>n.setProperty(e,t+`px`),i=()=>{let n=ih(e,t),i=oh(e,t);return r(`--gx`,n.x),r(`--gy`,n.y),r(`--gw`,n.w),r(`--px`,i.x),r(`--py`,i.y),r(`--pw`,i.w),n};this.tall=i().tall,document.documentElement.classList.toggle(`tall`,this.tall);let[a,o]=this.pages,s=()=>{let e=a.lines();nh=a.root.classList.contains(`reader`)?0:e.bottom,rh=e.height,ah=o.lines().height,i()};s(),oh(e,t).y+ah>t-12&&(o.root.classList.add(`no-code`),s());let c=ih(e,t),l=oh(e,t),[,u,d]=l.q;(!l.tall&&[...o.root.querySelectorAll(`a`)].some(e=>{let t=l.y+e.offsetTop+e.offsetHeight,n=u[0]+(d[0]-u[0])*(t-u[1])/(d[1]-u[1]);return l.x+e.offsetWidth+8>n})||l.y+ah>t-12)&&o.root.classList.add(`reader`),(c.y+rh>t-12||!c.tall&&c.y<70)&&a.root.classList.add(`reader`),(a.root.classList.contains(`reader`)||o.root.classList.contains(`reader`))&&s();let f=eh.fit(e,t),p=Sp(e,t,f),m=1/.8594,h=(e,t,n)=>{r(`--l`+e,n*m),r(`--y`+e,t-n*.5)};r(`--lx`,p.x),r(`--nx`,p.name.x),r(`--l0`,p.name.cap*m),r(`--y0`,p.name.y-p.name.cap*.5),r(`--lj`,p.name.job),r(`--yj`,p.name.job*1.45+p.name.cap*.14),h(1,p.line.y,p.line.cap),h(2,p.base,p.cap),h(3,p.last.y,p.last.cap);let g=this.start.style,_=Math.max(64,190*f.s),v=Math.max(56,92*f.s);g.width=_+`px`,g.height=v+`px`,g.transform=`translate(${f.x+729*f.s-_/2}px,${f.y+890*f.s-v/2}px)`,this.row(),this.boxes=[th(`nav`),...this.pages.map(e=>e.root)].map(e=>{let t=document.createRange();return t.selectNodeContents(e),{el:e,box:t.getBoundingClientRect()}})}update(e){this.lede.style.visibility=e<bp[1]?`visible`:`hidden`,e>=.05&&document.activeElement===this.start&&th(`#plain`).focus({preventScroll:!0}),this.start.style.display=e<.05?``:`none`,this.pages[0].show(e,sh[1]-.006,B.print,9e-4),this.pages[1].show(e,B.text,B.fold[1])}},fh={chunks:{a:{at:15.46519,first:9,last:16},b:{at:30.42096,first:17,last:36},race:{at:132.96027,first:72,last:88},last:{at:179.49915,first:97,last:106},out:{at:205.55115,first:111,last:118},sung:{at:52.65,end:57.25},head:{at:187.2,end:198.2},road:{at:29.71724,end:37.56724},undo:{at:199.55,end:201.5},dare:{at:204.5,end:206.55},"c-keys":{at:45.35621,first:25,last:32},"c-clock":{at:149.71673,first:81,last:87},"c-gallop":{at:149.71673,first:81,last:87},"c-hold":{at:179.49915,first:97,last:104},"c-answer":{at:205.55115,first:111,last:115},"c-answer2":{at:21.07854,first:12,last:15}},beats:[[.0501,4],[.5421,1],[1.0281,2],[1.5081,3],[1.9817,4],[2.4493,1],[2.9172,2],[3.3846,3],[3.8523,4],[4.3201,1],[4.7881,2],[5.256,3],[5.7242,4],[6.1921,1],[6.66,2],[7.1282,3],[7.5962,4],[8.0642,1],[8.5321,2],[8.9999,3],[9.4675,4],[9.9345,1],[10.4026,2],[10.8695,3],[11.3363,4],[11.8035,1],[12.27,2],[12.7372,3],[13.2048,4],[13.6725,1],[14.1407,2],[14.6084,3],[15.0767,4],[15.5452,1],[16.0129,2],[16.4809,3],[16.9488,4],[17.4166,1],[17.8843,2],[18.3524,3],[18.8202,4],[19.2881,1],[19.7551,2],[20.2229,3],[20.6907,4],[21.1585,1],[21.6263,2],[22.0938,3],[22.5612,4],[23.0287,1],[23.4959,2],[23.9633,3],[24.4308,4],[24.898,1],[25.3654,2],[25.8322,3],[26.2992,4],[26.7662,1],[27.2332,2],[27.6999,3],[28.1665,4],[28.6337,1],[29.1006,2],[29.5673,3],[30.0342,4],[30.5009,1],[30.9677,2],[31.4344,3],[31.9011,4],[32.3677,1],[32.8347,2],[33.3009,3],[33.7678,4],[34.2341,1],[34.7008,2],[35.167,3],[35.6336,4],[36.1,1],[36.5669,2],[37.0337,3],[37.5005,4],[37.9671,1],[38.4334,2],[38.9001,3],[39.367,4],[39.8339,1],[40.3013,2],[40.7683,3],[41.2353,4],[41.7017,1],[42.1685,2],[42.6357,3],[43.1023,4],[43.5689,1],[44.0359,2],[44.5024,3],[44.9696,4],[45.4362,1],[45.9029,2],[46.3702,3],[46.8366,4],[47.3034,1],[47.7699,2],[48.2365,3],[48.7034,4],[49.17,1],[49.6364,2],[50.1026,3],[50.5688,4],[51.0347,1],[51.5,2],[51.9662,3],[52.4321,4],[52.8982,1],[53.3641,2],[53.8306,3],[54.2964,4],[54.7632,1],[55.2293,2],[55.6957,3],[56.1625,4],[56.6287,1],[57.095,2],[57.5618,3],[58.0281,4],[58.4945,1],[58.961,2],[59.4273,3],[59.8933,4],[60.3603,1],[60.826,2],[61.2922,3],[61.7586,4],[62.2241,1],[62.6896,2],[63.1559,3],[63.622,4],[64.088,1],[64.5539,2],[65.02,3],[65.4858,4],[65.9517,1],[66.4181,2],[66.8847,3],[67.3509,4],[67.8174,1],[68.2836,2],[68.7502,3],[69.216,4],[69.6827,1],[70.1485,2],[70.615,3],[71.0807,4],[71.547,1],[72.0129,2],[72.479,3],[72.9455,4],[73.4115,1],[73.8781,2],[74.3444,3],[74.8104,4],[75.2771,1],[75.7433,2],[76.209,3],[76.6754,4],[77.1414,1],[77.6075,2],[78.0734,3],[78.5395,4],[79.0054,1],[79.4717,2],[79.9374,3],[80.4036,4],[80.8696,1],[81.336,2],[81.8015,3],[82.2677,4],[82.7337,1],[83.1999,2],[83.6657,3],[84.1317,4],[84.5977,1],[85.0641,2],[85.5298,3],[85.9957,4],[86.4618,1],[86.9278,2],[87.3937,3],[87.8598,4],[88.3259,1],[88.7918,2],[89.258,3],[89.724,4],[90.1902,1],[90.6559,2],[91.1224,3],[91.5884,4],[92.0541,1],[92.5205,2],[92.9866,3],[93.4526,4],[93.9187,1],[94.3843,2],[94.8508,3],[95.3164,4],[95.7829,1],[96.2489,2],[96.7149,3],[97.1812,4],[97.647,1],[98.1126,2],[98.579,3],[99.0452,4],[99.5108,1],[99.9767,2],[100.4425,3],[100.9083,4],[101.374,1],[101.8397,2],[102.3054,3],[102.771,4],[103.2368,1],[103.7023,2],[104.1684,3],[104.6339,4],[105.0996,1],[105.565,2],[106.0311,3],[106.4969,4],[106.9629,1],[107.429,2],[107.8944,3],[108.3602,4],[108.8261,1],[109.2922,2],[109.758,3],[110.2238,4],[110.689,1],[111.155,2],[111.6204,3],[112.0862,4],[112.5518,1],[113.0173,2],[113.483,3],[113.9487,4],[114.4142,1],[114.8794,2],[115.3452,3],[115.8104,4],[116.2763,1],[116.7412,2],[117.2064,3],[117.6712,4],[118.137,1],[118.6027,2],[119.0687,3],[119.5344,4],[120.0011,1],[120.4674,2],[120.9329,3],[121.3991,4],[121.8645,1],[122.3305,2],[122.796,3],[123.2613,4],[123.7265,1],[124.1921,2],[124.6572,3],[125.123,4],[125.5888,1],[126.0545,2],[126.5205,3],[126.9868,4],[127.4529,1],[127.9188,2],[128.3846,3],[128.8504,4],[129.316,1],[129.7819,2],[130.2472,3],[130.7129,4],[131.1784,1],[131.644,2],[132.1095,3],[132.575,4],[133.0403,1],[133.5058,2],[133.9712,3],[134.4365,4],[134.9019,1],[135.3673,2],[135.8326,3],[136.298,4],[136.7634,1],[137.2286,2],[137.6939,3],[138.1599,4],[138.625,1],[139.0904,2],[139.5558,3],[140.0213,4],[140.4867,1],[140.952,2],[141.4175,3],[141.8826,4],[142.3483,1],[142.8137,2],[143.2791,3],[143.7446,4],[144.21,1],[144.6754,2],[145.1411,3],[145.6064,4],[146.072,1],[146.5375,2],[147.0034,3],[147.4686,4],[147.9346,1],[148.4004,2],[148.866,3],[149.3311,4],[149.7967,1],[150.262,2],[150.7274,3],[151.1923,4],[151.6578,1],[152.1231,2],[152.5883,3],[153.0538,4],[153.5187,1],[153.9839,2],[154.4492,3],[154.9144,4],[155.3799,1],[155.8449,2],[156.3104,3],[156.7758,4],[157.2411,1],[157.7065,2],[158.1718,3],[158.6372,4],[159.1025,1],[159.5679,2],[160.0332,3],[160.4982,4],[160.9639,1],[161.4292,2],[161.8946,3],[162.3599,4],[162.8256,1],[163.2916,2],[163.758,3],[164.2245,4],[164.6921,1],[165.1591,2],[165.6266,3],[166.0938,4],[166.561,1],[167.0268,2],[167.493,3],[167.9587,4],[168.4241,1],[168.8893,2],[169.354,3],[169.8184,4],[170.2825,1],[170.7462,2],[171.2092,3],[171.6728,4],[172.135,1],[172.5976,2],[173.0609,3],[173.5248,4],[173.9892,1],[174.4544,2],[174.9203,3],[175.3862,4],[175.8522,1],[176.3187,2],[176.7846,3],[177.2502,4],[177.7165,1],[178.1821,2],[178.648,3],[179.1128,4],[179.5791,1],[180.0443,2],[180.5096,3],[180.9745,4],[181.4401,1],[181.9058,2],[182.3706,3],[182.8356,4],[183.3006,1],[183.7662,2],[184.2316,3],[184.6965,4],[185.1621,1],[185.6276,2],[186.0928,3],[186.5582,4],[187.0234,1],[187.4891,2],[187.9542,3],[188.4193,4],[188.8849,1],[189.3496,2],[189.8148,3],[190.2798,4],[190.7445,1],[191.2092,2],[191.6738,3],[192.1385,4],[192.6033,1],[193.0685,2],[193.534,3],[193.9989,4],[194.4647,1],[194.93,2],[195.3958,3],[195.8611,4],[196.3265,1],[196.7914,2],[197.2574,3],[197.7223,4],[198.1876,1],[198.6528,2],[199.118,3],[199.5832,4],[200.0485,1],[200.514,2],[200.979,3],[201.4441,4],[201.9098,1],[202.3747,2],[202.84,3],[203.3052,4],[203.7702,1],[204.236,2],[204.7009,3],[205.1665,4],[205.6311,1],[206.0964,2],[206.5619,3],[207.0272,4],[207.4923,1],[207.9572,2],[208.4223,3],[208.887,4],[209.3519,1],[209.8161,2],[210.2814,3],[210.7459,4],[211.2111,1],[211.6759,2],[212.1413,3],[212.6066,4],[213.0718,1],[213.537,2],[214.0025,3],[214.4679,4],[214.9333,1],[215.3985,2],[215.8644,3],[216.3294,4],[216.7947,1],[217.2601,2],[217.7256,3],[218.1907,4],[218.6562,1],[219.1217,2],[219.5869,3]],bars:[.5421,2.4493,4.3201,6.1921,8.0642,9.9345,11.8035,13.6725,15.5452,17.4166,19.2881,21.1585,23.0287,24.898,26.7662,28.6337,30.5009,32.3677,34.2341,36.1,37.9671,39.8339,41.7017,43.5689,45.4362,47.3034,49.17,51.0347,52.8982,54.7632,56.6287,58.4945,60.3603,62.2241,64.088,65.9517,67.8174,69.6827,71.547,73.4115,75.2771,77.1414,79.0054,80.8696,82.7337,84.5977,86.4618,88.3259,90.1902,92.0541,93.9187,95.7829,97.647,99.5108,101.374,103.2368,105.0996,106.9629,108.8261,110.689,112.5518,114.4142,116.2763,118.137,120.0011,121.8645,123.7265,125.5888,127.4529,129.316,131.1784,133.0403,134.9019,136.7634,138.625,140.4867,142.3483,144.21,146.072,147.9346,149.7967,151.6578,153.5187,155.3799,157.2411,159.1025,160.9639,162.8256,164.6921,166.561,168.4241,170.2825,172.135,173.9892,175.8522,177.7165,179.5791,181.4401,183.3006,185.1621,187.0234,188.8849,190.7445,192.6033,194.4647,196.3265,198.1876,200.0485,201.9098,203.7702,205.6311,207.4923,209.3519,211.2111,213.0718,214.9333,216.7947,218.6562]},ph=[`bass`,`drums`,`band`,`colour`],mh={groove:[[9,15],[17,24],[81,87],[111,115],[29,36],[72,79]],pocket:[[81,87],[17,24],[29,34],[9,15],[72,79],[111,115]],chorus:[[29,36],[111,115],[12,15],[85,88],[17,24],[72,79]],build:[[17,28],[29,36],[9,15],[81,87],[72,79]],race:[[72,79],[111,115],[85,88],[12,15]],rails:[[9,15],[72,79],[111,115],[85,88]],keys:[[25,32],[17,24],[81,87],[72,79]],answer:[[111,115],[12,15],[81,87],[17,24]],clock:[[81,87],[17,24],[9,15],[72,79]],pull:[[111,115],[85,88],[72,79]],gallop:[[81,87],[17,24],[72,79],[9,15]],hold:[[97,104],[17,24],[81,87],[9,15]],verse:[[17,20],[72,79],[111,115],[85,88],[12,15]],last:[[101,106],[81,87],[17,24],[9,15],[72,79]]},J=-99,hh=yf.find(e=>e.p0>=H.start&&e.how===`jump`),gh=hh?hh.p0+(hh.p1-hh.p0)*(hh.lead??0):O.fall[1],_h=O.dusk[0],vh=[{id:`key`,from:Sd,path:`groove`,mix:{bass:2.5,drums:J,band:J},now:!0},{id:`fall`,from:Ed+.006,path:`groove`,mix:{bass:1.5,drums:0,band:J}},{id:`city`,from:bd.build+.004,path:`groove`,mix:{bass:0,drums:-5,band:J,light:1}},{id:`name`,from:.3005,path:`chorus`,mix:{bass:0,drums:0,band:1},sing:`sung`,now:!0},{id:`role`,from:.497,path:`pocket`,mix:{bass:0,drums:-4,band:-7,light:.55}},{id:`tram`,from:bd.ride+.02,path:`pocket`,mix:{bass:0,drums:-2,band:-3,light:.35}},{id:`site`,from:bd.site,path:`build`,mix:{bass:0,drums:-5,band:J,light:1}},{id:`blocks`,from:V.land[0]-.004,path:`build`,mix:{bass:0,drums:-13,band:J,light:.85}},{id:`stuck`,from:V.fall,path:`build`,cut:!0,now:!0,mix:{bass:J,drums:J,band:J}},{id:`fixing`,from:V.return,path:`build`,mix:{bass:0,drums:-4,band:-12,light:.4}},{id:`title`,from:V.retry,path:`chorus`,mix:{bass:0,drums:0,band:0}},{id:`play`,from:V.play,path:`pull`,now:!0,mix:{bass:1.5,drums:1,band:2.5}},{id:`vesper`,from:V.glass+6e-4,path:`pull`,cut:!0,wall:!0,mix:{bass:-9,drums:-9,band:-5}},{id:`home`,from:V.back+4e-4,path:`chorus`,now:!0,mix:{bass:0,drums:0,band:1}},{id:`page`,from:sh[0]+.004,path:`keys`,colour:`keys`,mix:{bass:-5,drums:-11,band:J,light:.75,colour:0}},{id:`cover`,from:B.lay[1],path:`groove`,mix:{bass:-1,drums:J,band:J}},{id:`flat`,from:B.open[1],path:`groove`,mix:{bass:-.5,drums:-2,band:-14,light:.5}},{id:`colour`,from:B.stomp,path:`groove`,mix:{bass:0,drums:0,band:-2},now:!0},{id:`road`,from:B.land,path:`verse`,mix:{bass:1,drums:.5,band:2},sing:`road`},{id:`read`,from:B.rise[0]+.004,path:`answer`,colour:`answer`,mix:{bass:-5,drums:-11,band:-11,mute:.9,light:.75,colour:0}},{id:`drive`,from:B.fold[0],path:`race`,mix:{bass:0,drums:-1,band:0}},{id:`rails`,from:gh,path:`rails`,mix:{bass:5.5,drums:J,band:J}},{id:`hare`,from:H.strike,path:`rails`,mix:{bass:0,drums:0,band:2},now:!0},{id:`press`,from:H.open,path:`clock`,colour:`clock`,mix:{bass:-4,drums:-14,band:-14,light:1,mute:1,colour:2}},{id:`wild`,from:H.leave+8e-4,path:`rails`,mix:{bass:-1,drums:2,band:-2,light:1},wild:!0,now:!0},{id:`shod`,from:H.shoes,path:`rails`,mix:{bass:0,drums:1,band:-2},wild:!0},{id:`pull`,from:H.audit,path:`pull`,now:!0,stay:1,mix:{bass:1.5,drums:.5,band:2.5}},{id:`tools`,from:H.tools-.0012,path:`hold`,colour:`hold`,mix:{bass:-4,drums:-10,band:J,light:.9,colour:0}},{id:`dusk`,from:H.go+8e-4,path:`gallop`,colour:`gallop`,mix:{bass:1,drums:-1,band:-1,light:.3,colour:0}},{id:`last`,from:H.release-.004,path:`last`,mix:{bass:-2,drums:-2.5,band:0},sing:`head`},{id:`house`,from:ci.lit-.004,path:`last`,wall:!0,mix:{bass:0,drums:3,band:5}},{id:`street`,from:ci.leave+8e-4,path:`last`,mix:{bass:-2,drums:-2.5,band:0}},{id:`desk`,from:Cr.start+.012,path:`pocket`,mix:{bass:2,drums:1,band:1,light:0}},{id:`blink`,from:Cr.blink-.006,path:`pocket`,mix:{bass:J,drums:J,band:J},now:!0},{id:`again`,from:Cr.answer-.008,path:`groove`,mix:{bass:0,drums:J,band:J},grows:[[1,{bass:0,drums:-8,band:J,light:1}],[2,{bass:0,drums:-3,band:-8,light:.4}],[3,{bass:0,drums:0,band:1}]]},{id:`undo`,from:Cr.read+6e-4,path:`groove`,mix:{bass:J,drums:J,band:J},now:!0},{id:`line`,from:Cr.look,path:`groove`,mix:{bass:J,drums:J,band:J},now:!0}],yh=[{path:`answer`,colour:`answer`,mix:{bass:-5,drums:-11,band:-11,mute:.9,light:.75,colour:0}},{path:`hold`,colour:`hold`,mix:{bass:-4,drums:-10,band:J,light:.9,colour:0}},{path:`keys`,colour:`keys`,mix:{bass:-5,drums:-11,band:J,light:.75,colour:0}},{path:`clock`,colour:`clock`,mix:{bass:-4,drums:-13,band:-9,light:1,mute:1,colour:0}}];{let e=0;for(let t of op){if(!t.text||t.b<B.end||t.a>=Cr.start||t.b>_h&&t.a<gh||vh.some(e=>e.from>t.a-.03&&e.from<=t.b))continue;let n=vh.filter(e=>e.from<=t.a).pop();vh.push({id:`page`+e,from:t.a-.004,...yh[e++%yh.length]},{...n,id:n.id+`+`,sing:void 0,from:t.b+8e-4})}}var bh=vh.sort((e,t)=>e.from-t.from),xh={id:`rewind`,from:0,path:`race`,mix:{bass:-3,drums:-4,band:J,light:.3},now:!0},Sh={bass:0,drums:-1,band:4},Ch={bar:116,ring:1.9},wh=[[16,{band:-8,drums:-4,light:.7}],[32,{band:J,bass:-2,drums:-7,light:.9}],[47,{drums:J,bass:-4}],[60,{bass:J}]],Th=11,Eh=Object.fromEntries(Object.entries(fh.chunks).filter(([e,t])=>`first`in t&&!e.startsWith(`c-`))),eg=fh.chunks,tg=fh.chunks,ng=e=>fh.bars[e-1],rg=fh.beats,ig=e=>Object.keys(Eh).find(t=>e>=Eh[t].first&&e<=Eh[t].last),ag=e=>e<=-90?0:10**(e/20),og=[31.79,34.04,36.19,37.46,54.25,55.76,57.05,195.55,198.1],sg=e=>({twin:e<H.memory?3:0,bass:e<H.reins?3:0}),cg={twin:0,bass:0},lg=60/128.7/4,ug=.012,dg=ng(31)+.35-ng(29),fg=26.95,pg=[[`a-bass`,0],[`a-drums`,0],[`sung`,0],[`b-bass`,0],[`b-drums`,0],[`a-band`,0],[`b-band`,0],[`race-bass`,.27],[`race-drums`,.27],[`race-band`,.27],[`out-bass`,B.open[1]],[`out-drums`,B.open[1]],[`out-band`,B.open[1]],[`c-keys`,bd.site],[`road`,B.lay[1]],[`c-answer`,B.lay[1]],[`c-answer2`,B.lay[1]],[`c-clock`,O.fall[0]],[`last-bass`,O.fall[0]],[`last-drums`,O.fall[0]],[`last-band`,O.fall[0]],[`c-hold`,H.strike],[`c-gallop`,H.leave],[`head`,O.fall[0]],[`undo`,H.tools],[`dare`,H.tools]],mg=e=>Math.max(e.band,-30)+Math.max(e.drums,-30)+Math.max(e.bass,-30),hg=class{ctx;fetch;echo;lanes;sings;box;side;files=new Map;asked=new Set;busy=0;on={};shift=0;playing=!1;range=[9,15];step=0;place=null;walking=null;chunk=``;came=null;walkedIn=!1;obey=0;stood=0;grown=0;lineEnd=0;pickup=0;phrase=0;behind=0;owed=null;paid=0;breath=0;twin;p=0;since=0;tired=0;sung=new Set;mouth=null;closing=0;closed=!1;constructor(e,t,n,r){this.ctx=e,this.fetch=n,this.echo=r,this.box=[`highpass`,`lowpass`].map(t=>{let n=e.createBiquadFilter();return n.type=t,n.frequency.value=t===`highpass`?8:2e4,n.Q.value=.8,n});let i=e.createChannelSplitter(2),a=e.createChannelMerger(2);this.side=[0,1,2,3].map(t=>{let n=e.createGain();return n.gain.value=+(t===0||t===3),i.connect(n,t>>1),n.connect(a,0,t&1),n}),this.box[0].connect(this.box[1]),this.box[1].channelCount=2,this.box[1].channelCountMode=`explicit`,this.box[1].connect(i),a.connect(t);let o=()=>{let t=e.createGain(),n=e.createBiquadFilter(),r=e.createBiquadFilter(),i=e.createGain();for(let e of[n,r])e.type=`highpass`,e.frequency.value=8,e.Q.value=.6;return i.gain.value=0,t.connect(n).connect(r).connect(i).connect(this.box[0]),{in:t,hats:n,hats2:r,level:i}};this.lanes={drums:o(),bass:o(),band:o(),colour:o()},this.lanes.band.hats2.type=`lowpass`,this.lanes.band.hats2.frequency.value=2e4,this.sings=e.createGain(),this.sings.connect(t);{let{level:t}=this.lanes.band,n=e.createDelay(1),r=e.createGain(),i=[0,0].map(()=>e.createStereoPanner());n.delayTime.value=3*lg,r.gain.value=0,t.disconnect(),t.connect(i[0]).connect(this.box[0]),t.connect(r).connect(n).connect(i[1]).connect(this.box[0]),this.twin={late:r,pans:i}}}load(e){for(let[t,n]of pg){if(this.busy>=3)return;this.asked.has(t)||e<n||e>_h&&e<O.v.on&&!t.startsWith(`race`)||(this.asked.add(t),this.busy++,this.fetch(`/sound/theme/${t}.m4a`).then(e=>{this.files.set(t,e)},()=>{setTimeout(()=>this.asked.delete(t),4e3)}).finally(()=>{this.busy--}))}}has(e){return this.files.has(ig(e)+`-bass`)}now(){return this.ctx.currentTime+this.shift}get phraseLeft(){let e=this.now(),t=this.mouth&&this.playing?og.find(t=>t>e+.08):void 0;return t===void 0?0:t-e}hush(e,t,n){e.env.gain.cancelScheduledValues(t-n),e.env.gain.setValueAtTime(1,Math.max(this.ctx.currentTime,t-n)),e.env.gain.linearRampToValueAtTime(0,Math.max(this.ctx.currentTime+.005,t)),e.src.stop(Math.max(this.ctx.currentTime+.01,t+.02))}start(e,t,n,r){let i=e===`colour`?this.tint(n):this.chunk,a=i&&this.files.get(e===`colour`?i:i+`-`+e),o=i&&(e===`colour`?eg[i]:Eh[i]);if(!a||!o)return;let s=this.ctx.createBufferSource(),c=this.ctx.createGain();s.buffer=a,s.connect(c).connect(this.lanes[e].in);let l=n-o.at-(e===`bass`?this.behind*lg:0),u=t+Math.max(0,-l);c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(1,u+r),s.start(u,Math.max(0,l)),this.on[e]={src:s,env:c}}tint(e){let t=this.walking?.colour;return t&&Object.keys(eg).find(n=>n.startsWith(`c-`+t)&&e>eg[n].at&&e<ng(eg[n].last+1)-.2)}go(e,t,n=ng(e),r=.01){let i=ig(e)===this.chunk&&Math.abs(n-(t+this.shift))<1e-4;if(this.shift=n-t,!(i&&this.playing)){for(let e of ph){let n=this.on[e];n&&this.hush(n,t,ug),delete this.on[e]}this.chunk=ig(e),this.playing=!0,this.behind=(this.walking?.wild?sg(this.p):cg).bass;for(let e of ph)this.start(e,t-ug,n-ug,r)}}stop(e){for(let t of ph){let n=this.on[t];n&&this.hush(n,this.ctx.currentTime+e,e),delete this.on[t]}this.playing=!1,this.place=this.walking=null,this.lineEnd=this.phrase=this.pickup=0,this.shutUp(e)}shutUp(e=.12){this.mouth&&this.hush(this.mouth,this.ctx.currentTime+e,e),this.mouth=null}sing(e,t,n=this.shift){let r=this.files.get(e);if(!r)return;let i=this.ctx.createBufferSource(),a=this.ctx.createGain(),o=t+n;i.buffer=r,a.gain.value=e===`head`?.7:e===`road`?1.15:1,i.connect(a).connect(this.sings);let s=tg[e].at-o,c=Math.max(t-ug,t+s);i.start(c,Math.max(0,c+n-tg[e].at)),this.mouth={src:i,env:a},i.onended=()=>{this.mouth?.src===i&&(this.mouth=null)}}desk(e,t,n){for(let r of ph){let i=this.lanes[r].level.gain,a=e[r]??J;if(i.cancelScheduledValues(t),i.setTargetAtTime(ag(a),t,a<=-90?Math.max(n,.05):n),r===`drums`)for(let i of[this.lanes[r].hats,this.lanes[r].hats2])i.frequency.cancelScheduledValues(t),i.frequency.setTargetAtTime(8*187.5**(e.light??0),t,n);if(r===`band`)for(let[i,a,o]of[[this.lanes[r].hats,8,480],[this.lanes[r].hats2,2e4,1900]])i.frequency.cancelScheduledValues(t),i.frequency.setTargetAtTime(a*(o/a)**(e.mute??0),t,n)}}full(e){return this.grown&&e.grows?e.grows[this.grown-1][1]:e.mix}nextBeat(e){for(let[t]of rg)if(t>e)return t;return e}update(e,t,n,r,i){let a=this.ctx.currentTime,o=!this.back&&e>=_h&&e<gh;if(t>0&&!r)for(let t of bh)t.stay&&this.p<t.from&&e>=t.from&&(this.owed=t,this.paid=0,this.playing&&(this.breath=a+.17,this.desk({bass:J,drums:J,band:J},a,.012)));if(this.owed&&(t<0||r||e>H.go||this.paid&&a>this.paid)&&(this.owed=null),this.p=e,t<0)for(let t of bh)t.sing&&e<t.from-.004&&this.sung.delete(t.sing);if(this.load(e),this.closing&&a>this.closing&&(this.closing=0,this.playing&&this.stop(.01)),this.back&&(e<.074||t>0)&&(this.back=!1),e<.074)return this.playing&&this.stop(.25),this.closed=!1,!1;if(o){if(this.closing)return e>O.w.law[0]&&e<gh&&(this.stop(.18),this.closing=0),!!this.closing;if(!this.playing||this.closed)return this.playing&&this.stop(.1),!1;this.closed=!0;let[n,i]=rg.find(([e])=>e>this.now()+.03)??[0,1],o=n-this.shift-a,s=rg.findIndex(([e])=>e>=ng(Ch.bar)-.01);return r||t<0||e>O.w.on||!this.files.has(`out-drums`)?(this.stop(.12),!1):(this.shutUp(),this.go(Ch.bar,a+o,rg[s+i-1][0]),this.desk({bass:0,drums:0,band:1},a+o,.01),this.closing=a+o+ng(Ch.bar+1)-rg[s+i-1][0]+Ch.ring,!0)}this.closed=!1,this.closing&&=(this.stop(.05),0);let s=bh.length-1;for(;s>0&&e<bh[s].from;)s--;let c=this.back?xh:this.owed??bh[s];{let t=e<Cr.blink?ua(z(e,Cr.start+.004,Cr.room)):+(this.place?.id===`desk`);this.box[0].frequency.setTargetAtTime(8*53.75**t,a,.05),this.box[1].frequency.setTargetAtTime(this.place?.wall?430:2e4*.15**t,a,this.place?.wall?.16:.05);for(let[e,n]of this.side.entries())n.gain.setTargetAtTime(e===0||e===3?1-t/2:t/2,a,.05)}if(c!==this.came&&(this.came=c,this.pickup=0,this.walkedIn=t>0&&!r&&n<.3),!this.playing){if(i)return!1;let e=mh[c.path][0][0];if(!this.has(e))return!1;let n=(c.id===`key`||c.id===`rails`)&&t>0&&!r;return this.place=this.walking=c,this.range=mh[c.path][0],this.step=0,this.go(e,a+.02,ng(e),n?.004:.35),this.grown=c.grows?.length??0,this.desk(this.full(c),a,n?.001:.15),this.since=a,this.tired=0,this.phrase=c.id===`rails`?ng(e+4)-this.shift:0,!1}if(this.breath&&a<this.breath-.05)return!1;if(this.breath=0,this.mouth&&!c.sing&&c.id!==`role`&&!this.lineEnd){let e=og.find(e=>e>this.now()+.08);this.lineEnd=e===void 0||n>.3||r?a+.1:e-this.shift,this.lineEnd>a+8&&(this.lineEnd=a+.1),this.hush(this.mouth,this.lineEnd+.06,.06)}this.lineEnd&&a>this.lineEnd&&(this.mouth=null,this.lineEnd=0);let l=Math.max(this.lineEnd,n<.4?this.phrase:0)>a+.1;for(let e of ph)if(!this.on[e]&&(e===`colour`?this.files.has(this.tint(this.now()+.6)??``):this.files.has(this.chunk+`-`+e))){let t=this.nextBeat(this.now()+.03);this.start(e,t-this.shift-ug,t-ug,.01)}if(r||this.harness(a),c!==this.place){let e=mg(c.mix)<mg(this.place.mix)-6,n=(e&&!c.cut?this.half(this.now()+.01):c.wild?this.sixteenth(this.now()+.01):this.nextBeat(this.now()+.01))-this.shift;(n-a<.06&&!(e&&l)||r)&&(e&&this.place.mix.band>-90&&!r&&this.echo(this.lanes.band.level,a,n+.12),this.grown=c.grows&&(t<0||r)?c.grows.length:0,this.desk(this.full(c),n,e?.11:.03),this.place=c,this.since=a,this.tired=0,c===this.owed&&(this.paid=n+c.stay*1.865-.25))}else if(c.grows&&this.grown<c.grows.length&&this.now()>ng(1)&&a-this.since>c.grows[this.grown][0]*1.865-.5){let e=this.edge(this.now()+.01)-this.shift;e-a<.06&&this.desk(c.grows[this.grown++][1],e,.03)}else if(this.tired&&Math.abs(e-this.stood)>.0015){let t=this.nextBeat(this.now()+.01)-this.shift;t-a<.06&&(this.desk(this.full(c),t,.04),this.tired=0,this.since=a,this.stood=e)}else if(this.tired<wh.length&&a-this.since>(c.id===`last`?Th*(this.tired+1):wh[this.tired][0])){let t=this.edge(this.now()+.01)-this.shift;if(t-a<.06){let n=this.full(c),r={...n};for(let e=0;e<=this.tired;e++)for(let[t,i]of Object.entries(wh[e][1]))r[t]=t===`light`?Math.max(i,n.light??0):i===J?J:(n[t]??0)+i;r.band<=-90&&this.tired===1&&this.echo(this.lanes.band.level,a,t+.12),r.bass<=-90&&this.echo(this.lanes.bass.level,a,t+.12),this.desk(r,t,r.bass<=-90?.03:.35),this.tired++,this.stood=e}}if(this.obey&&c.id!==`name`&&(this.obey=0),this.obey&&this.obey-a<.06&&(this.echo(this.lanes.band.level,a,this.obey+.12),this.desk({bass:-1.5,drums:-6,band:-14,light:.5},this.obey,.05),this.obey=0,this.since=a),c!==this.walking&&!l){let e=mh[c.path][0][0],n=c.sing&&!this.sung.has(c.sing)&&this.walkedIn&&this.files.has(c.sing);if(this.walking?.path===c.path&&!n&&!c.colour)this.walking=c;else if(this.has(e)){let r=n&&!c.now?ng(e)-tg[c.sing].at:0;if(r>.1&&!this.pickup){let t=this.edge(this.now()+r+.04)-this.shift;return t-r-a<.07&&(this.pickup=t,this.sung.add(c.sing),this.sing(c.sing,t-r,ng(e)-t)),!1}let i=this.pickup||(c.now&&t>0?this.nextBeat(this.now()+.02):this.edge(this.now()+.02))-this.shift;i-a<.07&&(this.pickup=0,this.range=mh[c.path][0],this.step=0,this.walking=c,this.go(e,i),n&&(this.sung.add(c.sing),this.sing(c.sing,i),this.obey=c.sing===`sung`?i+dg:0))}}let u=ng(this.range[1]+1)-this.shift;if(u-a<.09){let e=mh[this.walking.path],t=(this.step+1)%e.length;for(let n=0;n<e.length&&!this.has(e[t][0]);n++)t=(t+1)%e.length;this.step=t,this.range=e[t],this.go(this.range[0],Math.max(u,a+ug+.004))}return!1}harness(e){let t=this.walking?.wild?sg(this.p):cg,{late:n,pans:r}=this.twin;n.gain.setTargetAtTime(t.twin?.75:0,e,.012),r[0].pan.setTargetAtTime(t.twin?-.7:0,e,.02),r[1].pan.setTargetAtTime(t.twin?.7:0,e,.02);let i=this.sixteenth(this.now()+.012),a=i-this.shift;a-e<.05&&this.on.bass&&this.behind!==t.bass&&(this.behind=t.bass,this.hush(this.on.bass,a,ug),this.start(`bass`,a-ug,i-ug,.006))}sixteenth(e){let t=rg.findIndex(([t])=>t>e),n=rg[t-1]?.[0]??0,r=(rg[t][0]-n)/4;return n+Math.ceil((e-n)/r)*r}said=0;say(e){let t=this.files.get(e);if(!t||this.sung.has(e))return 0;let n=Math.max(this.ctx.currentTime,this.said+.02);this.said=n+t.duration-.33,this.sung.add(e);let r=this.ctx.createBufferSource(),i=this.ctx.createGain();return i.gain.value=e===`dare`?1.15:1.8,r.buffer=t,r.connect(i).connect(this.sings),r.start(n),e===`dare`&&this.echo(i,n+.7,n+1.3),n}back=!1;rewind(){this.back=!0,this.sung.clear()}pass(e){let t=this.ctx.currentTime;if(e!==`tower`){this.desk(e===`book`?Sh:xh.mix,t,.05);return}let n=this.files.get(`sung`);if(!n)return;let r=this.ctx.createBufferSource(),i=this.ctx.createGain();r.buffer=n,i.gain.setValueAtTime(.78,t),i.gain.setValueAtTime(.78,t+1.33),i.gain.linearRampToValueAtTime(0,t+1.41),r.connect(i).connect(this.sings),r.start(t,.2,1.7)}slide(){let e=this.files.get(`a-bass`),t=this.ctx.currentTime;if(!e||!this.playing)return;let n=this.ctx.createBufferSource(),r=this.ctx.createGain();n.buffer=e,n.playbackRate.setValueAtTime(.5,t),n.playbackRate.exponentialRampToValueAtTime(1,t+.62),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(1.5,t+.05),r.gain.setValueAtTime(1.5,t+.6),r.gain.linearRampToValueAtTime(0,t+.78),n.connect(r).connect(this.sings),n.start(t,fg-Eh.a.at,1.2),n.stop(t+.8)}eighth(){if(!this.playing)return 0;let e=this.now()+.01,t=rg.findIndex(([t])=>t>e),n=(rg[t-1][0]+rg[t][0])/2;return(n>e?n:rg[t][0])-this.shift}half(e){return rg.find(([t,n])=>t>e&&n%2==1)?.[0]??e}edge(e){return fh.bars.find(t=>t>e)??e}silence(){this.playing&&this.stop(.02),this.closing=0}state(){return{playing:this.playing,place:this.place?.id,bar:this.playing?fh.bars.filter(e=>e<=this.now()).length:0,files:this.files.size,closing:this.closing>0}}},gg=Math.max(O.w.crack[0],...op.filter(e=>e.a<O.w.crack[0]&&e.b>O.w.crack[0]-.003).map(e=>e.b))+4e-4,_g=op.filter(e=>e.b<O.s.break).pop().b,vg=(()=>{let e=e=>(Et(e).x-h.x+pn(11.5,14,z(e,O.s.run[0],O.s.text[0]))-1128.6)/16.5,t=[];for(let n=O.s.run[0],r=Math.floor(e(n));n<O.s.rise[1]-.004;n+=1e-5)Math.floor(e(n))>r&&(r++,t.push(+n.toFixed(5)));return t})(),yg={cleave:[`cleave`,.42],parry:[`clink`,1.1],sweep:[`smash`,.43],stumble:[`scrape`,1],crash:[`fallen`,.29],stuck:[`stuck`,.62],wings:[`pipes`,.38],horn:[`horn`,.46],knee:[`knee`,.35],last:[`slash`,.34]},bg=(e,t)=>O.v.blows.find(t=>t.id===e)?.p??t,xg=[...O.v.blows.map(e=>{let[t,n]=yg[e.id]??(e=>e>.9?[`fallen`,.3]:e>.78?[`cleave`,.42]:e>.6?[`knee`,.4]:e>.42?[`shoe`,.8]:[`clink`,1])(e.weight);return{at:e.p,v:t,gain:n*(.25+.75*e.weight),over:!0,weight:e.weight>.5?e.weight:.6,again:.0028}}),{at:bg(`sweep`,0),v:`swing`,gain:.42,over:!0,upto:.42,from:bg(`parry`,0)+4e-4},{at:bg(`wings`,0),v:`groan`,gain:.4,rate:1.12,after:.08,wince:.25,over:!0,again:.0028},{at:bg(`knee`,0),v:`moan`,gain:.32,after:.095,wince:.5,over:!0,again:.0028},{at:bg(`knee`,0)+.0016,v:`slap`,gain:.22,rate:.55,pan:-.2,over:!0,again:.0028},{at:bg(`crash`,0),v:`hurt3`,gain:.85,over:!0,upto:1.12,from:bg(`stuck`,bg(`last`,0)+6e-4)+2e-4},...O.v.blows.some(e=>e.id===`stuck`)?[]:[{at:1.9724,v:`stuck`,gain:.6,pan:.35,over:!0,again:.0028}],{at:O.v.grip[1],v:`latch`,gain:.3,rate:1.25,pan:.3,over:!0,again:.0028},{at:O.v.tear[0]+4e-4,v:`peel`,gain:.6,over:!0,weight:.45,again:.004},{at:O.v.release,v:`slap`,gain:.16,rate:1.5,pan:.6,over:!0,again:.004}],Sg=(e,t,n,r=1)=>yf.filter(t=>Math.abs(t.p0-e)<1e-6).map(e=>({at:e.p1-(e.p1-e.p0)*(e.settle??0),v:t,gain:n,rate:r})),Cg=[...Sg(.332,`land`,.42,1.15),...Sg(.555,`roof`,.5),...Sg(B.spring,`slap`,.22,1.3)],wg=[[fd.erdemci,7],[fd.burak,5]].flatMap(([e,t])=>Array.from({length:t},(n,r)=>({at:e+r*fd.step+.0125,v:`type`,gain:[.3,.42,.26,.38,.46,.3,.4][r],rate:[1.05,.86,1.3,.95,1.16,.8,1.24][r],pan:(r/(t-1)-.5)*.7})));wg.push({at:fd.burak+4*fd.step+.0165,v:`giant`,gain:.34,rate:1.9});var Tg=[{at:Sd+.0015,v:`key`,gain:.62},{at:Sd+.002,v:`crack`,gain:.5},{at:bd.build+.001,v:`arrive`,gain:.5},{at:bd.build+.018,v:`ferry`,gain:.5,pan:.25},...wg,{at:bd.ride+.012,v:`bell`,gain:.3,pan:-.3,beat:!0},{at:D,v:`giant`,gain:.71},...[.1,.22,.33,.47,.6,.74].map((e,t)=>({at:bi(e),v:`tap`,gain:.15+t%2*.05,rate:[1.1,1.22,1.04,1.16,1,1.25][t],pan:-.2+.07*t})),{at:V.release,v:`latch`,gain:.4,rate:.9},...V.land.map((e,t)=>({at:e,v:`foot`,gain:.5+t%3*.06,rate:[1.35,1.6,1.45,1.75,1.3,1.55,1.9][t],pan:-.45+.15*t})),...V.blows.map((e,t)=>({at:e,v:`hammer`,gain:.42+.05*t,rate:[.94,1,1.12][t],pan:.2-.2*t,weight:.35})),{at:V.seated,v:`foot`,gain:.45,rate:.9,pan:.3},{at:V.miss,v:`foot`,gain:.55,rate:.7},{at:V.fall,v:`crack`,gain:.4,rate:1.35},{at:V.hand+8e-4,v:`servo`,gain:.95},{at:V.return+4e-4,v:`servo`,gain:.5,rate:.8},{at:pn(V.return,V.ready,.55),v:`foot`,gain:.5,rate:.95,pan:-.2},{at:V.ready,v:`foot`,gain:.6,rate:.85,pan:.05},{at:V.push,v:`shove`,gain:.85,weight:.35},{at:V.fixed,v:`giant`,gain:.5,rate:1.4,weight:.7},{at:V.safe,v:`foot`,gain:.85,rate:.7},{at:V.safe,v:`roof`,gain:.42,rate:1.25,weight:.75},{at:V.flag,v:`flag`,gain:1,weight:.8},{at:V.play,v:`giant`,gain:.46,rate:.95,weight:1},{at:V.play,v:`key`,gain:.4},{at:V.glass,v:`glass`,gain:.23,weight:.6},{at:V.inside,v:`street`,gain:.5},{at:V.editor,v:`shutter`,gain:.9,weight:.7},{at:sh[0],v:`rip`,gain:.5,pan:.2},{at:B.lay[1]-.001,v:`slap`,gain:.62,rate:.72},{at:B.open[0]+.001,v:`board`,gain:.6},{at:B.open[1]-.001,v:`slap`,gain:.3,rate:.95},{at:B.turn[0]+.002,v:`sheet`,gain:.55},{at:B.stomp,v:`stomp`,gain:.52},{at:B.rise[0]+.004,v:`rip`,gain:.4,rate:1.2,pan:-.25},{at:B.go+6e-4,v:`grip`,gain:.5,pan:.1},{at:B.go,v:`slide`,gain:1},{at:gg,v:`split`,gain:.36,over:!0},{at:O.w.break[0],v:`shell`,gain:.4,over:!0},{at:O.w.run[0],v:`tear`,gain:.5,over:!0},{at:O.m.press,v:`press`,gain:.4,over:!0,again:.0025},{at:O.m.burst,v:`arrive`,gain:.13,over:!0,again:.0025},{at:O.s.trace[0],v:`finger`,gain:.55,pan:.1,over:!0,again:.004},{at:pn(O.s.trace[0],O.s.trace[1],.52),v:`finger`,gain:.45,rate:.9,pan:.2,over:!0,again:.004},{at:O.s.door,v:`door`,gain:.5,pan:.15,weight:.4,over:!0,again:.003},{at:O.s.door+.0012,v:`drops`,gain:.4,over:!0,again:.003},...vg.map((e,t)=>({at:e,v:`step${t%6}`,gain:[1,1.05,.9,.9,1.15,.95][t%6],weight:[0,0,0,0,.62,.5][t%6],rate:[1,1.03,.98,1.02,.97,1.01][t%6],pan:(t%2?.16:-.16)+.04*t,over:!0,again:.0014})),{at:O.s.rise[1],v:`gather`,gain:.42,over:!0,upto:2.2,from:O.s.rise[0]},{at:O.s.break,v:`draw`,gain:.56,over:!0,upto:1.1,from:_g+5e-5},{at:O.s.break,v:`wave`,gain:.09,over:!0,again:.003},...xg,{at:H.strike,v:`key`,gain:.8,rate:.85},{at:H.memory,v:`seat`,gain:.65,pan:-.15},{at:H.shoes,v:`shoe`,gain:.62,pan:.2},{at:H.reins,v:`rein`,gain:.75,pan:-.1},{at:H.audit,v:`pin`,gain:.55,pan:.1},{at:pn(Cr.blink,Cr.answer,.42),v:`tap`,gain:.5},{at:pn(Cr.reach,Cr.finger,.55),v:`latch`,gain:.32},{at:Cr.read+8e-4,v:`undo`,gain:1},{at:Cr.look,v:`dare`,gain:1},...Cg].sort((e,t)=>e.at-t.at),Eg=[Ed-.004,bd.build+.006],e_=(e,t)=>{let n=bg(e,pn(O.v.drain[0],O.v.drain[1],t));return[n,n+6e-4]},t_={in:[O.s.law[0]-.003,O.s.law[1]],joints:O.s.door+6e-4,out:[O.s.door,O.s.run[0]]},n_=[V.fall+4e-4,V.return],r_=[V.glass,V.back+4e-4],i_=[{id:`wrong`,far:[O.sign[1]-.012,O.w.on],open:O.w.law,shut:[O.w.pour[0]+.001,O.w.pour[1]],parts:[{id:`sweet`,from:0},{id:`scream`,from:gg,once:!0},{id:`drop`,from:O.w.break[0],calms:2}],next:O.m.split},{id:`merge`,rings:!0,far:[O.w.go+.01,O.w.go+.017],open:[O.m.split,O.m.out[1]],shut:[O.m.off-.019,O.m.off-.007],parts:[{id:`main`,from:0},{id:`calm`,from:O.m.hush[0],back:.0015,again:142.4},{id:`rise`,from:O.m.press,once:!0,climb:{from:O.m.climb,to:O.m.burst,hit:160.335}},{id:`both`,from:O.m.burst,back:.0025,again:160.335}],next:O.s.law[1],waits:2},{id:`sabah`,far:[O.s.law[0],O.s.law[0]+4e-4],open:[O.s.law[0],O.s.law[0]+.0012],shut:[O.v.law[0]-.006,O.v.law[0]],rings:!0,draws:[_g+1e-4,O.s.break-5e-4],parts:[{id:`main`,from:0,again:144.66},{id:`run`,from:O.s.door,back:.001,again:163.32,late:.8},{id:`fall`,from:O.s.break,once:!0},{id:`morning`,from:O.s.morning,late:.55,soft:.22}],next:O.v.claw[0],waits:4.4,dry:!0,breath:.45},{id:`vorathul`,far:[O.v.law[0]+.004,O.v.law[0]+.009],open:O.v.law,shut:[bg(`last`,O.v.drain[1])+6e-4,O.fall[0]+.006],parts:[{id:`notes`,from:0,hush:O.v.head[1]-.0036},{id:`main`,from:O.v.out[0]}],next:gh-.002,waits:1.1,dry:!0,breath:.95,ends:bg(`knee`,1.9608)+6e-4,words:[80.5,81.3,83.4,84.66,85.16,85.74,86.24,87.02,88.52,88.88,89.94,90.74,91.44,92.46,93.56,94.02,94.5,94.9,95.58],loses:{band:e_(`wings`,.45),drums:e_(`horn`,.6),bass:e_(`knee`,.8)}}];function a_(e,t){if(t<=e.far[0]||t>=e.shut[1])return 0;let n=z(t,...e.shut);return ua(z(t,...e.far))+ua(z(t,...e.open))-2*ua(n)}var o_=[O.w.on,O.w.break[0]],s_=op.find(e=>e.a<O.w.crack[0]&&e.b>=O.w.crack[0]-.003),c_=s_.a,l_=s_.b,u_=1.25,d_=.24,f_=4,p_=.6,m_=class{hands;face={phase:`off`,t:0,kept:!1};done=!1;was=0;gone=0;constructor(e){this.hands=e}to(e){this.face={phase:e,t:0,kept:!1}}gate(e,t,n){return!n&&e<=l_&&(this.face.phase===`count`||t&&!this.done)?l_:null}get hush(){return this.face.phase===`count`||this.face.phase===`loaded`}step(e,t,n,r,i=!1,a=!1){let o=this.face,s=this.was;if(this.was=t,o.phase===`burst`){o.t+=e,o.t>d_&&this.to(r&&t>l_?`after`:`off`);return}if(!r){if(this.gone+=e,o.phase===`off`||n&&this.gone<p_)return;let t=o.phase===`count`&&this.hands.heading();this.to(`off`),t&&this.hands.go();return}if(this.gone=0,i)return;if(o.phase===`off`){if(t<c_||t>l_||t<s||a)return;this.done?s<c_&&(this.to(`brief`),this.hands.blow(1)):(this.to(`count`),this.hands.trim(),this.hands.blow(3));return}if(o.phase===`after`){o.t+=e,(o.t>f_||t<=l_)&&this.to(`off`);return}if(t<c_){this.to(`off`);return}if(t>l_+1e-6&&o.phase!==`brief`){this.to(`burst`);return}let c=Math.floor(o.t);if(o.t+=e,o.phase===`brief`)(o.t>u_||t>gg)&&this.to(`burst`);else if(o.phase===`count`){if(o.kept=this.hands.heading(),o.t>=3){let e=o.kept;this.done=!0,this.to(`loaded`),this.hands.blow(0),e&&this.hands.go()}else Math.floor(o.t)>c&&this.hands.blow(3-Math.floor(o.t))}}},h_=(e,t=.15)=>{let n=W(e/t)-1;return 1+2.7*n*n*n+1.7*n*n},g_=s.muteHelp,__=s.warning+` `+g_,v_=s.countdown+` `+g_,y_=class{calm;root=document.createElement(`div`);voice=document.createElement(`p`);black;red;num;figure;key;cracks;words;was=``;size=``;film=document.querySelector(`#film`);constructor(e,t){this.calm=t,this.root.id=`blast`,this.root.hidden=!0,this.root.innerHTML=`<svg class="cracks" aria-hidden="true"></svg>
<div class="tape black" aria-hidden="true"><b><span>${s.loud.replace(` `,`</span> <span>`)}</span></b></div><div class="tape red" aria-hidden="true"><b></b></div>
<div class="num" aria-hidden="true"><svg viewBox="-100 -100 200 200"><polygon class="under" points="-86,-52 -22,-92 34,-74 92,-60 74,8 96,58 22,80 -34,98 -62,60 -98,34 -78,-12"/><polygon class="plate" points="-76,-56 -14,-80 44,-70 80,-48 68,6 84,50 18,68 -30,86 -58,52 -86,30 -68,-14"/><path class="down" d="M-44 -50 0 -16 44 -50V-20L0 14-44-20ZM-44 2 0 36 44 2V32L0 66-44 32Z"/></svg><b></b></div>
<button type="button">${s.mute}<kbd>M</kbd></button>`,this.voice.className=`sr`,this.voice.setAttribute(`role`,`status`),this.voice.id=`blast-say`,document.querySelector(`#film`).after(this.root),document.body.append(this.voice);let n=e=>this.root.querySelector(e);this.cracks=n(`.cracks`),this.black=n(`.black`),this.red=n(`.red`),this.words=n(`.red b`),this.num=n(`.num`),this.figure=n(`.num b`),this.key=n(`button`),this.key.addEventListener(`click`,e)}crack(){let e=innerWidth,t=innerHeight;if(this.size===e+`x`+t)return;this.size=e+`x`+t;let n=this.num.offsetLeft+this.num.offsetWidth/2,r=this.num.offsetTop+this.num.offsetHeight/2,i=U(23),a=Math.hypot(e,t),o=(e,t,a)=>{let o=[],s=[],c=e,l=n,u=r;for(let n=0;n<=9;n++){let r=a*(1-n/9)*i.r(.55,1.25);o.push(`${(l-Math.sin(c)*r).toFixed(1)} ${(u+Math.cos(c)*r).toFixed(1)}`),s.unshift(`${(l+Math.sin(c)*r).toFixed(1)} ${(u-Math.cos(c)*r).toFixed(1)}`),c=e+i.r(-.62,.62),l+=t/9*Math.cos(c),u+=t/9*Math.sin(c)}return`<path d="M${o.join(`L`)}L${s.join(`L`)}Z"/>`};this.cracks.setAttribute(`viewBox`,`0 0 ${e} ${t}`),this.cracks.innerHTML=[.24,.5,.95].map((e,t)=>`<g>${Array.from({length:5+t},(n,r)=>o((r+i.r(.1,.9))/(5+t)*Math.PI*2,a*e*i.r(.75,1.1),a*(.006+.0035*t))).join(``)}</g>`).join(``)}draw({phase:e,t,kept:n},r=!0,i=!1){let a=e!==`off`&&r;if(this.root.hidden===a&&(this.root.hidden=!a),!a){this.was&&(this.was=``,this.film.style.transform=``),e===`off`&&(this.voice.textContent=``);return}let o=e===`count`?3-Math.floor(t):0,c=e===`burst`?this.was.replace(/ .*/,``)+` burst`:e,l=this.calm;c!==this.was&&(this.was=c,this.root.className=c,e===`count`&&!this.voice.textContent&&(this.voice.textContent=i?v_:__)),this.crack();let u=i?s.brace:e===`loaded`?s.scroll:n?s.coming:s.brace;if(e!==`burst`){this.words.textContent!==u&&(this.words.textContent=u);let e=o?String(o):``;this.figure.textContent!==e&&(this.figure.textContent=e,this.num.dataset.n=e)}let d=e===`count`?t%1:e===`loaded`?t:9,f=e===`count`||e===`brief`?t:9,p=e===`burst`&&!l?W(t/d_)**1.6:0,m=l?1:h_(f),h=l?1:h_(f-.16),g=l?1:h_(d,.12),_=l?0:Math.exp(-d*13)*(e===`count`?.7+.35*(3-o):.5),v=_*Math.sin(d*74);this.black.style.transform=`translate(${(m-1)*118-p*130}%,-50%) rotate(${-6-p*9}deg)`,this.red.style.transform=`translate(${(1-h)*118+p*130}%,-50%) rotate(${2.4+p*9}deg)`;let y=e===`loaded`&&!l?5*Math.sin(t*5.2):0;this.num.style.transform=`translateY(${y}%) rotate(${[0,7,-8,5][o]+v*3}deg) scale(${(e===`brief`||e===`after`?0:1)*(2.3-1.3*g)*(1+p*2.2)})`,this.num.style.opacity=String((l?1:W(d/.05))*(1-p)),this.key.style.transform=`translateY(${(1-h)*180}%)`,Array.from(this.cracks.children).forEach((n,r)=>{let i=e===`count`?t-r:9;n.style.opacity=e===`brief`||i<0?`0`:String(1-p),n.style.transform=`scale(${l?1:.6+.4*W(i/.09)})`});{let e=`${this.num.offsetLeft+this.num.offsetWidth/2}px ${this.num.offsetTop+this.num.offsetHeight/2}px`;if(this.cracks.style.transformOrigin!==e)for(let t of Array.from(this.cracks.children))t.style.transformOrigin=e}this.film.style.transform=_>.01?`translate(${(v*9).toFixed(1)}px,${(-v*6).toFixed(1)}px) scale(${(1+.022*_).toFixed(4)})`:``}};function b_(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function x_(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var S_={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},C_={duration:.5,overwrite:!1,delay:0},w_,T_,E_,e1=1e8,t1=1/e1,n1=Math.PI*2,r1=n1/4,i1=0,a1=Math.sqrt,o1=Math.cos,s1=Math.sin,c1=function(e){return typeof e==`string`},l1=function(e){return typeof e==`function`},u1=function(e){return typeof e==`number`},d1=function(e){return e===void 0},f1=function(e){return typeof e==`object`},p1=function(e){return e!==!1},m1=function(){return typeof window<`u`},h1=function(e){return l1(e)||c1(e)},g1=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},_1=Array.isArray,v1=/random\([^)]+\)/g,y1=/,\s*/g,b1=/(?:-?\.?\d|\.)+/gi,x1=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,S1=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,C1=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,w1=/[+-]=-?[.\d]+/,T1=/[^,'"\[\]\s]+/gi,E1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,e0,t0,n0,r0,i0={},a0={},o0,s0=function(e){return(a0=fv(e,i0))&&i6},c0=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},l0=function(e,t){return!t&&console.warn(e)},u0=function(e,t){return e&&(i0[e]=t)&&a0&&(a0[e]=t)||i0},d0=function(){return 0},f0={suppressEvents:!0,isStart:!0,kill:!1},p0={suppressEvents:!0,kill:!1},m0={suppressEvents:!0},h0={},g0=[],_0={},v0,y0={},b0={},x0=30,S0=[],C0=``,w0=function(e){var t=e[0],n,r;if(f1(t)||l1(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=S0.length;r--&&!S0[r].targetTest(t););n=S0[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new m4(e[r],n)))||e.splice(r,1);return e},T0=function(e){return e._gsap||w0(Sy(e))[0]._gsap},E0=function(e,t,n){return(n=e[t])&&l1(n)?e[t]():d1(n)&&e.getAttribute&&e.getAttribute(t)||n},ev=function(e,t){return(e=e.split(`,`)).forEach(t)||e},tv=function(e){return Math.round(e*1e5)/1e5||0},nv=function(e){return Math.round(e*1e7)/1e7||0},rv=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},iv=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},av=function(){var e=g0.length,t=g0.slice(0),n,r;for(_0={},g0.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ov=function(e){return!!(e._initted||e._startAt||e.add)},sv=function(e,t,n,r){g0.length&&!T_&&av(),e.render(t,n,r||!!(T_&&t<0&&ov(e))),g0.length&&!T_&&av()},cv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(T1).length<2?t:c1(e)?e.trim():e},lv=function(e){return e},uv=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},dv=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},fv=function(e,t){for(var n in t)e[n]=t[n];return e},pv=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=f1(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},mv=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},hv=function(e){var t=e.parent||e0,n=e.keyframes?dv(_1(e.keyframes)):uv;if(p1(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},gv=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},_v=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},vv=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},yv=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},bv=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},xv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Sv=function(e,t,n,r){return e._startAt&&(T_?e._startAt.revert(p0):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Cv=function e(t){return!t||t._ts&&e(t.parent)},wv=function(e){return e._repeat?Tv(e._tTime,e=e.duration()+e._rDelay)*e:0},Tv=function(e,t){var n=Math.floor(e=nv(e/t));return e&&n===e?n-1:n},Ev=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ey=function(e){return e._end=nv(e._start+(e._tDur/Math.abs(e._ts||e._rts||t1)||0))},ty=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=nv(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ey(e),n._dirty||bv(n,e)),e},ny=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Ev(e.rawTime(),t),!t._dur||gy(0,t.totalDuration(),n)-t._tTime>t1)&&t.render(n,!0),bv(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-t1}},ry=function(e,t,n,r){return t.parent&&yv(t),t._start=nv((u1(n)?n:!n&&sy(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==e0?py(e,n,t):e._time)+t._delay),t._end=nv(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),_v(e,t,`_first`,`_last`,e._sort?`_start`:0),sy(t)||(e._recent=t),r||ny(e,t),e._ts<0&&ty(e,e._tTime),e},iy=function(e,t){return(i0.ScrollTrigger||c0(`scrollTrigger`,t))&&i0.ScrollTrigger.create(t,e)},ay=function(e,t,n,r,i){if(C4(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!T_&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&v0!==e4.frame)return g0.push(e),e._lazy=[i,r],1},oy=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},sy=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},cy=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&oy(e)&&(e._initted||!sy(e))||(e._ts<0||e._dp._ts<0)&&!sy(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=gy(0,e._tDur,t),l=Tv(s,o),e._yoyo&&l&1&&(a=1-a),l!==Tv(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||T_||r||e._zTime===t1||!t&&e._zTime){if(!e._initted&&ay(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?t1:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Sv(e,t,n,!0),e._onUpdate&&!n&&f2(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&f2(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&yv(e,1),!n&&!T_&&(f2(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},ly=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},uy=function(e,t,n,r){var i=e._repeat,a=nv(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:nv(a*(i+1)+e._rDelay*i):a,o>0&&!r&&ty(e,e._tTime=e._tDur*o),e.parent&&ey(e),n||bv(e.parent,e),e},dy=function(e){return e instanceof g4?bv(e):uy(e,e._dur)},fy={_start:0,endTime:d0,totalDuration:d0},py=function e(t,n,r){var i=t.labels,a=t._recent||fy,o=t.duration()>=e1?a.endTime(!1):t._dur,s,c,l;return c1(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(_1(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},my=function(e,t,n){var r=u1(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=p1(s.vars.inherit)&&s.parent;a.immediateRender=p1(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new r3(t[0],a,t[i+1])},hy=function(e,t){return e||e===0?t(e):t},gy=function(e,t,n){return n<e?e:n>t?t:n},_y=function(e,t){return!c1(e)||!(t=E1.exec(e))?``:t[1]},vy=function(e,t,n){return hy(n,function(n){return gy(e,t,n)})},yy=[].slice,by=function(e,t){return e&&f1(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&f1(e[0]))&&!e.nodeType&&e!==t0},xy=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return c1(e)&&!t||by(e,1)?(r=n).push.apply(r,Sy(e)):n.push(e)})||n},Sy=function(e,t,n){return E_&&!t&&E_.selector?E_.selector(e):c1(e)&&!n&&(n0||!t4())?yy.call((t||r0).querySelectorAll(e),0):_1(e)?xy(e,n):by(e)?yy.call(e,0):e?[e]:[]},Cy=function(e){return e=Sy(e)[0]||l0(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Sy(t,n.querySelectorAll?n:n===e?l0(`Invalid scope`)||r0.createElement(`div`):e)}},wy=function(e){return e.sort(function(){return .5-Math.random()})},Ty=function(e){if(l1(e))return e;var t=f1(e)?e:{each:e},n=l4(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return c1(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(!(S=t.grid===`auto`?0:(t.grid||[1,e1])[1])){for(b=-1e8;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===e1?0:s?f*u/S-.5:r/S|0,b=0,x=e1,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):a1(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&wy(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=_y(t.amount||t.each)||0,n=n&&f<0?c4(n):n}return f=(p[e]-p.min)/p.max||0,nv(p.b+(n?n(f):f)*p.v)+p.u}},Ey=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=nv(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(u1(n)?0:_y(n))}},e2=function(e,t){var n=_1(e),r,i;return!n&&f1(e)&&(r=n=e.radius||e1,e.values?(e=Sy(e.values),(i=!u1(e[0]))&&(r*=r)):e=Ey(e.increment)),hy(t,n?l1(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=e1,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||u1(t)?s:s+_y(t)}:Ey(e))},t2=function(e,t,n,r){return hy(_1(e)?!t:n===!0?!!(n=0):!r,function(){return _1(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},n2=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},r2=function(e,t){return function(n){return e(parseFloat(n))+(t||_y(n))}},i2=function(e,t,n){return l2(e,t,0,1,n)},a2=function(e,t,n){return hy(n,function(n){return e[~~t(n)]})},o2=function e(t,n,r){var i=n-t;return _1(t)?a2(t,e(0,t.length),n):hy(r,function(e){return(i+(e-t)%i)%i+t})},s2=function e(t,n,r){var i=n-t,a=i*2;return _1(t)?a2(t,e(0,t.length-1),n):hy(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},c2=function(e){return e.replace(v1,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(y1);return t2(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},l2=function(e,t,n,r,i){var a=t-e,o=r-n;return hy(i,function(t){return n+((t-e)/a*o||0)})},u2=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=c1(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(_1(t)&&!_1(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=fv(_1(t)?[]:{},t));if(!u){for(c in n)v4.call(s,t,c,`get`,n[c]);a=function(e){return f3(e,s)||(o?t.p:t)}}}return hy(r,a)},d2=function(e,t,n){var r=e.labels,i=e1,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},f2=function(e,t,n){var r=e.vars,i=r[t],a=E_,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&g0.length&&av(),o&&(E_=o),l=s?i.apply(c,s):i.call(c),E_=a,l},p2=function(e){return yv(e),e.scrollTrigger&&e.scrollTrigger.kill(!!T_),e.progress()<1&&f2(e,`onInterrupt`),e},m2,h2=[],g2=function(e){if(e){if(e=!e.name&&e.default||e,m1()||e.headless){var t=e.name,n=l1(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:d0,render:f3,add:v4,kill:m3,modifier:p3,rawVars:0},a={targetTest:0,get:0,getSetter:c3,aliases:{},register:0};if(t4(),e!==r){if(y0[t])return;uv(r,uv(mv(e,i),a)),fv(r.prototype,fv(i,mv(e,a))),y0[r.prop=t]=r,e.targetTest&&(S0.push(r),h0[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}u0(t,r),e.register&&e.register(i6,r,_3)}else h2.push(e)}},_2=255,v2={aqua:[0,_2,_2],lime:[0,_2,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,_2],navy:[0,0,128],white:[_2,_2,_2],olive:[128,128,0],yellow:[_2,_2,0],orange:[_2,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[_2,0,0],pink:[_2,192,203],cyan:[0,_2,_2],transparent:[_2,_2,_2,0]},y2=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*_2+.5|0},b2=function(e,t,n){var r=e?u1(e)?[e>>16,e>>8&_2,e&_2]:0:v2.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),v2[e])r=v2[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&_2,r&_2,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&_2,e&_2]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(b1),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=y2(s+1/3,i,a),r[1]=y2(s,i,a),r[2]=y2(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(x1),n&&r.length<4&&(r[3]=1),r}else r=e.match(b1)||v2.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/_2,a=r[1]/_2,o=r[2]/_2,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},x2=function(e){var t=[],n=[],r=-1;return e.split(C2).forEach(function(e){var i=e.match(S1)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},S2=function(e,t,n){var r=``,i=(e+r).match(C2),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=b2(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=x2(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(C2,`1`).split(S1),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(C2),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},C2=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in v2)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),w2=/hsl[a]?\(/,T2=function(e){var t=e.join(` `),n;if(C2.lastIndex=0,C2.test(t))return n=w2.test(t),e[1]=S2(e[1],n),e[0]=S2(e[0],n,x2(e[1])),!0},E2,e4=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){o0&&(!n0&&m1()&&(t0=n0=window,r0=t0.document||{},i0.gsap=i6,(t0.gsapVersions||(t0.gsapVersions=[])).push(i6.version),s0(a0||t0.GreenSockGlobals||!t0.gsap&&t0||{}),h2.forEach(g2)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},E2=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),E2=0,l=d0},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),t4(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),t4=function(){return!E2&&e4.wake()},n4={},r4=/^[\d.\-M][\d.\-,\s]/,i4=/["']/g,a4=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(i4,``).trim():+c,r=s.substr(o+1).trim();return t},o4=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},s4=function(e){var t=(e+``).split(`(`),n=n4[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[a4(t[1])]:o4(e).split(`,`).map(cv)):n4._CE&&r4.test(e)?n4._CE(``,e):n},c4=function(e){return function(t){return 1-e(1-t)}},l4=function(e,t){return e&&(l1(e)?e:n4[e]||s4(e))||t},u4=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return ev(e,function(e){for(var t in n4[e]=i0[e]=i,n4[a=e.toLowerCase()]=n,i)n4[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=n4[e+`.`+t]=i[t]}),i},d4=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},f4=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/n1*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*s1((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:d4(s);return a=n1/a,c.config=function(n,r){return e(t,n,r)},c},p4=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:d4(r);return i.config=function(n){return e(t,n)},i};ev(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;u4(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),n4.Linear.easeNone=n4.none=n4.Linear.easeIn,u4(`Elastic`,f4(`in`),f4(`out`),f4()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};u4(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),u4(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),u4(`Circ`,function(e){return-(a1(1-e*e)-1)}),u4(`Sine`,function(e){return e===1?1:-o1(e*r1)+1}),u4(`Back`,p4(`in`),p4(`out`),p4()),n4.SteppedEase=n4.steps=i0.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-t1;return function(e){return((r*gy(0,a,e)|0)+i)*n}}},C_.ease=n4[`quad.out`],ev(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return C0+=e+`,`+e+`Params,`});var m4=function(e,t){this.id=i1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:E0,this.set=t?t.getSetter:c3},h4=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,uy(this,+e.duration,1,1),this.data=e.data,E_&&(this._ctx=E_,E_.data.push(this)),E2||e4.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,uy(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(t4(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(ty(this,e),!n._dp||n.parent||ny(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&ry(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===t1||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),sv(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+wv(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+wv(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Tv(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-t1?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Ev(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-t1?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(gy(-Math.abs(this._delay),i,n),t!==!1),ey(this),xv(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{t4(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==t1,r;if(n)for(this._tTime-=t1,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+t1){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=nv(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&ry(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(p1(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ev(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=m0);var t=T_;return T_=e,ov(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),T_=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,dy(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,dy(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(py(this,e),p1(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,p1(t)),this._dur||(this._zTime=-t1),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-t1:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-t1,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-t1)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=l1(e)?e:lv,a=function(){var e=t.then;t.then=null,n&&n(),l1(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){p2(this)},e}();uv(h4.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-t1,_prom:0,_ps:!1,_rts:1});var g4=function(e){x_(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=p1(t.sortChildren),e0&&ry(t.parent||e0,b_(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&iy(b_(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return my(0,arguments,this),this},n.from=function(e,t,n){return my(1,arguments,this),this},n.fromTo=function(e,t,n,r){return my(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,hv(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new r3(e,t,py(this,n),1),this},n.call=function(e,t,n){return ry(this,r3.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new r3(e,n,py(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,hv(n).immediateRender=p1(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,hv(r).immediateRender=p1(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:nv(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==e0&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=nv(o%f),o===i?(d=this._repeat,c=a):(_=nv(o/f),(d=~~_)&&d===_&&(c=a,d--),c>a&&(c=a)),_=Tv(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:nv(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&f2(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=ly(this,nv(r),nv(c)))&&(o-=c-(c=m._start)),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(f2(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-t1);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||T_&&ov(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-t1:t1);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-t1)._zTime=c>=r?1:-1,this._ts))return this._start=g,ey(this),this.render(e,t,n);this._onUpdate&&!t&&f2(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&yv(this,1),t||e<0&&!r||!o&&!r&&i||(f2(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(u1(t)||(t=py(this,t,e)),!(e instanceof h4)){if(_1(e))return e.forEach(function(e){return n.add(e,t)}),this;if(c1(e))return this.addLabel(e,t);if(l1(e))e=r3.delayedCall(0,e);else return this}return this===e?this:ry(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof r3?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return c1(e)?this.removeLabel(e):l1(e)?this.killTweensOf(e):(e.parent===this&&vv(this,e),e===this._recent&&(this._recent=this._last),bv(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nv(e4.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=py(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=r3.delayedCall(0,t||d0,n);return r.data=`isPause`,this._hasPause=1,ry(this,r,py(this,e))},n.removePause=function(e){var t=this._first;for(e=py(this,e);t;)t._start===e&&t.data===`isPause`&&yv(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)x4!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Sy(e),i=this._first,a=u1(t),o;i;)i instanceof r3?iv(i._targets,r)&&(a?(!x4||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=py(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=r3.to(n,uv({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||t1,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&uy(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,uv({startAt:{time:py(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),d2(this,py(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),d2(this,py(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+t1)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=nv(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return bv(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),bv(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=e1,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,ry(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=nv(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;uy(n,n===e0&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(e0._ts&&(sv(e0,Ev(e,e0)),v0=e4.frame),e4.frame>=x0){x0+=S_.autoSleep||120;var t=e0._first;if((!t||!t._ts)&&S_.autoSleep&&e4._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||e4.sleep()}}},t}(h4);uv(g4.prototype,{_lock:0,_hasPause:0,_forcing:0});var _4=function(e,t,n,r,i,a,o){var s=new _3(this._pt,e,t,0,1,d3,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=c2(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(C1)||[];u=C1.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?rv(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=C1.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(w1.test(r)||g)&&(s.e=0),this._pt=s,s},v4=function(e,t,n,r,i,a,o,s,c,l){l1(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?l1(u)?c?e[t.indexOf(`set`)||!l1(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=l1(u)?c?o3:a3:i3,p;if(c1(r)&&(~r.indexOf(`random(`)&&(r=c2(r)),r.charAt(1)===`=`&&((p=rv(d,r)+(_y(d)||0))||p===0)&&(r=p)),!l||d!==r||S4)return!isNaN(d*r)&&r!==``?(p=new _3(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?u3:l3,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&c0(t,r),_4.call(this,e,t,d,r,f,s||S_.stringFilter,c))},y4=function(e,t,n,r,i){if(l1(e)&&(e=e3(e,i,t,n,r)),!f1(e)||e.style&&e.nodeType||_1(e)||g1(e))return c1(e)?e3(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=e3(e[o],i,t,n,r);return a},b4=function(e,t,n,r,i,a){var o,s,c,l;if(y0[e]&&(o=new y0[e]).init(i,o.rawVars?t[e]:y4(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new _3(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==m2))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},x4,S4,C4=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!w_,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,ee,te,M;if(!b||f&&a||(a=`none`),t._ease=l4(a,C_.ease),t._rEase=x&&(l4(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?T0(g[0]).harness:0,te=k&&i[k.prop],S=mv(i,h0),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?p0:f0),h._lazy=0),o){if(yv(t._startAt=r3.set(g,uv({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&p1(c),startAt:null,delay:0,onUpdate:l&&function(){return f2(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(T_||!s&&!p)&&t._startAt.revert(p0),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=uv({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&p1(c),immediateRender:s,stagger:0,parent:_},S),te&&(w[k.prop]=te),yv(t._startAt=r3.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(T_?t._startAt.revert(p0):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,t1,t1);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&p1(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||w0(g)[C]._gsap,t._ptLookup[C]=j={},_0[O.id]&&g0.length&&av(),ee=v===g?C:v.indexOf(E),k&&(A=new k).init(E,te||S,t,ee,v)!==!1&&(t._pt=T=new _3(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||te)for(w in S)y0[w]&&(A=b4(w,S,t,ee,E,v))?A.priority&&(D=1):j[w]=T=v4.call(t,E,w,`get`,S[w],ee,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(x4=t,e0.killTweensOf(E,j,t.globalTime(n)),M=!t.parent,x4=0),t._pt&&c&&(_0[O.id]=1)}D&&g3(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!M,f&&n<=0&&b.render(e1,!0,!0)},w4=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return S4=1,e.vars[t]=`+=0`,C4(e,o),S4=0,s?l0(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=tv(n)+_y(u.e)),u.b&&(u.b=l.s+_y(u.b))},T4=function(e,t){var n=e[0]?T0(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=fv({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},E4=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(_1(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},e3=function(e,t,n,r,i){return l1(e)?e.call(t,n,r,i):c1(e)&&~e.indexOf(`random(`)?c2(e):e},t3=C0+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,n3={};ev(t3+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return n3[e]=1}),t3=t3.split(`,`);var r3=function(e){x_(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:hv(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||e0,g=(_1(t)||g1(t)?u1(t[0]):`length`in n)?[t]:Sy(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?w0(g):l0(`GSAP target `+t+` not found. https://gsap.com`,!S_.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||h1(s)||h1(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if((_=a.timeline=new g4({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g})).kill(),_.parent=_._dp=b_(a),_._start=0,u||h1(s)||h1(c)){if(b=g.length,C=u&&Ty(u),f1(u))for(x in u)~t3.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=mv(n,n3),y.stagger=0,T&&(y.easeReverse=T),w&&fv(y,w),S=g[v],y.duration=+e3(s,b_(a),v,S,g),y.delay=(+e3(c,b_(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=n4.none;_.duration()?s=c=0:a.timeline=0}else if(f){hv(uv(_.vars.defaults,{ease:`none`})),_._ease=l4(f.ease||n.ease||`none`);var E=0,D,O,k;if(_1(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||E4(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),v=E=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!w_&&(x4=b_(a),e0.killTweensOf(g),x4=0),ry(h,b_(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===nv(h._time)&&p1(l)&&Cv(b_(a))&&h.data!==`nested`)&&(a._tTime=-t1,a.render(Math.max(0,-c)||0)),m&&iy(b_(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-t1&&!o?i:e<t1?0:e,c,l,u,d,f,p,m,h;if(!a)cy(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=nv(s%d),s===i?(u=this._repeat,c=a):(f=nv(s/d),(u=~~f)&&u===f?(c=a,u--):c>a&&(c=a)),(p=this._yoyo&&u&1)&&(c=a-c),f=Tv(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(nv(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(ay(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(f2(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Sv(this,e,t,n),f2(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&f2(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&Sv(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&yv(this,1),!t&&(!o||r)&&(s||r||p)&&(f2(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){E2||e4.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||C4(this,a),o=this._ease(a/this._dur),w4(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(ty(this,0),this.parent||_v(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?p2(this):this.scrollTrigger&&this.scrollTrigger.kill(!!T_),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,x4&&x4.vars.overwrite!==!0)._first||p2(this),this.parent&&n!==this.timeline.totalDuration()&&uy(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Sy(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&gv(r,i))return t===`all`&&(this._pt=0),p2(this);for(s=this._op=this._op||[],t!==`all`&&(c1(t)&&(d={},ev(t,function(e){return d[e]=1}),t=d),t=T4(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)(f=c&&c[d])&&(`kill`in f.d&&f.d.kill(d)!==!0||vv(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&p2(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return my(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return my(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return e0.killTweensOf(e,t,n)},t}(h4);uv(r3.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ev(`staggerTo,staggerFrom,staggerFromTo`,function(e){r3[e]=function(){var t=new g4,n=yy.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var i3=function(e,t,n){return e[t]=n},a3=function(e,t,n){return e[t](n)},o3=function(e,t,n,r){return e[t](r.fp,n)},s3=function(e,t,n){return e.setAttribute(t,n)},c3=function(e,t){return l1(e[t])?a3:d1(e[t])&&e.setAttribute?s3:i3},l3=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},u3=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},d3=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},f3=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},p3=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},m3=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?vv(this,t,`_pt`):t.dep||(n=1),t=r;return!n},h3=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},g3=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},_3=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||l3,this.d=o||this,this.set=s||i3,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=h3,this.m=e,this.mt=n,this.tween=t},e}();ev(C0+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return h0[e]=1}),i0.TweenMax=i0.TweenLite=r3,i0.TimelineLite=i0.TimelineMax=g4,e0=new g4({sortChildren:!1,defaults:C_,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),S_.stringFilter=T2;var v3=[],y3={},b3=[],x3=0,S3=0,C3=function(e){return(y3[e]||b3).map(function(e){return e()})},w3=function(){var e=Date.now(),t=[];e-x3>2&&(C3(`matchMediaInit`),v3.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=t0.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),C3(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),x3=e,C3(`matchMedia`))},T3=function(){function e(e,t){this.selector=t&&Cy(t),this.data=[],this._r=[],this.isReverted=!1,this.id=S3++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){l1(e)&&(n=t,t=e,e=l1);var r=this,i=function(){var e=E_,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=Cy(n)),E_=r,a=t.apply(r,arguments),l1(a)&&r._r.push(a),E_=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===l1?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=E_;E_=null,e(this),E_=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof r3&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof g4?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof r3)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=v3.length;r--;)v3[r].id===this.id&&v3.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(w3):e.removeEventListener(`change`,w3)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),E3=function(){function e(e){this.contexts=[],this.scope=e,E_&&E_.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){f1(e)||(e={matches:e});var r=new T3(0,n||this.scope),i=r.conditions={},a,o,s;for(o in E_&&!r.selector&&(r.selector=E_.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=t0.matchMedia(e[o]))&&(v3.indexOf(r)<0&&v3.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(w3):a.addEventListener(`change`,w3),(r._mqs||=[]).push(a));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),e6={registerPlugin:function(){[...arguments].forEach(function(e){return g2(e)})},timeline:function(e){return new g4(e)},getTweensOf:function(e,t){return e0.getTweensOf(e,t)},getProperty:function(e,t,n,r){c1(e)&&(e=Sy(e)[0]);var i=T0(e||{}).get,a=n?lv:cv;return n===`native`&&(n=``),e&&(t?a((y0[t]&&y0[t].get||i)(e,t,n,r)):function(t,n,r){return a((y0[t]&&y0[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=Sy(e)).length>1){var r=e.map(function(e){return i6.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=y0[t],o=T0(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;m2._pt=0,r.init(e,n?t+n:t,m2,0,[e]),r.render(1,r),m2._pt&&f3(1,m2)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=i6.to(e,uv((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return e0.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=l4(e.ease,C_.ease)),pv(C_,e||{})},config:function(e){return pv(S_,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!y0[e]&&!i0[e]&&l0(t+` effect requires `+e+` plugin.`)}),b0[t]=function(e,t,r){return n(Sy(e),uv(t||{},i),r)},a&&(g4.prototype[t]=function(e,n,r){return this.add(b0[t](e,f1(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){n4[e]=l4(t)},parseEase:function(e,t){return arguments.length?l4(e,t):n4},getById:function(e){return e0.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new g4(e),r,i;for(n.smoothChildTiming=p1(e.smoothChildTiming),e0.remove(n),n._dp=0,n._time=n._tTime=e0._time,r=e0._first;r;)i=r._next,(t||!(!r._dur&&r instanceof r3&&r.vars.onComplete===r._targets[0]))&&ry(n,r,r._start-r._delay),r=i;return ry(e0,n,0),n},context:function(e,t){return e?new T3(e,t):E_},matchMedia:function(e){return new E3(e)},matchMediaRefresh:function(){return v3.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||w3()},addEventListener:function(e,t){var n=y3[e]||(y3[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=y3[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:o2,wrapYoyo:s2,distribute:Ty,random:t2,snap:e2,normalize:i2,getUnit:_y,clamp:vy,splitColor:b2,toArray:Sy,selector:Cy,mapRange:l2,pipe:n2,unitize:r2,interpolate:u2,shuffle:wy},install:s0,effects:b0,ticker:e4,updateRoot:g4.updateRoot,plugins:y0,globalTimeline:e0,core:{PropTween:_3,globals:u0,Tween:r3,Timeline:g4,Animation:h4,getCache:T0,_removeLinkedListItem:vv,reverting:function(){return T_},context:function(e){return e&&E_&&(E_.data.push(e),e._ctx=E_),E_},suppressOverwrites:function(e){return w_=e}}};ev(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return e6[e]=r3[e]}),e4.add(g4.updateRoot),m2=e6.to({},{duration:0});var t6=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},n6=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=t6(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},r6=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(c1(n)&&(r={},ev(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}n6(e,n)}}}},i6=e6.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)T_?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},r6(`roundProps`,Ey),r6(`modifiers`),r6(`snap`,e2))||e6;r3.version=g4.version=i6.version=`3.15.1`,o0=1,m1()&&t4(),n4.Power0,n4.Power1,n4.Power2,n4.Power3,n4.Power4,n4.Linear,n4.Quad,n4.Cubic,n4.Quart,n4.Quint,n4.Strong,n4.Elastic,n4.Back,n4.SteppedEase,n4.Bounce,n4.Sine,n4.Expo,n4.Circ;var a6,o6,s6,c6,l6,u6,d6,f6=function(){return typeof window<`u`},p6={},m6=180/Math.PI,h6=Math.PI/180,g6=Math.atan2,_6=1e8,v6=/([A-Z])/g,y6=/(left|right|width|margin|padding|x)/i,b6=/[\s,\(]\S/,x6={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},S6=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},C6=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},w6=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},T6=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},E6=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},eb=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},tb=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},nb=function(e,t,n){return e.style[t]=n},rb=function(e,t,n){return e.style.setProperty(t,n)},ib=function(e,t,n){return e._gsap[t]=n},ab=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ob=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},sb=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},cb=`transform`,lb=cb+`Origin`,ub=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in p6&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=x6[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=n8(i,e)}):this.tfm[t]=o.x?o[t]:n8(i,t),t===lb&&(this.tfm.zOrigin=o.zOrigin);else return x6.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(cb)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(lb,n,``)),t=cb}(a||n)&&this.props.push(t,n,a[t])},db=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},fb=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(v6,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=d6())&&i.isStart||n[cb]||(db(n),r.zOrigin&&n[lb]&&(n[lb]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},pb=function(e,t){var n={target:e,props:[],revert:fb,save:ub};return e._gsap||i6.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},mb,hb=function(e,t){var n=o6.createElementNS?o6.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):o6.createElement(e);return n&&n.style?n:o6.createElement(e)},gb=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(v6,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,vb(n)||n,1)||``},_b=`O,Moz,ms,Ms,Webkit`.split(`,`),vb=function(e,t,n){var r=(t||l6).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(_b[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?_b[i]:``)+e},yb=function(){f6()&&window.document&&(a6=window,o6=a6.document,s6=o6.documentElement,l6=hb(`div`)||{style:{}},hb(`div`),cb=vb(cb),lb=cb+`Origin`,l6.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,mb=!!vb(`perspective`),d6=i6.core.reverting,c6=1)},bb=function(e){var t=e.ownerSVGElement,n=hb(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),s6.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),s6.removeChild(n),i},xb=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Sb=function(e){var t,n;try{t=e.getBBox()}catch{t=bb(e),n=1}return t&&(t.width||t.height)||n||(t=bb(e)),t&&!t.width&&!t.x&&!t.y?{x:+xb(e,[`x`,`cx`,`x1`])||0,y:+xb(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Cb=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Sb(e))},wb=function(e,t){if(t){var n=e.style,r;t in p6&&t!==lb&&(t=cb),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(v6,`-$1`).toLowerCase())):n.removeAttribute(t)}},Tb=function(e,t,n,r,i,a){var o=new _3(e._pt,t,n,0,1,a?tb:eb);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Eb={deg:1,rad:1,turn:1},e8={grid:1,flex:1},t8=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=l6.style,c=y6.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||Eb[i]||Eb[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&Cb(t),(f||o===`%`)&&(p6[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],tv(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==o6&&m.appendChild||(m=o6.body),(h=m._gsap)&&f&&h.width&&c&&h.time===e4.time&&!h.uncache)return tv(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:wb(t,n)}else(f||o===`%`)&&!e8[gb(m,`display`)]&&(s.position=gb(t,`position`)),m===t&&(s.position=`static`),m.appendChild(l6),p=l6[u],m.removeChild(l6),s.position=`absolute`;return c&&f&&(h=T0(m),h.time=e4.time,h.width=m[u]),tv(d?p*a/100:p&&a?100/p*a:0)},n8=function(e,t,n,r){var i;return c6||yb(),t in x6&&t!==`transform`&&~(t=x6[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),p6[t]&&t!==`transform`?(i=m8(e,r),i=t===`transformOrigin`?i.svg?i.origin:h8(gb(e,lb))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=s8[t]&&s8[t](e,t,n)||gb(e,t)||E0(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?t8(e,t,i,n)+n:i},r8=function(e,t,n,r){if(!n||n===`none`){var i=vb(t,e,1),a=i&&gb(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=gb(e,`borderTopColor`))}var o=new _3(this._pt,e.style,t,0,1,d3),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=gb(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=gb(e,t)||r,m?e.style[t]=m:wb(e,t)),l=[n,r],T2(l),n=l[0],r=l[1],d=n.match(S1)||[],(r.match(S1)||[]).length){for(;u=S1.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=rv(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=S1.lastIndex-v.length,v||(v=v||S_.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=t8(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?tb:eb;return w1.test(r)&&(o.e=0),this._pt=o,o},i8={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},a8=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=i8[n]||n,t[1]=i8[r]||r,t.join(` `)},o8=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],p6[o]&&(s=1,o=o===`transformOrigin`?lb:cb),wb(n,o);s&&(wb(n,cb),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,m8(n,1),a.uncache=1,db(r)))}},s8={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new _3(e._pt,t,n,0,0,o8);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},c8=[1,0,0,1,0,0],l8={},u8=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},d8=function(e){var t=gb(e,cb);return u8(t)?c8:t.substr(7).match(x1).map(tv)},f8=function(e,t){var n=e._gsap||T0(e),r=e.style,i=d8(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?c8:i):(i===c8&&!e.offsetParent&&e!==s6&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,s6.appendChild(e)),i=d8(e),s?r.display=s:wb(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):s6.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},p8=function(e,t,n,r,i,a){var o=e._gsap,s=i||f8(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==c8&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Sb(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[lb]=`0px 0px`,a&&(Tb(a,o,`xOrigin`,c,y),Tb(a,o,`yOrigin`,l,b),Tb(a,o,`xOffset`,u,o.xOffset),Tb(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},m8=function(e,t){var n=e._gsap||new m4(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=gb(e,lb)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,ee,te,M,ne,re,N,ie;return n.svg=!!(e.getCTM&&Cb(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[cb]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[cb]===`none`?``:a[cb])),r.scale=r.rotate=r.translate=`none`),b=f8(e,n.svg),n.svg&&(n.uncache?(j=e.getBBox(),o=n.xOrigin-j.x+`px `+(n.yOrigin-j.y)+`px`,A=``):A=!t&&e.getAttribute(`data-svg-origin`),p8(e,A||o,!!A||n.originIsAbsolute,n.smooth!==!1,b)),v=n.xOrigin||0,y=n.yOrigin||0,b!==c8&&(w=b[0],T=b[1],E=b[2],D=b[3],s=O=b[4],c=k=b[5],b.length===6?(u=Math.sqrt(w*w+T*T),d=Math.sqrt(D*D+E*E),f=w||T?g6(T,w)*m6:0,(h=E||D?g6(E,D)*m6+f:0)&&(d*=Math.abs(Math.cos(h*h6))),n.svg&&(s-=v-(v*w+y*E),c-=y-(v*T+y*D))):(ie=b[6],re=b[7],te=b[8],M=b[9],ne=b[10],N=b[11],s=b[12],c=b[13],l=b[14],x=g6(ie,ne),p=x*m6,x&&(S=Math.cos(-x),C=Math.sin(-x),A=O*S+te*C,j=k*S+M*C,ee=ie*S+ne*C,te=O*-C+te*S,M=k*-C+M*S,ne=ie*-C+ne*S,N=re*-C+N*S,O=A,k=j,ie=ee),x=g6(-E,ne),m=x*m6,x&&(S=Math.cos(-x),C=Math.sin(-x),A=w*S-te*C,j=T*S-M*C,ee=E*S-ne*C,N=D*C+N*S,w=A,T=j,E=ee),x=g6(T,w),f=x*m6,x&&(S=Math.cos(x),C=Math.sin(x),A=w*S+T*C,j=O*S+k*C,T=T*S-w*C,k=k*S-O*C,w=A,O=j),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=tv(Math.sqrt(w*w+T*T+E*E)),d=tv(Math.sqrt(k*k+ie*ie)),x=g6(O,k),h=Math.abs(x)>2e-4?x*m6:0,_=N?1/(N<0?-N:N):0),n.svg&&(A=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!u8(gb(e,cb)),A&&e.setAttribute(`transform`,A))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t||=n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=tv(u),n.scaleY=tv(d),n.rotation=tv(f)+`deg`,n.rotationX=tv(p)+`deg`,n.rotationY=tv(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[lb]=h8(o)),n.xOffset=n.yOffset=0,n.force3D=S_.force3D,n.renderTransform=n.svg?S8:mb?x8:_8,n.uncache=0,n},h8=function(e){return(e=e.split(` `))[0]+` `+e[1]},g8=function(e,t,n){var r=_y(t);return tv(parseFloat(t)+parseFloat(t8(e,`x`,n+`px`,r)))+r},_8=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,x8(e,t)},v8=`0deg`,y8=`0px`,b8=`) `,x8=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==v8||l!==v8)){var x=parseFloat(l)*h6,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*h6,w=Math.cos(x),a=g8(_,a,S*w*-v),o=g8(_,o,-Math.sin(x)*-v),s=g8(_,s,C*w*-v+v)}h!==y8&&(y+=`perspective(`+h+b8),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==y8||o!==y8||s!==y8)&&(y+=s!==y8||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+b8),c!==v8&&(y+=`rotate(`+c+b8),l!==v8&&(y+=`rotateY(`+l+b8),u!==v8&&(y+=`rotateX(`+u+b8),(d!==v8||f!==v8)&&(y+=`skew(`+d+`, `+f+b8),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+b8),_.style[cb]=y||`translate(0, 0)`},S8=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=h6,c*=h6,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=h6,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=tv(b),x=tv(x),S=tv(S),C=tv(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=t8(f,`x`,a,`px`),y=t8(f,`y`,o,`px`)),(p||m||h||g)&&(v=tv(v+p-(p*b+m*S)+h),y=tv(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=tv(v+r/100*w.width),y=tv(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[cb]=w)},C8=function(e,t,n,r,i){var a=c1(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?m6:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*_6)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*_6)%360-~~(o/360)*360)),e._pt=l=new _3(e._pt,t,n,r,o,C6),l.e=s,l.u=`deg`,e._props.push(n),l},w8=function(e,t){for(var n in t)e[n]=t[n];return e},T8=function(e,t,n){var r=w8({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[cb]=t,a=m8(n,1),wb(n,cb),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[cb],i[cb]=t,a=m8(n,1),i[cb]=s),p6)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=_y(s),f=_y(c),l=d===f?parseFloat(s):t8(n,o,s,f),u=parseFloat(c),e._pt=new _3(e._pt,a,o,l,u-l,S6),e._pt.u=f||0,e._props.push(o));w8(a,r)};ev(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});s8[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return n8(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var E8={name:`css`,register:yb,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in c6||yb(),this.styles=this.styles||pb(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(y0[m]&&b4(m,t,n,r,e,i)))){if(f=typeof l,p=s8[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=c2(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,C2.lastIndex=0,C2.test(c)||(h=_y(c),(g=_y(l))?h!==g&&(c=t8(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],c1(c)&&~c.indexOf(`random(`)&&(c=c2(c)),_y(c+``)||c===`auto`||(c+=S_.units[m]||_y(n8(e,m))||``),(c+``).charAt(1)===`=`&&(c=n8(e,m))):c=n8(e,m),d=parseFloat(c),(_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),m in x6&&(m===`autoAlpha`&&(d===1&&n8(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Tb(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&~(m=x6[m]).indexOf(`,`)&&(m=m.split(`,`)[0])),v=m in p6){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=gb(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=gb(e,`perspective`),T?e.style.perspective=T:wb(e,`perspective`)}u=parseFloat(l)}if(y||((b=e._gsap).renderTransform&&!t.parseTransform||m8(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new _3(this._pt,o,cb,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new _3(this._pt,b,`scaleY`,b.scaleY,(_?rv(b.scaleY,_+u):u)-b.scaleY||0,S6),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(lb,0,o[lb]),l=a8(l),b.svg?p8(e,l,0,x,0,this):((g=parseFloat(l.split(` `)[2])||0)!==b.zOrigin&&Tb(this,b,`zOrigin`,b.zOrigin,g),Tb(this,o,m,h8(c),h8(l)));continue}else if(m===`svgOrigin`){p8(e,l,1,x,0,this);continue}else if(m in l8){C8(this,b,m,d,_?rv(d,_+l):l);continue}else if(m===`smoothOrigin`){Tb(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){T8(this,l,e);continue}}else m in o||(m=vb(m)||m);if(v||(u||u===0)&&(d||d===0)&&!b6.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=_y(l)||(m in S_.units?S_.units[m]:h),h!==g&&(d=t8(e,m,c,g)),this._pt=new _3(this._pt,v?b:o,m,d,(_?rv(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?E6:S6),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=T6):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=w6);else if(m in o)r8.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){c0(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&g3(this)},render:function(e,t){if(t.tween._time||!d6())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:n8,aliases:x6,getSetter:function(e,t,n){var r=x6[t];return r&&r.indexOf(`,`)<0&&(t=r),t in p6&&t!==lb&&(e._gsap.x||n8(e,`x`))?n&&u6===n?t===`scale`?ab:ib:(u6=n||{})&&(t===`scale`?ob:sb):e.style&&!d1(e.style[t])?nb:~t.indexOf(`-`)?rb:c3(e,t)},core:{_removeProperty:wb,_getMatrix:f8}};i6.utils.checkPrefix=vb,i6.core.getStyleSaver=pb,(function(e,t,n,r){var i=ev(e+`,`+t+`,`+n,function(e){p6[e]=1});ev(t,function(e){S_.units[e]=`deg`,l8[e]=1}),x6[i[13]]=e+`,`+t,ev(r,function(e){var t=e.split(`:`);x6[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),ev(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){S_.units[e]=`px`}),i6.registerPlugin(E8);var ex=i6.registerPlugin(E8)||i6;ex.core.Tween;var tx=.085,nx=9,rx=class{host;hot=!1;sink=0;at=0;going=!1;from=null;over=!1;focus=!1;held=``;wanted=!1;button=document.createElement(`button`);constructor(e){this.host=e;let t=this.button;t.id=`both`,t.type=`button`,t.setAttribute(`aria-label`,s.both),t.hidden=!0,document.querySelector(`#klip-m`).before(t),t.addEventListener(`pointerdown`,e=>{e.button||(this.from=e.pointerType===`touch`?[e.clientX,e.clientY]:null,this.press())}),addEventListener(`pointermove`,e=>{this.going&&this.from&&Math.hypot(e.clientX-this.from[0],e.clientY-this.from[1])>nx&&(this.going=!1)},{passive:!0}),addEventListener(`touchmove`,e=>{let t=e.touches[0];this.going&&this.from&&Math.hypot(t.clientX-this.from[0],t.clientY-this.from[1])>nx&&(this.going=!1)},{passive:!0}),t.addEventListener(`keydown`,e=>{e.key!==`Enter`&&e.key!==` `||e.repeat||(e.preventDefault(),this.press())}),t.addEventListener(`keyup`,e=>{e.key===` `&&e.preventDefault()}),t.addEventListener(`click`,()=>this.press()),t.addEventListener(`pointerenter`,e=>{this.over=e.pointerType!==`touch`}),t.addEventListener(`pointerleave`,()=>{this.over=!1}),t.addEventListener(`focus`,()=>{this.focus=t.matches(`:focus-visible`)}),t.addEventListener(`blur`,()=>{this.focus=!1})}get ready(){let e=this.host.p();return e>=O.m.hush[1]-2e-4&&e<O.m.press}press(){return!this.ready||this.going?!1:(this.going=!0,!0)}forward(){return this.ready?(this.press(),!0):!1}step(e,t){this.ready||(this.going=!1,this.at=0),this.at=this.going?Math.min(1,this.at+e/tx):Math.max(0,this.at-e/.13),this.sink=this.at*this.at*(this.going?1:this.at),this.going&&this.at>=1&&(this.going=!1,this.at=this.sink=0,this.host.run());let n=!!t&&this.ready,r=this.button;if(n!==!r.hidden&&(!n&&document.activeElement===r&&(this.wanted=!0),r.hidden=!n,this.wanted&&!n&&(this.wanted=!1,document.querySelector(`#klip-m a`).focus({preventScroll:!0})),n||(this.over=this.focus=!1)),this.hot=n&&(this.over||this.focus),t){let e=`${t.x.toFixed(0)}px,${t.y.toFixed(0)}px,${t.w.toFixed(0)}px,${t.h.toFixed(0)}px`;e!==this.held&&(this.held=e,Object.assign(r.style,{left:e.split(`,`)[0],top:e.split(`,`)[1],width:e.split(`,`)[2],height:e.split(`,`)[3]}))}}},ix=.382892/(.979-D-.002),ax=[{a:0,b:.05,far:.6,min:.3},{a:.05,b:.128,far:1,min:.6},{a:.128,b:.25,far:1,min:.9},{a:.25,b:.306,far:.7,min:.25},{a:.306,b:.332,far:1,min:.3},{a:.332,b:.352,far:2.7,min:.55},{a:.352,b:.391,far:1.6,min:.6},{a:.391,b:.458,far:2.1,min:1.4},{a:.458,b:.486,far:1.1,min:.3},{a:.486,b:.532,far:3,min:1.5},{a:.532,b:.555,far:1.2,min:.3},{a:.555,b:.576,far:2.6,min:.6},{a:.576,b:.62,far:1.7,min:.8},{a:.62,b:.686,far:1.3,min:.9},{a:.686,b:D+.002,far:2.2,min:2.1},...[[V.prompt,.6],[V.release,2.6],[V.test,1.6],[V.jump,.95],[V.miss,.85],[V.fall,.35],[V.hand,1.1],[V.call,.35],[V.wait,.3],[V.push,1.05],[V.fixed,1.45],[V.retry,.3],[V.safe,.8],[V.last,1.3],[V.flag,.75],[V.play,1.65],[V.back,1.5],[.979,.85]].map(([e,t],n,r)=>({a:n?r[n-1][0]:D+.002,b:e,far:ix,min:t})),{a:.979,b:1,far:5,min:.36},{a:1,b:1.046,far:2.4,min:1.7},{a:1.046,b:1.071,far:1.1,min:.5},{a:1.071,b:1.1,far:3,min:1.2},{a:1.1,b:1.1115,far:1.6,min:.3},{a:1.1115,b:1.1345,far:3.4,min:1.15},{a:1.1345,b:1.155,far:2,min:.9},{a:1.155,b:1.186,far:2.4,min:1},{a:1.186,b:1.241,far:2.2,min:1.9},{a:1.241,b:1.254,far:3,min:.7},{a:1.254,b:1.287,far:1.6,min:1.1},{a:1.287,b:1.318,far:3.6,min:1.7},{a:1.318,b:1.344,far:2.4,min:1.5},{a:1.344,b:1.407,far:2.2,min:2},{a:1.407,b:1.4365,far:2,min:1.2},{a:1.4365,b:1.462,far:2.6,min:1.2},{a:1.462,b:1.51,far:2.4,min:2.4},{a:1.51,b:1.5215,far:1.6,min:.3},{a:1.5215,b:O.w.break[0],far:2.4,min:1},{a:O.w.break[0],b:1.562,far:2.4,min:1.3},{a:1.562,b:1.586,far:2.6,min:1.1},{a:1.586,b:1.612,far:2.2,min:1.3},{a:1.612,b:1.634,far:2,min:1.1},{a:1.634,b:1.6665,far:2.4,min:1.9},{a:1.6665,b:1.696,far:2.6,min:1.1},{a:1.696,b:O.m.press,far:2,min:4.8},{a:O.m.press,b:O.m.climb,far:3,min:.9},{a:O.m.climb,b:O.m.burst,far:3,min:6.4},{a:O.m.burst,b:1.715,far:2.1,min:.2},{a:1.715,b:1.7655,far:1.8,min:2.5},{a:1.7655,b:1.7705,far:2.6,min:.3},{a:1.7705,b:O.s.run[0],far:4,min:.75},{a:O.s.run[0],b:O.s.rise[0],far:3.4,min:1.5},{a:O.s.rise[0],b:O.s.text[0],far:3.2,min:2.6},{a:O.s.text[0],b:1.8165,far:2,min:.4},{a:1.8165,b:O.s.break,far:3,min:6.2},{a:O.s.break,b:O.s.morning,far:3,min:.05},{a:O.s.morning,b:1.8375,far:3,min:1.9},{a:1.8375,b:1.8465,far:3,min:.95},{a:1.8465,b:1.872,far:1.8,min:1},{a:1.872,b:1.92,far:2.4,min:2.5},{a:1.92,b:1.9288,far:2.6,min:1.62},{a:1.9288,b:1.9352,far:2.6,min:.6},{a:1.9352,b:1.9425,far:2.3,min:.34},{a:1.9425,b:1.9482,far:2.3,min:.48},{a:1.9482,b:1.9612,far:2,min:.5},{a:1.9612,b:1.9668,far:2,min:.05},{a:1.9668,b:1.9734,far:2,min:3},{a:1.9734,b:1.98,far:2,min:.4},{a:1.98,b:ii,far:1.7,min:2.36}];ax[ax.length-1].b=H.start,ax.push({a:H.start,b:H.leave,far:2,min:2.85},{a:H.leave,b:H.memory,far:3.2,min:2.55},{a:H.memory,b:H.reins,far:3.2,min:2.58},{a:H.reins,b:H.tools,far:3.2,min:2.35},{a:H.tools,b:H.go,far:1,min:.3},{a:H.go,b:H.pull,far:2,min:.65},{a:H.pull,b:H.release,far:2.7,min:2.55},{a:H.release,b:H.end,far:1.6,min:1.42},{a:ci.start,b:ci.leave,far:1.5,min:1.48},{a:ci.leave,b:ci.end,far:3.3,min:2.14},{a:Cr.start,b:Cr.away,far:.65,min:.25},{a:Cr.away,b:Cr.read,far:2,min:1.9},{a:Cr.read,b:Cr.end,far:2,min:2.2});var ox=ax.reduce((e,t)=>e+(t.b-t.a)*t.far,0);function sx(e){let t=W(e)*ox;for(let e of ax){let n=(e.b-e.a)*e.far;if(t<=n)return e.a+t/e.far;t-=n}return ii}var cx=e=>ax.find(t=>e<t.b)??ax[ax.length-1],lx=e=>{let t=cx(e);return(t.b-t.a)/t.min},ux=[.9,1.35],dx=1.9,fx=2.5,px=.1,mx=.045,hx=.19,gx=.12,_x=5500,vx=.6,yx=450,bx=160,xx=Math.round(ii/25e-5),Sx=new Float64Array(xx+1);{let e=e=>{let t=op.find(t=>e>=t.a&&e<=t.b&&t.b>t.a),n=lx(e);return t?Math.max(n,(t.b-t.a)/(t.drift??.3)):n},t=t=>{let n=0;for(let r=-3;r<=3;r++)n+=1/e(W(t+r*.0014,0,ii));return n/7},n=t(0);for(let e=1;e<=xx;e++){let r=t(e/xx*ii);Sx[e]=Sx[e-1]+(n+r)/2*(ii/xx),n=r}}var Cx=e=>{let t=W(e,0,ii)/ii*xx,n=Math.min(xx-1,Math.floor(t));return Sx[n]+(Sx[n+1]-Sx[n])*(t-n)},wx=e=>{let t=0,n=xx;for(;n-t>1;){let r=t+n>>1;Sx[r]<=e?t=r:n=r}return W((t+(e-Sx[t])/(Sx[n]-Sx[t]))/xx*ii,0,ii)},Tx=Sx[xx],Ex=op.map(e=>({a:Cx(e.a),b:Cx(e.b),text:!!e.text,one:!!e.one})),e5=[...Ex].reverse(),t5=ap.map(([e,t])=>[Cx(e)+.25,Cx(t)-.25]),n5=ip.map(([e,t])=>[Cx(e),Cx(t)]),r5=e=>{let t=wx(e),n=Math.max(0,t-.004),r=Math.min(ii,t+.004);return W(_x*(e=>cx(e).far)(t)*(r-n)/(Cx(r)-Cx(n)),260,640)},i5=class{cut;p=0;c=0;v=0;now=0;dir=0;lead=0;stop=0;thrown=!1;began=0;spent=!0;quick=0;slow=0;falling=!1;floor=1/0;cruise=ux[0];last=-1e9;from=0;travel=0;pushing=0;top=0;held=!1;landed=!1;arrived=-1e9;g=0;walk=null;get walking(){return!!this.walk}get moving(){return this.v!==0||!!this.walk}get led(){return!!this.walk?.direct}get through(){return!!this.walk&&(this.walk.direct||this.walk.to>=Tx-1e-6)}heading(e){let t=Cx(e)+.002;return this.dir>0&&(this.walk?this.walk.to>t:!this.spent&&this.stop>t)}trim(e){let t=Cx(e);this.walk&&!this.walk.direct?this.walk.to=Math.min(this.walk.to,t):this.dir>0&&(this.stop=Math.min(this.stop,t))}resume(){this.halt(),this.walk=null,this.step(1),this.tail=!0}tail=!1;set(e){this.halt(),this.p=e,this.c=Cx(e),this.dir=0,this.walk=null}halt(){this.v=0,this.lead=0,this.g=0,this.spent=!0,this.thrown=!1,this.pushing=0}constructor(e=null){this.cut=e}next(e,t){let n=t>0?Ex.find(t=>t.a>e+(t.text?1e-6:.004)):e5.find(t=>t.b<e-.004);return n?{at:t>0&&!n.one?n.b:n.a,...n}:{at:t>0?Tx:0,a:0,b:0,text:!1}}leave(e){let t=Ex.find(e=>e.one&&this.c>=e.a-1e-6&&this.c<=e.b);t&&(this.c=e>0?t.b:t.a)}begin(e,t){if(e===this.dir&&t-this.arrived<280&&this.onText())return;this.leave(e),e!==this.dir&&(this.v=0,this.lead=0,this.g=0);let n=e===this.dir&&!this.spent&&!this.walk;n||(this.thrown=!1),this.began=t,this.top=0,this.dir=e,this.from=this.c,this.travel=0,this.pushing=0,this.spent=!1,this.walk=null;let r=this.next(this.c,e);!r.text&&Math.abs(r.at-this.c)<.65&&!Ex.some(e=>this.c>=e.a-.01&&this.c<=e.b+.01)&&(r=this.next(r.at,e));let i=W(Math.abs(r.at-this.c)/2.8*ux[0],ux[0],ux[1]);this.cruise=n?Math.min(dx,Math.max(this.cruise,i)*1.35):i,this.stop=r.at}onText(){return Ex.some(e=>e.text&&this.c>=e.a-.01&&this.c<=e.b+.01)}push(e,t,n=!1){if(!e)return;let r=t-this.last,i=Math.abs(e)/W(r,8,40),a=Math.sign(e);if(this.last=t,this.tail&&r<=bx&&a===this.dir)return;this.tail=!1;let o=a!==this.dir||!!this.walk||this.landed;if(this.landed=!1,r>bx)this.quick=this.slow=Math.abs(e)/16,this.falling=!1,this.floor=1/0,o||=!n;else{let t=r>45&&this.quick>.3&&Math.abs(e)/r<this.quick*.35;o||=!n&&(t||i>this.floor*1.7+.25),this.quick+=(i-this.quick)*(i<this.quick?.6:.4),this.slow+=(i-this.slow)*(1-Math.exp(-W(r,8,40)/140)),this.falling=this.quick<this.slow*.88,(this.falling||this.floor<1/0)&&(this.floor=Math.min(this.floor,this.quick))}o&&(this.slow=this.quick=i,this.falling=!1,this.floor=1/0,this.begin(a,t)),this.spent&&(this.falling||i<.12?this.pushing=0:(this.pushing+=Math.min(r,60))>(this.onText()?600:340)&&this.begin(a,1e12),this.spent)||(this.lead+=e,this.travel+=Math.abs(e),this.top=Math.max(this.top,this.quick),this.cut?this.travel>24&&(this.p=this.cut(a),this.c=Cx(this.p),this.spent=!0,this.lead=0,this.arrived=t):!n&&this.travel>40&&this.quick>vx?this.thrown=!0:this.thrown&&!this.falling&&this.quick<vx*.7&&t-this.began>200&&this.top<vx&&(this.thrown=!1))}hold(e,t=0){this.held=e,e?this.landed=!0:!this.spent&&t*this.dir>.25&&(this.thrown=!0)}step(e){this.leave(e);let t=this.walk&&!this.walk.direct&&Math.sign(this.walk.to-this.c)===e?this.walk.to:this.c;this.go(this.next(t,e).at)}go(e,t){let n=Math.abs(e-this.c),r=Math.sign(e-this.c);r!==Math.sign(this.v)&&(this.v=0,this.g=0),this.lead=0,this.spent=!0,this.dir=r,this.walk={to:e,speed:t?n/t:Math.max(1.15,n/1.9),direct:!1}}brake(){let e=this.v;e?this.go(W(this.c+e*hx,0,Tx),hx):(this.halt(),this.walk=null)}release(){this.walk=null,this.arrived=-1e9}follow(e){this.walk?.direct||this.halt(),this.dir=0,this.walk={to:Cx(e),speed:0,direct:!0}}advance(e,t,n=ii){let r=this.p<=n?Cx(n):Tx,i=this.c;this.now=t-e*1e3;let a=Math.max(1,Math.ceil(e*240)),o=e/a;for(let e=0;e<a;e++)this.now+=o*1e3,this.tick(o,r);this.c!==i&&(this.p=Math.min(wx(this.c),r<Tx?n:ii))}tick(e,t){let n=this.walk;if(n?.direct){let r=Math.min(n.to,t);this.c+=(r-this.c)*(1-Math.exp(-e/.075)),Math.abs(r-this.c)<.002&&(this.c=r,r===n.to&&(this.walk=null));return}if(!n&&this.spent){this.v=0;return}let r=n?n.to:this.stop,i=n&&Math.sign(r-this.c)||this.dir,a=i>0?Math.min(r,t):r,o=(a-this.c)*i;if(o<.0015){this.c=a,this.v=0,this.lead=0,a===r&&(this.walk=null,this.halt(),this.arrived=this.now);return}let s=r5(this.c),c=this.now-this.last,l=0;n?l=n.speed:(i>0&&n5.some(([e,t])=>this.c>=e&&this.c<t)||!this.held&&!t5.some(([e,t])=>this.c>=e&&this.c<t)&&(this.thrown||c>yx&&Math.abs(this.c-this.from)>.12&&!Ex.some(e=>this.c>=e.a&&this.c<=e.b)))&&(l=this.cruise),this.g=l?this.g+(1-this.g)*(1-Math.exp(-e/.16)):0;let u=fx*gx*s;this.lead=W(this.lead,-u,u);let d=fx*Math.tanh(Math.abs(this.lead)/s/px/fx),f=Math.max(d,l*this.g);f=Math.min(f,o/hx+.02);let p=Math.abs(this.v)+(f-Math.abs(this.v))*(1-Math.exp(-e/mx)),m=Math.min(p,o/hx+.02,o/e);this.v=m<5e-4&&!l?0:m*i,this.c+=this.v*e,this.lead=i>0?Math.max(0,this.lead-this.v*e*s):Math.min(0,this.lead-this.v*e*s);for(let t of Ex)t.text&&this.c>=t.a&&this.c<=t.b&&(this.c-this.v*e<t.a||this.c-this.v*e>t.b)&&(this.arrived=this.now)}},a5=[{at:.285,hold:1.1},{at:.475,hold:2.6},{at:.545,hold:2.8},{at:.6,hold:3.7},{at:V.test,hold:2.1},{at:V.wait,hold:2.2},{at:V.inside,hold:1.3},{at:1,hold:7.4},{at:1.06,hold:1.7},{at:1.105,hold:1.5},{at:1.15,hold:.8},{at:1.25,hold:2.6},{at:1.3,hold:6.8},{at:1.455,hold:5.2},{at:1.516,hold:2.6},{at:O.w.text[0]+.01,hold:4.4,way:1.9},{at:e(1.535),hold:3.4},{at:O.m.hush[1],hold:3.6},{at:e(1.5615),hold:6,way:4.75},{at:1.768,hold:2.4},{at:1.81,hold:4.6},{at:e(1.746),hold:1.1},{at:e(1.77),hold:3.8},{at:1.979,hold:2},{at:H.hold,hold:6.5},{at:H.tools,hold:6.5},{at:ci.hold,hold:5.6},{at:Cr.away,hold:1.5},{at:Cr.read,hold:2.6}],o5=1e-4,s5=e=>op.findIndex(t=>e>=t.a-o5&&e<=t.b+o5),c5=e=>a5.find(t=>s5(t.at)===e),l5=(e,t)=>{let n=Math.abs(Cx(t)-Cx(e));return n/W(n/2.8*.9,.95,1.25)},u5=[...O.v.blows.map(e=>[e.p,e.weight]),[O.v.tear[1],.9]];function d5(e){let t=ap.find(([t,n])=>e>=t-o5&&e<n-o5);if(!t)return[];let n=u5.filter(([e])=>e>t[0]&&e<t[1]).sort((e,t)=>e[0]-t[0]);if(!n.length){let e=Math.max(2,Math.round((Cx(t[1])-Cx(t[0]))/.55));n=Array.from({length:e},(n,r)=>[t[0]+(t[1]-t[0])*(r+.7)/e,r%3==2?.9:.5])}return n.map(([e,r],i)=>({p:Math.min(t[1],e+.0012),speed:1.9+.6*r,wait:i===n.length-2?.8:i===n.length-1?.5:.1+.35*r})).filter(t=>t.p>e+o5)}var f5=2.6,p5=.9,m5=.04,h5=class{s;on=!1;used=!1;why=null;phase=`move`;left=0;to=0;rest=0;heard=!1;look=0;fight=[];was=0;constructor(e){this.s=e}play(){if(this.on)return;let e=this.s.p();this.on=this.used=!0,this.why=null,this.was=e,e>=ii-1e-6?(this.phase=`home`,this.s.home()):e<=op[0].b?this.enter():this.s.stills()||s5(e)>=0?(this.stand(e),this.left=Math.min(this.left,.35),this.look=0,this.heard=!0):this.next(e),this.s.changed()}stop(){this.on&&(this.on=!1,this.why=null,this.s.changed())}pause(){this.on&&(this.s.walking()&&this.s.brake(),this.stop())}enter(){this.s.begin(),this.phase=`move`,this.to=op[1].b}stand(e){let t=this.s.stills()?op.findIndex(t=>e>=t.a-.004&&e<=t.b+.004):s5(e);this.phase=`hold`,this.rest=t,this.heard=!1;let n=t>=0?c5(t):void 0;this.left=n?n.hold:this.words(),this.look=n?0:.5,this.drift()}words(){return((e,t)=>W(1.5+e/20,t?3:1.8,11))(this.s.letters(),!!op[this.rest]?.text)}drift(){let e=op[this.rest];!this.s.stills()&&e&&e.b>this.s.p()+1e-5&&this.s.go(e.b,Math.max(.4,this.left*.85))}next(e){let t=this.s.stills();if(t){let n=t.find(t=>t>e+1e-6);if(n===void 0){this.finish();return}this.s.go(n,0),this.stand(n);return}let n=s5(e);if(n>=0&&(e=op[n].b),this.fight=d5(e),this.fight.length){this.phase=`fight`,this.left=0;return}let r=op.findIndex(t=>t.a>e+1e-4);if(r<0){this.finish();return}this.phase=`move`;let i=r===op.length-1?op[r].b:op[r].a,a=c5(r)?.way;this.to=i,this.s.go(i,a&&s5(e)===r-1?a:l5(e,i))}onward(e,t){this.why=null,this.phase=`move`,this.to=e,this.s.go(e,t)}finish(){this.stop()}step(e){if(!this.on)return;let t=this.s,n=t.p(),r=t.waits();if(r)this.why||(this.why=r,this.was=n,t.walking()&&t.brake());else if(this.why){if(this.why=null,Math.abs(n-this.was)>.02){n>=ii-1e-6?this.finish():n<=op[0].b?this.enter():this.stand(n);return}this.phase===`hold`?(this.left=Math.max(this.left,p5),this.drift()):this.phase!==`home`&&(s5(n)>=0&&d5(n).length===0?(this.stand(n),this.left=Math.min(this.left,p5)):this.next(n))}else if(this.phase===`home`)!t.walking()&&n<=op[0].b&&(this.phase=`hold`,this.rest=0,this.left=1.2,this.look=0,this.heard=!0);else if(this.phase===`move`){if(t.walking()&&(this.to>=ii-1e-6||Math.abs(Cx(this.to)-Cx(n))>m5))return;if(n>=ii-1e-6){this.finish();return}t.stills()||s5(n)>=0?this.stand(n):t.walking()?this.stand(this.to):this.next(n)}else if(this.phase===`fight`){if((this.left-=e)>0)return;let r=this.fight.shift();if(!r){this.next(n);return}let i=(Cx(r.p)-Cx(n))/r.speed;t.go(r.p,i),this.left=i+.3+r.wait}else{if(this.look&&(this.look-=e)<=0){this.look=0;let e=this.words()-.5-this.left;e>.2&&(this.left+=e,this.drift())}if(this.left-=e,!(t.counting()||this.left>0)){if(!this.heard){this.heard=!0;let e=t.phrase();if(e>.05&&e<=f5){this.left=e;return}}n<=op[0].b?this.enter():this.next(n)}}}state(){return{on:this.on,used:this.used,waits:this.why,phase:this.on?this.phase:null,rest:this.rest,left:+W(this.left,0,99).toFixed(2)}}},g5=e=>document.querySelector(e),_5=`main :is(a,button,input,label), #pencereler button`,v5=`#oynat,#sesli,#sessiz`,y5=2.2,b5=class{host;flow;key=g5(`#akis`);word=this.key.querySelector(`span`);cap=g5(`#oynat`);voice=document.createElement(`p`);over=null;focus=null;at=[-1,-1];tabbed=!1;hot=0;hit=9;idle=0;face=``;held=!1;last=-1e9;size=0;tail=!1;sum=0;read=0;constructor(e){this.host=e,this.flow=new h5({...e,waits:()=>this.waits(),letters:S5,changed:()=>this.show()}),this.voice.className=`sr`,this.voice.setAttribute(`role`,`status`),document.body.append(this.voice),this.key.addEventListener(`click`,()=>this.toggle()),this.cap.addEventListener(`click`,e=>{this.start(),e.detail===0&&this.key.focus({preventScroll:!0})});for(let e of[`pointerenter`,`focus`])this.cap.addEventListener(e,()=>{this.hot=1});for(let e of[`pointerleave`,`blur`])this.cap.addEventListener(e,()=>{this.hot=0});addEventListener(`keydown`,t=>{this.tabbed=t.key===`Tab`,this.idle=0,t.repeat||t.metaKey||t.ctrlKey||t.altKey||e.aside()||t.target.closest?.(`input,textarea,select,[contenteditable]`)||(t.key===`o`||t.key===`O`?this.toggle():t.key===`3`&&e.opening()?this.start():t.code===`Space`&&!t.shiftKey&&(this.flow.on||this.held)&&!t.target.closest?.(`a,button`)&&(t.preventDefault(),t.stopImmediatePropagation(),this.toggle()))},!0),addEventListener(`pointermove`,e=>{e.pointerType===`touch`||e.clientX===this.at[0]&&e.clientY===this.at[1]||(this.at=[e.clientX,e.clientY],this.idle=0,this.over=e.target.closest?.(_5)??null)},{passive:!0}),document.addEventListener(`pointerleave`,()=>{this.over=null}),addEventListener(`touchstart`,()=>{this.idle=0},{passive:!0}),addEventListener(`focusin`,e=>{this.idle=0,this.focus=this.tabbed?e.target.closest?.(_5)??null:null}),addEventListener(`focusout`,()=>{this.focus=null}),addEventListener(`click`,e=>{e.target.closest?.(_5)&&!e.target.closest(`#pencereler,#both,`+v5)&&this.flow.pause()},!0),this.show()}start(){this.hit=0,dispatchEvent(new Event(`film:play`)),this.flow.play()}toggle(){this.flow.on?(this.flow.pause(),this.held=!0):this.start(),this.show()}hand(e,t){if(e!==void 0&&t!==void 0){let n=t-this.last<(this.flow.on&&this.tail?300:160),r=Math.abs(e);if(this.flow.on&&this.tail&&n&&r<=this.size*1.3+2)return this.last=t,this.size=r,!1;this.tail=!this.flow.on,this.sum=n?this.sum+e:e,this.last=t,this.size=r}else this.sum=e===void 0?1e3:this.sum+e;return this.held=!1,this.flow.on?Math.abs(this.sum)<5?!1:(this.sum=0,this.flow.stop(),this.host.release(),!0):!0}waits(){return document.hidden?`hidden`:this.host.aside()||(g5(`#cv`).matches(`:popover-open`)?`cv`:[this.over,this.focus].some(e=>e?.isConnected&&!e.matches(v5)&&e.checkVisibility({visibilityProperty:!0}))?`link`:null)}show(){let e=this.flow.on?`play`:this.host.p()>=x5()?`end`:this.flow.used?`held`:`idle`;if(e===this.face)return;let t=this.face;this.face=e,this.idle=0,this.word.textContent={play:s.pause,idle:s.play,held:s.play,end:s.replay}[e],this.key.dataset.face=e;let n={play:s.stop,idle:s.auto,held:s.resume,end:s.restart}[e];this.key.setAttribute(`aria-label`,n),this.key.title=n+` (O)`,e===`play`?this.voice.textContent=s.playing:t===`play`&&(this.voice.textContent=e===`end`?`Film bitti.`:`Film durdu.`),this.host.row()}resize(e,t){{let n=this.cap,r=eh.fit(e,t),i=fm.map(e=>e[0]/2),a=fm.map(e=>e[1]/2),o=Math.min(...i),s=Math.min(...a),c=(Math.max(...i)-o)*r.s,l=(Math.max(...a)-s)*r.s,u=fm.map(([e,t])=>[(e/2-o)*r.s,(t/2-s)*r.s].map(e=>e.toFixed(1)));n.style.transform=`translate(${r.x+o*r.s}px,${r.y+s*r.s}px)`,n.style.width=c+`px`,n.style.height=l+`px`,n.style.clipPath=`polygon(${u.map(e=>e.map(e=>e+`px`).join(` `)).join(`,`)})`;let d=(e,t)=>`<polygon points='${u.map(e=>e.join(`,`)).join(` `)}' fill='none' stroke='${e}' stroke-width='${t}'/>`;n.style.setProperty(`--ring`,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${c}' height='${l}'>${d(`#F4F1EA`,11)}${d(pm,5)}</svg>`)}")`)}let n=this.key.parentElement.getBoundingClientRect(),r=this.key;document.documentElement.style.setProperty(`--corner`,`${n.width-r.offsetLeft-r.offsetWidth}px`)}update(e,t){let n=this.host.opening()&&!this.flow.on,r=this.host.cap;if(this.cap.style.display=n?``:`none`,e<.13){this.hit+=t;let e=this.hit<.13?1:n?this.hot*.3:0;r.value+=(e-r.value)*(1-Math.exp(-t/(e>r.value?.012:.045)))}this.face===`end`!=e>=x5()&&!this.flow.on&&this.show(),this.idle+=t;let i=this.flow.on&&!this.flow.why&&this.idle>y5&&!this.key.parentElement.matches(`:has(:focus-visible)`),a=document.documentElement.classList;a.contains(`watching`)!==i&&(a.toggle(`watching`,i),a.toggle(`still-hand`,i))}step(e){if(this.flow.step(e),this.flow.on&&!this.flow.why){let t=document.querySelector(`.reader.reading`),n=this.flow.state().left;if(t&&this.flow.state().phase===`hold`){let r=t.scrollHeight-t.clientHeight-t.scrollTop;r>.5&&(this.read+=r*e/Math.max(.3,n-1.5))>=1&&(t.scrollTop+=Math.floor(this.read),this.read%=1)}}}},x5=()=>ii-1e-6;function S5(){let e=0;for(let t of document.querySelectorAll(`main > :not(header,.lede,button,#scroll)`))e+=t.innerText.replace(/\s+/g,` `).trim().length;if(e)for(let t of document.querySelectorAll(`main > :not(header) :is(a,button)`))t.checkVisibility({visibilityProperty:!0})&&(e-=t.innerText.length*.7);return Math.max(0,e)}var C5=`import { W, windowLegs } from './districts/pencereler/score'
import { F } from './districts/final/score'
import { K, rise, sourceKeys, sourceLegs } from './districts/kaynak/score'
import * as THREE from 'three'
import { Curves, lens, type Key } from './camera'
import { RING2, TOWER, onRing } from './world/tower'
import { LINE, ROLE_X } from './world/plain'
import { G } from './world/timing'
import { CATCH, KEY_T, STEPS, catchY, toWorld } from './world/site'
import { LA, LA_Z, LB, M_PER_PX, YAW0, type V2 } from './crack'
import { KART, T, onward, popupKeys, popupLegs } from './districts/popup/score'
import { PARKED, clipKeys, clipLegs, cruise } from './districts/clips/score'
import { mix, span } from './core/rand'
import type { V3 } from './core/kit'

export { G }

/** The score: every time in the film lives here or in the birth times of the sets. */
export const BEATS = { hold: 0, press: 0.05, dive: 0.128, build: 0.25, name: 0.4, ride: 0.55, site: 0.69 }
/** Reduced motion shows these frames and nothing between them. Three on the tram: tall screens see one car at a time. */
export const STILLS = [0.02, 0.085, 0.29, 0.47, 0.545, 0.588, 0.5995, 0.614, G.work, G.call, G.inside, 0.999, 1.06, 1.107, 1.248, 1.3, 1.407, 1.455, 1.516, 1.575, 1.685, 1.6995, 1.712, 1.768, 1.811, 1.8365, 1.94, 2.03]
STILLS.push(K.hold, K.tools, W.hold, F.away, F.read, F.end)
export const STRIKE = 0.074

/** World z the camera falls onto, and the same point in the illustration. */
export const LAND_Z = 60
const a = (LA_Z - LAND_Z) / M_PER_PX, L = Math.hypot(LB[0] - LA[0], LB[1] - LA[1])
export const FOCUS: V2 = [LA[0] + ((LB[0] - LA[0]) / L) * a, LA[1] + ((LB[1] - LA[1]) / L) * a]

export const DIVE0 = 0.128
const tramKeys: [number, number, boolean?][] = [[0.52, 380, true], [0.548, 560], [0.584, 692], [0.618, 742], [0.65, 830], [0.7, LINE.x1 - 47.5, true]]
const tramC = new Curves(tramKeys.map((k) => k[0]), tramKeys.map((k) => [k[1]]), tramKeys.map((k) => !!k[2]))
/** Tram tail position along the line. */
export const tramX = (p: number) => tramC.at(p)[0]

/* ---- The runner's route ---- */
export interface Leg {
  p0: number; p1: number; a: (p: number) => V3; b: (p: number) => V3
  how: 'run' | 'jump' | 'stand' | 'surf' | 'reins' | 'stomp' | 'proud' | 'drive' | 'face'
  /** Jumps: height above the higher end, and the shares of the leg spent crouching before and settling after. */
  apex?: number; lead?: number; settle?: number
  /** Clip that takes over from the leap on the way down. */
  into?: string
}
const c = (x: number, y: number, z: number) => () => [x, y, z] as V3
/** Tall screens show one car at a time and dolly along all three, so there he has to run with them. */
export const stage = { tall: false }
const roofRun = () => (stage.tall ? 36 : 22)
const onRoof = (x: () => number) => (p: number): V3 => roof(x())(p)
const roof = (x: number) => (p: number): V3 => [tramX(p) + x, LINE.deck + 0.16 + 4.12, LINE.z + 0.55]
const perch = (() => {
  const q = onRing(RING2, 13.2, 1.7), ca = Math.cos(TOWER.face), sa = Math.sin(TOWER.face)
  return [TOWER.x + q.x * ca + q.z * sa, 78.3, TOWER.z - q.x * sa + q.z * ca] as V3
})()
const step = (i: number, dx = 0) => { const s = STEPS[i]; return c(...toWorld(s.x + dx, s.y, s.z + 1.5)) }
const loose = (p: number): V3 => toWorld(CATCH.x, CATCH.y + catchY(Math.max(p, CATCH.up + 0.022)), CATCH.z)
const role = c(ROLE_X + 17.6, LINE.deck + 0.05, LINE.z + 3.2)
/** Seconds since the visitor made him jump, or null. Residual play: he always lands where he stood. */
export const play = { hop: null as number | null }
export const HOP = 0.7
export function hopY() { const t = play.hop; return t === null || t < 0.1 || t > HOP ? 0 : 6.4 * 4 * ((t - 0.1) / (HOP - 0.1)) * (1 - (t - 0.1) / (HOP - 0.1)) }
/** Keycap travel under the runner's weight. */
export function keySink(p: number) {
  const t = Math.min(1, Math.max(0, (p - KEY_T + 0.0006) / 0.004))
  return 2.1 * t * (2 - t)
}
const onKey = (p: number) => toWorld(STEPS[0].x, STEPS[0].y - keySink(p), STEPS[0].z + 1)
const RUN = G.play, HOPS = 0.0078
onward.at = cruise
export const LEGS: Leg[] = [
  { p0: 0.306, p1: 0.332, a: c(-26, 15.1, -74.6), b: c(-4.5, 15.1, -77.4), how: 'run' },
  { p0: 0.332, p1: 0.352, a: c(-4.5, 15.1, -77.4), b: c(2.2, 0.08, -64), how: 'jump', apex: 3, lead: 0.1, settle: 0.16 },
  { p0: 0.352, p1: 0.391, a: c(2.2, 0.08, -64), b: c(5, 0.08, -100), how: 'run' },
  { p0: 0.391, p1: 0.458, a: c(5, 0.08, -100), b: c(...perch), how: 'jump', apex: 17, lead: 0.085, settle: 0.09 },
  { p0: 0.458, p1: 0.486, a: c(...perch), b: c(...perch), how: 'stand' },
  { p0: 0.486, p1: 0.532, a: c(...perch), b: role, how: 'jump', apex: 30, lead: 0.135, settle: 0.1 },
  { p0: 0.532, p1: 0.555, a: role, b: role, how: 'stand' },
  { p0: 0.555, p1: 0.574, a: role, b: roof(10.5), how: 'jump', apex: 3.4, lead: 0.12, settle: 0.16 },
  { p0: 0.574, p1: 0.587, a: roof(10.5), b: roof(10.5), how: 'surf' },
  { p0: 0.587, p1: 0.616, a: roof(10.5), b: onRoof(roofRun), how: 'run' },
  { p0: 0.616, p1: 0.646, a: onRoof(roofRun), b: onRoof(roofRun), how: 'surf' },
  { p0: 0.646, p1: 0.686, a: onRoof(roofRun), b: roof(41.3), how: 'run' },
  { p0: 0.686, p1: 0.72, a: roof(41.3), b: loose, how: 'jump', apex: 8, lead: 0.13, settle: 0.18 },
  { p0: 0.72, p1: KEY_T + 0.0012, a: loose, b: onKey, how: 'stomp', apex: 16, lead: 0.13, settle: 0.03 },
  { p0: KEY_T + 0.0012, p1: RUN, a: onKey, b: onKey, how: 'stand' },
  { p0: RUN, p1: RUN + HOPS, a: onKey, b: step(1), how: 'jump', apex: 5.5, lead: 0.16, settle: 0.17 },
  { p0: RUN + HOPS, p1: RUN + 2 * HOPS, a: step(1), b: step(2), how: 'jump', apex: 5.5, lead: 0.12, settle: 0.17 },
  { p0: RUN + 2 * HOPS, p1: RUN + 3 * HOPS, a: step(2), b: step(3, -1.4), how: 'jump', apex: 6, lead: 0.12, settle: 0.2 },
  { p0: RUN + 3 * HOPS, p1: 1.008, a: step(3, -1.4), b: step(3, -1.4), how: 'proud' },
  ...popupLegs(step(3, -1.4), PARKED),
  ...clipLegs(),
]
// Close the open-ended pose supplied by the previous district.
LEGS[LEGS.length - 1].p1 = K.start
LEGS.push(...sourceLegs())
LEGS[LEGS.length - 1].p1 = W.lift
LEGS.push(...windowLegs())
/** Position on a leg; jumps are true parabolas between uneven heights, with the feet still during crouch and landing. */
export function legAt(l: Leg, p: number): V3 {
  const t = span(p, l.p0, l.p1), A = l.a(p), B = l.b(p)
  if (l.how !== 'jump' && l.how !== 'stomp') return [mix(A[0], B[0], t), mix(A[1], B[1], t), mix(A[2], B[2], t)]
  const u = flight(l, t)
  const top = Math.max(A[1], B[1]) + (l.apex ?? 2), up = Math.sqrt(top - A[1]), dn = Math.sqrt(top - B[1]), k = up / (up + dn)
  const y = u < k ? top - (top - A[1]) * (1 - u / k) ** 2 : top - (top - B[1]) * ((u - k) / (1 - k)) ** 2
  return [mix(A[0], B[0], u), y, mix(A[2], B[2], u)]
}
export const flight = (l: Leg, t: number) => span(t, l.lead ?? 0, 1 - (l.settle ?? 0))
export const legFor = (p: number) => LEGS.find((l) => p >= l.p0 && p < l.p1)
export const himAt = (p: number): V3 => legAt(legFor(p) ?? LEGS[0], p)
/** Body height in metres. He is drawn larger where the sets are larger, and changes only while he flies. */
const tallC = new Curves([0.391, 0.45, 0.555, 0.574, 0.69, 0.772, T.leap, T.seat], [[2.9], [4.2], [4.2], [3.5], [3.5], [6.3], [6.3], [KART * 2]], [true, true, true, true, true, true, true, true])
export const tallAt = (p: number) => tallC.at(p)[0] + 6.6 * rise(p)

/* ---- Camera ---- */
const S = toWorld
export function cameraKeys(h0: number, aspect: number): Key[] {
  const N: V3 = [TOWER.x + 1.5, 67.4, TOWER.z]
  /**
   * Framing by where he is in the picture: middle of the body at (nx, ny) in half screens, \`d\` metres away.
   * Tall windows have no room for lead space, so there he stays near the middle and a little further off.
   */
  const shot = (p: number, nx: number, ny: number, d: number, yaw: number, pitch: number, roll: number, fov: number, tall: { nx?: number; ny?: number; d?: number; fov?: number } = {}): Key => {
    const f = himAt(p), t = tallAt(p) / 2, R = Math.PI / 180
    const pos = (x: number, y: number, far: number, fv: number): V3 => {
      const k = lens(fv, aspect), v = new THREE.Vector3(x * k * aspect, y * k, -1).multiplyScalar(far).applyEuler(new THREE.Euler(pitch * R, yaw * R, roll * R, 'YXZ'))
      return [f[0] - v.x, Math.max(1.5, f[1] + t - v.y), f[2] - v.z]
    }
    const F = tall.fov ?? fov
    return { p, him: true, pos: pos(nx, ny, d, fov), yaw, pitch, roll, fov, m: { pos: pos(tall.nx ?? nx * 0.4, tall.ny ?? ny, tall.d ?? d * 1.1, F), yaw, pitch, roll, fov: F } }
  }
  const T = 60
  const keys: Key[] = [
    { p: DIVE0, pos: [0, h0, LAND_Z], yaw: YAW0, pitch: -90, hold: true },
    { p: 0.2, pos: [0, 620, LAND_Z], yaw: -9, pitch: -90 },
    { p: 0.226, pos: [0, 168, LAND_Z + 26], yaw: 0, pitch: -74, roll: 0, fov: 50 },
    { p: 0.25, pos: [-4, 58, 122], yaw: -1, pitch: -14, roll: 1.5, fov: 50 },
    { p: 0.272, pos: [-13, 47, 118], at: [6, 27, -300], roll: 0, fov: 48, m: { pos: [-6, 60, 150], at: [2, 30, -300] } },
    { p: 0.302, pos: [-13, 45, 110], at: [6, 26, -300], roll: 0, fov: 48, m: { pos: [-6, 58, 142], at: [2, 30, -300] } },
    { p: 0.332, pos: [1.5, 7.5, -30], at: [-0.5, 12.8, -78], roll: -2, fov: 50, m: { pos: [1.5, 7.5, -20], at: [-2.5, 12.6, -78] } },
    { p: 0.35, pos: [5, 2, -44.5], at: [1.5, 3.8, -90], roll: -4, fov: 52, m: { pos: [5, 2, -42], at: [2, 3.6, -90], roll: -3 } },
    { him: true, p: 0.3945, pos: [9.4, 1.7, -78], at: [6.6, 6, -124], roll: -3, fov: 54, m: { pos: [8, 1.7, -76], at: [5.6, 5.4, -124] } },
    shot(0.406, -0.24, 0, 26, -22, 9, 2, 56),
    shot(0.42, -0.26, 0.34, 34, -30, 13, -1, 55, { ny: 0.25 }),
    shot(0.438, -0.06, 0.62, 58, -38, 18, -4, 50, { ny: 0.42, fov: 46 }),
    { him: true, p: 0.457, pos: [15, 34, -183], at: N, roll: -6, fov: 41.5, m: { pos: [3, 30, -170], at: [TOWER.x + 1, 64, TOWER.z], roll: -5, fov: 38 } },
    { him: true, p: 0.4915, pos: [16.6, 35, -184.6], at: N, roll: -6.6, fov: 40.4, m: { pos: [4.5, 31, -171.5], at: [TOWER.x + 1, 64, TOWER.z], roll: -5.5, fov: 37 } },
    shot(0.501, 0.27, 0.2, 34, -28, 13, -3, 48, { nx: 0.06, fov: 42 }),
    shot(0.5095, 0.29, 0.12, 30, -20, 10, 4, 48, { nx: 0.08, fov: 42 }),
    shot(0.518, 0.33, 0.16, 35, -14, 4, 4, 48, { nx: 0.12, fov: 42 }),
    shot(0.5255, 0.42, 0.24, 44, -9, 3, 1, 47, { nx: 0.4, d: 50, fov: 45 }),
    { him: true, p: 0.533, pos: [ROLE_X - 6, 15.4, -249], at: [ROLE_X, 20.4, LINE.z], roll: -2.4, fov: 46, m: { pos: [ROLE_X, 14, -243], at: [ROLE_X + 1.5, 19, LINE.z], roll: -2, fov: 47 } },
    { him: true, p: 0.553, pos: [ROLE_X - 3, 15.8, -250.5], at: [ROLE_X, 20.4, LINE.z], roll: -2, fov: 45.5, m: { pos: [ROLE_X - 2, 14.2, -244], at: [ROLE_X, 19, LINE.z], roll: -1.6, fov: 47 } },
    shot(0.5695, -0.06, 0.32, 33, -1, 1.5, -1.2, 46, { nx: 0, d: 30, fov: 38 }),
    { p: 0.586, pos: [22, 27.6, -266], at: [22.6, 26.4, LINE.z], rel: true, roll: -1, fov: 46, m: { pos: [11, 26.4, -276], at: [11, 26.2, LINE.z], fov: 33 } },
    { p: 0.614, pos: [21.8, 27.5, -265.6], at: [22.4, 26.4, LINE.z], rel: true, roll: -1, fov: 45.5, m: { pos: [37, 26.4, -276], at: [37, 26.2, LINE.z], fov: 32 } },
    { p: 0.634, pos: [-4, 31.6, -288.5], at: [24, 27.4, -300.5], rel: true, roll: -5, fov: 56, m: { pos: [-2, 32, -287], at: [27, 27.6, -300.5], fov: 54 } },
    { p: 0.65, pos: [2, 29.7, -301.1], at: [T, 27.4, -300], rel: true, roll: 0, fov: 60, m: { fov: 50 } },
    { p: 0.6885, pos: [22, 29.7, -301.2], at: [T + 25, 27.8, -299], rel: true, roll: 0, fov: 56, m: { fov: 48 } },
    shot(0.7, -0.08, -0.02, 26, -88, -2, 2, 54, { fov: 48 }),
    shot(0.7145, -0.12, -0.2, 28, -90, -6, -1.5, 54, { fov: 48 }),
    shot(0.7285, -0.12, -0.16, 31, -92, -5, -0.5, 53, { fov: 48 }),
    shot(0.744, -0.18, 0.02, 40, -94, -2, 1, 52, { fov: 48 }),
    { p: 0.7705, pos: S(-31, 25, 92), at: S(-21.5, 30.5, 0), roll: 0, fov: 50, m: { pos: S(-28, 26, 104), at: S(-20, 28.5, 0), fov: 46 } },
    { p: G.release, pos: S(-22, 25, 88), at: S(-19, 30, 0), fov: 50, hold: true, m: { pos: S(-21, 25, 95), at: S(-18, 30, 0), fov: 46 } },
    ...[G.work, G.test].map(p => ({ p, pos: S(-19, 14, 76), at: S(-17, 16, 26), roll: -2, fov: 50, hold: true, m: { pos: S(-17, 37, 90), at: S(-17, 18, 30), roll: 0, fov: 46 } })),
    ...[G.jump, G.last].map(p => ({ p, pos: S(-13.6, 12, 62), at: S(-12.8, 12, 26), fov: 48, hold: true, m: { pos: S(-16.5, 36, 80), at: S(-16.5, 22.5, 30), fov: 46 } })),
    ...[G.flag + .001, G.play].map((p, i) => ({ p, pos: S(-2, 16, 62 - i), at: S(0, 17, 26), roll: 3, fov: 48, hold: true, m: { pos: S(-8, 31, 69 - i), at: S(-5.6, 22, 14), roll: 2, fov: 46 } })),
    { p: .912, pos: S(-13, 24, 76), at: S(-16, 28, 0), fov: 49, m: { pos: S(-15, 26, 87), at: S(-16, 28, 0), fov: 46 } },
    ...[G.inside, G.back].map(p => ({ p, pos: S(-17, 38, .55 + Math.min(17, 31 / aspect) / lens(46, aspect)), at: S(-17, 38, 0), fov: 46, hold: true })),
    { p: G.editor, pos: S(-17, 38, 79), at: S(-17, 39, 0), fov: 48, m: { pos: S(-17, 38, 99), at: S(-17, 39, 0), fov: 46 } },
    { p: 0.96, pos: S(-10, 25, 104), at: S(-17, 31.5, 0), roll: 0, fov: 52, shift: [-0.525, 0], hold: true, m: { pos: S(-15, 26, 100), at: S(-17, 32, 0), fov: 48, shift: [0, 0.36] } },
    { p: 1, pos: S(-11, 25.4, 103), at: S(-17, 31.5, 0), roll: 0, fov: 52, shift: [-0.525, 0], hold: true, m: { pos: S(-15, 26, 99), at: S(-17, 32, 0), fov: 48, shift: [0, 0.36] } },
    ...popupKeys(shot),
    ...clipKeys(shot),
    ...sourceKeys(),
  ]
  // Offsets are world offsets; keys that count from the tram are brought home first.
  return keys.map((k) => { const h = himAt(k.p); return { ...k, h: k.rel ? [h[0] - tramX(k.p), h[1], h[2]] : h } })
}
`,w5=`import { Kit, M, type Anim, type Mat, type Tone, type V2, type V3 } from '../core/kit'
import { dress } from '../core/materials'
import { rng } from '../core/rand'
import { glyph, type Font } from '../core/text'

export const TOWER = { x: 66, z: -236, face: -0.74 }
/** Galleries are ellipses, broad side to the visitor: a round one hides the first and last letters. */
export const RING1 = { a: 30, b: 15, y: 56 }
export const RING2 = { a: 28, b: 13.5, y: 68.5 }
type Ring = typeof RING1
/** Point and outward angle on the ellipse at arc distance \`s\` from its front. */
export function onRing(g: Ring, s: number, out = 0) {
  let t = 0, acc = 0
  const dt = 0.004 * Math.sign(s || 1)
  while (acc < Math.abs(s)) { acc += Math.hypot(g.a * Math.cos(t), g.b * Math.sin(t)) * Math.abs(dt); t += dt }
  const nx = Math.sin(t) / g.a, nz = Math.cos(t) / g.b, a = Math.atan2(nx, nz)
  return { x: g.a * Math.sin(t) + Math.sin(a) * out, z: g.b * Math.cos(t) + Math.cos(a) * out, a }
}

interface Cut { ch: string; font: Font; plate: Tone; ink: Tone; cap: number; dy: number; rot: number; pad?: number }
/** The one place where cut-out letters are allowed: the owner's name. */
const BURAK: Cut[] = [
  { ch: 'B', font: 'anton', plate: 'bone', ink: 'ink', cap: 8.6, dy: 0.2, rot: 0.045 },
  { ch: 'U', font: 'tight', plate: 'ink', ink: 'bone', cap: 7.6, dy: 0.9, rot: -0.05 },
  { ch: 'R', font: 'wide', plate: 'bone', ink: 'red', cap: 6.5, dy: 0.5, rot: 0.03 },
  { ch: 'A', font: 'anton', plate: 'ink', ink: 'bone', cap: 9.0, dy: 0.1, rot: -0.03 },
  { ch: 'K', font: 'tight', plate: 'bone', ink: 'ink', cap: 7.9, dy: 0.6, rot: 0.06 },
]
const ERDEMCI: Cut[] = [
  { ch: 'E', font: 'tight', plate: 'ink', ink: 'bone', cap: 7.0, dy: 0.3, rot: 0.03 },
  { ch: 'R', font: 'anton', plate: 'bone', ink: 'ink', cap: 7.6, dy: 0.2, rot: -0.045 },
  { ch: 'D', font: 'anton', plate: 'ink', ink: 'bone', cap: 7.2, dy: 0.5, rot: 0.025 },
  { ch: 'E', font: 'anton', plate: 'bone', ink: 'red', cap: 7.9, dy: 0.0, rot: 0.05 },
  { ch: 'M', font: 'tight', plate: 'bone', ink: 'ink', cap: 6.4, dy: 0.6, rot: -0.03 },
  { ch: 'C', font: 'anton', plate: 'ink', ink: 'bone', cap: 7.6, dy: 0.3, rot: 0.04 },
  { ch: 'I', font: 'anton', plate: 'bone', ink: 'ink', cap: 7.8, dy: 0.1, rot: -0.03, pad: 1.5 },
]

const plateMat = (t: Tone): Mat => t === 'ink'
  ? { top: 'g2', lit: 'g1', mid: 'ink', dark: 'ink', under: 'ink', edge: 'bone', w: 0.13 }
  : { top: 'g3', lit: 'g3', mid: 'g2', dark: 'g1', under: 'g1', edge: 'ink', w: 0.16 }

function letters(k: Kit, set: Cut[], ring: Ring, gap: number, seed: number, t0: number) {
  const R = rng(seed)
  const cells = set.map((c) => { const g = glyph(c.ch, c.font, c.cap); return { c, g, w: g.w + 1.3 + (c.pad ?? 0) } })
  const total = cells.reduce((s, x) => s + x.w + gap, -gap)
  let along = -total / 2
  cells.forEach(({ c, g, w }, i) => {
    const { x, z, a } = onRing(ring, along + w / 2)
    along += w + gap
    const s = t0 + i * NAME.step
    k.when({ t0: s, t1: s + 0.018, from: [0, 30, 0] }, () => {
      k.at(x, ring.y + 1.15 + c.dy, z, a, 0.05, c.rot).local(() => {
        const h = c.cap, j = () => R.r(-0.28, 0.28), pad = 0.62
        const quad: V2[] = [[-w / 2 + j(), -pad + j()], [w / 2 + j(), -pad + j()], [w / 2 + j(), h + pad + j()], [-w / 2 + j(), h + pad + j()]]
        k.word = true
        k.extrude(quad, [], 1.15, plateMat(c.plate), { front: c.plate, edges: true, back: true, w: 0.17 })
        k.at(-g.w / 2, 0, 1.15).local(() => {
          for (const isl of g.islands) k.extrude(isl.outer, isl.holes, 0.75, c.ink === 'ink'
            ? { top: 'g2', lit: 'g2', mid: 'g1', dark: 'ink', under: 'ink', edge: 'ink', w: 0.1 }
            : { top: 'g3', lit: 'g3', mid: 'g2', dark: 'g1', under: 'g1', edge: 'ink', w: 0.1 }, { front: c.ink, edges: true, w: 0.1 })
        })
        k.word = false
        // Bolts and the steel that carries the plate.
        for (const sx of [-1, 1]) {
          k.beam([sx * w * 0.28, -1.3, -0.25], [sx * w * 0.28, h * 0.95, -0.25], 0.34, M.steel, { edges: true })
          k.beam([sx * w * 0.28, h * 0.8, -0.3], [sx * w * 0.28, -0.9, -4.6], 0.26, M.steel)
        }
      })
    })
  })
  return total
}

/** When the two rows of the name start to fall, and how far apart the letters are. */
export const NAME = { erdemci: 0.408, burak: 0.4196, step: 0.0036 }

export function tower() {
  const k = new Kit(), R = rng(11)
  const N = 0.402
  k.at(TOWER.x, 0, TOWER.z, TOWER.face)
  const grow = (t0: number, t1: number, y = 0): Anim => ({ t0, t1, grow: [0, 1, 0], pivot: [0, y, 0] })
  // Foot: stepped octagon, buttresses, a door that says how big this is.
  k.when(grow(N - 0.05, N - 0.03), () => {
    k.lathe([[15, 0], [15, 1.4], [13.4, 1.4], [13.4, 2.8], [11.8, 2.8], [11.8, 4.4]], 8, M.concrete)
    k.lathe([[9.6, 4.4], [9.2, 11], [8.2, 12.5]], 16, M.tower, { rings: true, ribs: 2 })
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; k.at(Math.sin(a) * 9.6, 4.4, Math.cos(a) * 9.6, a).local(() => k.block(0, 0, 0, 1.6, 7.5, 2.4, M.tower)) }
    k.at(0, 4.4, 9.5).local(() => { k.block(0, 0, 0.6, 3.4, 5.2, 1.4, M.concrete); k.face([[-1.05, 0, 1.32], [1.05, 0, 1.32], [1.05, 3.6, 1.32], [-1.05, 3.6, 1.32]], M.ink) })
  })
  // Shaft with uneven stone courses.
  k.when(grow(N - 0.038, N - 0.012), () => {
    const prof: V2[] = [[8.2, 12.5], [7.6, 22], [7.2, 33], [6.9, 45], [6.9, 57]]
    k.lathe(prof, 18, M.tower, { rings: false })
    for (let y = 14; y < 56; y += R.r(1.6, 3.1)) {
      const r = 8.2 - Math.min(1.3, (y - 12.5) * 0.035) + 0.03
      const a0 = R.r(0, 6), n = R.i(5, 17)
      for (let i = 0; i < n; i++) { const a = a0 + i * 0.349, b = a + 0.349; k.line([Math.sin(a) * r, y, Math.cos(a) * r], [Math.sin(b) * r, y, Math.cos(b) * r], 0.055, R.chance(0.2) ? 'g2' : 'ink') }
    }
    for (const [a, y] of [[-0.35, 20], [0.2, 27], [0.75, 34], [1.3, 41], [-0.35, 41], [0.2, 48], [-0.9, 30]] as V2[]) {
      const r = 7.75 - (y - 20) * 0.022
      k.at(Math.sin(a) * r, y, Math.cos(a) * r, a).local(() => { k.box(-0.8, 0, -0.5, 1.6, 3.4, 0.75, M.concrete); k.face([[-0.42, 0.4, 0.3], [0.42, 0.4, 0.3], [0.42, 2.9, 0.3], [-0.42, 2.9, 0.3]], M.ink) })
    }
    // Service stair zig-zagging up the lit side.
    for (let i = 0; i < 9; i++) {
      const y = 6 + i * 5, a = -1.15, r = 8.9 - i * 0.13, s = i % 2 ? 1 : -1
      k.at(Math.sin(a) * r, y, Math.cos(a) * r, a).local(() => {
        k.beam([-2.4 * s, 0, 0.8], [2.4 * s, 5, 0.8], 0.5, M.concrete, { edges: true })
        k.rail([-2.4 * s, 0, 1.1], [2.4 * s, 5, 1.1], 1.1, 0.8, 0.05, 'ink')
        k.box(2.4 * s - 0.8, 4.8, -0.8, 1.6, 0.25, 2.1, M.concrete)
      })
    }
  })
  // Two galleries on an umbrella of steel.
  for (const [g, t, y0] of [[RING1, N - 0.018, 46.5], [RING2, N - 0.008, 61.5]] as const) {
    const y = g.y, E = (t: number, q: number): V3 => [Math.sin(t) * (6.6 + (g.a - 6.6) * q), y, Math.cos(t) * (6.6 + (g.b - 6.6) * q)]
    k.when({ t0: t, t1: t + 0.02, grow: [1, 0, 1], pivot: [TOWER.x, 0, TOWER.z] }, () => {
      const n = 44, mt: Mat = { top: 'g2', lit: 'g3', mid: 'g3', dark: 'g2', under: 'g1', edge: 'ink', w: 0.13 }
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, o0 = E(a, 1.12), o1 = E(b, 1.12), i0 = E(a, 0), i1 = E(b, 0)
        const lo = (v: V3): V3 => [v[0], y - 1, v[2]]
        k.face([lo(o0), lo(o1), o1, o0], mt); k.face([i0, o0, o1, i1], mt); k.face([lo(i0), lo(i1), lo(o1), lo(o0)], mt)
        k.line(o0, o1, 0.13); k.line(lo(o0), lo(o1), 0.13)
        k.rail(E(a, 1.1), E(b, 1.1), 1.15, 1.2, 0.05, 'ink')
        const m0 = lo(E(a, 0.5)), m1 = lo(E(b, 0.5)); m0[1] -= 0.05; m1[1] -= 0.05
        k.line(m0, m1, 0.09, 'g2')
      }
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2, s = Math.sin(a) * 6.7, c = Math.cos(a) * 6.7, tip = E(a, 1.02), mid = E(a, 0.52)
        k.beam([s, y0, c], [tip[0], y - 1.1, tip[2]], 0.5, M.ink, { edges: true })
        k.beam([s, y - 1.35, c], [tip[0], y - 1.35, tip[2]], 0.4, M.ink)
        k.beam([mid[0], y0 + (y - 1 - y0) * 0.5, mid[2]], [mid[0], y - 1, mid[2]], 0.28, M.ink)
      }
    })
  }
  // Drums behind the letters and the cap.
  k.when(grow(N - 0.012, N + 0.006, 56), () => {
    k.lathe([[10.5, 56], [10.5, 67.6]], 20, M.night, { ribs: 2 })
    k.lathe([[8.6, 68.5], [8.6, 81], [10.4, 81.8], [10.4, 83]], 20, M.night, { ribs: 2 })
  })
  k.when(grow(N + 0.002, N + 0.016, 83), () => {
    k.lathe([[11, 83], [7.4, 91], [3.2, 101], [0, 109]], 18, { top: 'ink', lit: 'g2', mid: 'ink', dark: 'ink', under: 'ink', edge: 'g2', w: 0.08 }, { ribs: 1, rings: false })
    k.beam([0, 108, 0], [0, 121, 0], 0.32, M.ink)
    for (let i = 0; i < 3; i++) k.line([0, 119, 0], [Math.sin(i * 2.1 + 0.5) * 10.4, 83, Math.cos(i * 2.1 + 0.5) * 10.4], 0.05, 'ink')
  })
  letters(k, ERDEMCI, RING1, 0.3, 5, NAME.erdemci)
  letters(k, BURAK, RING2, 0.2, 9, NAME.burak)
  // Lamps lean out over the top row like a theatre front.
  k.when({ t0: N + 0.034, t1: N + 0.046, grow: [1, 1, 1], pivot: [TOWER.x, 80, TOWER.z] }, () => {
    for (let i = -2; i <= 2; i++) {
      const b = onRing(RING2, i * 6.6 + 0.8, -1.5), f = onRing(RING2, i * 6.6 + 0.8, 4.2)
      k.beam([b.x, 77, b.z], [b.x, 82.4, b.z], 0.2, M.ink); k.beam([b.x, 82.4, b.z], [f.x, 83.2, f.z], 0.2, M.ink)
      k.at(f.x, 82.4, f.z, f.a, 0.5).local(() => { k.block(0, 0, 0, 1.7, 0.7, 1, M.steel); k.face([[-0.75, -0.02, -0.4], [0.75, -0.02, -0.4], [0.75, -0.02, 0.4], [-0.75, -0.02, 0.4]], M.bone, 'bone') })
    }
  })
  k.pop()
  return dress(k.build('tower'), { shadow: true })
}
`,T5=new cr;T5.setAttribute(`position`,new bt([-1,-1,0,3,-1,0,-1,3,0],3));var E5=`varying vec2 v; void main() { v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,e7=class{a;b;view;cam=new wr(-1,1,1,-1,0,1);sim;comp;su;cu;last=new N(-1,-1);at=new N(-1,-1);moved=!1;heat=0;constructor(){let e={type:nr,depthBuffer:!1};this.a=new ni(2,2,e),this.b=new ni(2,2,e),this.view=new ni(2,2,{depthBuffer:!0,generateMipmaps:!0,minFilter:ur}),this.su={uPrev:{value:this.a.texture},uA:{value:new N},uB:{value:new N},uAsp:{value:1.6},uDt:{value:.016},uOn:{value:0},uR:{value:.09},uT:{value:0}},this.cu={uTrail:{value:this.a.texture},uView:{value:this.view.texture},uCode:{value:function(){let e=document.createElement(`canvas`);e.width=e.height=1024;let t=new Ce(e);t.wrapS=t.wrapT=wn,t.colorSpace=``;let n=()=>{let n=e.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,1024,1024),n.fillStyle=`#fff`,n.font=`500 17px "IBM Plex Mono", monospace`,n.textBaseline=`top`;let r=(C5+`
`+w5).split(`
`).filter(e=>e.trim().length>24&&!e.includes(`import`));for(let e=0;e<41;e++)n.fillText(r[(e*3+7)%r.length].slice(0,98),6,e*25+3);t.needsUpdate=!0};return document.fonts.load(`500 17px "IBM Plex Mono"`).then(n,n),t}()},uRes:{value:new N},uT:{value:0},uDpr:{value:1},uKeep:{value:Array.from({length:6},()=>new _t(0,0,-1,-1))}},this.sim=new En(T5,new dt({uniforms:this.su,vertexShader:E5,depthTest:!1,depthWrite:!1,fragmentShader:`
        varying vec2 v; uniform sampler2D uPrev; uniform vec2 uA, uB; uniform float uAsp, uDt, uOn, uR, uT;
        void main() {
          // A slight drift without ripples at the rim.
          vec2 w = vec2(sin(v.y * 19.0 + uT * 1.9) + sin(v.y * 41.0 - uT), cos(v.x * 23.0 * uAsp - uT * 1.6) + sin(v.x * 37.0 + uT)) * 0.009 * uDt;
          vec2 px = 1.0 / vec2(textureSize(uPrev, 0));
          float c = texture2D(uPrev, v + w).r * 0.6 + 0.1 * (texture2D(uPrev, v + w + vec2(px.x, 0.0)).r + texture2D(uPrev, v + w - vec2(px.x, 0.0)).r + texture2D(uPrev, v + w + vec2(0.0, px.y)).r + texture2D(uPrev, v + w - vec2(0.0, px.y)).r);
          c = max(0.0, c * exp(-uDt * 1.7) - uDt * 0.28);
          vec2 p = (v - uA) * vec2(uAsp, 1.0), d = (uB - uA) * vec2(uAsp, 1.0);
          float h = clamp(dot(p, d) / max(dot(d, d), 1e-7), 0.0, 1.0), l = length(p - d * h);
          c = max(c, uOn * (1.0 - smoothstep(uR * 0.15, uR, l)) * 1.05);
          gl_FragColor = vec4(c, 0.0, 0.0, 1.0);
        }`})),this.comp=new En(T5,new dt({uniforms:this.cu,vertexShader:E5,depthTest:!1,depthWrite:!1,transparent:!0,fragmentShader:`
        varying vec2 v; uniform sampler2D uTrail, uView, uCode; uniform vec2 uRes; uniform float uT, uDpr; uniform vec4 uKeep[6];
        void main() {
          vec2 px = v * uRes / uDpr;
          float f = texture2D(uTrail, v).r;
          // Words and controls are never opened: the trail flows round lettering in the world and text on the page.
          // Small copies of the frame give a soft halo round every letter for the price of two reads.
          float l = log2(uDpr), w = textureLod(uView, v, 4.0 + l).a + textureLod(uView, v, 5.0 + l).a;
          f *= 1.0 - smoothstep(0.02, 0.5, w);
          vec2 q = vec2(px.x, uRes.y / uDpr - px.y);
          for (int i = 0; i < 6; i++) { vec4 k = uKeep[i]; if (k.z > 0.0) { vec2 e = abs(q - k.xy - k.zw * 0.5) - k.zw * 0.5; f *= smoothstep(6.0, 34.0, length(max(e, 0.0)) + min(max(e.x, e.y), 0.0)); } }
          float aa = fwidth(f) * 1.2 + 1e-4, m = smoothstep(0.3 - aa, 0.3 + aa, f);
          if (m < 0.004) discard;
          float rim = 1.0 - smoothstep(0.0, aa * 3.4, f - 0.3);
          vec4 x = textureLod(uView, v, 0.0);
          float code = texture2D(uCode, vec2(px.x / 760.0, (px.y + uT * 9.0) / 760.0)).r;
          // Lettering keeps its own face; only the city around it turns to bones.
          vec3 c = mix(vec3(0.05, 0.047, 0.047) + x.rgb + vec3(0.957, 0.945, 0.918) * code * 0.22 * (1.0 - min(1.0, x.g * 1.6)), x.rgb, x.a);
          c = mix(c, vec3(0.91, 0.0, 0.11), rim);
          gl_FragColor = vec4(c, m);
        }`}));for(let e of[this.sim,this.comp])e.frustumCulled=!1}resize(e,t,n){let r=200/t;this.a.setSize(Math.round(e*r),200),this.b.setSize(Math.round(e*r),200),this.view.setSize(e,t),this.cu.uRes.value.set(e,t),this.cu.uDpr.value=n,this.su.uAsp.value=e/t,this.r0=e/t<.8?.062:.1}point(e,t){this.last.x<0&&this.last.set(e,t),this.at.set(e,t),this.moved=!0,this.heat=.95}lift(){this.last.set(-1,-1),this.moved=!1}room=1;r0=.1;get active(){return this.heat>0}step(e,t,n){if(!this.active)return;this.heat-=t;let r=this.su;if(r.uPrev.value=this.a.texture,r.uDt.value=Math.min(t,.05),r.uT.value=n,r.uOn.value=this.moved?.55+.45*this.room:0,r.uR.value=this.r0*(.45+.55*this.room),r.uA.value.copy(this.last),r.uB.value.copy(this.at),this.moved&&this.last.copy(this.at),this.moved=!1,e.setRenderTarget(this.b),e.render(this.sim,this.cam),e.setRenderTarget(null),[this.a,this.b]=[this.b,this.a],this.heat<=0&&this.lift(),this.heat<=0)for(let t of[this.a,this.b])e.setRenderTarget(t),e.setClearColor(0,0),e.clear(),e.setRenderTarget(null)}keep(e){this.cu.uKeep.value.forEach((t,n)=>{let r=e[n];r?t.set(r.x,r.y,r.width,r.height):t.set(0,0,-1,-1)})}composite(e,t){this.cu.uTrail.value=this.a.texture,this.cu.uT.value=t,e.render(this.comp,this.cam)}},t7,n7={},r7={uCalm:un.uCalm,uListen:{value:new F},uTex:{value:null},uUv:{value:new _t},uBox:{value:new _t},uXray:{value:0},uPad:{value:new N},uGrow:{value:new N},uLod:{value:0},uPull:{value:.975}},i7=new dt({uniforms:r7,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vQ; uniform vec4 uBox; uniform vec2 uPad; uniform float uPull; void main() { vQ = position.xy * (1.0 + 2.0 * uPad) - uPad; vec4 mv = modelViewMatrix * vec4(uBox.x + vQ.x * uBox.z, uBox.y - vQ.y * uBox.w, 0.0, 1.0); mv.xyz *= uPull; gl_Position = projectionMatrix * mv; }`,fragmentShader:`
    varying vec2 vQ; uniform vec3 uListen; uniform vec4 uCalm; uniform sampler2D uTex; uniform vec4 uUv; uniform vec2 uGrow; uniform float uXray, uLod; ${_n}
    // Level is given, not derived: at the rim of a frame derivatives jump and the sheet would bleed in as a box.
    float edge(vec2 q) { return all(greaterThan(q, vec2(0.0))) && all(lessThan(q, vec2(1.0))) ? textureLod(uTex, uUv.xy + q * uUv.zw, uLod).a : 0.0; }
    void main() {
      vec2 q=vQ;
      if(uListen.z>0.){
        // A rigid head turn around the collar. The hem stays on the seat.
        float a=uListen.x*(1.-smoothstep(.32,.47,q.y));
        float c=cos(a),s=sin(a);
        vec2 centre=vec2(.485,.38);
        q=centre+mat2(c,s,-s,c)*(q-centre);
        q.y+=uListen.y*(1.-smoothstep(.28,.89,q.y));
      }
      vec2 uv = uUv.xy + clamp(q, 0.0, 1.0) * uUv.zw;
      vec4 t = uLod > 0.0 ? textureLod(uTex, uv, uLod) : crisp(uTex, uv);
      if (any(lessThan(q, vec2(0.0))) || any(greaterThan(q, vec2(1.0)))) t = vec4(0.0);
      // Small, his drawn border thins to nothing. It is grown here so it never falls under a readable width.
      if (uGrow.x > 0.0 && t.a < 0.99) {
        float o = 0.0;
        for (int i = 0; i < 12; i++) { float a = float(i) * 0.5236; vec2 d = vec2(cos(a), sin(a)); o = max(o, max(edge(q + d * uGrow), edge(q + d * uGrow * 0.5))); }
        t += vec4(0.957, 0.945, 0.918, 1.0) * o * (1.0 - t.a);
      }
      if (t.a < 0.01) discard;
      t.rgb *= mix(vec3(1.0), vec3(0.2, 0.21, 0.32), uCalm.w);
      if (uXray > 0.5) { float l = dot(t.rgb, vec3(0.33)), g = length(vec2(dFdx(l), dFdy(l))) + length(vec2(dFdx(t.a), dFdy(t.a))); t.rgb = mix(vec3(0.05, 0.047, 0.047), vec3(0.957, 0.945, 0.918), clamp(g * 2.2, 0.0, 1.0)) * t.a; }
      gl_FragColor = t;
    }`}),a7=new cr;a7.setAttribute(`position`,new bt([0,0,0,1,0,0,1,1,0,0,1,0],3)),a7.setIndex([0,1,2,0,2,3]);var o7=new En(a7,i7);o7.renderOrder=6,o7.frustumCulled=!1;var s7=new En(new et(1,28),new dt({vertexShader:`void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); mv.xyz *= 0.982; gl_Position = projectionMatrix * mv; }`,fragmentShader:`void main() { gl_FragColor = vec4(vec3(0.0392), 1.0); }`,depthWrite:!1}));s7.renderOrder=5,s7.frustumCulled=!1;var c7=new mi;c7.add(s7,o7);var l7=!1;async function u7(e){l7=e,t7=await(await fetch(`/art/runner/runner.json`)).json(),await d7(!1)}async function d7(e){await Promise.all(Object.entries(t7.sheets).filter(([,t])=>!!t.lazy===e).map(async([e,t])=>{let n=await(await fetch(`/art/runner/`+t.src)).blob(),r=l7?.5:1,i=await createImageBitmap(n,{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`,resizeWidth:t.size[0]*r,resizeHeight:t.size[1]*r,resizeQuality:`high`}),a=rd(new _i(i));a.flipY=!1,a.generateMipmaps=!0,a.minFilter=ur,a.anisotropy=4,a.needsUpdate=!0,n7[e]=a}))}var f7=()=>Object.values(n7),p7=new F,m7=new F,h7=new F,g7=new F,_7=new F,v7=new hr,y7=(e,t)=>{let n=t7.clips[e].frames;return n[(Math.floor(t)%n.length+n.length)%n.length]},b7=(e,t)=>{for(let[n,r]of t)if(e<n)return r;return t[t.length-1][1]},x7={leg:null,want:0,phase:0},S7=null;function C7(e,t,n,r,i,a,o=null){let s=Sf(e);if(c7.visible=!!s&&!!t7,!s||!t7)return;p7.set(...bf(s,e));let c=s.a(e),l=s.b(e),u=p7.y;n.matrixWorld.extractBasis(m7,h7,g7),s.how===`surf`?_7.set(1,0,0):s.how===`drive`||s.how===`face`?_7.set(0,0,1):_7.set(l[0]-c[0],0,l[2]-c[2]);let d=_7.length(),f=d>1e-4?_7.dot(m7)/d:1,p=function(e,t,n,r,i,a){let o=z(t,e.p0,e.p1);if(e.how===`run`){let n=e.a(t),a=e.b(t),s=Math.hypot(a[0]-n[0],a[2]-n[2])*o,c=r?`run-side`:`run-back`,l=t7.clips[c];return y7(c,function(e,t,n){if(n===0)return x7.leg=null,t;(x7.leg!==e||x7.want===t)&&(x7.leg=e,x7.want=x7.phase=t);let r=t-x7.want,i=15*n;return x7.want=t,x7.phase+=Math.max(-i,Math.min(i,r)),x7.phase}(e,s/(Tf(t)*l.stride)*l.frames.length,i))}if(e.how===`drive`){if(t<B.seat+.0014)return`jump-in-2`;if(a>.93)return t<B.go+.001?`drive-side-3`:`drive-side-1`;if(a>.63)return`jump-in-2`;let e=rr(t).turn;return e<-.07?`drive-back-1`:e>.07?`drive-back-2`:t>1.387&&t<1.4?`drive-back-3`:`drive-back-0`}if(e.how===`face`)return y7(`face-up`,n*4);if(e.how===`reins`)return`ride-side-0`;if(e.how===`surf`)return y7(r?`ride-side`:`ride-back`,n*7);if(e.how===`proud`){let e=pf.hop;return t>=.772&&e!==null?b7(e,[[.1,`stomp-hit`],[.7,`stomp-up`],[.82,`stomp-hit`],[9,`stomp-rise`]]):`stomp-proud`}if(e.how===`stand`)return e.p0>.772&&t<.784?t<.779?`stomp-hit`:`stomp-rise`:y7(`perch`,n*1.3);let s=e.lead??0,c=1-(e.settle??0),l=xf(e,o);return o<s?o<s*.55?`leap-rise`:`leap-land`:o>=c&&e.into?`${e.into}-1`:o>=c?e.how===`stomp`?`stomp-hit`:o<c+(1-c)*.6?`leap-land`:`leap-rise`:e.into&&l>.6?`${e.into}-0`:e.how===`stomp`?b7(l,[[.14,`leap-takeoff`],[.42,`leap-stretch`],[.56,`leap-tuck`],[2,`stomp-up`]]):(e.apex??0)>10?b7(l,[[.07,`leap-takeoff`],[.58,`leap-stretch`],[.74,`leap-tuck`],[2,`leap-fall`]]):b7(l,[[.18,`leap-takeoff`],[.68,`leap-stretch`],[2,`leap-fall`]])}(s,e,t,Math.abs(f)>.62,r,f),m=e>=1.709&&e<=1.7145;if(m||(S7=null),r7.uListen.value.set(0,0,0),p===`drive-back-0`&&t>0&&(e>1.51&&e<1.586||e>1.66&&e<1.718)){let n=e<1.6?z(e,1.51,1.518)*(1-z(e,1.58,1.586)):z(e,1.66,1.674)*(1-z(e,1.7145,1.718)),r=Math.floor((o??t)*12)/12,i=e<1.6?.08:.16*Math.cos(1.28*r),a=Math.max(0,Math.cos(r*Math.PI*(e<1.6?2.85:3)));if(r7.uListen.value.set((i-.075*a)*n,n*(.011*Math.sin(r*2.1)-.032*a),1),m){S7??=t;let e=t-S7;e>.58&&e<1.37&&(p=`drive-back-3`,r7.uListen.value.z=0)}}let h=t7.frames[p],g=t7.sheetOf[p],_=t7.sheets[g].size;if(!n7[g]){c7.visible=!1;return}s.how===`proud`&&(p7.y+=mf());let v=Tf(e),y=v/t7.unit;r7.uTex.value=n7[g],r7.uUv.value.set(h[0]/_[0],h[1]/_[1],h[2]/_[0],h[3]/_[1]),r7.uBox.value.set(-h[4]*y,h[5]*y,h[2]*y,h[3]*y);let b=v*i/(2*Math.tan(n.fov*Math.PI/360)*p7.distanceTo(n.position)),x=Math.max(0,2.7*a-b*.0135)/b*t7.unit;r7.uLod.value=Math.max(0,Math.log2(t7.unit*n7[g].image.width/(_[0]*b))-.35),r7.uGrow.value.set(x/h[2],x/h[3]),r7.uPad.value.set((x+1)/h[2],(x+1)/h[3]),h7.set(0,1,0).addScaledVector(g7,-g7.y).normalize(),m7.crossVectors(h7,g7);let S=z(e,s.p0,s.p1),C=s.how===`jump`||s.how===`stomp`?xf(s,S):0,w=C>0&&C<1,T=w?(.5-C)*(s.into?.1:.36):s.how===`drive`?-.8*rr(e).turn:0;r7.uPull.value=p===`jump-in-1`?1.012:s.how===`drive`?.998:.975,v7.makeBasis(m7,h7,g7),o7.quaternion.setFromRotationMatrix(v7),o7.rotateZ(T),o7.position.copy(p7);let E=w?Math.max(1-C/.2,1-(1-C)/.4,0):1,D=s.how===`proud`?1-.5*W(mf()/6):1;if(s7.visible=E>.02&&s.how!==`drive`,w){let e=C<.5?c:l;s7.position.set(e[0],e[1]+.05,e[2])}else s7.position.set(p7.x,u+.05,p7.z);let O=v/b*2.5*a;s7.quaternion.copy(o7.quaternion),T&&s7.rotateZ(-T),s7.scale.set(v*.3*E*D,Math.max(O,v*.27*.42*Math.abs(g7.y))*Math.min(1,E*1.6),1)}var w7=48e3,T7=Math.PI*2,Y=(e,t)=>[new Float32Array(Math.ceil(e*t)),new Float32Array(Math.ceil(e*t))];function E7(e,t,n,r,i=1,a=0,o=0){let s=Math.round(n*t),c=Math.min(1,1-a),l=Math.min(1,1+a);for(let[n,a,u]of r){let r=Math.min(e[0].length-s,Math.round(a*t*7)),d=Math.exp(-1/(a*t)),f=u*i,p=0;for(let i=0;i<r;i++){p+=T7*n*(1+o*Math.exp(-i/t/.03))/t;let r=Math.sin(p)*f*Math.min(1,i/(4e-4*t));e[0][s+i]+=r*c,e[1][s+i]+=r*l,f*=d}}}function e9(e,t,n){let r=U(n.seed??7),i=Math.round(n.at*t),a=Math.min(e[0].length-i,Math.round(n.len*t)),[o,s]=n.hi??[18e3,18e3],[c,l]=n.lo??[20,20],[u,d]=n.pan??[0,0],f=0,p=0,m=0,h=0;for(let g=0;g<a;g++){let _=g/a,v=1-Math.exp(-T7*o*(s/o)**_/t),y=1-Math.exp(-T7*c*(l/c)**_/t);f+=(r()*2-1-f)*v,p+=(f-p)*v,m+=(p-m)*y,h+=(p-m-h)*y;let b=(p-m-h)*n.gain*n.env(_),x=u+(d-u)*_;e[0][i+g]+=b*Math.min(1,1-x),e[1][i+g]+=b*Math.min(1,1+x)}}var t9=e=>t=>Math.exp(-t*e)*Math.min(1,t*200)*Math.min(1,(1-t)*30),n9=e=>t=>t<e?(t/e)**1.6:((1-t)/(1-e))**1.8;function X(e,t,n,r=1){let i=0;for(let t of e)for(let e=0;e<t.length;e++)t[e]=Math.tanh(t[e]*r),i=Math.max(i,Math.abs(t[e]));let a=Math.round(.012*t);for(let t of e)for(let e=0;e<t.length;e++)t[e]*=n/(i||1)*Math.min(1,(t.length-1-e)/a);return e}function Z(e,t,n,r,i,a,o,s){let c=Math.round(n*t),l=Math.min(e[0].length-c,Math.round(r*t*6)),u=1-Math.exp(-T7*o/t),d=Math.min(1,1-a),f=Math.min(1,1+a),p=0,m=0,h=i,g=Math.exp(-1/(r*t));for(let t=0;t<l;t++){let n=s()*2-1;p+=(n-p)*u,m+=(p-m)*.035,e[0][c+t]+=(p-m)*h*d,e[1][c+t]+=(p-m)*h*f,h*=g}}function r9(e,t,n,r,i,a,o,s,c=[0,0]){let l=U(s);for(let s=0;s<i;s++){let i=l(),s=o(i)*a*l()**2*1.6;s>.002&&Z(e,t,n+i*r,l.r(3e-4,.0016),s,c[0]+(c[1]-c[0])*i+l.r(-.25,.25),l.r(3500,12e3),l)}}var i9=[[196,.02,.9],[440,.012,.42],[1175,.005,.25]];function a9(e,t,n,r,i=1,a=0){let o=U(3+Math.round(n*977));E7(e,t,n,i9.map(([e,t,n])=>[e/r,t*r**1.1,n]),i,a),Z(e,t,n,.011*r,1.5*i,a,1700/r**.6,o),Z(e,t,n,.0022*r**.5,1.5*i,a,9e3/r**.4,o)}function o9(e,t,n,r,i,a){let o=U(i);for(let i=0;i<r;i++){let s=(i/r)**1.35*n*.6+(i?o.r(-.008,.012):0),c=(1-.6*i/r)*o.r(.7,1),l=a[0]+(a[1]-a[0])*i/r;for(let[n,r]of[[0,1],[o.r(.003,.006),.7],[o.r(.009,.015),.4]])Z(e,t,s+n,o.r(8e-4,.0018),2.2*c*r,l,14e3,o),Z(e,t,s+n,o.r(.005,.01),1.5*c*r,l,o.r(1100,2300),o)}r9(e,t,0,n,260,.5,e=>(1-e)**2,i+40,a)}var s9=(e,t,n,r,i,a)=>E7(e,t,n,[[r,i,1],[r*1.72,i*.45,.35]],a,0,.9);function c9(e,t,[n,r],i){let a=Y(e,t+.12),o=Math.round(e*t),s=U(i),c=[[190,.9,5],[430,.75,6],[1150,.34,5]],l=c.map(()=>[0,0]),u=0,d=0;for(let t=0;t<o;t++){let i=t/o,f=n*(r/n)**i,p=Math.min(1,i/.12)**1.4*(1-i)**.9;u+=34*f*(1+.12*Math.sin(t/e*40))/e;let m=Math.exp(-(u%1*5)),h=(s()*2-1)*(.35+1.5*m)+(m-.2)*.5,g=0;c.forEach(([t,n,r],i)=>{let a=2*Math.sin(Math.min(.24,Math.PI*t*f/e)),o=l[i];o[0]+=a*o[1],o[1]+=a*(h-o[0]-o[1]/r),g+=o[1]*n}),d+=(h-d)*.5,g=Math.tanh(1.7*(g+.07*d))*p,a[0][t]+=g,a[1][t]+=g}return X(a,e,.8)}var l9={tap:e=>{let t=Y(e,.16),n=U(2);return Z(t,e,0,7e-4,2.4,0,16e3,n),Z(t,e,.0025,.003,1.2,0,5200,n),a9(t,e,.004,.8,.8),Z(t,e,.052,6e-4,.5,0,14e3,n),X(t,e,.7,1.4)},press:e=>{let t=Y(e,.34),n=t[0].length;s9(t,e,.012,74,.05,1),e9(t,e,{at:0,len:.12,lo:[90,70],hi:[700,240],gain:1.8,env:e=>Math.min(1,e*12)*Math.exp(-e*4)*Math.min(1,(1-e)*20),seed:156}),E7(t,e,.012,[[212,.016,.34],[495,.008,.14]]);for(let r of t)for(let t=0;t<n;t++)r[t]*=Math.min(1,t/(.012*e))**1.5;return X(t,e,.6)},type:e=>{let t=Y(e,.4);return a9(t,e,0,1.6),X(t,e,.42,1.2)},key:e=>{let t=Y(e,.5);return a9(t,e,0,1.25),s9(t,e,0,62,.085,.8),X(t,e,.62,1.6)},crack:e=>{let t=Y(e,.8);{let n=U(20);for(let[r,i]of[[0,1],[.03,.7],[.09,.5]])Z(t,e,r,.03,2.2*i,0,520,n)}return o9(t,e,.72,8,21,[.15,-.6]),s9(t,e,.004,46,.14,1.1),X(t,e,.66,1.5)},split:e=>{let t=Y(e,.6);return o9(t,e,.07,3,21,[.15,0]),o9(t,e,.55,5,77,[-.1,.5]),X(t,e,.5,1.2)},shell:e=>{let t=Y(e,1.3),n=U(9);for(let r=0;r<150;r++){let r=n()**1.7*.75,i=(1-r/.8)*n.r(.3,1),a=n.r(-.8,.8);Z(t,e,r,n.r(6e-4,.003),1.4*i,a,n.r(5e3,15e3),n)}return e9(t,e,{at:0,len:.5,lo:[1200,2600],gain:.9,env:t9(6),seed:31}),X(t,e,.5,1.2)},tear:e=>{let t=Y(e,1.3),n=U(81);s9(t,e,0,41,.11,1);let r=0;for(;r<1.1;){let i=(1-r/1.25)*n.r(.5,1),a=n.r(-.3,.3);Z(t,e,r,n.r(.004,.011),1.6*i,a,n.r(260,900),n),n.chance(.35)&&Z(t,e,r,.001,.5*i,a,6e3,n),r+=n.r(.012,.034)}return X(t,e,.6,1.5)},arrive:e=>{let t=Y(e,.9);return s9(t,e,0,37,.19,1),e9(t,e,{at:0,len:.6,hi:[420,120],gain:2.6,env:t9(6),seed:12}),r9(t,e,.02,.5,40,.12,e=>1-e,13),X(t,e,.6,1.3)},land:e=>{let t=Y(e,.32);s9(t,e,0,74,.05,1),e9(t,e,{at:0,len:.11,hi:[900,260],gain:2.4,env:t9(6),seed:15}),e9(t,e,{at:.004,len:.07,lo:[2400,3200],gain:.28,env:t9(5),seed:16});{let n=U(17);Z(t,e,0,.0016,1.1,0,9e3,n),Z(t,e,.018,.004,.5,0,3500,n)}return X(t,e,.5,1.4)},roof:e=>{let t=Y(e,.5);return s9(t,e,0,82,.05,.9),E7(t,e,0,[[330,.07,.5],[494,.05,.35],[784,.045,.22],[1210,.03,.14],[2090,.016,.1]],.9),e9(t,e,{at:0,len:.08,hi:[1400,400],gain:1.6,env:t9(6),seed:18}),X(t,e,.5,1.3)},giant:e=>{let t=Y(e,.9),n=U(70);return E7(t,e,0,[[71,.075,1],[118,.06,.7],[187,.045,.5],[301,.02,.28]],1,0,.25),e9(t,e,{at:.004,len:.16,lo:[90,60],hi:[420,170],gain:1.4,env:t9(6),seed:71}),Z(t,e,0,.004,.8,0,2400,n),Z(t,e,.062,.011,.7,.1,900,n),E7(t,e,.062,[[142,.03,.5],[233,.02,.3]],.5,.1),X(t,e,.72,1.5)},seat:e=>{let t=Y(e,.4),n=U(80);return s9(t,e,0,82,.055,1),e9(t,e,{at:0,len:.12,lo:[140,100],hi:[1100,300],gain:2.6,env:t9(6),seed:81}),Z(t,e,0,.007,.9,0,1200,n),Z(t,e,.052,.0012,.9,.2,6500,n),E7(t,e,.052,[[2900,.008,.12],[4350,.005,.08]],1,.2),X(t,e,.55,1.4)},shoe:e=>{let t=Y(e,.35),n=U(82);return E7(t,e,0,[[196,.03,.9],[612,.018,.6],[1430,.012,.42],[2710,.008,.28]]),Z(t,e,0,.0012,1.6,0,8e3,n),Z(t,e,.004,.006,.8,0,1700,n),s9(t,e,0,98,.04,.7),X(t,e,.58,1.6)},rein:e=>{let t=Y(e,.36),n=U(83);for(let r=0;r<9;r++)Z(t,e,.0055*r*(1-r*.03),.0016,.18+r*.05,.2-r*.03,2600,n);return Z(t,e,.052,.0035,1.9,0,5200,n),Z(t,e,.054,.012,1,0,900,n),E7(t,e,.052,[[164,.03,.5],[331,.016,.25]]),X(t,e,.52,1.5)},pin:e=>{let t=Y(e,.4),n=U(84);return Z(t,e,0,9e-4,1.7,0,9500,n),E7(t,e,0,[[870,.014,.5],[2140,.012,.34],[3480,.008,.2]]),s9(t,e,.03,70,.07,1.1),Z(t,e,.03,.004,1.5,0,3200,n),E7(t,e,.03,[[238,.03,.6],[1210,.012,.3]]),X(t,e,.62,1.6)},rip:e=>{let t=Y(e,.7),n=U(72),r=0;for(;r<.52;){let i=r/.52,a=(.3+.7*i)*(n.chance(.2)?1.5:n.r(.3,.9)),o=.3-.6*i;Z(t,e,r,n.r(.001,.004),1.5*a,o,n.r(900,3200),n),n.chance(.3)&&Z(t,e,r,n.r(.004,.009),1.1*a,o,n.r(380,800),n),r+=n.r(.003,.02)*(1.7-i)}return Z(t,e,.53,.02,1.7,-.3,700,n),Z(t,e,.53,.003,1.1,-.3,4500,n),X(t,e,.45,1.3)},grip:e=>{let t=Y(e,.75),n=U(73),r=0;for(;r<.62;){let i=r/.62,a=Math.sin(Math.min(1,i*1.6)*Math.PI/2)*(1-i)**.7;Z(t,e,r,n.r(.0015,.006),1.2*a,n.r(-.35,.35),n.r(700,2600),n),r+=.0105*(1-.72*i)*n.r(.6,1.5)}return e9(t,e,{at:0,len:.5,lo:[120,200],hi:[420,900],gain:.9,env:n9(.3),seed:74}),X(t,e,.42,1.2)},latch:e=>{let t=Y(e,.2),n=U(75);return Z(t,e,0,8e-4,1.4,0,9e3,n),E7(t,e,0,[[2350,.006,.12],[3620,.004,.08]]),Z(t,e,.034,.0012,1,0,5200,n),Z(t,e,.036,.006,.7,0,1300,n),Z(t,e,.09,6e-4,.35,0,11e3,n),X(t,e,.4,1.2)},bell:e=>{let t=Y(e,1.6),n=[[440,.16,.16],[880,.3,.6],[1046.5,.2,.22],[1760,.15,.34],[2411,.085,.2],[3730,.04,.12]];return E7(t,e,0,n,1,.12),E7(t,e,.17,n,.8,.12),X(t,e,.34)},ferry:e=>{let t=Y(e,2.6),n=t[0].length,r=new Float32Array(n);for(let[t,i,a]of[[82.41,1,0],[82.9,.7,1],[123.47,.6,2],[164.81,.35,3]]){let o=0,s=0;for(let c=0;c<n;c++){let n=c/e,l=Math.min(1,n/.28)**1.5*Math.min(1,Math.max(0,(1.75-n)/.5)),u=(n*(t*(1-.018*Math.exp(-n/.12)))+a*.23)%1;o+=(u*2-1-o)*.055,s+=(o-s)*.055,r[c]+=s*i*l}}for(let[i,a,o]of[[0,1,0],[170,.42,-.7],[310,.26,.7],[520,.13,-.4]]){let s=Math.round(i/1e3*e);for(let e=s;e<n;e++){let n=r[e-s]*a;t[0][e]+=n*Math.min(1,1-o),t[1][e]+=n*Math.min(1,1+o)}}return X(t,e,.3)},sheet:e=>{let t=Y(e,.5),n=U(22),r=0;for(;r<.34;){let i=r/.34,a=n.r(.35,1)*(.5+.5*i);Z(t,e,r,n.r(.003,.009),.9*a,.4-.8*i,n.r(500,1500),n),n.chance(.6)&&Z(t,e,r+n.r(0,.006),.0011,.8*a,.4-.8*i,n.r(3e3,7e3),n),r+=n.r(.012,.05)*(1.3-.7*i)}return Z(t,e,.35,.02,1.3,-.4,420,n),Z(t,e,.352,.004,.7,-.4,2600,n),X(t,e,.36,1.3)},cleave:e=>{let t=Y(e,1.2),n=U(100);s9(t,e,0,44,.16,1.2),E7(t,e,0,[[131,.1,.7],[207,.075,.5],[349,.05,.36],[811,.03,.2],[1370,.02,.12]],1,.1),Z(t,e,0,.003,2,0,5200,n),Z(t,e,.006,.03,1.5,0,700,n);for(let r=0;r<26;r++)Z(t,e,.05+n()**1.6*.6,n.r(.002,.008),n.r(.1,.5),n.r(-.7,.7),n.r(500,2600),n);return X(t,e,.9,2)},clink:e=>{let t=Y(e,.3);return Z(t,e,0,5e-4,1.4,.1,15e3,U(101)),E7(t,e,0,[[2890,.03,.6],[4470,.022,.45],[6910,.012,.25]],1,.1),X(t,e,.45)},peel:e=>{let t=Y(e,.62),n=U(102),r=0;for(;r<.5;){let i=r/.5,a=.55+.45*Math.sin(i*2.6);Z(t,e,r,n.r(6e-4,.0016),1.4*a*n.r(.6,1),.1+.5*i,n.r(3e3,6500)*(1+.5*i),n),n.chance(.4)&&Z(t,e,r,.0035,.7*a,.1+.5*i,1100,n),r+=n.r(.0026,.0052)*(1.15-.4*i)}return Z(t,e,.515,.0045,2,.6,2600,n),X(t,e,.6,1.6)},pipes:e=>{let t=Y(e,1.5),n=U(103),r=t[0].length;for(let i=0;i<5;i++){let a=[82.4,123.5,164.8,246.9,329.6][i],o=.03*i,s=-.5+.25*i,c=0,l=0,u=0;for(let d=Math.round(o*e);d<r;d++){let r=d/e-o,f=a*2**(-(.32+.05*i)*Math.min(1.3,r/.62)**1.7),p=Math.min(1,r/.02)*Math.exp(-r*3.1);c+=T7*f/e,l+=T7*f*1.006/e;let m=Math.sin(c)+.5*Math.sin(2*l)+.36*Math.sin(3*c)+.2*Math.sin(5*l)+(n()-.5)*.7;u+=(m-u)*.28,t[0][d]+=u*p*.2*(1-s),t[1][d]+=u*p*.2*(1+s)}}for(let r=0;r<6;r++){let i=r*.055,a=171*.84**r,o=-.6+.24*r;E7(t,e,i,[[a,.045,.7],[a*2.76,.026,.42],[a*5.4,.013,.22]],1,o),Z(t,e,i,.006,1.3,o,2100,n)}return s9(t,e,0,52,.12,1.3),Z(t,e,0,.014,2.2,-.2,2100,n),Z(t,e,.007,.009,1.7,.1,3300,n),X(t,e,.85,1.7)},horn:e=>{let t=Y(e,1.2),n=U(105);return o9(t,e,.11,4,106,[.1,.3]),Z(t,e,0,.018,1.9,.1,900,n),Z(t,e,.028,.012,1.3,.15,1300,n),E7(t,e,0,[[163,.035,1],[287,.022,.7],[610,.01,.4]]),s9(t,e,0,61,.09,1.1),s9(t,e,.34,49,.1,.9),Z(t,e,.34,.022,1.1,.3,560,n),Z(t,e,.47,.012,.5,.35,900,n),X(t,e,.88,2)},knee:e=>{let t=Y(e,1.1),n=U(107);s9(t,e,0,47,.15,1.3),Z(t,e,0,.02,1.4,0,620,n),Z(t,e,0,.013,2.3,0,1900,n),Z(t,e,.009,.008,1.7,-.2,3e3,n);for(let[r,i,a]of[[0,1,180],[.036,.8,236],[.09,.55,292],[.17,.36,214],[.26,.2,330]])E7(t,e,r,[[a,.04,.5*i],[a*2.71,.022,.34*i],[a*5.2,.011,.2*i]],1,-.2+r),Z(t,e,r,.003,1.1*i,-.2+r,3600,n);return X(t,e,.9,2)},slash:e=>{let t=Y(e,.9),n=U(108);return Z(t,e,0,.0011,2.4,-.2,15e3,n),e9(t,e,{at:0,len:.2,lo:[2600,700],hi:[15e3,3600],gain:3,env:t9(5),pan:[-.7,.7],seed:109}),s9(t,e,.004,54,.12,1.9),E7(t,e,.004,[[131,.07,1],[218,.05,.7],[407,.026,.45],[2210,.022,.24],[3390,.024,.2]],1,-.1),Z(t,e,.004,.034,2,0,520,n),Z(t,e,.03,.02,1.1,.2,900,n),X(t,e,.95,2.2)},fallen:e=>{let t=Y(e,2.4),n=U(141);s9(t,e,0,33,.3,2),s9(t,e,0,57,.17,1.4),Z(t,e,0,.07,2.2,0,360,n),Z(t,e,0,.012,1.8,0,1500,n),E7(t,e,0,[[119,.1,.7],[203,.06,.5]]),s9(t,e,.29,43,.16,1.2),Z(t,e,.29,.04,1.3,.2,480,n),e9(t,e,{at:0,len:1.9,lo:[40,40],hi:[900,120],gain:2.6,env:t9(4),seed:110});for(let r=0;r<46;r++){let r=.07+n()**1.5*1.3,i=n.r(.12,.6),a=n.r(-.8,.8),o=n.chance(.3);Z(t,e,r,o?n.r(.014,.03):n.r(.002,.008),(o?1.2:.8)*i,a,o?n.r(260,700):n.r(900,3200),n)}return X(t,e,.97,2.1)},swing:e=>{let t=Y(e,.85);return e9(t,e,{at:0,len:.8,lo:[70,180],hi:[420,1500],gain:3.2,env:n9(.42),pan:[-.95,.95],seed:142}),e9(t,e,{at:.06,len:.62,lo:[700,1900],hi:[1900,6e3],gain:1.3,env:n9(.5),pan:[-.95,.95],seed:143}),X(t,e,.7,1.5)},smash:e=>{let t=Y(e,1),n=U(153);s9(t,e,0,56,.11,1.9),Z(t,e,0,.036,2.2,.1,480,n),Z(t,e,0,.009,1.8,.1,1700,n),E7(t,e,0,[[143,.05,.9],[251,.032,.6],[470,.018,.4]],1,.1);for(let r=0;r<40;r++){let r=.03+n()**1.7*.7;Z(t,e,r,n.r(.0012,.006),n.r(.1,.55)*(1-r/.8),n.r(-.2,.9),n.r(900,4200),n)}return X(t,e,.9,2)},groan:e=>c9(e,.27,[1.15,.86],154),moan:e=>c9(e,.52,[1,.6],155),scrape:e=>{let t=Y(e,.7),n=U(144),r=0;for(;r<.55;){let i=r/.55,a=Math.sin(i*Math.PI)**.6;Z(t,e,r,n.r(.0012,.003),a*n.r(.4,1),-.4+.8*i,n.r(1500,3400),n),n.chance(.3)&&E7(t,e,r,[[1830,.006,.18*a],[2970,.005,.12*a]],1,-.4+.8*i),r+=n.r(.005,.013)}return X(t,e,.42,1.5)},stuck:e=>{let t=Y(e,1.1),n=U(145);Z(t,e,0,.004,2,0,2600,n),Z(t,e,0,.026,2.2,0,620,n),Z(t,e,.03,.012,1.3,.2,1500,n),s9(t,e,0,62,.08,1.4);for(let[n,r,i]of[[247,.09,.55],[409,.12,.45],[677,.1,.34],[1310,.06,.2]]){let a=0,o=Math.round(.8*e);for(let s=0;s<o;s++){let o=s/e;a+=T7*n*(1+.004*Math.sin(T7*17*o))/e;let c=Math.sin(a)*i*Math.exp(-o/r)*(.75+.25*Math.cos(T7*17*o));t[0][s]+=c,t[1][s]+=c}}return X(t,e,.6,1.5)},foot:e=>{let t=Y(e,.22),n=U(111);return Z(t,e,0,.0018,1.8,0,4200,n),Z(t,e,.002,.009,1.2,0,1250,n),E7(t,e,0,[[238,.011,.5],[2714,.0035,.16]]),Z(t,e,.031,.0013,.9,.05,5600,n),Z(t,e,.034,.006,.5,.05,1700,n),X(t,e,.62,1.7)},hammer:e=>{let t=Y(e,.5),n=U(112);return Z(t,e,0,6e-4,2.8,0,15e3,n),Z(t,e,5e-4,.012,1.7,0,1100,n),E7(t,e,0,[[213,.03,.6],[2873,.055,.34],[4519,.045,.34],[6240,.03,.26],[8810,.016,.16]]),X(t,e,.75,1.8)},shove:e=>{let t=Y(e,.6),n=U(113),r=0;for(;r<.5;){let i=r/.5;Z(t,e,r,n.r(.004,.009),n.r(.4,1)*(.5+.5*Math.sin(i*3.1)),-.3+.6*i,n.r(700,1700),n),r+=n.r(.012,.026)*(1.2-.5*i)}return X(t,e,.42,1.4)},glass:e=>{let t=Y(e,1.7),n=U(114);Z(t,e,0,.0012,2.4,0,14e3,n),Z(t,e,0,.012,1.5,0,1700,n),s9(t,e,0,92,.05,.8),o9(t,e,.16,5,115,[-.4,.4]);for(let r=0;r<74;r++){let r=.012+n()**1.9*1.25,i=(1-r/1.35)*n.r(.12,.6),a=n.r(2100,7600),o=n.r(-.9,.9);E7(t,e,r,[[a,n.r(.006,.026),i],[a*n.r(1.4,1.75),.007,i*.6]],1,o),Z(t,e,r,7e-4,i*1.6,o,14e3,n)}return X(t,e,.85,1.7)},servo:e=>{let t=Y(e,.4),n=U(125),r=0,i=0;for(;r<.3;){let a=r/.3,o=.5+.5*Math.sin(a*3);Z(t,e,r,.0011,1.1*o*(i%2?.6:1),0,4200,n),Z(t,e,r,.0036,.6*o,0,1300,n),r+=.0215-.009*Math.sin(a*3.1),i++}return Z(t,e,.325,.002,1.7,0,3600,n),Z(t,e,.327,.009,1,0,1e3,n),X(t,e,.5,1.4)},flag:e=>{let t=Y(e,.9),n=U(126);Z(t,e,0,.007,1.8,0,1900,n),Z(t,e,0,.0014,1.2,0,6e3,n);let r=.075;for(let i=0;i<9;i++){let a=.95*.76**i,o=.25*(i%2?1:-1);Z(t,e,r,.013,a,o,1050,n),e9(t,e,{at:r,len:.055,lo:[300,500],hi:[2600,1500],gain:1.6*a,env:n9(.3),pan:[o,-o],seed:127+i}),r+=.066+.006*i}return X(t,e,.5,1.4)},street:e=>{let t=Y(e,4.2),n=t[0].length,r=new Float32Array(n);e9(t,e,{at:.1,len:3.3,lo:[420,260],hi:[2600,1500],gain:2.2,env:n9(.42),pan:[-.8,.8],seed:140});for(let[t,i]of[[1.15,1.3],[1.42,1.95]])for(let a of[311,392]){let o=0;for(let s=Math.round(t*e);s<Math.min(n,(i+.1)*e);s++){let n=s/e,c=Math.min(1,(n-t)/.02)*Math.min(1,Math.max(0,(i+.06-n)/.06));o+=((a*n%1-.5)*c-o)*.07,r[s]+=o}}for(let[i,a,o]of[[0,.5,.4],[130,.42,-.5],[290,.34,.6],[470,.24,-.2],[690,.16,.3]]){let s=Math.round(i/1e3*e);for(let e=s;e<n;e++)t[0][e]+=r[e-s]*a*(1-o),t[1][e]+=r[e-s]*a*(1+o)}return X(t,e,.42)},shutter:e=>{let t=Y(e,.55),n=U(116);for(let r=0;r<9;r++){let i=.022*r*(1-r*.03);Z(t,e,i,.003,.4+.05*r,0,2300,n),E7(t,e,i,[[540+30*r,.008,.16]])}return s9(t,e,.17,88,.05,1),Z(t,e,.17,.006,1.5,0,2e3,n),X(t,e,.5,1.5)},finger:e=>{let t=Y(e,.9),n=U(117),r=0,i=0;for(;r<.82;){let a=r/.82,o=Math.sin(a*Math.PI)**.7*(.5+.5*Math.sin(a*23)**2);i=.0021*(1-.35*Math.sin(a*Math.PI)),E7(t,e,r,[[1180+420*Math.sin(a*5),.0016,.3*o]],1,-.1+.25*a),Z(t,e,r,.0012,.35*o,-.1+.25*a,3e3,n),r+=i*n.r(.85,1.15)}return X(t,e,.3)},door:e=>{let t=Y(e,.8),n=U(118);Z(t,e,0,.003,1.3,-.2,2600,n);let r=.03;for(;r<.16;){let i=r/.16;Z(t,e,r,n.r(.002,.005),.6*n.r(.5,1)*(.5+.5*i),-.3+.7*i,1100,n),r+=.0125*(1.25-.6*i)}return s9(t,e,.17,67,.05,1.1),Z(t,e,.17,.012,1.7,.4,900,n),Z(t,e,.21,.005,.5,.4,1700,n),X(t,e,.6,1.7)},drops:e=>{let t=Y(e,2.4),n=U(130);e9(t,e,{at:0,len:2.3,lo:[500,900],hi:[2600,4200],gain:1.1,env:n9(.25),pan:[.4,-.1],seed:131});for(let r=0;r<46;r++){let r=.05+n()**1.3*2.1;Z(t,e,r,n.r(.0012,.004),n.r(.1,.6)*(1-r/2.6),n.r(-.7,.7),n.r(900,3600),n)}return X(t,e,.35)},draw:e=>{let t=Y(e,1.1),n=U(134);e9(t,e,{at:0,len:1.02,lo:[70,420],hi:[320,3600],gain:2.4,env:e=>e**2.6*Math.min(1,(1-e)*14),pan:[-.6,.6],seed:135}),e9(t,e,{at:0,len:1.02,lo:[60,300],hi:[260,2600],gain:2.4,env:e=>e**2.6*Math.min(1,(1-e)*14),pan:[.6,-.6],seed:136});let r=.25;for(;r<.98;){let i=r/.98;Z(t,e,r,n.r(.002,.006),.5*i**3,n.r(-.7,.7),n.r(900,2600),n),r+=n.r(.012,.05)*(1.4-i)}return X(t,e,.6)},gather:e=>{let t=Y(e,2.2),n=U(146),r=0;for(;r<2.1;){let i=r/2.1;Z(t,e,r,n.r(.002,.007)*(1+i),(.15+.85*i**1.6)*n.r(.2,1),n.r(-.9,.9),n.r(600,2600),n),r+=n.r(.003,.018)*(1.5-i)}return e9(t,e,{at:0,len:2.15,lo:[45,90],hi:[160,700],gain:3,env:e=>e**1.7*Math.min(1,(1-e)*12),pan:[-.3,.3],seed:147}),X(t,e,.6,1.3)},wave:e=>{let t=Y(e,3.6),n=U(137);s9(t,e,0,31,.36,1.7),s9(t,e,.05,47,.22,1.1);for(let[r,i]of[[0,-.8],[.03,.8],[.075,0]])Z(t,e,r,.07,1.5,i,420,n),e9(t,e,{at:r,len:2.9,lo:[45,60],hi:[1500,170],gain:2.6,env:t9(2.6),pan:[i,-i*.4],seed:138+Math.round(i*10)});for(let r=0;r<260;r++){let r=.02+n()**2.1*2.7,i=(1-r/2.9)**1.4*n.r(.1,.55);Z(t,e,r,n.r(.002,.012),i,n.r(-.95,.95),n.r(380,1900)*(1-.18*r),n)}return X(t,e,.95,1.8)},board:e=>{let t=Y(e,.6),n=U(24);for(let[r,i,a]of[[0,.7,340],[.07,1,270],[.16,.6,400]])E7(t,e,r,[[a,.014,.5*i],[a*1.93,.009,.3*i]],1,.2),Z(t,e,r,.006,1.3*i,.2,1500,n),Z(t,e,r+.004,.0012,.6*i,.2,5200,n);return e9(t,e,{at:.14,len:.3,lo:[50,60],hi:[240,420],gain:2.2,env:n9(.7),pan:[.2,-.3],seed:26}),X(t,e,.5,1.4)},slap:e=>{let t=Y(e,.5);return s9(t,e,0,88,.05,1),e9(t,e,{at:0,len:.16,hi:[3800,500],gain:2.6,env:t9(8),seed:25}),r9(t,e,.015,.3,60,.35,e=>(1-e)**2,26),X(t,e,.55,1.5)},stomp:e=>{let t=Y(e,1);return s9(t,e,0,49,.15,1.2),a9(t,e,0,2.4,.5),e9(t,e,{at:0,len:.25,hi:[2600,300],gain:2.2,env:t9(7),seed:28}),r9(t,e,.03,.7,110,.35,e=>(1-e)**1.5,29,[-.5,.5]),X(t,e,.68,1.6)}},u9={wrong:{file:`/sound/wrong.m4a`,parts:{sweet:{at:.12,from:49.435,end:7.175,loop:[1.521,7.175]},scream:{at:7.445,from:58.575,end:8.12},drop:{at:8.24,from:59.25,end:35.693,loop:[8.24,35.693],breaths:[13.29,17.79,21.75,23.88,26.73,28.97,32.54,35.41]}}},merge:{file:`/sound/merge.m4a`,parts:{main:{at:.12,from:38.75,end:26.498,loop:[5.168,26.498],breaths:[6.43,7.85,10.83,15.23,17.02,18.82,21.33,25.49],files:{band:`/sound/merge.m4a`,voice:`/sound/merge-voice.m4a`},words:[[.98,1.47],[1.64,2.17],[2.36,2.78],[2.86,3.71],[3.72,3.99],[4.02,4.78],[4.9,5.17],[5.18,5.46],[5.47,5.92],[5.96,6.64],[6.65,7.01],[7.02,7.47],[7.48,7.76],[7.98,8.2],[8.21,8.53],[8.68,9.2],[9.21,9.36],[9.37,9.7],[9.71,10.2],[10.26,10.78],[11.08,11.83],[11.96,12.83],[13.06,13.34],[13.35,13.8],[13.81,15.3],[15.31,15.81],[15.82,16.11],[16.12,16.84],[16.85,17.28],[17.29,17.61],[17.62,18.09],[18.1,18.67],[18.68,18.98],[18.99,19.31],[19.32,19.61],[19.64,19.8],[19.81,20.08],[20.09,20.46],[20.47,20.85],[20.9,21.39],[21.4,22.45],[22.58,23.63],[23.64,23.94],[23.95,24.42],[24.48,25.64],[25.65,26.43]]},calm:{at:26.768,from:140.04,end:46.397,loop:[41.052,46.397],map:[[26.768,140.04],[27.768,142.376],[41.052,142.2,0]],breaths:[30.812,35.512,41.052],files:{band:`/sound/merge.m4a`,voice:`/sound/merge-voice.m4a`},words:[[27.942,28.702],[28.712,29.052],[29.062,29.422],[29.432,30.142],[30.152,30.922],[30.992,31.392],[31.402,31.872],[31.882,32.402],[32.482,32.682],[32.692,33.052],[33.062,33.422],[33.482,33.982],[34.042,35.612],[35.622,36.112],[36.122,36.682],[36.742,37.962],[38.062,38.392],[38.402,38.722],[38.782,40.012],[40.022,41.052]]},rise:{at:46.667,from:155.66,end:51.342,loop:[51.177,51.342],breaths:[]},both:{at:51.612,from:160.335,end:74.511,loop:[51.792,74.511],breaths:[53.077,54.557,57.877,61.977,65.777,67.327,73.857]}}},sabah:{file:`/sound/sabah.m4a`,parts:{main:{at:.12,from:144.66,end:18.319,loop:[10.87,18.319],map:[[.12,144.66],[10.87,144.6,0]],breaths:[3.41,6.96,10.86]},run:{at:18.589,from:155.43,end:33.907,loop:[26.479,33.907],breaths:[20.319,22.139,26.409,28.359,30.259,32.159]},fall:{at:34.177,from:170.748,end:36.629},morning:{at:36.749,from:174.25,end:44.179,loop:[36.749,44.179],breaths:[38.899,40.039,44.159]}}},vorathul:{file:`/sound/vorathul.m4a`,parts:{notes:{at:.12,from:78.75,end:19.87,loop:[.12,19.87]},main:{files:{voice:`/sound/vorathul-voice.m4a`,drums:`/sound/vorathul-drums.m4a`,bass:`/sound/vorathul-bass.m4a`,band:`/sound/vorathul-band.m4a`},at:.12,from:98.545,end:22.27,loop:[2.965,22.27],breaths:[3.395,3.905,4.405,4.605,4.985,5.705,7.205,9.045,9.235,9.575,9.865,10.175,10.545,10.825,12.235,13.115,13.905,14.405,14.815,15.345,15.565,15.915,16.595,17.235,18.265,18.465,19.185,19.845,20.095,20.675,21.185,21.795,22.195]}}}},d9=.42,f9=[170,430],p9=.02,m9=1.44,h9=.42,g9=new Set([`slide`,`undo`,`dare`]),_9=Float32Array.from({length:33},(e,t)=>Math.sin(t/32*Math.PI/2)),v9=_9.slice().reverse(),y9=class{e;song;files=new Map;asked=new Set;lows;walls;level;edge;calm;lanes={};now=null;part=-1;leaving=0;constructor(e,t){this.e=e,this.song=t;let n=e.ctx;this.lows=n.createBiquadFilter(),this.lows.type=`highpass`,this.lows.frequency.value=f9[0],this.lows.Q.value=.5,this.walls=[.54,1.31].map(e=>{let t=n.createBiquadFilter();return t.type=`lowpass`,t.frequency.value=f9[1],t.Q.value=e,t}),this.level=n.createGain(),this.level.gain.value=0,this.edge=n.createBiquadFilter(),this.edge.type=`peaking`,this.edge.frequency.value=3900,this.edge.Q.value=.7,this.calm=n.createGain(),this.lows.connect(this.edge).connect(this.calm).connect(this.walls[0]).connect(this.walls[1]).connect(this.level).connect(e.songs)}get held(){return this.files.size>0}get ringing(){return this.leaving>this.e.ctx.currentTime}get list(){let e=u9[this.song.id];return[e.file,...Object.values(e.parts).flatMap(e=>e.files?Object.values(e.files):[])]}load(){for(let e of this.list)this.asked.has(e)||(this.asked.add(e),this.e.fetch(e).then(t=>{this.asked.has(e)&&this.files.set(e,t)},()=>{setTimeout(()=>this.asked.delete(e),4e3)}))}lane(e){return this.lanes[e]??=(()=>{let e=this.e.ctx.createGain();return e.connect(this.lows),e})()}stop(e,t=this.e.ctx.currentTime){let n=this.now;if(n){this.now=null;for(let{gain:r}of n.envs)r.cancelScheduledValues(t),r.setValueAtTime(r.value,t),r.linearRampToValueAtTime(0,t+e);for(let r of[...Object.values(n.srcs),...n.first?[n.first]:[]])r.stop(t+e+.02)}}start(e,t,n,r=0){let i=this.e.ctx,a=i.currentTime+.004+r,o=u9[this.song.id].parts[e],s=o.files??{all:u9[this.song.id].file},c={srcs:{},envs:[],cut:o,since:a,from:t,hushed:!1};for(let[e,r]of Object.entries(s)){let s=i.createBufferSource(),l=this.lane(e),u=i.createGain();if(s.buffer=this.files.get(r),o.loop&&(s.loop=!0,[s.loopStart,s.loopEnd]=o.loop),u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(1,a+n),s.connect(u).connect(l),o.skip&&t<o.skip[0]){let e=i.createBufferSource(),n=i.createGain(),r=a+o.skip[0]-t,l=.022,d=i.createGain();e.buffer=s.buffer,e.connect(n).connect(u),n.gain.setValueCurveAtTime(v9,r-l,l),e.start(a,t,o.skip[0]-t),s.disconnect(),s.connect(d).connect(u),d.gain.setValueAtTime(0,a),d.gain.setValueCurveAtTime(_9,r-l,l),s.start(r-l,o.skip[1]-l),c.first=e}else o.loop?s.start(a,t):s.start(a,t,o.end-t);c.srcs[e]=s,c.envs.push(u)}this.now=c}place(e,t){let n=e.map?.filter(([,e,n])=>n!==0&&e<=t+1e-6).pop();return n?n[0]+t-n[1]:e.at+t-e.from}until(e,t,n){return this.e.until(e,t,n)}wince(e,t){let n=this.now?.cut.words?void 0:this.lanes.voice?.gain,r=this.e.ctx.currentTime;n&&this.now&&this.song.id===`vorathul`&&(n.cancelScheduledValues(r),n.setTargetAtTime(.7,r+t,.015),n.setTargetAtTime(1,r+t+e,.06))}glimpse(e,t){let n=this.e.ctx,r=n.currentTime,i=u9[this.song.id].parts.morning??u9[this.song.id].parts.main,a=this.files.get(u9[this.song.id].file);if(!a)return;let o=n.createBufferSource(),s=n.createGain(),c=n.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(900,r),c.frequency.exponentialRampToValueAtTime(9e3,r+.3),o.buffer=a,s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(.8,r+.12),s.gain.setValueAtTime(.8,r+t-.25),s.gain.linearRampToValueAtTime(0,r+t),o.connect(c).connect(s).connect(this.e.songs),o.start(r,e-i.from+i.at,t)}second(){let e=this.now;if(!e)return null;let[t,n]=e.cut.loop??[e.cut.at,e.cut.end],r=e.from+Math.max(0,this.e.ctx.currentTime-e.since);e.cut.skip&&e.from<e.cut.skip[0]&&r>e.cut.skip[0]&&(r+=e.cut.skip[1]-e.cut.skip[0]),r>n&&(r=t+(r-t)%(n-t)),e.cut.loop||(r=Math.min(r,n));let i=e.cut.map?.filter(([e])=>e<=r+1e-6).pop();return i?i[1]+(r-i[0])*(i[2]??1):e.cut.from+r-e.cut.at}want(e){let t=this.song.parts,n=0;for(;n+1<t.length&&e>=t[n+1].from;)n++;return n===this.part-1&&e>t[this.part].from-(t[this.part].back??0)&&n++,t[n].once&&this.part!==n&&this.part!==n-1&&n--,n}line(e){let t=this.now,[n,r]=t.cut.loop??[t.cut.at,t.cut.end],i=t.cut.breaths??[],a=t.from+e-t.since;t.cut.skip&&t.from<t.cut.skip[0]&&a>t.cut.skip[0]&&(a+=t.cut.skip[1]-t.cut.skip[0]),a>r&&(a=n+(a-n)%(r-n));let o=[...i,...i.filter(e=>e>n).map(e=>e+r-n)].find(e=>e>a+.06);return o!==void 0&&o-a<(this.song.waits??3.4)?o-a:.2}get phrase(){return this.now&&!this.leaving&&this.now.cut.breaths&&this.level.gain.value>.3?this.line(this.e.ctx.currentTime):0}update(e,t,n,r,i,a){let o=this.e.ctx.currentTime,s=this.song,c=e>s.far[0]-.13&&e<s.shut[1]+.09,l=s.id===`sabah`&&e>Cr.start;if(c||l?this.load():this.held&&!this.now&&(e<s.far[0]-.4||e>s.shut[1]+.4)&&(this.files.clear(),this.asked.clear()),s.rings&&this.now&&(this.room??=this.listen()),a)return this.now&&this.quit(.18),0;let u=e>=s.shut[0],d=r?0:a_(s,e);if(this.now&&u&&t>=0&&!n){if(this.leaving)e>s.next&&this.leaving>o+.16&&(this.level.gain.cancelScheduledValues(o),this.level.gain.setTargetAtTime(0,o,.035),this.leaving=o+.15);else{let e=o+this.line(o),t=this.level.gain;t.cancelScheduledValues(o),t.setTargetAtTime(t.value,o,.01),t.setTargetAtTime(0,e,s.dry?.06:.022),s.dry||this.e.throw(this.level,e-.3,e+.04),this.leaving=e+.7,this.e.exits.push([s.id,+o.toFixed(2),+(e-o).toFixed(2),+((this.second()??0)+e-o).toFixed(2)])}return o>this.leaving&&this.quit(.01),1}if(u&&!this.now&&!this.leaving&&t>=0)return 0;if(this.leaving)return this.now?this.quit(.05):o>this.leaving&&(this.leaving=0),0;let f=W(d-1)*(i?1:.32),p=d<=1?d*d9:pn(d9,1,f**1.4),m=s.draws&&this.part>=0&&this.part<2?ua(z(e,...s.draws)):0,h=n?.001:t<0||!i?.16:.045;this.level.gain.setTargetAtTime(p*(1-.82*m),o,h),this.lows.frequency.setTargetAtTime(pn(f9[0],12,f),o,h);for(let e of this.walls)e.frequency.setTargetAtTime(f9[1]*(19500/f9[1])**(f*(1-1.05*m)),o,h);for(let[t,[n,r]]of Object.entries(s.loses??{}))this.lane(t).gain.setTargetAtTime(1-z(e,n,r),o,.03);if(d<=0)return this.now&&this.quit(t<0?.4:.15),0;if(this.list.some(e=>!this.files.has(e)))return f;{let n=s.parts[this.part]?.climb;n&&t>=0&&this.lead(e,o,n)}let g=this.part<0&&t<=0?this.settle(e):this.want(e),_=s.parts[g].id,v=u9[s.id].parts[_];if(!this.now||g!==this.part){let e=this.part<0,r=g>this.part,i=!this.e.heard;this.e.heard=!0;let a=s.parts[g].climb;this.now&&(r&&s.rings&&this.ring(o,a?.8:2),r&&this.now.cut.words?this.part2(this.now,o,!!a):this.stop(r?s.rings?.03:.008:.2)),a||this.hold(o);let c=!r&&!e||e&&t<0?s.parts[g].again:void 0;a||(c===void 0?(e||this.now===null)&&this.start(_,e&&t<=0&&v.loop?v.loop[0]:v.at,e?s.breath&&!n?.012:i||n?1.1:t<0?.8:.35:r?s.parts[g].soft??.004:.5,e&&!n&&t>0?s.breath:!e&&r?s.parts[g].late:0):this.start(_,this.place(v,c),.25));{let e=s.parts[g].calms;for(let[t,n,i]of[[this.calm.gain,1,.83],[this.edge.gain,0,-4]])t.cancelScheduledValues(o),t.setTargetAtTime(n,o,.002),e&&t.setTargetAtTime(i,o+(r?e:0),r?.45:.01)}this.part=g}{let r=this.now,i=s.parts[g+1]?.climb;if(r?.cut.words&&i&&!n){if(t>0&&e>O.m.hush[1]+.00104&&!r.hushed)r.hushed=!0,this.lastWord(r,o);else if(r.hushed&&e<O.m.hush[1]+.001){r.hushed=!1;let e=r.envs[1].gain;e.cancelScheduledValues(o),e.setTargetAtTime(1,o,.08)}}}if(s.ends){let n=this.now,r=this.lanes.voice?.gain;if(n&&r&&n.srcs.voice&&e>=s.ends!==this.mute){if(this.mute=e>=s.ends,r.cancelScheduledValues(o),this.mute&&t>0){let e=o+Math.min(.7,this.line(o));r.setValueAtTime(r.value,o),r.setTargetAtTime(1,o,.02),r.setTargetAtTime(0,e-.03,.035)}else r.setTargetAtTime(+!this.mute,o,.06)}}let y=s.parts[g].hush,b=this.now;if(y&&b){let n=e>y&&t>=0;if(n!==b.hushed&&(n||e<=y)){b.hushed=n;let e=this.second()??0,t=s.words?.find(t=>t>e),r=o+(t??e)-e,i=this.lane(`all`).gain,a=b.srcs.all?.playbackRate;if(i.cancelScheduledValues(o),a?.cancelScheduledValues(o),n||a?.setTargetAtTime(1,o,.01),n&&s.words&&!(t&&t-e<.2))return a?.setValueAtTime(1,o),a?.exponentialRampToValueAtTime(.22,o+.24),i.setValueAtTime(1,o+.12),i.linearRampToValueAtTime(0,o+.25),f;i.setTargetAtTime(+!n,r,n?.012:.1),n&&s.words&&this.e.throw(this.level,r-.2,r+.03)}}else this.lanes.all&&!s.parts[g].hush&&this.lane(`all`).gain.setTargetAtTime(1,o,.002);return f}room=null;listen(){let e=this.e.ctx,t=Math.round(e.sampleRate*3),n=e.createBuffer(2,t,e.sampleRate),r=U(61);for(let i=0;i<2;i++){let a=n.getChannelData(i),o=0;for(let n=0;n<t;n++){let t=n/e.sampleRate;o+=(r()*2-1-o)*(.5*Math.exp(-t*1.5)+.03),a[n]=o*Math.exp(-t/.62)*Math.min(1,t/.004)}}let i=e.createGain(),a=e.createGain(),o=e.createConvolver();return o.buffer=n,a.gain.value=0,this.level.connect(i).connect(o).connect(a).connect(this.e.songs),{ear:i,mouth:a}}ring(e,t){let{ear:n,mouth:r}=this.room??=this.listen();r.gain.cancelScheduledValues(e),r.gain.setValueAtTime(t,e),r.gain.setTargetAtTime(0,e+2,.35),n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(0,e+.02,.008),n.gain.setValueAtTime(1,e+3.4)}part2(e,t,n){this.now=null;let[r,i]=e.cut.loop,a=e.cut.words,o=e.from+t-e.since;o>i&&(o=r+(o-r)%(i-r));let s=a.find(([e,t])=>o>e+.03&&o<t),c=t+(s?Math.min(s[1]-o,1.6):0),l=(e,n,r)=>{e.cancelScheduledValues(t),e.setValueAtTime(e.value,t),e.setValueAtTime(e.value,n),e.linearRampToValueAtTime(0,n+r)};l(e.envs[1].gain,s?Math.max(t,c-.075):t,n&&!s?.18:.085),e.srcs.voice.stop(c+.2),n?this.bed={g:e.envs[0].gain,s:e.srcs.band}:(l(e.envs[0].gain,t,.03),e.srcs.band.stop(t+.06))}lastWord(e,t){let[n,r]=e.cut.loop,i=e.from+t-e.since;i>r&&(i=n+(i-n)%(r-n));let a=e.cut.words.find(([e,t])=>i>e+.03&&i<t),o=a?t+a[1]-i-.075:t,s=e.envs[1].gain;s.cancelScheduledValues(t),s.setValueAtTime(s.value,t),s.setValueAtTime(s.value,Math.max(t,o)),s.linearRampToValueAtTime(0,Math.max(t,o)+.085)}mute=!1;bed=null;hold(e,t=.05){let n=this.bed;n&&(this.bed=null,n.g.cancelScheduledValues(e),n.g.setValueAtTime(n.g.value,e),n.g.linearRampToValueAtTime(0,e+t),n.s.stop(e+t+.02))}lead(e,t,n){if(this.now||e<n.from)return;let r=this.until(e,n.to,0),i=this.song.parts[this.part].id;this.hold(t,.35),this.start(i,this.place(u9[this.song.id].parts[i],Math.max(155.66,n.hit-r)),.012);let a=this.now.envs[0],o=this.e.ctx.createBiquadFilter();o.type=`lowpass`,o.Q.value=.5,a.disconnect(),a.connect(o).connect(this.lane(`all`)),o.frequency.setValueAtTime(320,t),o.frequency.exponentialRampToValueAtTime(1500,t+r*.55),o.frequency.exponentialRampToValueAtTime(2e4,t+r);let s=a.gain,c=t+.004;s.cancelScheduledValues(t),s.setValueAtTime(1e-4,c),s.exponentialRampToValueAtTime(.13,c+.03),s.exponentialRampToValueAtTime(.42,c+r*.6),s.exponentialRampToValueAtTime(1,c+r)}settle(e){let t=0,n=this.song.parts;for(;t+1<n.length&&e>=n[t+1].from;)t++;return n[t].once?t-1:t}quit(e){this.stop(e),this.hold(this.e.ctx.currentTime,e),this.part=-1,this.leaving=0;let t=this.e.ctx.currentTime;this.level.gain.cancelScheduledValues(t),this.level.gain.setTargetAtTime(0,t,e/3);for(let n of Object.values(this.lanes))n.gain.setTargetAtTime(1,t+e+.02,.001)}silence(){this.quit(.02)}},b9=class{ctx;fetch;gate;songs;cues;road;out;far;near;hit;theme;band;exits=[];heard=!1;waves=new Map;tracks;bed;settled=!0;still=0;pace=0;p=-1;v=0;y=0;fall=0;back=new Map;constructor(e,t){this.ctx=e,this.fetch=t;let n=()=>e.createGain();this.gate=n(),this.songs=n(),this.cues=n(),this.theme=n(),this.gate.gain.value=0,this.cues.gain.value=.9,this.cues.connect(this.gate),this.far=[`lowpass`,`highpass`].map(t=>{let n=e.createBiquadFilter();return n.type=t,n.frequency.value=t===`lowpass`?22e3:8,n.Q.value=.6,n}),this.near=e.createGain(),this.songs.connect(this.far[0]).connect(this.far[1]).connect(this.near).connect(this.hit=e.createGain()).connect(this.gate),this.theme.connect(this.hit),this.out=n(),this.gate.connect(this.out).connect(e.destination);{let t=e.createDelay(.5),n=e.createBiquadFilter(),r=e.createGain();t.delayTime.value=.19,n.type=`lowpass`,n.frequency.value=2100,r.gain.value=.55,t.connect(n).connect(r).connect(t),n.connect(this.gate),this.road=t}this.band=new hg(e,this.theme,t,(e,t,n)=>this.throw(e,t,n)),this.tracks=i_.map(e=>new y9(this,e));let r=t=>{let r=e.createBiquadFilter(),i=n(),a=e.createBufferSource();return r.type=t,r.Q.value=.6,i.gain.value=0,a.loop=!0,a.connect(r).connect(i).connect(this.cues),{g:i,f:r,s:a}};this.bed={wind:r(`bandpass`),train:r(`lowpass`),joints:r(`lowpass`),rain:r(`lowpass`),crest:r(`lowpass`)},this.bed.crest.f.frequency.value=2600,this.bed.train.f.frequency.value=900,this.bed.joints.f.frequency.value=2400,this.bed.rain.f.frequency.value=9e3}give(e,t){let n=e=>{let t=this.ctx.createBuffer(2,e[0].length,w7);return e.forEach((e,n)=>t.copyToChannel(e,n)),t};if(e in this.bed){let r=this.bed[e].s;r.buffer||(r.buffer=n(t),r.start());return}this.waves.set(e,n(t));let r=Math.min(t[0].length,Math.round(.42*w7)),i=r*.6,a=Math.round(.002*w7);this.waves.set(e+`<`,n(t.map(e=>{let t=e.slice(0,r).reverse();for(let e=0;e<i;e++)t[e]*=(e/i)**2;for(let e=0;e<a;e++)t[r-1-e]*=e/a;return t})))}runs=!1;rewind(){this.runs=!0,this.play(`key`,.9),this.band.rewind()}play(e,t=1,n=1,r=0,i=!1,a=0,o=0){let s=this.waves.get(i?e+`<`:e);if(!s)return null;let c=this.ctx,l=c.createBufferSource(),u=c.createGain(),d=c.createStereoPanner();return l.buffer=s,l.playbackRate.value=n,u.gain.value=t,d.pan.value=r,l.connect(u).connect(d).connect(this.cues),l.start(a,o),{src:l,env:u}}drop(e){let t=this.ctx.currentTime;e.env.gain.setTargetAtTime(0,t,.015),e.src.stop(t+.1)}update(e,t){let n=this.p<0?e:this.p,r=e-n,i=this.p<0||Math.abs(r)>p9,a=this.ctx.currentTime;this.p=e,t>0&&(this.v+=(r/t-this.v)*(1-Math.exp(-t/.06))),i&&(this.v=0),t>0&&(this.pace+=((i?0:Math.max(0,Cx(e)-Cx(n))/t)-this.pace)*(1-Math.exp(-t/.05)));let o=0;r>0||i?this.settled=!0:this.v<-.03?(this.settled=!1,this.still=0):!this.settled&&(this.still+=t)>.8&&(this.settled=!0),this.runs&&(e<.074||r>0)&&(e<.074&&this.play(`key`,.92,.92),this.runs=!1);let s=this.runs||Math.abs(this.v)>h9,c=this.tracks.find(e=>e.ringing),l=this.band.update(e,r,Math.abs(this.v),i,!!c);e>O.v.on-.2&&e<O.fall[1]&&this.bits(`/sound/vorathul-hurt.m4a`,`hurt`,4,1.2,.05),e>O.s.on-.12&&e<O.s.break&&this.bits(`/sound/steps.m4a`,`step`,6,.5,.02);for(let t of this.tracks)o=Math.max(o,t.update(e,r,i,l||!!c&&c!==t,this.settled,s));if(i||this.runs)this.back.forEach(e=>this.drop(e)),this.back.clear(),this.spent.clear();else for(let t of Tg){let i=t.gain*(t.over?1:1-.85*o);if(t.again&&r<0&&e<t.at-t.again&&this.spent.delete(t),t.upto){if(r<0&&e<t.from-.0028&&this.spent.delete(t),r>0&&e>t.from&&e<t.at&&!this.spent.has(t)){let n=this.until(e,t.at,1);this.pace>.05&&n<t.upto&&(this.spent.add(t),this.play(t.v,i,1,t.pan,!1,0,t.upto-n))}continue}if(r>0&&n<t.at&&e>=t.at&&!this.spent.has(t)){if(t.again&&this.spent.add(t),t.weight&&this.flinch(t.weight),t.wince)for(let e of this.tracks)e.wince(t.wince,t.after??0);if(t.v===`slide`)this.band.slide();else if(t.v===`undo`||t.v===`dare`){let e=this.band.say(t.v);e&&t.v===`undo`&&this.play(`tap`,.42,.9,0,!1,e+m9)}else this.play(t.v,i,t.rate,t.pan,!1,t.beat?this.band.eighth():t.after?a+t.after:0)}let s=this.back.get(t);if(s&&(e<t.at||r>0||Math.abs(this.v)<.004))e>=t.at&&this.drop(s),this.back.delete(t);else if(!s&&r<0&&e>t.at&&!t.again&&!g9.has(t.v)){let n=(e-t.at)/-this.v;if(n<.34&&this.v<-.02){let e=this.play(t.v,i*.5,W(.42/Math.max(n,.12),.5,2.5),t.pan,!0);e&&this.back.set(t,e)}}}this.runs&&this.pass(e,n),this.beds(e,t,i,o,a)}beds(e,t,n,r,i){let{wind:a,train:o,joints:s,rain:c,crest:l}=this.bed,u=this.runs||Math.abs(this.v)>h9?0:1;this.ride(l,u*ua(z(e,...O.s.rise))*(e<O.s.break-4e-4?.5:0),i,.09);{let t=u*ua(z(e,...t_.in))*(1-ua(z(e,...t_.out)));this.ride(o,Math.max(t*.36,u*(e>n_[0]&&e<n_[1]?.09:0)),i,.2),this.ride(s,t*.24*(e<t_.joints),i,.04),this.ride(c,u*(e>r_[0]&&e<r_[1]?.34:0),i,e>r_[0]?.06:.12)}let d=Sf(e),f=Cf(e)[1],p=n||t<=0?0:(f-this.y)/t,m=z(e,Eg[0],Eg[1]);this.y=f;let h=d&&(d.how===`jump`||d.how===`stomp`)&&(d.apex??0)>10&&e>bd.build&&!(e>gh-.004&&e<H.strike)?W((Math.abs(p)-14)/90):0,g=e>Eg[0]&&e<Eg[1]?m**1.7*W(Math.abs(this.v)/.05):0,_=this.runs?W(Math.abs(this.v)/.62)**.8*.5:Math.max(g,h*.4);this.fall+=(_-this.fall)*(1-Math.exp(-t/(_>this.fall?.07:.045))),a.g.gain.setTargetAtTime(this.fall**1.3*.95*(1-r),i,.03),a.f.frequency.setTargetAtTime(320*9**this.fall,i,.05)}ride(e,t,n,r){this.last.get(e.g)!==t&&(this.last.set(e.g,t),e.g.gain.cancelScheduledValues(n),e.g.gain.setTargetAtTime(t,n,r))}last=new Map;flinch(e){let t=this.hit.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(1-.8*e,n,.004),t.setTargetAtTime(1,n+.06+.16*e,.05+.09*e)}spent=new Set;until(e,t,n){let r=Cx(op.find(e=>e.b>t)?.b??t)-Cx(e),i=W(r/2.8*.9,.9,1.35);return(Cx(t)-Cx(e))/Math.max(n<.35?i:.2,this.pace)}bits(e,t,n,r,i){this.asked.has(e)||(this.asked.add(e),this.fetch(e).then(e=>{for(let a=0;a<n;a++){let n=Math.round((r-.02)*e.sampleRate),o=Math.round((i+r*a)*e.sampleRate),s=this.ctx.createBuffer(1,n,e.sampleRate);s.copyToChannel(e.getChannelData(0).subarray(o,o+n),0),this.waves.set(t+a,s)}},()=>{this.asked.delete(e)}))}asked=new Set;throw(e,t,n){let r=this.ctx.createGain(),i=this.ctx.currentTime;r.gain.value=0,e.connect(r).connect(this.road),t=Math.max(t,i+.002),r.gain.setTargetAtTime(.85,t,.02),r.gain.setTargetAtTime(0,Math.max(n,t+.02),.012),setTimeout(()=>e.disconnect(r),Math.max(0,n-i)*1e3+1500)}pass(e,t){let n=n=>t>n&&e<=n;n(O.s.text[1])&&this.tracks.find(e=>e.song.id===`sabah`).glimpse(174.28,2.05),n(B.fold[0])&&this.band.pass(`book`),n(B.open[0])&&this.band.pass(`over`),n(B.lay[1])&&this.band.pass(`tower`)}phrase(){return Math.max(this.band.phraseLeft,...this.tracks.map(e=>e.phrase))}second(e){return this.tracks.find(t=>t.song.id===e)?.second()??null}hush(e){if(e===this.hushed)return;this.hushed=e;let t=this.ctx.currentTime,n=e?.09:.0015;for(let[r,i]of[[this.far[0].frequency,e?720:22e3],[this.far[1].frequency,e?260:8],[this.near.gain,e?.5:1]])r.cancelScheduledValues(t),r.setTargetAtTime(i,t,n)}hushed=!1;blow(e){e?(this.play(`giant`,[0,.5,.38,.28][e],[1,.8,1,1.24][e]),this.play(`slap`,[0,.2,.16,.13][e],[1,.8,.95,1.1][e])):(this.play(`latch`,.5,.7),this.play(`pin`,.22,.8))}yield(e){this.out.gain.setTargetAtTime(+!e,this.ctx.currentTime,e?.09:.45)}shut(){let e=this.gate.gain,t=this.ctx.currentTime;e.cancelScheduledValues(t),e.setValueAtTime(e.value,t),e.linearRampToValueAtTime(0,t+.006)}open(e){let t=this.gate.gain,n=this.ctx.currentTime;t.cancelScheduledValues(n),t.setValueAtTime(t.value,n),t.linearRampToValueAtTime(1,n+e)}state(){return{theme:this.band.state(),gate:this.gate.gain.value,songs:this.tracks.map(e=>[e.song.id,e.held,+a_(e.song,this.p).toFixed(2)])}}},x9=`film-sound`,S9=()=>{try{return localStorage.getItem(x9)}catch{return null}},C9=e=>{try{localStorage.setItem(x9,e?`on`:`off`)}catch{}},w9=class{host;want=S9()===`on`;ctx=null;engine=null;away=!1;left=!1;face=null;p=0;button=document.querySelector(`#ses`);word=this.button.querySelector(`span`);keys=cm.map(e=>document.querySelector(e.on?`#sesli`:`#sessiz`));hot=[0,0];hit=[9,9];touch=matchMedia(`(pointer: coarse)`).matches;constructor(e){this.host=e,this.button.addEventListener(`click`,()=>this.locked?this.unlock():this.set(!this.want)),this.keys.forEach((e,t)=>{e.addEventListener(`click`,()=>this.pick(t)),cm[t].on&&e.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&e.button===0&&this.make()});for(let n of[`pointerenter`,`focus`])e.addEventListener(n,()=>{this.hot[t]=1,cm[t].on&&this.prepare()});for(let n of[`pointerleave`,`blur`])e.addEventListener(n,()=>{this.hot[t]=0})}),addEventListener(`keydown`,t=>{t.repeat||t.metaKey||t.ctrlKey||t.altKey||t.target.closest?.(`input,textarea,select,[contenteditable]`)||(t.key===`m`||t.key===`M`?this.locked?this.unlock():this.set(!this.want):e.opening()&&(t.key===`1`||t.key===`2`)?this.pick(t.key-1):this.locked&&t.key!==`Escape`&&this.unlock())}),addEventListener(`click`,e=>{this.locked&&!e.target.closest?.(`#ses,#sesli,#sessiz`)&&this.unlock()}),addEventListener(`film:play`,()=>{S9()===null&&e.opening()&&this.set(!0)}),addEventListener(`click`,e=>{e.target.closest?.(`a[href*="youtube.com"]`)&&(this.left=!0,this.settle())}),addEventListener(`windows:open`,()=>this.engine?.yield(!0)),addEventListener(`windows:close`,()=>this.engine?.yield(!1));let t=()=>{this.left&&!document.hidden&&(this.left=!1,this.settle())};for(let e of[`wheel`,`keydown`,`touchstart`])addEventListener(e,t,{passive:!0});addEventListener(`pointerdown`,e=>{e.target.closest?.(`a`)||t()}),document.addEventListener(`visibilitychange`,()=>{this.away=document.hidden,document.hidden||(this.left=!1),this.settle()}),addEventListener(`pagehide`,()=>{this.away=!0,this.settle()}),addEventListener(`pageshow`,()=>{this.away=document.hidden,this.left=!1,this.settle()}),this.show(),this.want&&setTimeout(()=>this.prepare(),2500)}get locked(){return this.want&&this.ctx?.state!==`running`&&!this.away&&!this.left&&!this.waking}waking=!1;pick(e){let t=cm[e].on;this.hit[e]=0,t?this.set(!0,()=>{let e=this.engine;e.play(`tap`,.8)||(e.give(`tap`,l9.tap(w7)),e.play(`tap`,.8))}):this.set(!1),this.host.begin()}set(e,t){this.want=e,C9(e),dispatchEvent(new CustomEvent(`sound:change`,{detail:{on:e}})),e?this.unlock(t):this.settle()}made=null;prepare(){if(this.made)return;let e=this.made=new Map,t=new Worker(new URL(`/assets/worker-Cvu9eN6W.js`,``+import.meta.url),{type:`module`});t.onmessage=t=>{e.set(t.data.id,t.data.w),this.engine?.give(t.data.id,t.data.w)},t.postMessage(w7)}make(){if(this.ctx)return;this.prepare();let e=navigator.audioSession;e&&(e.type=`playback`);let t=this.ctx=new AudioContext({latencyHint:`interactive`});this.engine=new b9(t,async e=>{let n=await fetch(e);if(!n.ok)throw Error(e);return(e.includes(`/theme/`)?new OfflineAudioContext(1,1,32e3):t).decodeAudioData(await n.arrayBuffer())}),this.engine.band.load(0);for(let[e,t]of this.made)this.engine.give(e,t);t.addEventListener(`statechange`,()=>this.show())}unlock(e){this.make(),this.waking=!0;let t=this.ctx,n=()=>{this.waking=!1,this.settle()};t.resume().then(n,n),e?.(),setTimeout(n,600),this.settle()}settle(){let e=this.ctx,t=this.engine;if(e&&t){if(this.want&&!this.away&&!this.left)e.state!==`running`&&e.resume().catch(()=>{}),t.open(this.back?.3:.02),this.back=!1;else{t.shut(),this.back=!0;let n=++this.turn;setTimeout(()=>{n===this.turn&&(!this.want||this.away||this.left)&&e.suspend()},60)}this.want&&!this.away&&!this.left&&this.turn++}this.show()}turn=0;back=!1;show(){let e=this.want&&!this.locked&&this.p>o_[0]&&this.p<o_[1],t=this.want?this.locked?`locked`:e?`warn`:`on`:`off`;if(t===this.face)return;this.face=t;let n={off:s.unmute,on:s.mute,locked:this.touch?s.tap:s.click,warn:s.mute}[t];this.word.textContent=n,this.button.dataset.face=t,this.button.setAttribute(`aria-pressed`,String(this.want&&t!==`locked`)),this.button.title=n,this.button.setAttribute(`aria-label`,{off:s.off,on:s.on,locked:s.locked,warn:s.on}[t]+`: `+n),this.keys.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(cm[t].on===this.want&&S9()!==null))),t!==`warn`&&this.host.row()}resize(e,t){let n=eh.fit(e,t);this.keys.forEach((e,t)=>{let r=lm(cm[t]),i=n.x+(r.x-r.w/2)*n.s-7,a=n.y+(r.y-r.h/2)*n.s-7;e.style.transform=`translate(${i}px,${a}px)`,e.style.width=r.w*n.s+14+`px`,e.style.height=r.h*n.s+14+`px`;let o=cm[t].hull.map(([e,t])=>[n.x+e/2*n.s-i,n.y+t/2*n.s-a].map(e=>e.toFixed(1))),s=r.w*n.s+14,c=r.h*n.s+14;e.style.clipPath=`polygon(${o.map(e=>e.map(e=>e+`px`).join(` `)).join(`,`)})`;let l=(e,t)=>`<polygon points='${o.map(e=>e.join(`,`)).join(` `)}' fill='none' stroke='${e}' stroke-width='${t}'/>`;e.style.setProperty(`--ring`,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${s}' height='${c}'>${l(`#F4F1EA`,11)}${l(`#0A0A0A`,5)}</svg>`)}")`)})}update(e,t){this.p=e;let n=this.host.opening();this.keys.forEach(e=>{e.style.display=n?``:`none`}),e<.13&&[`x`,`y`].forEach((e,r)=>{this.hit[r]+=t;let i=this.hit[r]<.13?1:n?this.hot[r]*.3:0;this.host.picks[e]+=(i-this.host.picks[e])*(1-Math.exp(-t/(i>this.host.picks[e]?.012:.045)))}),this.show(),this.ctx?.state===`running`&&this.want&&this.engine.update(e,t)}get loud(){return this.want&&!this.away&&!this.left&&this.ctx?.state===`running`}get wanted(){return this.want}mute(){this.set(!1)}hush(e){this.engine?.hush(e)}blow(e){this.engine?.blow(e)}phrase(){return this.loud?this.engine.phrase():0}rewind(){this.engine?.rewind()}second(e){return this.want&&this.ctx?.state===`running`?this.engine.second(e):null}state(){return{want:this.want,face:this.face,ctx:this.ctx?.state??null,time:this.ctx?.currentTime??0,...this.engine?.state()}}get graph(){return this.engine}};function T9(e,t,n,r,i,a){let o=t.length,s=[],c=[];for(let e=0;e<o;e++){let i=t[Math.max(0,e-1)],l=t[e],u=t[Math.min(o-1,e+1)],d=E9(e?[l[0]-i[0],l[1]-i[1]]:[u[0]-l[0],u[1]-l[1]]),f=E9(e<o-1?[u[0]-l[0],u[1]-l[1]]:[l[0]-i[0],l[1]-i[1]]),p=E9([d[0]+f[0],d[1]+f[1]]),m=-p[1],h=p[0],g=Math.min(2,1/Math.max(.45,m*-d[1]+h*d[0])),_=n/2*(e===o-1?a:1);s.push([l[0]-m*_*g,r,l[1]-h*_*g]),c.push([l[0]+m*_*g,r,l[1]+h*_*g])}for(let t=0;t<o-1;t++)e.face([s[t],c[t],c[t+1],s[t+1]],G.paper,i);return{L:s,R:c}}var E9=e=>{let t=Math.hypot(e[0],e[1])||1;return[e[0]/t,e[1]/t]};function eS(e,t,n,r,i,a,o=34){let s={...G.ink,lit:i,mid:i,dark:i,top:i,edge:`ink`,w:.5},c=null,l=r*.5;for(let u=0;u<=o;u++){let d=u/o,f=t[0]+(n[0]-t[0])*d,p=t[1]+(n[1]-t[1])*d;l=Math.max(r*.3,Math.min(r,l+(a.chance(.7)?a.r(-.12,.13):a.r(-.4,.34))*r));let m=[f,l,p];if(c){let t=[[c[0],-2,c[2]],[m[0],-2,m[2]],m,c];e.face(t,s,i),e.face([...t].reverse(),s,i),e.line(c,m,.9,`ink`)}c=m}}function tS(e,t,n,r,i){for(let a=0;a<t;a++){let[o,s]=r(a),c=a/t;s>-120&&Math.abs(o-1156)<95||e.block(o,0,s,n.r(18,34)*(1+c),(n.r(8,20)+(n.chance(.12)?n.r(10,26):0))*(1+c*i),n.r(18,34)*(1+c),n.pick([G.night,G.slab,G.tower,G.night]),{bottom:!1,w:.16})}}var nS=-332,rS=-688,iS={...G.night,edge:`g2`,w:.16},aS={top:`g1`,lit:`g2`,mid:`g1`,dark:`ink`,under:`ink`,edge:`ink`,w:.2},oS=(e,t,n)=>({t0:e,t1:e+t,grow:[0,1,0],pivot:[0,n,0]}),sS=(e,t,n)=>{let r=.163+W(Math.hypot(e,t-40)/480)*.022+n*.008;return{t0:r,t1:r+.058,grow:[0,1,0],pivot:[0,0,0]}},cS=(e,t)=>{let n=W((-e-44)/210),r=1-Math.abs((t+90)/330)**2.4;return 82*(n*n*(3-2*n))*W(r)},lS={z:-78,y:12.6},uS={z0:-384,z1:-636,h:122,x:18.5};ve.enabled=!1;var dS=new URLSearchParams(location.search),fS=e=>dS.has(e)?Number(dS.get(e)):null,pS=[];addEventListener(`error`,e=>pS.push(e.message)),addEventListener(`unhandledrejection`,e=>pS.push(String(e.reason)));var mS=matchMedia(`(prefers-reduced-motion: reduce)`).matches,hS=matchMedia(`(pointer: coarse)`).matches,gS=dS.get(`quality`)?dS.get(`quality`)===`low`:hS,_S=fS(`t`);_S!==null&&document.documentElement.classList.add(`frozen`),k.lite=dS.get(`quality`)?gS:innerWidth/innerHeight<.9&&innerWidth<700;var vS=document.querySelector(`#film`),yS=new nd({canvas:vS,antialias:!0,stencil:!0,powerPreference:`high-performance`});yS.outputColorSpace=Cn,yS.autoClear=!1,yS.info.autoReset=!1;var bS=new wi,xS=new wi,SS=new ft,CS=[],wS=(e,t,n)=>(e.range=[t,n],CS.push(e),bS.add(e.group),e),TS=1.055,ES=function(){let e=new C,t=U(3),n=_r.map(ea);for(let t of ei)T9(e,t.map(ea),9,.02,`g2`,.25);return T9(e,n,25,.05,`bone`,1),{roads:ln(e.build(`road`),{ground:!0}),marks:function(e){let t=new C;for(let e=330;e>-700;e-=12)for(let n of[-4.1,4.1]){let r=.232+Math.max(0,(150-e)/900)*.05;t.when({t0:r,t1:r+.006,grow:[0,0,1],pivot:[n,.08,e]},()=>t.face([[n-.14,.08,e],[n+.14,.08,e],[n+.14,.08,e-5.5],[n-.14,.08,e-5.5]],G.ink,`ink`))}for(let e of[-11.6,11.6])t.when({t0:.232,t1:.262,grow:[0,0,1],pivot:[e,.08,330]},()=>t.face([[e-.09,.08,330],[e+.09,.08,330],[e+.09,.08,-700],[e-.09,.08,-700]],G.ink,`g3`));return t.when({t0:.236,t1:.25},()=>{for(let n=0;n<190;n++){let n=120-e()**1.5*460,r=e.r(-11,11),i=e.r(1,9),a=e.r(-.25,.25);t.line([r,.08,n],[r+a,.08,n-i],.035,e.chance(.5)?`g3`:`ink`)}for(let n=0;n<16;n++){let r=90-n*31+e.r(-7,7);t.line([-12.2,.08,r],[12.2,.08,r+e.r(-.6,.6)],.06,`g3`)}for(let n=0;n<7;n++){let r=40-n*46,i=e.r(-8,6),a=e.r(2,4),o=e.r(3,7);t.poly([[i,.08,r],[i+a,.08,r],[i+a+.2,.08,r-o],[i,.08,r-o]],.06,`g2`,!0)}for(let[e,n]of[[2.2,24],[-6.4,-30],[7.2,-92]])for(let r=0;r<14;r++){let i=r/14*6.2832,a=(r+1)/14*6.2832;t.line([e+Math.cos(i)*.55,.08,n+Math.sin(i)*.55],[e+Math.cos(a)*.55,.08,n+Math.sin(a)*.55],.06)}}),ln(t.build(`marks`))}(t)}}(),eC=O.dusk[1]+.001;wS(function(){let e=new C,t=5200;e.paint=!0,e.face([[-5200,-.12,t],[t,-.12,t],[t,-.12,nS],[-5200,-.12,nS]],G.ink,`ink`),e.face([[-5200,-.12,rS],[t,-.12,rS],[t,-.12,-5200],[-5200,-.12,-5200]],G.ink,`ink`),e.face([[-5200,-34,-292],[t,-34,-292],[t,-34,-728],[-5200,-34,-728]],G.ink,`ink`),e.paint=!1;for(let[n,r]of[[nS,-1],[rS,1]])e.face(r<0?[[t,-34,n],[-5200,-34,n],[-5200,0,n],[t,0,n]]:[[-5200,-34,n],[t,-34,n],[t,0,n],[-5200,0,n]],G.ink,`ink`);e.paint=!0,e.face([[360,-.12,nS],[t,-.12,nS],[t,-.12,rS],[360,-.12,rS]],G.ink,`ink`),e.face([[360,-34,nS],[360,-.12,nS],[360,-.12,rS],[360,-34,rS]],G.ink,`ink`),e.paint=!1;let n=U(21);return e.when({t0:.255,t1:.285},()=>{for(let t=0;t<520;t++){let t=-336-n()*345,r=n.r(-1,1)*(180+n()*900),i=n.r(4,34);e.line([r,-33.8,t],[r+i,-33.8,t+n.r(-.6,.6)],n.r(.14,.4),n.chance(.12)?`bone`:`g2`)}}),e.when({t0:.252,t1:.275,grow:[1,0,0],pivot:[0,0,0]},()=>{for(let[t,n]of[[nS,1],[rS,-1]])for(let r=-900;r<900;r+=60)e.line([r,0,t-n*.2],[r+60,0,t-n*.2],.5,`bone`),e.line([r,-33,t-n*.2],[r+60,-33,t-n*.2],.3,`g2`),e.line([r,0,t-n*.2],[r,-34,t-n*.2],.2,`g2`)}),ln(e.build(`ground`),{mat:Tr})}(),0,eC),wS(ES.roads,0,.53),wS(ES.marks,.2,.53),wS(function(){let e=new C,t=U(77);e.paint=!0;for(let t of[-1,1])for(let n=210;n>nS;n-=18){let r=.206+(210-n)/540*.03;e.when({t0:r,t1:r+.012,from:[0,-3,0]},()=>{e.box(t*12.5-(t<0?.55:0),0,n-18,.55,.95,18,G.concrete,{w:.08});for(let r=0;r<6;r++)e.line([t*12.78,.95,n-r*3],[t*12.78,1.75,n-r*3],.08,`ink`);e.line([t*12.78,1.75,n],[t*12.78,1.75,n-18],.13,`ink`)}),Math.round(n/18)%2==0&&e.when({t0:r+.008,t1:r+.024,grow:[0,1,0],pivot:[0,0,0]},()=>bn(e,t*14.6,n-6,-t))}let n=330;for(;n>-120;){let r=t.r(15,26),i=n>40?t.r(13,25):t.r(18,36),a=t.r(14,20);e.when(sS(30,n,t()),()=>nn(e,21+a/2+t.r(0,4),0,n-r/2,a,r,i,t,{sides:[0,2,3]})),t.chance(.8)&&e.when(sS(60,n,t()),()=>nn(e,52+t.r(0,14),0,n-r/2,t.r(16,24),t.r(14,22),i+t.r(6,34),t,{detail:.7,sides:[0,3],mt:t.pick([G.night,G.tower,G.slab])})),t.chance(.6)&&e.when(sS(110,n,t()),()=>nn(e,96+t.r(0,30),0,n-r/2,t.r(18,28),t.r(14,22),i+t.r(24,60),t,{detail:.4,sides:[0,3],mt:G.night})),n-=r+t.r(1.2,5)}for(let n=0;n<15;n++){let r=24+n%5*19+t.r(-3,3),i=-282-Math.floor(n/5)*16+t.r(-3,3);e.when(sS(r,i,t()),()=>m(e,r,0,i,t.r(9,13),t.r(9,12),t.r(6,10),t,{ry:t.r(-.15,.15)}))}for(let n=0;n<26;n++){let r=130+n%9*34+t.r(-9,9),i=-150-Math.floor(n/9)*60+t.r(-14,14);e.when(sS(r,i,t()),()=>nn(e,r,0,i,t.r(18,28),t.r(16,24),t.r(16,58),t,{detail:.4,sides:[0,3],mt:t.pick([G.night,G.tower])}))}for(let n=0;n<64;n++){if(k.lite&&n%8>3)continue;let r=146+n%8*31+t.r(-3,3),i=300-Math.floor(n/8)*52+t.r(-5,5);e.when(sS(r,i,t()),()=>nn(e,r,0,i,t.r(24,29),t.r(34,46),t.r(9,34),t,{detail:.28,sides:[0,3],mt:t.pick([G.night,G.tower,G.slab])}))}for(n=330;n>-300;){let r=t.r(12,22),i=t.r(12,27),a=t.r(12,16);e.when(sS(-30,n,t()),()=>nn(e,-21-a/2-t.r(0,3),0,n-r/2,a,r,i,t,{sides:[0,1,2]})),n-=r+t.r(1,4)}for(let n=0;n<15;n++){let r=-52-n*13.5,i=320+t.r(-8,8);for(;i>-318;){let a=t.r(8.5,14),o=r+t.r(-3.5,3.5),s=cS(o,i-a/2);if(k.lite&&n>7)break;let c=t.r(6,12.5),l=Math.min(16,s);e.when(sS(o,i,t()),()=>{l>.5&&e.block(o,s-l,i-a/2,10.4,l,a-.4,t.chance(.5)?G.night:G.slab,{bottom:!1}),t.chance(.72)?m(e,o,s,i-a/2,10,a-1.5,c,t,{ry:t.r(-.07,.07)}):nn(e,o,s,i-a/2,10,a-1,c+4,t,{detail:.6,sides:[0,1]})}),i-=a+t.r(.2,2.6)}}e.when(sS(-205,-120,0),()=>{at(e,-205,74,-120,17,aS),Er(e,-178,72,-96,74,aS),Er(e,-232,74,-142,74,aS)}),e.when(sS(-92,-316,0),()=>{at(e,-92,0,-316,11,G.tower),Er(e,-74,0,-304,56,G.concrete)});let r=null;for(let t=0;t<9;t++){let n=120-t*46,i=[];if(e.when(oS(.262+t*.0032,.014,0),()=>{i=Ti(e,18.6,0,n,15.5)}),r){let n=r;i.forEach((r,i)=>e.cable(n[i],r,1.5,8,.07,`ink`,e=>({t0:.274+t*.0032+e*.006,t1:.277+t*.0032+e*.006})))}r=i}return ln(e.build(`istanbul`),{shadow:!0,mat:mn})}(),.15,.515),wS(function(){let e=new C,{z:t,y:n}=lS;e.when({t0:.286,t1:.306,from:[150,4,0]},()=>{e.at(0,0,t,.13).local(()=>{e.box(-64,n,-3.6,176,1.9,7.2,G.slab,{w:.16}),e.box(-64,n+1.9,-3.9,176,.5,.5,G.concrete,{w:.08}),e.box(-64,n+1.9,3.4,176,.5,.5,G.concrete,{w:.08});for(let t=-62;t<110;t+=5)e.beam([t,n+.2,3.62],[t,n+1.7,3.62],.32,G.ink);e.rail([-64,n+2.4,3.6],[112,n+2.4,3.6],1.3,.62,.055,`ink`),e.rail([-64,n+2.4,-3.6],[112,n+2.4,-3.6],1.3,1.24,.045,`ink`);for(let t=-56;t<110;t+=28)bn(e,t,-3.4,1,7.5,n+1.9);e.line([-64,n-.02,-1.6],[112,n-.02,-1.6],.1,`g2`),e.line([-64,n-.02,1.6],[112,n-.02,1.6],.1,`g2`)})});for(let[r,i]of[[-17.5,0],[17.5,.004],[-44,.006],[46,.008],[84,.01]])e.when({t0:.3+i,t1:.313+i,grow:[0,1,0],pivot:[0,0,0]},()=>{let i=t-r*.13;e.block(r,0,i,2.6,n,3.4,G.tower),e.block(r,n-1.2,i,4.6,1.3,6,G.tower),e.block(r,0,i,4,1.1,4.8,G.concrete)});return e.when({t0:.308,t1:.322,grow:[0,1,0],pivot:[0,0,0]},()=>{let r=20.5,i=t+1;for(let t=0;t<30;t++)e.box(r,t/30*(n+1.5),i+23-t*.75,3.4,.24,.8,G.concrete,{w:.05});e.beam([r,0,i+23.6],[r,n+1.5,i+.8],.4,G.ink),e.beam([23.9,0,i+23.6],[23.9,n+1.5,i+.8],.4,G.ink),e.rail([r,.4,i+23.6],[r,n+1.9,i+.8],1.2,.9,.05,`ink`)}),ln(e.build(`overpass`),{shadow:!0})}(),.28,.5),wS(function(){let e=new C,{z0:t,z1:n,h:r,x:i}=uS,a={top:`g3`,lit:`g3`,mid:`g2`,dark:`g1`,under:`ink`,edge:`ink`,w:.35};for(let t=0;t<20;t++){let n=nS-t*17.8,r=.196+Math.min(t,19-t)*.0022;e.when({t0:r,t1:r+.012,from:[0,-30,0]},()=>{for(let t of[-1,1])e.box(t*14.6-.9,-3.4,n-17.8,1.8,3.9,17.8,G.slab,{w:.15}),e.rail([t*13.2,.4,n],[t*13.2,.4,n-17.8],1.3,2.2,.08,`ink`);e.box(-14,-2.6,n-17.8,28,2.4,17.8,G.ink,{w:.1})})}for(let[o,s]of[[t,.196],[n,.2]]){e.when({t0:s,t1:s+.04,grow:[0,1,0],pivot:[0,-34,0]},()=>{for(let t of[-1,1]){e.block(t*i,-34,o,11,9,15,a),e.block(t*i,-25,o,5.6,r- -34-9,7.6,a),e.block(t*i,r,o,7,2.6,9,a);for(let n=-10;n<r-4;n+=12)e.poly([[t*i-2.8,n,o+3.85],[t*i+2.8,n,o+3.85]],.22,`ink`)}});for(let[t,n]of[28,72,110].entries())e.when({t0:s+.02+t*.003,t1:s+.032+t*.003,grow:[1,0,0],pivot:[0,0,0]},()=>{e.box(-i+2.8,n,o-2.6,2*i-5.6,6.5,5.2,a),t<2&&(e.beam([-i+2,n+7,o],[i-2,n+(t?37:43),o],1.5,a,{edges:!0}),e.beam([i-2,n+7,o],[-i+2,n+(t?37:43),o],1.5,a,{edges:!0}))})}for(let a of[-1,1]){let o=a*i,s=(t,n,r,i,o,s)=>{for(let c=0;c<i;c++){let l=e=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e-r*4*e*(1-e),t[2]+(n[2]-t[2])*e],u=l(c/i),d=l((c+1)/i),f=o+c/i*s;e.when({t0:f,t1:f+.0025,grow:[1,1,1],pivot:u},()=>{e.beam(u,d,.95,G.ink),e.line(u,d,.9,`ink`)}),c&&u[1]>3&&e.when({t0:f+.004,t1:f+.014,grow:[0,1,0],pivot:u},()=>e.line(u,[u[0]-a*3.6,.4,u[2]],.26,`ink`))}};s([o,2,-270],[o,r+2,t],9,14,.236,.008),s([o,r+2,t],[o,r+2,n],r-14,34,.242,.014),s([o,r+2,n],[o,2,-750],9,14,.32,.006)}return e.when({t0:.252,t1:.26,grow:[0,1,0],pivot:[0,r,0]},()=>{for(let a of[t,n])for(let t of[-1,1])e.beam([t*i,r,a],[t*i,r+13,a],.5,G.ink)}),ln(e.build(`suspension`),{shadow:!0})}(),.19,.515),wS(function(){let e=new C,t=U(404);e.ink=1;for(let n=0;n<120;n++){let r=Math.floor(n/40),i=(n%40-19.5)*40+t.r(-13,13);if(Math.abs(i)<26)continue;let a=-710-r*60-t.r(0,30),o=r*22*Math.exp(-(((i+160)/420)**2)),s=t.r(12,30)+r*9+(Math.abs(i)>200&&t.chance(.3)?t.r(20,60):0),c=r===2?aS:t.pick([iS,iS,G.tower]);e.when(oS(.196+t.r(0,.012),.04,0),()=>{let n=t.r(22,38),r=t.r(18,28);e.block(i,0,a,n,o+s,r,c,{bottom:!1}),t.chance(.4)&&e.block(i+t.r(-6,6),o+s,a,n*.4,t.r(4,9),r*.5,c),t.chance(.6)&&e.at(i,0,a+r/2).local(()=>oi(e,n,o+s,t,{tone:c===G.tower?`ink`:`g1`,fw:5,fh:5.5,fill:.5,lit:.02}))})}return e.when(oS(.2,.04,0),()=>{at(e,128,30,-838,34,G.tower),Er(e,74,20,-808,132,G.tower),Er(e,184,20,-808,132,G.tower)}),ln(e.build(`far`),{})}(),.19,.53);var tC=wS(function(){let e=new C;return e.when({t0:.3,t1:.302},()=>{let t={top:`g3`,lit:`ink`,mid:`ink`,dark:`ink`,under:`ink`,edge:`g3`,w:.16},n=[[-27,0],[24,0],[30,4.6],[-29,4.6]];e.at(0,0,-4.5).local(()=>e.extrude(n,[],9,t,{edges:!0,back:!0})),e.box(-24,4.6,-4,44,3.2,8,G.paper,{w:.14}),e.box(-20,7.8,-3.6,34,2.8,7.2,G.paper,{w:.14}),e.box(4,10.6,-2.4,8,2.8,4.8,G.paper,{w:.12});for(let t=0;t<13;t++)e.face([[-22+t*3.2,5.5,4.05],[-20+t*3.2,5.5,4.05],[-20+t*3.2,7,4.05],[-22+t*3.2,7,4.05]],G.ink,`ink`),t<10&&e.face([[-18+t*3.2,8.5,3.65],[-16+t*3.2,8.5,3.65],[-16+t*3.2,9.8,3.65],[-18+t*3.2,9.8,3.65]],G.ink,`ink`);e.at(-7,10.6,0).local(()=>{e.lathe([[1.7,0],[1.5,6.5]],10,G.red),e.lathe([[1.52,5],[1.5,6.6],[0,6.6]],10,G.ink)}),e.line([10,13.4,0],[10,20,0],.16);for(let t=0;t<7;t++)e.line([-30-t*9,.3,-5-t*2.4],[-37-t*9,.3,-6.6-t*2.4],.4,`bone`),e.line([-30-t*9,.3,5+t*2.4],[-37-t*9,.3,6.6+t*2.4],.4,`bone`)}),ln(e.build(`ferry`))}(),.29,.5);wS(function(){let e=new C,t=U(9);return e.when({t0:.196,t1:.24,grow:[0,1,0],pivot:[0,0,0]},()=>{tS(e,k.lite?70:170,t,e=>[(t.chance(.5)?1:-1)*t.r(60,1500),-880-e/170*420-t.r(0,90)],1.1),eS(e,[-3e3,-1560],[3e3,-1480],210,`g1`,t),eS(e,[-3400,-2100],[3400,-2e3],390,`g2`,t),tS(e,k.lite?12:24,t,()=>[t.r(330,470),t.r(-250,60)],.3),eS(e,[900,900],[1500,-1500],230,`g1`,t),eS(e,[-1100,900],[-1500,-1500],260,`g1`,t)}),ln(e.build(`horizon-city`))}(),.19,.53),wS(function(){let e=new C,t=U(31);return e.when({t0:.492,t1:.51,grow:[0,1,0],pivot:[0,0,0]},()=>{tS(e,k.lite?70:190,t,e=>{let n=t.r(-1,1);return[1290+e/190*560+t.r(0,70),-290+n*(330+e*2.6)]},1.2),tS(e,k.lite?40:110,t,e=>[t.r(420,1300),-470-e/110*420],.9),tS(e,k.lite?30:100,t,e=>[t.r(560,1300),10+e/100*420],.9),eS(e,[2050,-1500],[2150,1100],170,`g1`,t),eS(e,[2700,-2100],[2800,1700],330,`g2`,t),eS(e,[200,-1050],[2100,-1250],150,`g1`,t),eS(e,[100,-1600],[2700,-1800],280,`g2`,t),eS(e,[300,620],[2100,760],150,`g1`,t),eS(e,[200,1150],[2800,1300],280,`g2`,t)}),ln(e.build(`horizon-plain`))}(),.49,eC),wS(function(){let e=new C,t=U(11);e.at(id.x,0,id.z,id.face);let n=(e,t,n=0)=>({t0:e,t1:t,grow:[0,1,0],pivot:[0,n,0]});e.when(n(.35200000000000004,.372),()=>{e.lathe([[15,0],[15,1.4],[13.4,1.4],[13.4,2.8],[11.8,2.8],[11.8,4.4]],8,G.concrete),e.lathe([[9.6,4.4],[9.2,11],[8.2,12.5]],16,G.tower,{rings:!0,ribs:2});for(let t=0;t<8;t++){let n=t/8*Math.PI*2+.2;e.at(Math.sin(n)*9.6,4.4,Math.cos(n)*9.6,n).local(()=>e.block(0,0,0,1.6,7.5,2.4,G.tower))}e.at(0,4.4,9.5).local(()=>{e.block(0,0,.6,3.4,5.2,1.4,G.concrete),e.face([[-1.05,0,1.32],[1.05,0,1.32],[1.05,3.6,1.32],[-1.05,3.6,1.32]],G.ink)})}),e.when(n(.36400000000000005,.39),()=>{e.lathe([[8.2,12.5],[7.6,22],[7.2,33],[6.9,45],[6.9,57]],18,G.tower,{rings:!1});for(let n=14;n<56;n+=t.r(1.6,3.1)){let r=8.2-Math.min(1.3,(n-12.5)*.035)+.03,i=t.r(0,6),a=t.i(5,17);for(let o=0;o<a;o++){let a=i+o*.349,s=a+.349;e.line([Math.sin(a)*r,n,Math.cos(a)*r],[Math.sin(s)*r,n,Math.cos(s)*r],.055,t.chance(.2)?`g2`:`ink`)}}for(let[t,n]of[[-.35,20],[.2,27],[.75,34],[1.3,41],[-.35,41],[.2,48],[-.9,30]]){let r=7.75-(n-20)*.022;e.at(Math.sin(t)*r,n,Math.cos(t)*r,t).local(()=>{e.box(-.8,0,-.5,1.6,3.4,.75,G.concrete),e.face([[-.42,.4,.3],[.42,.4,.3],[.42,2.9,.3],[-.42,2.9,.3]],G.ink)})}for(let t=0;t<9;t++){let n=6+t*5,r=8.9-t*.13,i=t%2?1:-1;e.at(Math.sin(-1.15)*r,n,Math.cos(-1.15)*r,-1.15).local(()=>{e.beam([-2.4*i,0,.8],[2.4*i,5,.8],.5,G.concrete,{edges:!0}),e.rail([-2.4*i,0,1.1],[2.4*i,5,1.1],1.1,.8,.05,`ink`),e.box(2.4*i-.8,4.8,-.8,1.6,.25,2.1,G.concrete)})}});for(let[t,n,r]of[[ad,.384,46.5],[od,.394,61.5]]){let i=t.y,a=(e,n)=>[Math.sin(e)*(6.6+(t.a-6.6)*n),i,Math.cos(e)*(6.6+(t.b-6.6)*n)];e.when({t0:n,t1:n+.02,grow:[1,0,1],pivot:[id.x,0,id.z]},()=>{let t={top:`g2`,lit:`g3`,mid:`g3`,dark:`g2`,under:`g1`,edge:`ink`,w:.13};for(let n=0;n<44;n++){let r=n/44*Math.PI*2,o=(n+1)/44*Math.PI*2,s=a(r,1.12),c=a(o,1.12),l=a(r,0),u=a(o,0),d=e=>[e[0],i-1,e[2]];e.face([d(s),d(c),c,s],t),e.face([l,s,c,u],t),e.face([d(l),d(u),d(c),d(s)],t),e.line(s,c,.13),e.line(d(s),d(c),.13),e.rail(a(r,1.1),a(o,1.1),1.15,1.2,.05,`ink`);let f=d(a(r,.5)),p=d(a(o,.5));f[1]-=.05,p[1]-=.05,e.line(f,p,.09,`g2`)}for(let t=0;t<28;t++){let n=t/28*Math.PI*2,o=Math.sin(n)*6.7,s=Math.cos(n)*6.7,c=a(n,1.02),l=a(n,.52);e.beam([o,r,s],[c[0],i-1.1,c[2]],.5,G.ink,{edges:!0}),e.beam([o,i-1.35,s],[c[0],i-1.35,c[2]],.4,G.ink),e.beam([l[0],r+(i-1-r)*.5,l[2]],[l[0],i-1,l[2]],.28,G.ink)}})}return e.when(n(.39,.40800000000000003,56),()=>{e.lathe([[10.5,56],[10.5,67.6]],20,G.night,{ribs:2}),e.lathe([[8.6,68.5],[8.6,81],[10.4,81.8],[10.4,83]],20,G.night,{ribs:2})}),e.when(n(.404,.41800000000000004,83),()=>{e.lathe([[11,83],[7.4,91],[3.2,101],[0,109]],18,{top:`ink`,lit:`g2`,mid:`ink`,dark:`ink`,under:`ink`,edge:`g2`,w:.08},{ribs:1,rings:!1}),e.beam([0,108,0],[0,121,0],.32,G.ink);for(let t=0;t<3;t++)e.line([0,119,0],[Math.sin(t*2.1+.5)*10.4,83,Math.cos(t*2.1+.5)*10.4],.05,`ink`)}),dd(e,ld,ad,.3,5,fd.erdemci),dd(e,cd,od,.2,9,fd.burak),e.when({t0:.43600000000000005,t1:.448,grow:[1,1,1],pivot:[id.x,80,id.z]},()=>{for(let t=-2;t<=2;t++){let n=sd(od,t*6.6+.8,-1.5),r=sd(od,t*6.6+.8,4.2);e.beam([n.x,77,n.z],[n.x,82.4,n.z],.2,G.ink),e.beam([n.x,82.4,n.z],[r.x,83.2,r.z],.2,G.ink),e.at(r.x,82.4,r.z,r.a,.5).local(()=>{e.block(0,0,0,1.7,.7,1,G.steel),e.face([[-.75,-.02,-.4],[.75,-.02,-.4],[.75,-.02,.4],[-.75,-.02,.4]],G.bone,`bone`)})}}),e.pop(),ln(e.build(`tower`),{shadow:!0})}(),.35,.52),wS(function(){let e=new C,{z:t,deck:n,x0:r,x1:i}=pd,a={top:`g2`,lit:`g1`,mid:`g1`,dark:`ink`,under:`ink`,edge:`ink`,w:.16};for(let o=r,s=0;o<i;o+=24,s++){let r=Math.abs(o-640)<70,i=r?.492+W((o-640+70)/140)*.012:o<640?.492:.545+(o-640)/560*.05,s=r?11:4.4;e.when({t0:i,t1:i+.016,from:[0,-46,0]},()=>{e.box(o,n-s,t-3.3,24,s-.5,.7,a),e.box(o,n-s,t+2.6,24,s-.5,.7,a),e.box(o,n-1.7,t-2.6,24,1.2,5.2,G.ink,{edges:!1}),e.box(o,n-.5,t-3.7,24,.5,7.4,G.concrete,{w:.13}),e.box(o,n-s-.45,t+2.2,24,.45,1.6,G.concrete,{w:.12});for(let r of[-.75,.75])e.box(o,n,t+r-.08,24,.16,.16,G.concrete,{w:.06});for(let r=0;r<24;r+=1.5)e.box(o+r,n,t-1.35,.35,.05,2.7,G.ink,{edges:!1});if(!r)for(let r=0;r<24;r+=3)e.beam([o+r,n-s,t+3.38],[o+r,n-.6,t+3.38],.22,G.ink);e.rail([o,n,t+3.55],[o+24,n,t+3.55],1.05,2,.05,`ink`),e.rail([o,n,t-3.55],[o+24,n,t-3.55],1.05,2,.05,`ink`)}),e.when({t0:i+.006,t1:i+.022,grow:[0,1,0],pivot:[0,0,0]},()=>{let i=n-s-.45;r&&Math.abs(o-640)<24||(e.block(o,0,t,2.8,i,6,G.tower),e.block(o,i-1.6,t,4.4,1.6,8.2,G.tower),e.block(o,0,t,4.8,1.2,8,G.concrete),e.line([o,1.2,t+3.04],[o,i-1.6,t+3.04],.08,`ink`))})}let o=n-11,c=xt(s.games,`anton`,5.35,.045),l=s.agents,u=1.95*c/xt(l,`anton`,1.95,.05);e.at(640,0,t+3.3).local(()=>{e.when({t0:.506,t1:.522,from:[-70,0,0]},()=>{e.box(-c/2-1.5,o+.35,.1,c+3,u+1.35,.55,G.paper,{w:.16}),e.lettering(()=>{e.box(-c/2-1.5,o+.35,.62,c+3,u+1.35,.04,G.paper,{edges:!1}),Tt(e,l,`anton`,u,0,o+1.02,G.paper,{align:.5,track:.05,front:`ink`,z:.69})})});let t=[...s.games],n=-c/2;t.forEach((t,r)=>{e.when({t0:.504+r*.0012,t1:.52+r*.0012,from:[0,34,0]},()=>{e.word=!0;let r=Tt(e,t,`anton`,5.35,n,o+u+2.45,{...G.bone,lit:`g3`,mid:`g2`},{depth:.8,front:`bone`,edges:!0,w:.11,z:.35});e.word=!1,n=r+.045*5.35})})});for(let i=r+12,a=0;i<yd.x0-8;i+=34,a++){let r=i<680?.512:.552+(i-640)/560*.045;e.when({t0:r,t1:r+.012,grow:[0,1,0],pivot:[0,n,0]},()=>{e.beam([i,n,t-4.1],[i,n+11.4,t-4.1],.34,G.steel),e.beam([i,n+10.6,t-4.1],[i,n+9.9,t+.2],.16,G.steel),e.beam([i,n+11.4,t-4.1],[i,n+9.95,t-.9],.09,G.steel)}),e.when({t0:r+.01,t1:r+.016,grow:[1,0,0],pivot:[i,0,0]},()=>{e.cable([i,n+8.4,t],[i+34,n+8.4,t],0,1,.06,`ink`),e.cable([i,n+9.9,t],[i+34,n+9.9,t],1.1,8,.06,`ink`);for(let r=4;r<34;r+=6)e.line([i+r,n+8.4,t],[i+r,n+9.9-r/34*4.4*(1-r/34),t],.04,`ink`)})}return ln(e.build(`viaduct`))}(),.49,.8),wS(function(){let e=new C,t=U(1923),{z:n}=pd,r={top:`g2`,lit:`g2`,mid:`g1`,dark:`ink`,under:`ink`,edge:`ink`,w:.08},i=e=>e<680?.495+t.r(0,.01):.545+W((e-640)/700)*.07+t.r(0,.006);e.when({t0:.494,t1:.52,grow:[1,0,0],pivot:[500,0,0]},()=>{let n=1064;for(let t of[md.z0,md.z1])e.box(500,0,t-.6,564,1.1,1.2,G.bone,{w:.12}),e.face([[500,.03,t+(t===md.z0?-9:1)],[500,.03,t+(t===md.z0?-1:9)],[n,.03,t+(t===md.z0?-1:9)],[n,.03,t+(t===md.z0?-9:1)]],G.concrete,`g2`);e.face([[500,.06,md.z1-.6],[n,.06,md.z1-.6],[n,.06,md.z0+.6],[500,.06,md.z0+.6]],G.bone,`bone`);for(let n=0;n<330;n++){let n=t.r(505,1034),r=t.r(md.z0+3,md.z1-3),i=t.r(3,22);e.line([n,.1,r],[n+i,.1,r],t.r(.07,.2),t.chance(.55)?`g3`:`ink`)}});for(let t of[770,905])e.when({t0:i(t),t1:i(t)+.02,grow:[0,1,0],pivot:[0,0,0]},()=>{let n=md.z0-3,r=md.z1+3,i=e=>1+Math.sin(e/14*Math.PI)*5.2,a=e=>n+(r-n)*e/14;for(let n=0;n<14;n++){let r=e=>[[e,i(n)-1.4,a(n)],[e,i(n+1)-1.4,a(n+1)],[e,i(n+1),a(n+1)],[e,i(n),a(n)]];e.face(r(t-3),G.bone,`bone`),e.face(r(t+3).reverse(),G.bone,`g3`),e.face([[t-3,i(n),a(n)],[t-3,i(n+1),a(n+1)],[t+3,i(n+1),a(n+1)],[t+3,i(n),a(n)]],G.bone,`g3`);for(let r of[t-3,t+3])e.line([r,i(n),a(n)],[r,i(n+1),a(n+1)],.12),e.line([r,i(n)+1.2,a(n)],[r,i(n+1)+1.2,a(n+1)],.12),e.line([r,i(n),a(n)],[r,i(n)+1.2,a(n)],.07),e.line([r,i(n)-1.4,a(n)],[r,i(n+1)-1.4,a(n+1)],.1)}});for(let[t,n,r]of[[652,-262,.05],[838,-252,-.06],[960,-262,.04]])e.when({t0:.51,t1:.515},()=>e.at(t,.1,n,r).local(()=>{e.face([[5.6,1.1,1.1],[7.4,1.9,0],[5.6,1.1,-1.1],[-6,1.2,-1.1],[-7.8,2,0],[-6,1.2,1.1]],G.bone,`g2`),e.face([[-6,1.2,1.1],[-5,0,.7],[5,0,.7],[5.6,1.1,1.1]],G.bone,`bone`),e.poly([[-7.8,2,0],[-6,1.2,1.1],[5.6,1.1,1.1],[7.4,1.9,0]],.12);for(let t of[-2.5,2.5])e.beam([t,1,0],[t,3.4,0],.14,G.ink);e.box(-3.4,3.4,-1.2,6.8,.25,2.4,G.red,{w:.07})}));for(let n=760;n<1050;n+=t.r(9,17))e.when(hd(i(n),.014),()=>{t.chance(.62)?_d(e,n,md.z0-6+t.r(-1.5,1.5),n<800?t.r(9,13):t.r(13,25),Math.floor(n),r):vd(e,n,md.z0-6,t.r(8,12),Math.floor(n),r)});for(let n=716;n<1050;n+=t.r(12,24))e.when(hd(i(n),.014),()=>vd(e,n,md.z1+6,t.r(9,14),Math.floor(n)+7,r));for(let n=700;n<1046;n+=t.r(12,17))e.when(hd(i(n),.016),()=>m(e,n,0,md.z1+21+t.r(-2,2),t.r(10,13),t.r(10,13),t.r(8,11),t,{jut:!0,ry:Math.PI+t.r(-.05,.05),mt:t.pick([G.concrete,G.bone,G.tower,G.slab]),roof:t.pick([G.roof,G.night])}));for(let n=0;n<3;n++)for(let r=570+n*8;r<1052;r+=t.r(20,34))e.when(hd(i(r)+.004,.018),()=>{let i=t.r(14,24);nn(e,r,0,md.z1+50+n*36+t.r(-5,5),i,t.r(12,18),t.r(13,25)+n*5,t,{detail:n?.4:.7,sides:[2,3],mt:t.pick([G.night,G.tower,G.slab])})});for(let r=0;r<5;r++)for(let a=560+r*7;a<1052;a+=t.r(15,26)){let o=n-24-r*24+t.r(-4,4);e.when(hd(i(a)+r*.002,.016),()=>{r<2&&t.chance(.7)?m(e,a,0,o,t.r(10,14),t.r(10,13),t.r(7,11),t,{jut:t.chance(.5),ry:t.r(-.08,.08),mt:Math.abs(a-640-20)<90?t.pick([G.tower,G.slab,G.night]):t.pick([G.concrete,G.bone,G.tower,G.slab,G.bone])}):nn(e,a,0,o,t.r(12,20),t.r(12,17),t.r(12,21)+r*3,t,{detail:r<3?.7:.35,sides:[0,3],mt:t.pick([G.night,G.tower,G.slab])})})}e.when(hd(.6,.02),()=>{Er(e,880,0,n-78,48,G.concrete),Er(e,985,0,md.z1+64,46,G.concrete)}),function(e){let{x0:t,x1:n}=yd,r=pd.deck,i=r+11,a=pd.z,o={...G.ink,edge:`g2`,w:.1};e.when({t0:.6,t1:.625,grow:[0,1,0],pivot:[0,0,0]},()=>{e.box(t-2,i,a-9,n-t+4,1.4,18,G.slab,{w:.2}),e.box(t-2,i+1.4,a-9,1,1.6,18,G.concrete,{w:.1});for(let r=t;r<=n;r+=4)for(let n of[-1,1])e.box(r,0,a+n*7.4-.5,2.7,i,1,r===t&&n?G.slab:o,{w:.12}),e.beam([r+1.35,i-4,a+n*7],[r+1.35,i-.2,a+n*3],.4,G.ink,{edges:!0});for(let r=t;r<=n;r+=4)e.box(r+1,i-.7,a-7,.7,.7,14,o);for(let i of[-1,1])e.box(t,r+.6,a+i*7.4-.55,n-t,1.1,1.1,o)})}(e);for(let[t,r]of[[792,9]])e.when({t0:.6,t1:.625,grow:[0,1,0],pivot:[0,0,0]},()=>{let i=pd.deck+14;e.box(t,i,n-90,r,2.4,240,G.slab,{w:.2}),e.rail([t,i+2.4,n-90],[t,i+2.4,n+150],1.3,2.4,.08,`ink`),e.rail([t+r,i+2.4,n-90],[t+r,i+2.4,n+150],1.3,2.4,.08,`ink`);for(let a of[-62,-17,17,100])e.block(t+r/2,0,n+a,r*.6,i,2.6,G.tower),e.block(t+r/2,i-1.6,n+a,r,1.6,5,G.tower);for(let a=-86;a<150;a+=8)e.line([t,i-.03,n+a],[t+r,i-.03,n+a],.12,`g2`)});let a=null;for(let t=0;t<10;t++){let r=566+t*48,o=[];if(e.when(hd(i(r),.012),()=>{o=Ti(e,r,0,n-13,15,Math.PI/2)}),a){let t=a;e.when({t0:i(r)+.02,t1:i(r)+.022},()=>o.forEach((n,r)=>e.cable(t[r],n,1.6,8,.06,`ink`)))}a=o}return e.when(hd(.497,.016),()=>{for(let i=0;i<13;i++){let a=544+i*16+t.r(-3,3);i%3==0?vd(e,a,n+9,t.r(5,7),i,r):e.block(a,0,n-30-t.r(0,12),t.r(10,16),t.r(5,9),9,t.pick([G.night,G.slab]))}}),ln(e.build(`plain`))}(),.49,.8);var nC=wS(function(){let e=new C,t={top:`g2`,lit:`bone`,mid:`g3`,dark:`g2`,under:`ink`,edge:`ink`,w:.09},n=[s.city,s.remote,s.move];for(let r=0;r<3;r++){let i=r*15,a=r===2,o=r===0,s=14.3,c=1.45,l=[[-1.45,.45],[c,.45],[c,3.55],[1.03,4.1],[-1.03,4.1],[-1.45,3.55]],u=(e,t)=>{let n=(t?a:o)?e[1]<1.6?.1:.1+(e[1]-1.6)*.62:0;return[t?i+s-n:i+n,e[1],e[0]]};for(let n=0;n<l.length;n++){let r=l[n],i=l[(n+1)%l.length];e.face([u(i,0),u(r,0),u(r,1),u(i,1)],t,n===1?`bone`:n===3?`g3`:n===2||n===4?`g2`:void 0),e.line(u(r,0),u(r,1),.08,`ink`)}for(let n of[0,1]){let r=l.map(e=>u(e,n));e.face(n?[...r].reverse():r,t,n&&a?`g3`:`g1`),e.poly(r,.09,`ink`,!0)}if(a){e.face([[-1.2,1.75],[1.2,1.75],[1.05,3.5],[-1.05,3.5]].map(e=>{let t=u(e,1);return[t[0]+.05,t[1],t[2]]}).reverse(),G.ink,`ink`);for(let t of[-1,1])e.box(i+s-.05,.9,t*.95-.2,.12,.3,.4,G.paper,{w:.04})}o&&e.face([[-1.2,1.75],[1.2,1.75],[1.05,3.5],[-1.05,3.5]].map(e=>{let t=u(e,0);return[t[0]-.05,t[1],t[2]]}),G.ink,`ink`);for(let t of[-1,1])e.at(0,0,t*c,t>0?0:Math.PI).local(()=>{let c=e=>t>0?e:-e,l=(t,n,r,i,a,o=.02)=>{let s=Math.min(c(t),c(n)),l=Math.max(c(t),c(n));e.face([[s,r,o],[l,r,o],[l,i,o],[s,i,o]],G.ink,a)},u=i+(o?1.5:.35),d=i+s-(a?1.6:.35);l(u,d,2.33,3.42,`ink`);for(let t=1;t<6;t++){let n=c(u+(d-u)*t/6);e.line([n,2.33,.03],[n,3.42,.03],.09,`g2`)}for(let n=0;n<6;n++){let i=u+(d-u)*(n+.25+.3*((n*37+r*13)%7)/7)/6,a=t>0?1:-1;e.face(a>0?[[i,2.36,.035],[i+.3,2.36,.035],[i+.3+.5,3.39,.035],[i+.5,3.39,.035]]:[[-i-.3,2.36,.035],[-i,2.36,.035],[-i-.5,3.39,.035],[-i-.3-.5,3.39,.035]],G.ink,`g2`)}if(l(i+.08,i+s-.08,.45,.68,`red`),t>0){let t=Math.min(1.12,1.12*(13.200000000000001-!!a)/xt(n[r],`anton`,1.12,.05)),c=i+(o?1.35:.3),l=i+s-(a?1.45:.3);e.lettering(()=>e.face([[c,.72,.022],[l,.72,.022],[l,2.3,.022],[c,2.3,.022]],G.paper,`bone`)),e.lettering(()=>Tt(e,n[r],`anton`,t,i+s/2-(a?.5:0)+(o?.4:0),.68+(1.65-t)/2,G.ink,{align:.5,track:.05,front:`ink`,z:.03}))}});for(let t of[3,11.3]){e.box(i+t-1.5,.12,-1.1,3,.4,2.2,G.ink,{edges:!1});for(let n of[-.9,.9])e.at(i+t+n,.34,1.02).local(()=>{let t=Array.from({length:12},(e,t)=>[Math.cos(t/12*6.2832)*.34,Math.sin(t/12*6.2832)*.34]);e.extrude(t,[],.1,G.night)})}for(let t=0;t<=8;t++){let n=-.96+t*.24;e.line([i+(o?1.65:.25),4.114999999999999,n],[i+s-(a?1.9:.25),4.114999999999999,n],.045,`ink`)}if(!a){let t=o?8.6:3.2;e.box(i+t,4.1,-.72,3.6,.42,1.44,G.concrete,{w:.05});for(let n=0;n<6;n++)e.line([i+t+.3+n*.5,4.529999999999999,-.55],[i+t+.3+n*.5,4.529999999999999,.55],.05,`ink`)}if(!a)for(let t=0;t<4;t++)e.box(i+s+t*.18,.7,-1.33,.1,3.1,2*c-.24,G.night,{w:.04})}return ln(e.build(`tram`))}(),.525,.8),rC=wS(function(){let e=new C;e.box(-.9,0,-.62,1.8,.2,1.24,G.night);for(let t of[-.42,.42])e.beam([-.9,.2,t],[1.3,2.2,t*.9],.09,G.ink),e.beam([1.3,2.2,t*.9],[-.5,4.08,t*.8],.08,G.ink);return e.beam([-.5,4.12,-1.05],[-.5,4.12,1.05],.12,G.ink),ln(e.build(`pantograph`))}(),.525,.8),iC=wS(r(),.56,B.fold[0]);wS(n(),.921,B.fold[0]),wS(le(),.56,TS);var aC=j.map((e,t)=>{let n=wS(ye(t),.59,TS);return n.group.position.set(fr.x-e.z,e.h,fr.z+e.x),n}),oC=wS(L(),.63,TS);wS(t(),.63,TS);var sC=ae().map(e=>(wS(e.chunk,e.p0,TS),e)),cC=wS(nt(),.655,.8),lC=wS(I(),bi(1.38),bi(2.5)),uC=[0,1].map(()=>({rope:wS(vt(),.62,TS),hook:wS(cn(),.62,TS)})),dC=function(){let e=U(5),t=new or,n=[[0,0,.18],[.9,.34,.12],[.86,.3,-.16],[0,-.05,-.2],[2,.08,-.3]],r=e=>[[0,1,2],[0,2,3],[1,4,2]].flatMap(t=>(e>0?t:[...t].reverse()).flatMap(t=>[n[t][0]*e,n[t][1],n[t][2]]));t.setAttribute(`position`,new bt([...r(1),...r(-1)],3));let i=[],a=[];for(let t=0;t<26;t++)t<11?(i.push(id.x+e.r(-14,14),e.r(84,112),id.z+e.r(-10,10)),a.push(e.r(34,70),e.r(0,6.28),e.r(.09,.17)*(e.chance(.8)?1:-1),e.r(1.1,1.8))):(i.push(150+(t-11)*31+e.r(-8,8),106-(t-11)*2+e.r(-9,13),-248+e.r(-34,4)),a.push(e.r(5,14),e.r(0,6.28),e.r(.25,.4),e.r(.8,1.3)));t.setAttribute(`iC`,new si(new Float32Array(i),3)),t.setAttribute(`iO`,new si(new Float32Array(a),4)),t.instanceCount=26;let o=new En(t,new dt({side:2,uniforms:ar,vertexShader:`attribute vec3 iC; attribute vec4 iO; uniform float uTime; varying float vT;
      void main() {
        float a = iO.y + uTime * iO.z, f = sin(uTime * 4.6 + iO.y * 9.0) * smoothstep(-0.3, 0.6, sin(uTime * 0.5 + iO.y * 3.0));
        vec3 p = position * iO.w * 1.25; p.y += abs(position.x) * abs(position.x) * 0.24 * f * iO.w;
        float s = sign(iO.z), b = 0.35 * s; p.xy = mat2(cos(b), sin(b), -sin(b), cos(b)) * p.xy;
        vec2 d = vec2(-sin(a), cos(a)) * s;
        vec3 q = vec3(cos(a) * iO.x, sin(uTime * 0.4 + iO.y) * 2.0, sin(a) * iO.x);
        q += vec3(-d.y, 0.0, d.x) * p.x + vec3(d.x, 0.0, d.y) * p.z + vec3(0.0, p.y, 0.0);
        vT = step(2.4, iO.y * 0.9);
        // None may cross right in front of the lens.
        vec4 m0 = modelViewMatrix * vec4(iC + vec3(cos(a), 0.0, sin(a)) * iO.x, 1.0);
        gl_Position = length(m0.xyz) < 44.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * modelViewMatrix * vec4(iC + q, 1.0);
      }`,fragmentShader:`varying float vT; void main() { gl_FragColor = vec4(mix(vec3(0.0392), vec3(0.957, 0.945, 0.918), vT), 1.0); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}();bS.add(c7,dC);var fC=new eh,pC=function(){let e={uView:{value:new N(1,1)},uQ:{value:[0,1,2,3].map(()=>new N)},uXray:{value:0},uK:{value:1},uTear:{value:1},uH:{value:new mr},uPrint:{value:null},uInk:{value:0}},t=new cr;t.setAttribute(`position`,new bt([-1,-1,0,3,-1,0,-1,3,0],3));let n=new En(t,new dt({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,vertexShader:`varying vec2 v; uniform vec2 uView; void main() { v = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5) * uView; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      varying vec2 v; uniform vec2 uQ[4]; uniform float uXray, uK, uTear, uInk; uniform mat3 uH; uniform sampler2D uPrint;
      float h(float n) { return fract(sin(n * 91.17) * 4371.3); }
      void main() {
        float x = 1e5;
        for (int k = 0; k < 4; k++) {
          vec2 a = uQ[k], b = uQ[k == 3 ? 0 : k + 1], d = normalize(b - a), n = vec2(-d.y, d.x);
          float s = dot(v - a, d) / uK, i = floor(s / 34.0), e = mix(h(i + float(k) * 57.0), h(i + 1.0 + float(k) * 57.0), fract(s / 34.0)) * 9.0 * uK * uTear;
          x = min(x, dot(v - a, n) - e);
        }
        float aa = fwidth(x) + 1e-4, a = clamp(x / aa + 0.5, 0.0, 1.0);
        if (a < 0.004) discard;
        vec3 c = mix(vec3(0.0392), vec3(0.957, 0.945, 0.918), clamp((x - mix(1.6, 6.0, uTear) * uK) / aa + 0.5, 0.0, 1.0));
        if (uXray > 0.5) { vec2 q = abs(fract(v / 24.0 - 0.5) - 0.5) * 24.0; c = vec3(0.957, 0.945, 0.918) * 0.25 * (1.0 - clamp(min(q.x, q.y), 0.0, 1.0)); }
        if (uInk > 0.5) { vec3 q = uH * vec3(v, 1.0); c = min(c, texture2D(uPrint, vec2(q.x, q.z - q.y) / q.z).rgb); }
        gl_FragColor = vec4(c, a);
      }`}));return n.frustumCulled=!1,n.renderOrder=30,{mesh:n,u:e,xray(t){e.uXray.value=+!!t,n.material.blendSrcAlpha=t?200:201},print(t,n,r){e.uInk.value=t&&n&&r?1:0,t&&n&&(e.uPrint.value=t,e.uH.value.copy(ep(n)).invert())},set(t,r,i,a,o){n.visible=!!i,i&&(n.renderOrder=o?32:30,e.uView.value.set(t,r),i.forEach((t,n)=>e.uQ.value[n].set(t[0],t[1])),e.uTear.value=a,e.uK.value=Math.max(.7,Math.min(t,r)/900))}}}(),mC=new dh,hC=new e7;xS.add(fC.group,pC.mesh);var gC=new w9({begin:()=>{uw.flow.on||bw()},picks:fC.picks,row:()=>mC.row(),opening:()=>!fw&&Q<.045&&$.p<xd[2]}),_C=1,vC=1,yC,bC=3e3,xC=null;function SC(){document.querySelector(`#scroll`).style.height=`${$.height()}vh`,_C=innerWidth,vC=innerHeight,yS.setPixelRatio(Math.min(gS?1.75:2,devicePixelRatio)),yS.setSize(_C,vC,!1),ar.uRes.value.set(vS.width,vS.height),ar.uDpr.value=yS.getPixelRatio(),bC=on*vC/(2*eh.fit(_C,vC).s*T(45,_C/vC)),af.tall=_C/vC<.9,yC=new P(function(e,t){let n=[id.x+1.5,67.4,id.z],r=(e,n,r,i,a,o,s,c,l={})=>{let u=Cf(e),d=Tf(e)/2,f=Math.PI/180,p=(e,n,r,i)=>{let c=T(i,t),l=new F(e*c*t,n*c,-1).multiplyScalar(r).applyEuler(new ri(o*f,a*f,s*f,`YXZ`));return[u[0]-l.x,Math.max(1.5,u[1]+d-l.y),u[2]-l.z]},m=l.fov??c;return{p:e,him:!0,pos:p(n,r,i,c),yaw:a,pitch:o,roll:s,fov:c,m:{pos:p(l.nx??n*.4,l.ny??r,l.d??i*1.1,m),yaw:a,pitch:o,roll:s,fov:m}}};return[{p:Ed,pos:[0,e,60],yaw:yi,pitch:-90,hold:!0},{p:.2,pos:[0,620,60],yaw:-9,pitch:-90},{p:.226,pos:[0,168,86],yaw:0,pitch:-74,roll:0,fov:50},{p:.25,pos:[-4,58,122],yaw:-1,pitch:-14,roll:1.5,fov:50},{p:.272,pos:[-13,47,118],at:[6,27,-300],roll:0,fov:48,m:{pos:[-6,60,150],at:[2,30,-300]}},{p:.302,pos:[-13,45,110],at:[6,26,-300],roll:0,fov:48,m:{pos:[-6,58,142],at:[2,30,-300]}},{p:.332,pos:[1.5,7.5,-30],at:[-.5,12.8,-78],roll:-2,fov:50,m:{pos:[1.5,7.5,-20],at:[-2.5,12.6,-78]}},{p:.35,pos:[5,2,-44.5],at:[1.5,3.8,-90],roll:-4,fov:52,m:{pos:[5,2,-42],at:[2,3.6,-90],roll:-3}},{him:!0,p:.3945,pos:[9.4,1.7,-78],at:[6.6,6,-124],roll:-3,fov:54,m:{pos:[8,1.7,-76],at:[5.6,5.4,-124]}},r(.406,-.24,0,26,-22,9,2,56),r(.42,-.26,.34,34,-30,13,-1,55,{ny:.25}),r(.438,-.06,.62,58,-38,18,-4,50,{ny:.42,fov:46}),{him:!0,p:.457,pos:[15,34,-183],at:n,roll:-6,fov:41.5,m:{pos:[3,30,-170],at:[id.x+1,64,id.z],roll:-5,fov:38}},{him:!0,p:.4915,pos:[16.6,35,-184.6],at:n,roll:-6.6,fov:40.4,m:{pos:[4.5,31,-171.5],at:[id.x+1,64,id.z],roll:-5.5,fov:37}},r(.501,.27,.2,34,-28,13,-3,48,{nx:.06,fov:42}),r(.5095,.29,.12,30,-20,10,4,48,{nx:.08,fov:42}),r(.518,.33,.16,35,-14,4,4,48,{nx:.12,fov:42}),r(.5255,.42,.24,44,-9,3,1,47,{nx:.4,d:50,fov:45}),{him:!0,p:.533,pos:[634,15.4,-249],at:[640,20.4,pd.z],roll:-2.4,fov:46,m:{pos:[640,14,-243],at:[641.5,19,pd.z],roll:-2,fov:47}},{him:!0,p:.553,pos:[637,15.8,-250.5],at:[640,20.4,pd.z],roll:-2,fov:45.5,m:{pos:[638,14.2,-244],at:[640,19,pd.z],roll:-1.6,fov:47}},r(.5695,-.06,.32,33,-1,1.5,-1.2,46,{nx:0,d:30,fov:38}),{p:.586,pos:[22,27.6,-266],at:[22.6,26.4,pd.z],rel:!0,roll:-1,fov:46,m:{pos:[11,26.4,-276],at:[11,26.2,pd.z],fov:33}},{p:.614,pos:[21.8,27.5,-265.6],at:[22.4,26.4,pd.z],rel:!0,roll:-1,fov:45.5,m:{pos:[37,26.4,-276],at:[37,26.2,pd.z],fov:32}},{p:.634,pos:[-4,31.6,-288.5],at:[24,27.4,-300.5],rel:!0,roll:-5,fov:56,m:{pos:[-2,32,-287],at:[27,27.6,-300.5],fov:54}},{p:.65,pos:[2,29.7,-301.1],at:[60,27.4,-300],rel:!0,roll:0,fov:60,m:{fov:50}},{p:.6885,pos:[22,29.7,-301.2],at:[85,27.8,-299],rel:!0,roll:0,fov:56,m:{fov:48}},r(.7,-.08,-.02,26,-88,-2,2,54,{fov:48}),r(.7145,-.12,-.2,28,-90,-6,-1.5,54,{fov:48}),r(.7285,-.12,-.16,31,-92,-5,-.5,53,{fov:48}),r(.744,-.18,.02,40,-94,-2,1,52,{fov:48}),{p:.7705,pos:Ef(-31,25,92),at:Ef(-21.5,30.5,0),roll:0,fov:50,m:{pos:Ef(-28,26,104),at:Ef(-20,28.5,0),fov:46}},{p:V.release,pos:Ef(-22,25,88),at:Ef(-19,30,0),fov:50,hold:!0,m:{pos:Ef(-21,25,95),at:Ef(-18,30,0),fov:46}},...[V.work,V.test].map(e=>({p:e,pos:Ef(-19,14,76),at:Ef(-17,16,26),roll:-2,fov:50,hold:!0,m:{pos:Ef(-17,37,90),at:Ef(-17,18,30),roll:0,fov:46}})),...[V.jump,V.last].map(e=>({p:e,pos:Ef(-13.6,12,62),at:Ef(-12.8,12,26),fov:48,hold:!0,m:{pos:Ef(-16.5,36,80),at:Ef(-16.5,22.5,30),fov:46}})),...[V.flag+.001,V.play].map((e,t)=>({p:e,pos:Ef(-2,16,62-t),at:Ef(0,17,26),roll:3,fov:48,hold:!0,m:{pos:Ef(-8,31,69-t),at:Ef(-5.6,22,14),roll:2,fov:46}})),{p:.912,pos:Ef(-13,24,76),at:Ef(-16,28,0),fov:49,m:{pos:Ef(-15,26,87),at:Ef(-16,28,0),fov:46}},...[V.inside,V.back].map(e=>({p:e,pos:Ef(-17,38,.55+Math.min(17,31/t)/T(46,t)),at:Ef(-17,38,0),fov:46,hold:!0})),{p:V.editor,pos:Ef(-17,38,79),at:Ef(-17,39,0),fov:48,m:{pos:Ef(-17,38,99),at:Ef(-17,39,0),fov:46}},{p:.96,pos:Ef(-10,25,104),at:Ef(-17,31.5,0),roll:0,fov:52,shift:[-.525,0],hold:!0,m:{pos:Ef(-15,26,100),at:Ef(-17,32,0),fov:48,shift:[0,.36]}},{p:1,pos:Ef(-11,25.4,103),at:Ef(-17,31.5,0),roll:0,fov:52,shift:[-.525,0],hold:!0,m:{pos:Ef(-15,26,99),at:Ef(-17,32,0),fov:48,shift:[0,.36]}},...xi(r),...ue(r),...rn()].map(e=>{let t=Cf(e.p);return{...e,h:e.rel?[t[0]-nf(e.p),t[1],t[2]]:t}})}(bC,_C/vC),_C/vC<.9),dw=af.tall?xd.map(e=>{let t=[.588,.5995,.614].indexOf(e);if(t<0)return e;let n=e,r=1e9;for(let e=.578;e<.624;e+=4e-4){let i=yC.at(e),a=Cf(e),o=(1-i[10])*(i[0]+i[9]*nf(e))+i[10]*(a[0]+i[11])-nf(e),s=Math.abs(o-[8,22.3,36.6][t]);s<r&&(r=s,n=e)}return n}):xd,fC.first.resize(_C,vC,eh.fit(_C,vC),yS.getPixelRatio()),hC.resize(vS.width,vS.height,yS.getPixelRatio()),mC.resize(_C,vC),gC.resize(_C,vC),uw?.resize(_C,vC)}var Q=0,CC=0,wC=new N,TC=new N;function EC(e){ar.uP.value=e;for(let t of CS)t.group.visible=e>=t.range[0]&&e<=t.range[1];Si(SS,yC.at(e),_C/vC,nf(e),Cf(e)),fT?.update(e,CC,0),pT?.update(e,CC,SS,af.tall,mC.menuLeft/_C),dT&&(dT.extra.visible=!1),c7.visible=!1,fT&&(fT.kart.visible=!1)}function ew(e,t){Q=W(e,0,ii);let n=gT?.frame(Q,_C,vC),r=n?.picture??Math.min(Q,Cr.start);mT?.frame(Q,_C,vC,vS.style.transform,n?.aspect,_S!==null||mS),nw(Math.min(r,H.end),t,n?.aspect,r)}var tw=e=>e>O.m.hush[0]&&e<O.m.burst?O.m.hush[0]:e;function nw(e,t,n,r=e){pT?.look(e,yS,bS,SS,EC),pf.hop!==null&&(pf.hop+=t,pf.hop>1&&(pf.hop=null)),ar.uP.value=e,ar.uTime.value=CC;let i=e>=Sd;for(let t of CS)t.group.visible=i&&e>=t.range[0]&&e<=t.range[1];let a=nf(e),o=xC?.pos?new P([{p:0,pos:[0,1,0],...xC}],!1).at(0):yC.at(tw(e));nC.group.position.set(a,pd.deck+.16+Math.sin(a*.9)*.012,pd.z),rC.group.position.set(a+gd.x,pd.deck+.16+gd.y,pd.z),rC.group.scale.y=1-.9*ua(z(e,.627,.642)),tC.group.position.set(-165+e*170+CC*1.1,-34+Math.sin(CC*.7)*.25,-505),dC.visible=e>.262&&e<.522,aC.forEach((e,t)=>lw(t)),sC.forEach(t=>{let n=xe(t,e);n&&t.chunk.group.position.set(-n[2],n[1],n[0])}),cC.group.position.y=we(e);{let t=8+190*z(e,bi(1.4),bi(2.45));lC.group.position.set(...ge(v[0].x,.5,v[0].z)),lC.group.scale.set(t,1,t)}oC.group.position.y=-hf(e);let s=Math.exp(o[1]);fC.update(e,CC,_C,vC,s,bC,o[3],wC),!xC&&e<.226&&(o[7]=fC.focus.x/_C*2-1,o[8]=1-fC.focus.y/vC*2),Si(SS,o,n??_C/vC,a,Cf(e)),r>ci.start&&r<=ci.end&&(n??_C/vC)<1.12&&(SS.projectionMatrix.elements[9]+=.32*ua(z(r,ci.strike,ci.lit))),fT?.update(e,CC,mS||_S!==null?0:t);let c=e>=O.w.break[0]&&e<O.w.pour[1]?gC.second.call(gC,`wrong`):null;pT?.update(e,CC,SS,af.tall,mC.menuLeft/_C,c),hT?.update(e,CC,SS,af.tall),C7(r,CC,SS,_S===null?t:0,vS.height,yS.getPixelRatio(),e<1.6?c:pT?.duet.song);let l=ua(z(e,.797,.811))-ua(z(e,V.play,V.glass));iC.group.position.y=-58*l,sC[0].chunk.group.position.y-=58*l;let u=V.lift(e)-26*l;sC[1].chunk.group.position.y+=u,sC[2].chunk.group.position.y+=u,dT?.update(e,l,CC,af.tall);let d=ch(e),f=ih(_C,vC),p=f.off[0]*(1-d),m=f.off[1]*(1-d),h=ua(z(e,1,1.015)),g=f.tall?0:h*_C*.62,_=f.tall?h*vC*.55:0,y=sw(f,p,m,d);pC.set(_C,vC,y,e>1&&e<1.1?pn(1,0,ua(z(e,1,B.lay[1]))):1,f.tall&&e<1.1),fC.placePresent(_C,vC,f.s*(1+.0025*Math.sin(CC*1.4)),f.palmX+p+g,f.palmY+m*.4+_+(f.tall?(1-d)*vC*.4:0),d>0&&h<1),mC.update(e),rw(y),fT&&e>B.print-.001&&e<=B.lay[1]?(fT.printCover(yS),pC.print(fT.cover,y,!0)):pC.print(null,null,!1),yS.info.reset(),fC.first.shoot(yS,SS,e),yS.setClearColor(lt.red,1),yS.clear(!0,!0,!0),pT?.through(e,yS,bS,SS),yS.render(bS,SS),yS.render(xS,SS);{let n=+!gn.some(([t,n])=>e>t&&e<n);hC.room+=(n-hC.room)*Math.min(1,t*6)}hC.step(yS,t,CC),hC.active&&!n&&cw()}function rw(e){mC.ride(Q>B.fold[0]&&Q<B.fold[1]&&e?tp(ep(e).multiply(ep(oh(_C,vC).q).invert())):``);for(let[e,t]of oe.entries()){if(Q<t.from-.002||Q>t.to+.002){mC.board(e,Q,null);continue}if(t.sel===`#klip-m`&&Q>=O.m.hush[0]){mC.board(e,Q,af.tall?`slab`:pT?.duet.panel??null);continue}let n=t.q.map(e=>{let n=aw(...t.move?.(Q,e)??e);return iw.z>1?null:n});mC.board(e,Q,af.tall?`slab`:n.includes(null)?null:n)}}var iw=new F,aw=(e,t,n)=>(iw.set(...ge(e,t,n)).project(SS),[(iw.x+1)/2*_C,(1-iw.y)/2*vC]),ow=(e,t,n)=>e.map((e,r)=>[pn(e[0],t[r][0],n),pn(e[1],t[r][1],n)]);function sw(e,t,n,r){let i=ui,a=i.hinge+i.w+1.4;if(Q<=B.lay[1]){if(r<=0)return null;let o=[e.a[0]+t,e.a[1]+n],s=[e.b[0]+t,e.b[1]+n],c=_C+400,l=vC+400,u=e.tall?[[o[0]-300,o[1]],[s[0]+300,s[1]],[c,l],[-300,l]]:[[o[0]+(o[0]-s[0])*.35,o[1]+(o[1]-s[1])*.35],[c,-400],[c,l],[s[0]+(s[0]-o[0])*.35,s[1]+(s[1]-o[1])*.35]];if(Q<=B.lay[0])return u;let d=i.cover,f=i.z0-1.2,p=i.z1+1.2;return ow(u,[aw(i.hinge,d,f),aw(a,d,f),aw(a,d,p),aw(i.hinge,d,p)],ua(z(Q,...B.lay)))}let o=ua(z(Q,...B.rise))*(1-ua(z(Q,...B.fold)));if(o<=0)return null;let s=2.05;return ow([aw(i.hinge-i.w,s,i.z0),aw(i.hinge,s,i.z0),aw(i.hinge,s,i.z1),aw(i.hinge-i.w,s,i.z1)],oh(_C,vC).q,o)}function cw(){let e=e=>{for(let t of CS)t.fill.visible=!e,t.shadow&&(t.shadow.visible=!e),t.lines.material=e?ti:li;let t=+!!e;dT?.xray(e),fT?.xray(e),pT?.xray(e),i7.uniforms.uXray.value=t,pC.xray(e),fC.xray(e)};e(!0),yS.setRenderTarget(hC.view),yS.setClearColor(0,0),yS.clear(),yS.render(bS,SS),yS.render(xS,SS),yS.setRenderTarget(null),e(!1);let t=mC.words(Q<bp[1]?fC.first.box():void 0);if(hT?.board&&t.push(hT.board),Q<.074){let e=eh.fit(_C,vC);t.push(new DOMRect(e.x+957*e.s,e.y+20*e.s,300*e.s,370*e.s))}if(fC.present.mesh.visible){let{uFs:e,uS:n}=fC.present.u;t.push(new DOMRect(e.value.x+780*n.value,e.value.y-255*n.value,345*n.value,400*n.value))}if(c7.visible){let{feet:e,head:n}=bT.him(),r=Math.max(10,Math.abs(e[1]-n[1])*vC*.17);t.push(new DOMRect((n[0]+1)*_C/2-r/2,(1-n[1])*vC/2-r/3,r,r))}hC.keep(t),hC.composite(yS,CC)}function lw(e){let t=j[e],n=sC.filter(t=>t.crane===e||t.hang!==void 0),r=(t,n)=>{let r=xe(t,n)??[t.from,Math.max(0,t.lift),-10];return[t.rest[0]+r[0]+(t.hang?e?-t.hang:t.hang:0),t.top+r[1],t.rest[2]+r[2]]},i=r(n[0],Math.max(Q,n[0].p0)),a=0;n.forEach((a,o)=>{if(!(Q<a.p0)&&(i=r(a,Q),Q>a.p1)){let s=ua(z(Q,a.p1+.002,a.p1+.016)),c=n[o+1],l=c?r(c,c.p0):[t.x+(e?-30:26),96,4],u=ua(z(Q,a.p1+.004,c?c.p0:a.p1+.05));i=[i[0]+(l[0]-i[0])*u,i[1]+(Math.max(i[1],l[1])-i[1])*s+.6*s,i[2]+(l[2]-i[2])*u]}});let o=i[0]-t.x,s=i[2]-t.z,c=t.h+2.4;a=c-i[1],aC[e].group.rotation.y=Math.atan2(-o,-s)+(_S===null?Math.sin(CC*.5+e)*.004:0);let l=uC[e];l.rope.group.position.set(...ge(i[0],c,i[2])),l.rope.group.scale.set(1,Math.max(1,a-1.6),1),l.hook.group.position.set(...ge(i[0],i[1]+1.2,i[2]))}var uw,dw=xd,fw=!1,pw=0,mw=()=>!fw&&!mS&&Sf(Q)?.how===`proud`,hw=()=>mw()&&Q>.94,$=function({stills:e,space:t,paused:n,hand:r,forward:i}){let a=()=>(visualViewport?.scale??1)>1,o=e=>{let t=document.querySelector(`.reader.reading`);if(!t||t.scrollHeight<=t.clientHeight)return!1;let n=t.scrollTop;return t.scrollTop+=e,n!==t.scrollTop},s=new i5(e?t=>(b(t),e()[f]):null),c=performance.now(),l=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight),u=0,d=-1e9,f=0,p=null,m=null,h=t=>e().reduce((e,n,r,i)=>Math.abs(n-t)<Math.abs(i[e]-t)?r:e,0),g=()=>{u=Math.round((e?f/(e().length-1):function(e){let t=0;for(let n of ax){if(e<=n.b)return(t+(Math.max(e,n.a)-n.a)*n.far)/ox;t+=(n.b-n.a)*n.far}return 1}(s.p))*l()),scrollTo(0,u)},_=()=>{e?f=Math.round(scrollY/l()*(e().length-1)):s.set(sx(scrollY/l())),u=scrollY},v=null,y=!1,b=t=>{t===1&&i()||(t===1&&v!==null&&(p??e()[f])<=v&&(e()[f+1]??0)>v?y=!0:(t<0&&(y=!1),p=null,f=Math.max(0,Math.min(e().length-1,f+t)),g()))};addEventListener(`scroll`,()=>{n()||a()||Math.abs(scrollY-u)<3||performance.now()-d<300||(r(),p=null,u=scrollY,e||performance.now()-c<1500?_():s.follow(sx(scrollY/l())))},{passive:!0}),addEventListener(`resize`,()=>{d=performance.now(),g()}),addEventListener(`keydown`,a=>{let c=a.target;if(n()&&/^(ArrowUp|ArrowDown|PageDown|PageUp|Home|End)$/.test(a.code)&&a.preventDefault(),n()||a.defaultPrevented||a.metaKey||a.ctrlKey||a.altKey||c.closest?.(`input,textarea,select,[contenteditable]`))return;let l=a.code===`Space`;if(l&&c.closest?.(`a,button`))return;let u=a.code===`ArrowDown`||a.code===`PageDown`||l&&!a.shiftKey?1:a.code===`ArrowUp`||a.code===`PageUp`||l?-1:0,d=a.code===`Home`?0:a.code===`End`?ii:null;(u||d!==null)&&(r()?u&&o(u*(l||a.code.startsWith(`Page`)?innerHeight*.6:48))?a.preventDefault():l&&t()||(a.preventDefault(),u>0&&i())||(e?b(u||(d?1e3:-1e3)):a.repeat&&s.moving||(u?s.step(u):s.go(Cx(d)))):a.preventDefault())}),addEventListener(`wheel`,e=>{if(e.ctrlKey||a()||(e.preventDefault(),n()||Math.abs(e.deltaX)>=Math.abs(e.deltaY)*2))return;let t=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1);r(t,e.timeStamp)&&!o(t)&&s.push(t,e.timeStamp)},{passive:!1});let x=0,S=0,C=0,w=!1;addEventListener(`touchstart`,e=>{w=!n()&&!a()&&e.touches.length===1&&!(e.target instanceof HTMLInputElement),x=e.touches[0].clientY,S=e.timeStamp,C=0,s.hold(w)},{passive:!0}),addEventListener(`touchmove`,e=>{if(!w||n()||a())return;e.cancelable&&e.preventDefault();let t=x-e.touches[0].clientY,i=Math.max(1,e.timeStamp-S);x=e.touches[0].clientY,S=e.timeStamp,C+=(t/i-C)*.5,r(t*1.6)&&(o(t)?C=0:s.push(t*1.6,e.timeStamp,!0))},{passive:!1});let T=e=>{w&&s.hold(!1,e.timeStamp-S<90?C:0),w=!1};return addEventListener(`touchend`,T),addEventListener(`touchcancel`,T),{get p(){return p??(e?e()[f]:s.p)},height:()=>Math.round(e?100+(e().length-1)*55:1720*ox),set(t){e?(f=h(t),p=t):s.set(t),g()},play(t,n){m=null,e?(f=h(t),p=null,g()):s.go(Cx(t),n)},strike(t,n,r,i){this.play(t,r),e||(m={at:n,to:Cx(t),seconds:i})},brake(){m=null,e||s.brake()},release(){m=null,s.release()},get walking(){return!e&&s.walking},hold(e){v=e},get through(){return!e&&s.through},heading:t=>e?y:s.heading(t),trim(t){y=!1,e||s.trim(t)},resume(){v=null,y=!1,e?b(1):s.resume()},advance(t,n){if(e)return;m&&!s.walking&&(m=null),m&&s.p>=m.at&&(s.go(m.to,m.seconds),m=null);let r=s.p,i=s.led;s.advance(t,performance.now(),v===null?n:Math.min(n,v)),s.p!==r&&!i&&g()}}}({stills:mS?()=>dw:null,space:hw,paused:()=>fw||!!Ew?.open()||!!mT?.watching,hand:(e,t)=>uw.hand(e,t),forward:()=>vw.forward()}),gw=op.find(e=>e.a>O.m.burst),_w=e=>(Cx(e)-Cx(O.m.press))/1.54,vw=new rx({p:()=>$.p,run(){$.set(O.m.press),uw.flow.on?uw.flow.onward(gw.a,_w(gw.a)):$.play(gw.b,_w(gw.b))}}),yw=null,bw=()=>$.strike(mS?xd[2]:.299,Sd+.004,2.3,6.4),xw=()=>{gC.rewind(),$.play(0,5.4)},Sw=new m_({heading:()=>$.heading(l_),trim:()=>$.trim(l_),go:()=>$.resume(),blow:e=>gC.blow(e)}),Cw=new y_(()=>gC.mute(),mS),ww=null;uw=new b5({p:()=>$.p,stills:()=>mS?dw:null,go:(e,t)=>$.play(e,t),brake:()=>$.brake(),release:()=>$.release(),walking:()=>$.walking,begin:bw,home:xw,counting:()=>Sw.face.phase===`count`,phrase:()=>gC.phrase(),aside:()=>fw?`lost`:Ew?.open()?`menu`:mT?.watching?`window`:null,opening:()=>!fw&&Q<.045&&$.p<xd[2],cap:fC.cap,row:()=>mC.row()}),document.querySelector(`#plain`).onclick=e=>{e.preventDefault(),u($.p)};{let e=0;setInterval(()=>{Math.abs($.p-e)>.002&&re(e=$.p)},1500)}vS.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),fw=!0,o(!0),pw=window.setTimeout(()=>u($.p,!0),3500)}),vS.addEventListener(`webglcontextrestored`,()=>{clearTimeout(pw),l($.p)});var Tw=document.querySelector(`nav .menu`),Ew,eT=()=>xn.find(e=>location.hash===`#/`+e.id)?.hold;function tT(e){xC=null,$.set(e),bT.ready=!1}async function nT(e){let t=vT.filter(t=>e>=t.start);return await Promise.all(t.map(e=>yT(e,!0))),t.every(e=>e.here)}addEventListener(`popstate`,()=>{mT?.watching||(Ew?.open()&&Ew.close(),tT(history.state?.frame??eT()??fS(`p`)??0))}),Tw.setAttribute(`aria-expanded`,`false`);var rT=()=>c(()=>import(`./menu-Bm7luVet.js`),__vite__mapDeps([0,1,2,3,4,5]));Tw.addEventListener(`pointerdown`,rT,{once:!0}),Tw.addEventListener(`focus`,rT,{once:!0}),Tw.addEventListener(`click`,async e=>{let t=performance.now(),{network:n}=await rT();bT.ready||await xT,fw||(Ew??=n({button:Tw,calm:mS,position:()=>$.p,set:e=>$.set(e),seek:tT,prepare:nT})).show(e.detail===0,t)});var iT=e=>{Ew?.open()||fw||(visualViewport?.scale??1)>1||(TC.set(e.clientX/_C*2-1,e.clientY/vC*2-1),Object.assign(fC.hand,{x:TC.x,y:TC.y,at:CC}),hC.point(e.clientX/_C,1-e.clientY/vC))};addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&iT(e)},{passive:!0}),addEventListener(`touchstart`,()=>hC.lift(),{passive:!0}),addEventListener(`touchmove`,e=>iT(e.touches[0]),{passive:!0}),document.addEventListener(`pointerleave`,()=>hC.lift());var aT=()=>{fw||$.play(mS?xd[2]:.299,7.5)};mC.start.addEventListener(`click`,aT),mC.start.addEventListener(`pointerenter`,()=>{fC.hot=!0}),mC.start.addEventListener(`pointerleave`,()=>{fC.hot=!1}),mC.start.addEventListener(`focus`,()=>{fC.hot=!0}),mC.start.addEventListener(`blur`,()=>{fC.hot=!1}),addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||e.isComposing||fw||$.p>=xd[2]||(e.key===`Enter`&&e.target===document.body||e.code===`ArrowDown`)&&Q<.045&&(e.preventDefault(),aT())});var oT=()=>{mw()&&(pf.hop===null||pf.hop>.62)&&(pf.hop=0)};addEventListener(`pointerdown`,e=>{e.target.closest?.(`a,button,input`)||oT()}),addEventListener(`keydown`,e=>{!e.defaultPrevented&&e.code===`Space`&&hw()&&!e.target.closest?.(`a,button,input`)&&(e.preventDefault(),oT())}),addEventListener(`resize`,SC);var sT=[],cT=[],lT=0;function uT(e){if(requestAnimationFrame(uT),fw)return;let t=lT?(e-lT)/1e3:.016;lT&&(sT.push(e-lT),e-lT>20&&cT.length<400&&cT.push(+Q.toFixed(3)),sT.length>6e3&&sT.shift()),lT=e,CC=_S??e/1e3,mS&&(CC=0),wC.lerp(TC,_S===null?1-Math.exp(-t*5):1);for(let e of vT)$.p>e.near&&yT(e);let n=vT.find(e=>!e.here),r=!!n&&$.p>=n.start;if(r&&n.failed){u($.p,!0);return}let i=!!Ew?.open()||!!mT?.watching;$.hold(Sw.gate($.p,gC.loud,$.through)),vw.step(Math.min(t,.1),i||fw?null:pT?.quiet.key??null),uw.step(Math.min(t,.1)),i||$.advance(Math.min(t,.1),n?.start??ii);let a=!!n&&$.p>=n.start-1e-7;o(a);let s=Ew?.frame(e,r);if(s!=null){let e=Q;ew(s,Math.min(t,.1)),Q=e}else s!==null&&ew(r?Q:$.p,Math.min(t,.1));ww||(Sw.step(Math.min(t,.1),$.p,gC.wanted,gC.loud,i,$.through),gC.hush(Sw.hush&&$.p<gg)),Cw.draw(ww??Sw.face,!i,uw.flow.on);{let e=!!pT?.quiet.back;e!==yw&&document.querySelector(`#klip-m`).classList.toggle(`back`,yw=e)}if(gC.update(Q,t),uw.update(Q,t),bT.ready=!r&&!Ew?.riding(),pT)for(let e of[`merge`,`vorathul`])pT.step(e,gC.second(e))}var dT=null,fT=null,pT=null,mT=null,hT=null,gT=null,_T=(e,t,n)=>({start:xn.find(t=>t.id===e).start,near:t,here:!1,coming:null,load:n}),vT=[{..._T(`gamachine`,.48,async()=>dT=await(await c(async()=>{let{build:e}=await import(`./crew-Cmm-gGJp.js`);return{build:e}},__vite__mapDeps([6,4,1,2,3,7]))).build(mS||_S!==null)),start:.765},_T(`pop-up-racers`,.55,async()=>{let[e]=await Promise.all([i(()=>import(`./build-BEnSG9kt.js`).then(e=>()=>e.build()),__vite__mapDeps([8,1,2,3,7,4])),d7(!0)]);return fT=e,{...e,textures:[...e.textures,...f7()]}}),_T(`klipler`,1.2,async()=>{let e=await(await c(async()=>{let{build:e}=await import(`./build-Dyjhw2HT.js`);return{build:e}},__vite__mapDeps([9,4,7,1,2,3]))).build(gS);return pT=e,e.quiet.finger=vw,e}),_T(`kaynak`,H.start-.24,async()=>hT=await(await c(async()=>{let{build:e}=await import(`./build-2EIpJF11.js`);return{build:e}},__vite__mapDeps([10,1,2,3,4,11]))).build()),_T(`pencereler`,ci.start-.18,async()=>mT=await(await c(async()=>{let{build:e}=await import(`./build-B6M7ZLyz.js`);return{build:e}},__vite__mapDeps([12,1,2,3,4,7,13]))).build(()=>gC.state().want,()=>$.set(Q))),_T(`final`,Cr.start-.16,async()=>gT=await(await c(async()=>{let{build:e}=await import(`./build-D5gkk29d.js`);return{build:e}},__vite__mapDeps([14,1,2,3,4,15]))).build(vS,xw,k.lite?.25:gS?.5:1))];function yT(e,t=!1){return e.coming??=e.load().then(async t=>{for(let[e,n,r]of t.chunks)wS(e,n,r);bS.add(t.extra);for(let n of t.textures)yS.initTexture(n),$.p<e.start&&await new Promise(e=>requestAnimationFrame(e));await yS.compileAsync(bS,SS),e.here=!0}).catch(n=>{pS.push(String(n?.stack??n)),e.failed=!0,t||u($.p,!0)})}var bT={sound:gC,flow:{play:()=>uw.flow.play(),pause:()=>uw.flow.pause(),get state(){return uw.flow.state()}},warning:{face:()=>({...Sw.face,done:Sw.done}),show:e=>{ww=e}},sets:()=>CS.map(e=>[e.name,e.fillGeo.attributes.position.count/3,e.lineGeo.instanceCount]),ready:!1,errors:pS,END:ii,districts:xn,load:async()=>{for(let e of vT)await yT(e)},setProgress:e=>{xC=null,$.set(e)},cam:e=>{xC=e},him:()=>{let e=Cf(Q),t=Tf(Q),n=new F,r=t=>(n.set(e[0],e[1]+t,e[2]).project(SS),[+n.x.toFixed(3),+n.y.toFixed(3),+n.z.toFixed(3)]);return{on:c7.visible,feet:r(0),head:r(t*1.05)}},seam:()=>{let e=ih(_C,vC),t=ch(Q),n=e.off[0]*(1-t),r=e.off[1]*(1-t),i=new F,a=t=>{let r=(t-e.a[1])/(e.b[1]-e.a[1]);return e.a[0]+(e.b[0]-e.a[0])*r+n},o=e=>(i.set(...e).project(SS),[(i.x+1)/2*_C,(1-i.y)/2*vC]),s=[57.3,68].map(e=>o(ge(15.4,e,.6))),c=Cf(Q),l=[0,Tf(Q)].map(e=>o([c[0],c[1]+e,c[2]+Tf(Q)*.25]));return{open:t,dy:r,tall:e.tall,title:Math.min(...s.map(([e,t])=>a(t)-e)),him:Math.min(...l.map(([e,t])=>a(t)-e)),titleRight:s[0][0]}},getState:()=>({p:Q,near:!!fT,clips:!!pT,tram:nf(Q),cam:SS.position.toArray(),fov:SS.fov,calls:yS.info.render.calls,triangles:yS.info.render.triangles}),resetPerf:()=>{sT.length=0,cT.length=0},perf:()=>{let e=[...sT].sort((e,t)=>e-t),t=t=>+(e[Math.min(e.length-1,Math.floor(e.length*t))]??0).toFixed(2),n=yS.getContext(),r=n.getExtension(`WEBGL_debug_renderer_info`);return{n:e.length,p50:t(.5),p95:t(.95),p99:t(.99),max:t(1),over20:e.filter(e=>e>20).length,slowAt:cT.slice(),drawCalls:yS.info.render.calls,triangles:yS.info.render.triangles,renderer:r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):`unknown`}}};window.__film=bT;var xT=async function(){document.documentElement.classList.add(`mounted`),SC();let e=a()??(d===null?eT()??fS(`p`)??0:Number(d));x(()=>$.p),$.set(Number.isFinite(e)?W(e,0,ii):0),await Promise.all([fC.load(gS),u7(gS),...[[`620 28px Archivo`,`ğa`],[`680 28px Archivo`,`ş`]].map(([e,t])=>document.fonts.load(e,t).catch(()=>{}))]),SC(),document.documentElement.classList.add(`drawn`),xS.add(fC.present.mesh);for(let e of[.1,.18,.3,.4,.46,.54,.7,.8,.9,1])ew(e,0);for(let e of[...f7(),fC.present.tex])yS.initTexture(e);cw();for(let e of CS)e.group.visible=!0;yS.render(bS,SS),ew(0,0),_S===null&&!mS&&$.p<.05&&function(){let e=fC.intro,t=fC.first.lit;e.knock=0,t.fill(0);let n=ex.timeline().to(e,{knock:1,duration:.13,ease:`power3.in`,yoyo:!0,repeat:1},.35);t.forEach((e,r)=>n.to(t,{[r]:1,duration:.42,ease:`power2.out`},.5+r*.14))}(),sT.length=0,requestAnimationFrame(uT)}().catch(e=>{pS.push(String(e?.stack??e)),u($.p,!0)});export{rd as a,Tf as i,ep as n,Cf as r,tp as t};