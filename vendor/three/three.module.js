import {
  $A,
  $D,
  $u_2 as $u,
  $v,
  AD,
  Ab,
  Ar,
  ArrayCamera,
  At,
  BA,
  BD_2 as BD,
  BoxGeometry,
  Br_2 as Br,
  BufferAttribute,
  BufferGeometry,
  CD_2 as CD,
  Cb,
  Color,
  CubeTexture,
  Cx,
  DD_2 as DD,
  Data3DTexture,
  DataArrayTexture,
  DepthTexture,
  ED,
  Eb,
  Euler,
  FA_2 as FA,
  FD,
  Fs_2 as Fs,
  GA,
  GD,
  Gd_2 as Gd,
  Gn,
  Group,
  Gy,
  HA,
  HD,
  Hd,
  Hy,
  IA,
  ID_2 as ID,
  Id,
  Iy,
  JD,
  Jv,
  KA_2 as KA,
  KD,
  Kp,
  Kv,
  Ky,
  LD,
  Lg,
  Ls_2 as Ls,
  MD,
  MF_2 as MF,
  Matrix3,
  Matrix4,
  Mb_2 as Mb,
  Mesh,
  MeshBasicMaterial,
  MeshDepthMaterial,
  MeshDistanceMaterial,
  Mr,
  NA,
  ND,
  Nd,
  Nn,
  Ny,
  OA,
  OD,
  Od,
  OrthographicCamera,
  Oy,
  PD_2 as PD,
  Pb,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  QD,
  Qv,
  Qx_2 as Qx,
  RD_2 as RD,
  Rm,
  Ru_2 as Ru,
  SD,
  Sb_2 as Sb,
  Sf,
  ShaderMaterial,
  Sp,
  Sx,
  TD,
  Tb,
  Texture,
  UA,
  Up,
  Uy_2 as Uy,
  VA_2 as VA,
  VD,
  Vd,
  Vector2,
  Vector3,
  Vector4,
  Vp,
  Vy,
  WA_2 as WA,
  WD,
  WebGLCubeRenderTarget,
  WebGLRenderTarget,
  Wy,
  XD,
  Xd,
  Xv,
  YA_2 as YA,
  YD,
  Yv,
  ZA_2 as ZA,
  ZD,
  Zv,
  _D,
  _b_2 as _b,
  _p,
  _s_2 as _s,
  _x,
  aE_2 as aE,
  aF,
  ab,
  bD,
  bb_2 as bb,
  cb,
  db,
  dt,
  eF_2 as eF,
  eb,
  el,
  fb_2 as fb,
  fi,
  fl,
  fn,
  gD,
  gb_2 as gb,
  gl_2 as gl,
  hb_2 as hb,
  hd,
  hi,
  hs,
  iE,
  ib,
  jD_2 as jD,
  jy,
  kD_2 as kD,
  kb_2 as kb,
  lb,
  mb_2 as mb,
  mi,
  nF,
  nb,
  oE,
  oF_2 as oF,
  ob,
  ol_2 as ol,
  pb_2 as pb,
  pl,
  qD_2 as qD,
  qa,
  rF_2 as rF,
  rb,
  sF,
  sb,
  sl,
  sr,
  tE,
  tb,
  ua,
  ub,
  vD,
  vb_2 as vb,
  wD,
  wb_2 as wb,
  wd_2 as wd,
  wp_2 as wp,
  xD_2 as xD,
  xb_2 as xb,
  xp_2 as xp,
  xx_2 as xx,
  yD,
  yb_2 as yb,
  yp,
  yr,
  zD,
} from "./three.core.js";

/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function _E() {
  let t = null,
    e = !1,
    a = null,
    o = null;
  function s(n, r) {
    (a(n, r), (o = t.requestAnimationFrame(s)));
  }
  return {
    start: function () {
      e !== !0 && a !== null && ((o = t.requestAnimationFrame(s)), (e = !0));
    },
    stop: function () {
      (t.cancelAnimationFrame(o), (e = !1));
    },
    setAnimationLoop: function (n) {
      a = n;
    },
    setContext: function (n) {
      t = n;
    },
  };
}
function fB(t) {
  const e = new WeakMap();
  function a(i, l) {
    const d = i.array,
      c = i.usage,
      u = d.byteLength,
      m = t.createBuffer();
    (t.bindBuffer(l, m), t.bufferData(l, d, c), i.onUploadCallback());
    let h;
    if (d instanceof Float32Array) h = t.FLOAT;
    else if (d instanceof Uint16Array)
      i.isFloat16BufferAttribute ? (h = t.HALF_FLOAT) : (h = t.UNSIGNED_SHORT);
    else if (d instanceof Int16Array) h = t.SHORT;
    else if (d instanceof Uint32Array) h = t.UNSIGNED_INT;
    else if (d instanceof Int32Array) h = t.INT;
    else if (d instanceof Int8Array) h = t.BYTE;
    else if (d instanceof Uint8Array) h = t.UNSIGNED_BYTE;
    else if (d instanceof Uint8ClampedArray) h = t.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + d);
    return { buffer: m, type: h, bytesPerElement: d.BYTES_PER_ELEMENT, version: i.version, size: u };
  }
  function o(i, l, d) {
    const c = l.array,
      u = l.updateRanges;
    if ((t.bindBuffer(d, i), u.length === 0)) t.bufferSubData(d, 0, c);
    else {
      u.sort((h, p) => h.start - p.start);
      let m = 0;
      for (let h = 1; h < u.length; h++) {
        const p = u[m],
          f = u[h];
        f.start <= p.start + p.count + 1
          ? (p.count = Math.max(p.count, f.start + f.count - p.start))
          : (++m, (u[m] = f));
      }
      u.length = m + 1;
      for (let h = 0, p = u.length; h < p; h++) {
        const f = u[h];
        t.bufferSubData(d, f.start * c.BYTES_PER_ELEMENT, c, f.start, f.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(i) {
    return (i.isInterleavedBufferAttribute && (i = i.data), e.get(i));
  }
  function n(i) {
    i.isInterleavedBufferAttribute && (i = i.data);
    const l = e.get(i);
    l && (t.deleteBuffer(l.buffer), e.delete(i));
  }
  function r(i, l) {
    if ((i.isInterleavedBufferAttribute && (i = i.data), i.isGLBufferAttribute)) {
      const c = e.get(i);
      (!c || c.version < i.version) &&
        e.set(i, { buffer: i.buffer, type: i.type, bytesPerElement: i.elementSize, version: i.version });
      return;
    }
    const d = e.get(i);
    if (d === void 0) e.set(i, a(i, l));
    else if (d.version < i.version) {
      if (d.size !== i.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (o(d.buffer, i, l), (d.version = i.version));
    }
  }
  return { get: s, remove: n, update: r };
}
var gB = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`;
var vB = `#ifdef USE_ALPHAHASH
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
#endif`;
var bB = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`;
var yB = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`;
var _B = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`;
var xB = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`;
var SB = `#ifdef USE_AOMAP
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
#endif`;
var wB = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`;
var MB = `#ifdef USE_BATCHING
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
#endif`;
var CB = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`;
var AB = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`;
var EB = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`;
var PB = `float G_BlinnPhong_Implicit( ) {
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
} // validated`;
var kB = `#ifdef USE_IRIDESCENCE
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
#endif`;
var TB = `#ifdef USE_BUMPMAP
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
#endif`;
var zB = `#if NUM_CLIPPING_PLANES > 0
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
#endif`;
var RB = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`;
var qB = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`;
var LB = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`;
var DB = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`;
var FB = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`;
var BB = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`;
var jB = `#if defined( USE_COLOR_ALPHA )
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
#endif`;
var IB = `#define PI 3.141592653589793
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
} // validated`;
var HB = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`;
var NB = `vec3 transformedNormal = objectNormal;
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
#endif`;
var GB = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`;
var OB = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`;
var VB = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`;
var UB = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`;
var WB = "gl_FragColor = linearToOutputTexel( gl_FragColor );";
var KB = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`;
var $B = `#ifdef USE_ENVMAP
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
#endif`;
var YB = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`;
var XB = `#ifdef USE_ENVMAP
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
#endif`;
var JB = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`;
var QB = `#ifdef USE_ENVMAP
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
#endif`;
var ZB = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`;
var ej = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`;
var aj = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
var tj = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`;
var oj = `#ifdef USE_GRADIENTMAP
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
}`;
var sj = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`;
var nj = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`;
var rj = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`;
var ij = `uniform bool receiveShadow;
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
#endif`;
var lj = `#ifdef USE_ENVMAP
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
#endif`;
var dj = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`;
var cj = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`;
var uj = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`;
var mj = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`;
var hj = `PhysicalMaterial material;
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
#endif`;
var pj = `struct PhysicalMaterial {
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
}`;
var fj = `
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
#endif`;
var gj = `#if defined( RE_IndirectDiffuse )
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
#endif`;
var vj = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`;
var bj = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`;
var yj = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`;
var _j = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`;
var xj = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`;
var Sj = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`;
var wj = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`;
var Mj = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`;
var Cj = `#if defined( USE_POINTS_UV )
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
#endif`;
var Aj = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`;
var Ej = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`;
var Pj = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`;
var kj = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`;
var Tj = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`;
var zj = `#ifdef USE_MORPHTARGETS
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
#endif`;
var Rj = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`;
var qj = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`;
var Lj = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`;
var Dj = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`;
var Fj = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`;
var Bj = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`;
var jj = `#ifdef USE_NORMALMAP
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
#endif`;
var Ij = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`;
var Hj = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`;
var Nj = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`;
var Gj = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`;
var Oj = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`;
var Vj = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`;
var Uj = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`;
var Wj = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`;
var Kj = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`;
var $j = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`;
var Yj = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`;
var Xj = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`;
var Jj = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`;
var Qj = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`;
var Zj = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`;
var eI = `float getShadowMask() {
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
}`;
var aI = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`;
var tI = `#ifdef USE_SKINNING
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
#endif`;
var oI = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`;
var sI = `#ifdef USE_SKINNING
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
#endif`;
var nI = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`;
var rI = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`;
var iI = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`;
var lI = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`;
var dI = `#ifdef USE_TRANSMISSION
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
#endif`;
var cI = `#ifdef USE_TRANSMISSION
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
#endif`;
var uI = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;
var mI = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;
var hI = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;
var pI = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const fI = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`;
const gI = `uniform sampler2D t2D;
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
}`;
const vI = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`;
const bI = `#ifdef ENVMAP_TYPE_CUBE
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
}`;
const yI = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`;
const _I = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
const xI = `#include <common>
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
}`;
const SI = `#if DEPTH_PACKING == 3200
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
}`;
const wI = `#define DISTANCE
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
}`;
const MI = `#define DISTANCE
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
}`;
const CI = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`;
const AI = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`;
const EI = `uniform float scale;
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
}`;
const PI = `uniform vec3 diffuse;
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
}`;
const kI = `#include <common>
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
}`;
const TI = `uniform vec3 diffuse;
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
}`;
const zI = `#define LAMBERT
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
}`;
const RI = `#define LAMBERT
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
}`;
const qI = `#define MATCAP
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
}`;
const LI = `#define MATCAP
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
}`;
const DI = `#define NORMAL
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
}`;
const FI = `#define NORMAL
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
}`;
const BI = `#define PHONG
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
}`;
const jI = `#define PHONG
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
}`;
const II = `#define STANDARD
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
}`;
const HI = `#define STANDARD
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
}`;
const NI = `#define TOON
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
}`;
const GI = `#define TOON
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
}`;
const OI = `uniform float size;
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
}`;
const VI = `uniform vec3 diffuse;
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
}`;
const UI = `#include <common>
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
}`;
const WI = `uniform vec3 color;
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
}`;
const KI = `uniform float rotation;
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
}`;
const $I = `uniform vec3 diffuse;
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
}`;
const Ia = {
  alphahash_fragment: gB,
  alphahash_pars_fragment: vB,
  alphamap_fragment: bB,
  alphamap_pars_fragment: yB,
  alphatest_fragment: _B,
  alphatest_pars_fragment: xB,
  aomap_fragment: SB,
  aomap_pars_fragment: wB,
  batching_pars_vertex: MB,
  batching_vertex: CB,
  begin_vertex: AB,
  beginnormal_vertex: EB,
  bsdfs: PB,
  iridescence_fragment: kB,
  bumpmap_pars_fragment: TB,
  clipping_planes_fragment: zB,
  clipping_planes_pars_fragment: RB,
  clipping_planes_pars_vertex: qB,
  clipping_planes_vertex: LB,
  color_fragment: DB,
  color_pars_fragment: FB,
  color_pars_vertex: BB,
  color_vertex: jB,
  common: IB,
  cube_uv_reflection_fragment: HB,
  defaultnormal_vertex: NB,
  displacementmap_pars_vertex: GB,
  displacementmap_vertex: OB,
  emissivemap_fragment: VB,
  emissivemap_pars_fragment: UB,
  colorspace_fragment: WB,
  colorspace_pars_fragment: KB,
  envmap_fragment: $B,
  envmap_common_pars_fragment: YB,
  envmap_pars_fragment: XB,
  envmap_pars_vertex: JB,
  envmap_physical_pars_fragment: lj,
  envmap_vertex: QB,
  fog_vertex: ZB,
  fog_pars_vertex: ej,
  fog_fragment: aj,
  fog_pars_fragment: tj,
  gradientmap_pars_fragment: oj,
  lightmap_pars_fragment: sj,
  lights_lambert_fragment: nj,
  lights_lambert_pars_fragment: rj,
  lights_pars_begin: ij,
  lights_toon_fragment: dj,
  lights_toon_pars_fragment: cj,
  lights_phong_fragment: uj,
  lights_phong_pars_fragment: mj,
  lights_physical_fragment: hj,
  lights_physical_pars_fragment: pj,
  lights_fragment_begin: fj,
  lights_fragment_maps: gj,
  lights_fragment_end: vj,
  logdepthbuf_fragment: bj,
  logdepthbuf_pars_fragment: yj,
  logdepthbuf_pars_vertex: _j,
  logdepthbuf_vertex: xj,
  map_fragment: Sj,
  map_pars_fragment: wj,
  map_particle_fragment: Mj,
  map_particle_pars_fragment: Cj,
  metalnessmap_fragment: Aj,
  metalnessmap_pars_fragment: Ej,
  morphinstance_vertex: Pj,
  morphcolor_vertex: kj,
  morphnormal_vertex: Tj,
  morphtarget_pars_vertex: zj,
  morphtarget_vertex: Rj,
  normal_fragment_begin: qj,
  normal_fragment_maps: Lj,
  normal_pars_fragment: Dj,
  normal_pars_vertex: Fj,
  normal_vertex: Bj,
  normalmap_pars_fragment: jj,
  clearcoat_normal_fragment_begin: Ij,
  clearcoat_normal_fragment_maps: Hj,
  clearcoat_pars_fragment: Nj,
  iridescence_pars_fragment: Gj,
  opaque_fragment: Oj,
  packing: Vj,
  premultiplied_alpha_fragment: Uj,
  project_vertex: Wj,
  dithering_fragment: Kj,
  dithering_pars_fragment: $j,
  roughnessmap_fragment: Yj,
  roughnessmap_pars_fragment: Xj,
  shadowmap_pars_fragment: Jj,
  shadowmap_pars_vertex: Qj,
  shadowmap_vertex: Zj,
  shadowmask_pars_fragment: eI,
  skinbase_vertex: aI,
  skinning_pars_vertex: tI,
  skinning_vertex: oI,
  skinnormal_vertex: sI,
  specularmap_fragment: nI,
  specularmap_pars_fragment: rI,
  tonemapping_fragment: iI,
  tonemapping_pars_fragment: lI,
  transmission_fragment: dI,
  transmission_pars_fragment: cI,
  uv_pars_fragment: uI,
  uv_pars_vertex: mI,
  uv_vertex: hI,
  worldpos_vertex: pI,
  background_vert: fI,
  background_frag: gI,
  backgroundCube_vert: vI,
  backgroundCube_frag: bI,
  cube_vert: yI,
  cube_frag: _I,
  depth_vert: xI,
  depth_frag: SI,
  distanceRGBA_vert: wI,
  distanceRGBA_frag: MI,
  equirect_vert: CI,
  equirect_frag: AI,
  linedashed_vert: EI,
  linedashed_frag: PI,
  meshbasic_vert: kI,
  meshbasic_frag: TI,
  meshlambert_vert: zI,
  meshlambert_frag: RI,
  meshmatcap_vert: qI,
  meshmatcap_frag: LI,
  meshnormal_vert: DI,
  meshnormal_frag: FI,
  meshphong_vert: BI,
  meshphong_frag: jI,
  meshphysical_vert: II,
  meshphysical_frag: HI,
  meshtoon_vert: NI,
  meshtoon_frag: GI,
  points_vert: OI,
  points_frag: VI,
  shadow_vert: UI,
  shadow_frag: WI,
  sprite_vert: KI,
  sprite_frag: $I,
};
const Re = {
  common: {
    diffuse: { value: new Color(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: new Matrix3() },
    alphaMap: { value: null },
    alphaMapTransform: { value: new Matrix3() },
    alphaTest: { value: 0 },
  },
  specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Matrix3() } },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: new Matrix3() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    ior: { value: 1.5 },
    refractionRatio: { value: 0.98 },
  },
  aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Matrix3() } },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: new Matrix3() },
  },
  bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Matrix3() }, bumpScale: { value: 1 } },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: new Matrix3() },
    normalScale: { value: new Vector2(1, 1) },
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: new Matrix3() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 },
  },
  emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Matrix3() } },
  metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Matrix3() } },
  roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Matrix3() } },
  gradientmap: { gradientMap: { value: null } },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: new Color(16777215) },
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: { direction: {}, color: {} } },
    directionalLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
      },
    },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: {
      value: [],
      properties: {
        color: {},
        position: {},
        direction: {},
        distance: {},
        coneCos: {},
        penumbraCos: {},
        decay: {},
      },
    },
    spotLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
      },
    },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
    pointLightShadows: {
      value: [],
      properties: {
        shadowIntensity: 1,
        shadowBias: {},
        shadowNormalBias: {},
        shadowRadius: {},
        shadowMapSize: {},
        shadowCameraNear: {},
        shadowCameraFar: {},
      },
    },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
    rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
    ltc_1: { value: null },
    ltc_2: { value: null },
  },
  points: {
    diffuse: { value: new Color(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: new Matrix3() },
    alphaTest: { value: 0 },
    uvTransform: { value: new Matrix3() },
  },
  sprite: {
    diffuse: { value: new Color(16777215) },
    opacity: { value: 1 },
    center: { value: new Vector2(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: new Matrix3() },
    alphaMap: { value: null },
    alphaMapTransform: { value: new Matrix3() },
    alphaTest: { value: 0 },
  },
};
const or = {
  basic: {
    uniforms: _s([Re.common, Re.specularmap, Re.envmap, Re.aomap, Re.lightmap, Re.fog]),
    vertexShader: Ia.meshbasic_vert,
    fragmentShader: Ia.meshbasic_frag,
  },
  lambert: {
    uniforms: _s([
      Re.common,
      Re.specularmap,
      Re.envmap,
      Re.aomap,
      Re.lightmap,
      Re.emissivemap,
      Re.bumpmap,
      Re.normalmap,
      Re.displacementmap,
      Re.fog,
      Re.lights,
      { emissive: { value: new Color(0) } },
    ]),
    vertexShader: Ia.meshlambert_vert,
    fragmentShader: Ia.meshlambert_frag,
  },
  phong: {
    uniforms: _s([
      Re.common,
      Re.specularmap,
      Re.envmap,
      Re.aomap,
      Re.lightmap,
      Re.emissivemap,
      Re.bumpmap,
      Re.normalmap,
      Re.displacementmap,
      Re.fog,
      Re.lights,
      {
        emissive: { value: new Color(0) },
        specular: { value: new Color(1118481) },
        shininess: { value: 30 },
      },
    ]),
    vertexShader: Ia.meshphong_vert,
    fragmentShader: Ia.meshphong_frag,
  },
  standard: {
    uniforms: _s([
      Re.common,
      Re.envmap,
      Re.aomap,
      Re.lightmap,
      Re.emissivemap,
      Re.bumpmap,
      Re.normalmap,
      Re.displacementmap,
      Re.roughnessmap,
      Re.metalnessmap,
      Re.fog,
      Re.lights,
      {
        emissive: { value: new Color(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 },
      },
    ]),
    vertexShader: Ia.meshphysical_vert,
    fragmentShader: Ia.meshphysical_frag,
  },
  toon: {
    uniforms: _s([
      Re.common,
      Re.aomap,
      Re.lightmap,
      Re.emissivemap,
      Re.bumpmap,
      Re.normalmap,
      Re.displacementmap,
      Re.gradientmap,
      Re.fog,
      Re.lights,
      { emissive: { value: new Color(0) } },
    ]),
    vertexShader: Ia.meshtoon_vert,
    fragmentShader: Ia.meshtoon_frag,
  },
  matcap: {
    uniforms: _s([
      Re.common,
      Re.bumpmap,
      Re.normalmap,
      Re.displacementmap,
      Re.fog,
      { matcap: { value: null } },
    ]),
    vertexShader: Ia.meshmatcap_vert,
    fragmentShader: Ia.meshmatcap_frag,
  },
  points: { uniforms: _s([Re.points, Re.fog]), vertexShader: Ia.points_vert, fragmentShader: Ia.points_frag },
  dashed: {
    uniforms: _s([
      Re.common,
      Re.fog,
      { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } },
    ]),
    vertexShader: Ia.linedashed_vert,
    fragmentShader: Ia.linedashed_frag,
  },
  depth: {
    uniforms: _s([Re.common, Re.displacementmap]),
    vertexShader: Ia.depth_vert,
    fragmentShader: Ia.depth_frag,
  },
  normal: {
    uniforms: _s([Re.common, Re.bumpmap, Re.normalmap, Re.displacementmap, { opacity: { value: 1 } }]),
    vertexShader: Ia.meshnormal_vert,
    fragmentShader: Ia.meshnormal_frag,
  },
  sprite: { uniforms: _s([Re.sprite, Re.fog]), vertexShader: Ia.sprite_vert, fragmentShader: Ia.sprite_frag },
  background: {
    uniforms: {
      uvTransform: { value: new Matrix3() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 },
    },
    vertexShader: Ia.background_vert,
    fragmentShader: Ia.background_frag,
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: new Matrix3() },
    },
    vertexShader: Ia.backgroundCube_vert,
    fragmentShader: Ia.backgroundCube_frag,
  },
  cube: {
    uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
    vertexShader: Ia.cube_vert,
    fragmentShader: Ia.cube_frag,
  },
  equirect: {
    uniforms: { tEquirect: { value: null } },
    vertexShader: Ia.equirect_vert,
    fragmentShader: Ia.equirect_frag,
  },
  distanceRGBA: {
    uniforms: _s([
      Re.common,
      Re.displacementmap,
      {
        referencePosition: { value: new Vector3() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 },
      },
    ]),
    vertexShader: Ia.distanceRGBA_vert,
    fragmentShader: Ia.distanceRGBA_frag,
  },
  shadow: {
    uniforms: _s([Re.lights, Re.fog, { color: { value: new Color(0) }, opacity: { value: 1 } }]),
    vertexShader: Ia.shadow_vert,
    fragmentShader: Ia.shadow_frag,
  },
};
or.physical = {
  uniforms: _s([
    or.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new Matrix3() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new Matrix3() },
      clearcoatNormalScale: { value: new Vector2(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new Matrix3() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new Matrix3() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new Matrix3() },
      sheen: { value: 0 },
      sheenColor: { value: new Color(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new Matrix3() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new Matrix3() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new Matrix3() },
      transmissionSamplerSize: { value: new Vector2() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new Matrix3() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Color(0) },
      specularColor: { value: new Color(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new Matrix3() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new Matrix3() },
      anisotropyVector: { value: new Vector2() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new Matrix3() },
    },
  ]),
  vertexShader: Ia.meshphysical_vert,
  fragmentShader: Ia.meshphysical_frag,
};
const th = { r: 0, b: 0, g: 0 };
const Bi = new Euler();
const YI = new Matrix4();
function XI(t, e, a, o, s, n, r) {
  const i = new Color(0);
  let l = n === !0 ? 0 : 1,
    d,
    c,
    u = null,
    m = 0,
    h = null;
  function p(x) {
    let y = x.isScene === !0 ? x.background : null;
    return (y && y.isTexture && (y = (x.backgroundBlurriness > 0 ? a : e).get(y)), y);
  }
  function f(x) {
    let y = !1;
    const M = p(x);
    M === null ? g(i, l) : M && M.isColor && (g(M, 1), (y = !0));
    const w = t.xr.getEnvironmentBlendMode();
    (w === "additive"
      ? o.buffers.color.setClear(0, 0, 0, 1, r)
      : w === "alpha-blend" && o.buffers.color.setClear(0, 0, 0, 0, r),
      (t.autoClear || y) &&
        (o.buffers.depth.setTest(!0),
        o.buffers.depth.setMask(!0),
        o.buffers.color.setMask(!0),
        t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil)));
  }
  function v(x, y) {
    const M = p(y);
    M && (M.isCubeTexture || M.mapping === Sf)
      ? (c === void 0 &&
          ((c = new Mesh(
            new BoxGeometry(1, 1, 1),
            new ShaderMaterial({
              name: "BackgroundCubeMaterial",
              uniforms: Vd(or.backgroundCube.uniforms),
              vertexShader: or.backgroundCube.vertexShader,
              fragmentShader: or.backgroundCube.fragmentShader,
              side: Fs,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            }),
          )),
          c.geometry.deleteAttribute("normal"),
          c.geometry.deleteAttribute("uv"),
          (c.onBeforeRender = function (w, C, E) {
            this.matrixWorld.copyPosition(E.matrixWorld);
          }),
          Object.defineProperty(c.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          s.update(c)),
        Bi.copy(y.backgroundRotation),
        (Bi.x *= -1),
        (Bi.y *= -1),
        (Bi.z *= -1),
        M.isCubeTexture && M.isRenderTargetTexture === !1 && ((Bi.y *= -1), (Bi.z *= -1)),
        (c.material.uniforms.envMap.value = M),
        (c.material.uniforms.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1),
        (c.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness),
        (c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity),
        c.material.uniforms.backgroundRotation.value.setFromMatrix4(YI.makeRotationFromEuler(Bi)),
        (c.material.toneMapped = dt.getTransfer(M.colorSpace) !== At),
        (u !== M || m !== M.version || h !== t.toneMapping) &&
          ((c.material.needsUpdate = !0), (u = M), (m = M.version), (h = t.toneMapping)),
        c.layers.enableAll(),
        x.unshift(c, c.geometry, c.material, 0, 0, null))
      : M &&
        M.isTexture &&
        (d === void 0 &&
          ((d = new Mesh(
            new PlaneGeometry(2, 2),
            new ShaderMaterial({
              name: "BackgroundMaterial",
              uniforms: Vd(or.background.uniforms),
              vertexShader: or.background.vertexShader,
              fragmentShader: or.background.fragmentShader,
              side: fi,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            }),
          )),
          d.geometry.deleteAttribute("normal"),
          Object.defineProperty(d.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          s.update(d)),
        (d.material.uniforms.t2D.value = M),
        (d.material.uniforms.backgroundIntensity.value = y.backgroundIntensity),
        (d.material.toneMapped = dt.getTransfer(M.colorSpace) !== At),
        M.matrixAutoUpdate === !0 && M.updateMatrix(),
        d.material.uniforms.uvTransform.value.copy(M.matrix),
        (u !== M || m !== M.version || h !== t.toneMapping) &&
          ((d.material.needsUpdate = !0), (u = M), (m = M.version), (h = t.toneMapping)),
        d.layers.enableAll(),
        x.unshift(d, d.geometry, d.material, 0, 0, null));
  }
  function g(x, y) {
    (x.getRGB(th, oE(t)), o.buffers.color.setClear(th.r, th.g, th.b, y, r));
  }
  function b() {
    (c !== void 0 && (c.geometry.dispose(), c.material.dispose()),
      d !== void 0 && (d.geometry.dispose(), d.material.dispose()));
  }
  return {
    getClearColor: function () {
      return i;
    },
    setClearColor: function (x, y = 1) {
      (i.set(x), (l = y), g(i, l));
    },
    getClearAlpha: function () {
      return l;
    },
    setClearAlpha: function (x) {
      ((l = x), g(i, l));
    },
    render: f,
    addToRenderList: v,
    dispose: b,
  };
}
function JI(t, e) {
  const a = t.getParameter(t.MAX_VERTEX_ATTRIBS),
    o = {},
    s = m(null);
  let n = s,
    r = !1;
  function i(S, k, q, R, I) {
    let H = !1;
    const j = u(R, q, k);
    (n !== j && ((n = j), d(n.object)),
      (H = h(S, R, q, I)),
      H && p(S, R, q, I),
      I !== null && e.update(I, t.ELEMENT_ARRAY_BUFFER),
      (H || r) &&
        ((r = !1), y(S, k, q, R), I !== null && t.bindBuffer(t.ELEMENT_ARRAY_BUFFER, e.get(I).buffer)));
  }
  function l() {
    return t.createVertexArray();
  }
  function d(S) {
    return t.bindVertexArray(S);
  }
  function c(S) {
    return t.deleteVertexArray(S);
  }
  function u(S, k, q) {
    const R = q.wireframe === !0;
    let I = o[S.id];
    I === void 0 && ((I = {}), (o[S.id] = I));
    let H = I[k.id];
    H === void 0 && ((H = {}), (I[k.id] = H));
    let j = H[R];
    return (j === void 0 && ((j = m(l())), (H[R] = j)), j);
  }
  function m(S) {
    const k = [],
      q = [],
      R = [];
    for (let I = 0; I < a; I++) ((k[I] = 0), (q[I] = 0), (R[I] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: k,
      enabledAttributes: q,
      attributeDivisors: R,
      object: S,
      attributes: {},
      index: null,
    };
  }
  function h(S, k, q, R) {
    const I = n.attributes,
      H = k.attributes;
    let j = 0;
    const G = q.getAttributes();
    for (const N in G)
      if (G[N].location >= 0) {
        const ne = I[N];
        let pe = H[N];
        if (
          (pe === void 0 &&
            (N === "instanceMatrix" && S.instanceMatrix && (pe = S.instanceMatrix),
            N === "instanceColor" && S.instanceColor && (pe = S.instanceColor)),
          ne === void 0 || ne.attribute !== pe || (pe && ne.data !== pe.data))
        )
          return !0;
        j++;
      }
    return n.attributesNum !== j || n.index !== R;
  }
  function p(S, k, q, R) {
    const I = {},
      H = k.attributes;
    let j = 0;
    const G = q.getAttributes();
    for (const N in G)
      if (G[N].location >= 0) {
        let ne = H[N];
        ne === void 0 &&
          (N === "instanceMatrix" && S.instanceMatrix && (ne = S.instanceMatrix),
          N === "instanceColor" && S.instanceColor && (ne = S.instanceColor));
        const pe = {};
        ((pe.attribute = ne), ne && ne.data && (pe.data = ne.data), (I[N] = pe), j++);
      }
    ((n.attributes = I), (n.attributesNum = j), (n.index = R));
  }
  function f() {
    const S = n.newAttributes;
    for (let k = 0, q = S.length; k < q; k++) S[k] = 0;
  }
  function v(S) {
    g(S, 0);
  }
  function g(S, k) {
    const q = n.newAttributes,
      R = n.enabledAttributes,
      I = n.attributeDivisors;
    ((q[S] = 1),
      R[S] === 0 && (t.enableVertexAttribArray(S), (R[S] = 1)),
      I[S] !== k && (t.vertexAttribDivisor(S, k), (I[S] = k)));
  }
  function b() {
    const S = n.newAttributes,
      k = n.enabledAttributes;
    for (let q = 0, R = k.length; q < R; q++) k[q] !== S[q] && (t.disableVertexAttribArray(q), (k[q] = 0));
  }
  function x(S, k, q, R, I, H, j) {
    j === !0 ? t.vertexAttribIPointer(S, k, q, I, H) : t.vertexAttribPointer(S, k, q, R, I, H);
  }
  function y(S, k, q, R) {
    f();
    const I = R.attributes,
      H = q.getAttributes(),
      j = k.defaultAttributeValues;
    for (const G in H) {
      const N = H[G];
      if (N.location >= 0) {
        let W = I[G];
        if (
          (W === void 0 &&
            (G === "instanceMatrix" && S.instanceMatrix && (W = S.instanceMatrix),
            G === "instanceColor" && S.instanceColor && (W = S.instanceColor)),
          W !== void 0)
        ) {
          const ne = W.normalized,
            pe = W.itemSize,
            Pe = e.get(W);
          if (Pe === void 0) continue;
          const Ue = Pe.buffer,
            Z = Pe.type,
            ge = Pe.bytesPerElement,
            ke = Z === t.INT || Z === t.UNSIGNED_INT || W.gpuType === Ny;
          if (W.isInterleavedBufferAttribute) {
            const we = W.data,
              da = we.stride,
              xa = W.offset;
            if (we.isInstancedInterleavedBuffer) {
              for (let pa = 0; pa < N.locationSize; pa++) g(N.location + pa, we.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                R._maxInstanceCount === void 0 &&
                (R._maxInstanceCount = we.meshPerAttribute * we.count);
            } else for (let pa = 0; pa < N.locationSize; pa++) v(N.location + pa);
            t.bindBuffer(t.ARRAY_BUFFER, Ue);
            for (let pa = 0; pa < N.locationSize; pa++)
              x(
                N.location + pa,
                pe / N.locationSize,
                Z,
                ne,
                da * ge,
                (xa + (pe / N.locationSize) * pa) * ge,
                ke,
              );
          } else {
            if (W.isInstancedBufferAttribute) {
              for (let we = 0; we < N.locationSize; we++) g(N.location + we, W.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                R._maxInstanceCount === void 0 &&
                (R._maxInstanceCount = W.meshPerAttribute * W.count);
            } else for (let we = 0; we < N.locationSize; we++) v(N.location + we);
            t.bindBuffer(t.ARRAY_BUFFER, Ue);
            for (let we = 0; we < N.locationSize; we++)
              x(N.location + we, pe / N.locationSize, Z, ne, pe * ge, (pe / N.locationSize) * we * ge, ke);
          }
        } else if (j !== void 0) {
          const ne = j[G];
          if (ne !== void 0)
            switch (ne.length) {
              case 2:
                t.vertexAttrib2fv(N.location, ne);
                break;
              case 3:
                t.vertexAttrib3fv(N.location, ne);
                break;
              case 4:
                t.vertexAttrib4fv(N.location, ne);
                break;
              default:
                t.vertexAttrib1fv(N.location, ne);
            }
        }
      }
    }
    b();
  }
  function M() {
    E();
    for (const S in o) {
      const k = o[S];
      for (const q in k) {
        const R = k[q];
        for (const I in R) (c(R[I].object), delete R[I]);
        delete k[q];
      }
      delete o[S];
    }
  }
  function w(S) {
    if (o[S.id] === void 0) return;
    const k = o[S.id];
    for (const q in k) {
      const R = k[q];
      for (const I in R) (c(R[I].object), delete R[I]);
      delete k[q];
    }
    delete o[S.id];
  }
  function C(S) {
    for (const k in o) {
      const q = o[k];
      if (q[S.id] === void 0) continue;
      const R = q[S.id];
      for (const I in R) (c(R[I].object), delete R[I]);
      delete q[S.id];
    }
  }
  function E() {
    (A(), (r = !0), n !== s && ((n = s), d(n.object)));
  }
  function A() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: i,
    reset: E,
    resetDefaultState: A,
    dispose: M,
    releaseStatesOfGeometry: w,
    releaseStatesOfProgram: C,
    initAttributes: f,
    enableAttribute: v,
    disableUnusedAttributes: b,
  };
}
function QI(t, e, a) {
  let o;
  function s(d) {
    o = d;
  }
  function n(d, c) {
    (t.drawArrays(o, d, c), a.update(c, o, 1));
  }
  function r(d, c, u) {
    u !== 0 && (t.drawArraysInstanced(o, d, c, u), a.update(c, o, u));
  }
  function i(d, c, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o, d, 0, c, 0, u);
    let h = 0;
    for (let p = 0; p < u; p++) h += c[p];
    a.update(h, o, 1);
  }
  function l(d, c, u, m) {
    if (u === 0) return;
    const h = e.get("WEBGL_multi_draw");
    if (h === null) for (let p = 0; p < d.length; p++) r(d[p], c[p], m[p]);
    else {
      h.multiDrawArraysInstancedWEBGL(o, d, 0, c, 0, m, 0, u);
      let p = 0;
      for (let f = 0; f < u; f++) p += c[f] * m[f];
      a.update(p, o, 1);
    }
  }
  ((this.setMode = s),
    (this.render = n),
    (this.renderInstances = r),
    (this.renderMultiDraw = i),
    (this.renderMultiDrawInstances = l));
}
function ZI(t, e, a, o) {
  let s;
  function n() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === !0) {
      const C = e.get("EXT_texture_filter_anisotropic");
      s = t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function r(C) {
    return !(C !== Nn && o.convert(C) !== t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function i(C) {
    const E = C === $u && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(C !== Br && o.convert(C) !== t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE) && C !== sr && !E);
  }
  function l(C) {
    if (C === "highp") {
      if (
        t.getShaderPrecisionFormat(t.VERTEX_SHADER, t.HIGH_FLOAT).precision > 0 &&
        t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT).precision > 0
      )
        return "highp";
      C = "mediump";
    }
    return C === "mediump" &&
      t.getShaderPrecisionFormat(t.VERTEX_SHADER, t.MEDIUM_FLOAT).precision > 0 &&
      t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let d = a.precision !== void 0 ? a.precision : "highp";
  const c = l(d);
  c !== d && (console.warn("THREE.WebGLRenderer:", d, "not supported, using", c, "instead."), (d = c));
  const u = a.logarithmicDepthBuffer === !0,
    m = a.reverseDepthBuffer === !0 && e.has("EXT_clip_control"),
    h = t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),
    p = t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    f = t.getParameter(t.MAX_TEXTURE_SIZE),
    v = t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),
    g = t.getParameter(t.MAX_VERTEX_ATTRIBS),
    b = t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),
    x = t.getParameter(t.MAX_VARYING_VECTORS),
    y = t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),
    M = p > 0,
    w = t.getParameter(t.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: n,
    getMaxPrecision: l,
    textureFormatReadable: r,
    textureTypeReadable: i,
    precision: d,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: m,
    maxTextures: h,
    maxVertexTextures: p,
    maxTextureSize: f,
    maxCubemapSize: v,
    maxAttributes: g,
    maxVertexUniforms: b,
    maxVaryings: x,
    maxFragmentUniforms: y,
    vertexTextures: M,
    maxSamples: w,
  };
}
function e4(t) {
  const e = this;
  let a = null,
    o = 0,
    s = !1,
    n = !1;
  const r = new Plane(),
    i = new Matrix3(),
    l = { value: null, needsUpdate: !1 };
  ((this.uniform = l),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (u, m) {
      const h = u.length !== 0 || m || o !== 0 || s;
      return ((s = m), (o = u.length), h);
    }),
    (this.beginShadows = function () {
      ((n = !0), c(null));
    }),
    (this.endShadows = function () {
      n = !1;
    }),
    (this.setGlobalState = function (u, m) {
      a = c(u, m, 0);
    }),
    (this.setState = function (u, m, h) {
      const p = u.clippingPlanes,
        f = u.clipIntersection,
        v = u.clipShadows,
        g = t.get(u);
      if (!s || p === null || p.length === 0 || (n && !v)) n ? c(null) : d();
      else {
        const b = n ? 0 : o,
          x = b * 4;
        let y = g.clippingState || null;
        ((l.value = y), (y = c(p, m, x, h)));
        for (let M = 0; M !== x; ++M) y[M] = a[M];
        ((g.clippingState = y), (this.numIntersection = f ? this.numPlanes : 0), (this.numPlanes += b));
      }
    }));
  function d() {
    (l.value !== a && ((l.value = a), (l.needsUpdate = o > 0)), (e.numPlanes = o), (e.numIntersection = 0));
  }
  function c(u, m, h, p) {
    const f = u !== null ? u.length : 0;
    let v = null;
    if (f !== 0) {
      if (((v = l.value), p !== !0 || v === null)) {
        const g = h + f * 4,
          b = m.matrixWorldInverse;
        (i.getNormalMatrix(b), (v === null || v.length < g) && (v = new Float32Array(g)));
        for (let x = 0, y = h; x !== f; ++x, y += 4)
          (r.copy(u[x]).applyMatrix4(b, i), r.normal.toArray(v, y), (v[y + 3] = r.constant));
      }
      ((l.value = v), (l.needsUpdate = !0));
    }
    return ((e.numPlanes = f), (e.numIntersection = 0), v);
  }
}
function a4(t) {
  let e = new WeakMap();
  function a(r, i) {
    return (i === ab ? (r.mapping = Hd) : i === tb && (r.mapping = Nd), r);
  }
  function o(r) {
    if (r && r.isTexture) {
      const i = r.mapping;
      if (i === ab || i === tb)
        if (e.has(r)) {
          const l = e.get(r).texture;
          return a(l, r.mapping);
        } else {
          const l = r.image;
          if (l && l.height > 0) {
            const d = new WebGLCubeRenderTarget(l.height);
            return (
              d.fromEquirectangularTexture(t, r),
              e.set(r, d),
              r.addEventListener("dispose", s),
              a(d.texture, r.mapping)
            );
          } else return null;
        }
    }
    return r;
  }
  function s(r) {
    const i = r.target;
    i.removeEventListener("dispose", s);
    const l = e.get(i);
    l !== void 0 && (e.delete(i), l.dispose());
  }
  function n() {
    e = new WeakMap();
  }
  return { get: o, dispose: n };
}
const yd = 4;
const Zx = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582];
const al = 20;
const r0 = new OrthographicCamera();
const eS = new Color();
let i0 = null;
let l0 = 0;
let d0 = 0;
let c0 = !1;
const Xi = (1 + Math.sqrt(5)) / 2;
const Ul = 1 / Xi;
const aS = [
  new Vector3(-Xi, Ul, 0),
  new Vector3(Xi, Ul, 0),
  new Vector3(-Ul, 0, Xi),
  new Vector3(Ul, 0, Xi),
  new Vector3(0, Xi, -Ul),
  new Vector3(0, Xi, Ul),
  new Vector3(-1, 1, -1),
  new Vector3(1, 1, -1),
  new Vector3(-1, 1, 1),
  new Vector3(1, 1, 1),
];
class tS {
  constructor(e) {
    ((this._renderer = e),
      (this._pingPongRenderTarget = null),
      (this._lodMax = 0),
      (this._cubeSize = 0),
      (this._lodPlanes = []),
      (this._sizeLods = []),
      (this._sigmas = []),
      (this._blurMaterial = null),
      (this._cubemapMaterial = null),
      (this._equirectMaterial = null),
      this._compileMaterial(this._blurMaterial));
  }
  fromScene(e, a = 0, o = 0.1, s = 100) {
    ((i0 = this._renderer.getRenderTarget()),
      (l0 = this._renderer.getActiveCubeFace()),
      (d0 = this._renderer.getActiveMipmapLevel()),
      (c0 = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1),
      this._setSize(256));
    const n = this._allocateTargets();
    return (
      (n.depthBuffer = !0),
      this._sceneToCubeUV(e, o, s, n),
      a > 0 && this._blur(n, 0, 0, a),
      this._applyPMREM(n),
      this._cleanup(n),
      n
    );
  }
  fromEquirectangular(e, a = null) {
    return this._fromTexture(e, a);
  }
  fromCubemap(e, a = null) {
    return this._fromTexture(e, a);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null &&
      ((this._cubemapMaterial = nS()), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null &&
      ((this._equirectMaterial = sS()), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    (this._dispose(),
      this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
      this._equirectMaterial !== null && this._equirectMaterial.dispose());
  }
  _setSize(e) {
    ((this._lodMax = Math.floor(Math.log2(e))), (this._cubeSize = Math.pow(2, this._lodMax)));
  }
  _dispose() {
    (this._blurMaterial !== null && this._blurMaterial.dispose(),
      this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
    for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    (this._renderer.setRenderTarget(i0, l0, d0),
      (this._renderer.xr.enabled = c0),
      (e.scissorTest = !1),
      oh(e, 0, 0, e.width, e.height));
  }
  _fromTexture(e, a) {
    (e.mapping === Hd || e.mapping === Nd
      ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width)
      : this._setSize(e.image.width / 4),
      (i0 = this._renderer.getRenderTarget()),
      (l0 = this._renderer.getActiveCubeFace()),
      (d0 = this._renderer.getActiveMipmapLevel()),
      (c0 = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1));
    const o = a || this._allocateTargets();
    return (this._textureToCubeUV(e, o), this._applyPMREM(o), this._cleanup(o), o);
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112),
      a = 4 * this._cubeSize,
      o = {
        magFilter: Ls,
        minFilter: Ls,
        generateMipmaps: !1,
        type: $u,
        format: Nn,
        colorSpace: gl,
        depthBuffer: !1,
      },
      s = oS(e, a, o);
    if (
      this._pingPongRenderTarget === null ||
      this._pingPongRenderTarget.width !== e ||
      this._pingPongRenderTarget.height !== a
    ) {
      (this._pingPongRenderTarget !== null && this._dispose(), (this._pingPongRenderTarget = oS(e, a, o)));
      const { _lodMax: n } = this;
      (({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = t4(n)),
        (this._blurMaterial = o4(n, e, a)));
    }
    return s;
  }
  _compileMaterial(e) {
    const a = new Mesh(this._lodPlanes[0], e);
    this._renderer.compile(a, r0);
  }
  _sceneToCubeUV(e, a, o, s) {
    const i = new PerspectiveCamera(90, 1, a, o),
      l = [1, -1, 1, 1, 1, 1],
      d = [1, 1, 1, -1, -1, -1],
      c = this._renderer,
      u = c.autoClear,
      m = c.toneMapping;
    (c.getClearColor(eS), (c.toneMapping = hi), (c.autoClear = !1));
    const h = new MeshBasicMaterial({ name: "PMREM.Background", side: Fs, depthWrite: !1, depthTest: !1 }),
      p = new Mesh(new BoxGeometry(), h);
    let f = !1;
    const v = e.background;
    v ? v.isColor && (h.color.copy(v), (e.background = null), (f = !0)) : (h.color.copy(eS), (f = !0));
    for (let g = 0; g < 6; g++) {
      const b = g % 3;
      b === 0
        ? (i.up.set(0, l[g], 0), i.lookAt(d[g], 0, 0))
        : b === 1
          ? (i.up.set(0, 0, l[g]), i.lookAt(0, d[g], 0))
          : (i.up.set(0, l[g], 0), i.lookAt(0, 0, d[g]));
      const x = this._cubeSize;
      (oh(s, b * x, g > 2 ? x : 0, x, x), c.setRenderTarget(s), f && c.render(p, i), c.render(e, i));
    }
    (p.geometry.dispose(), p.material.dispose(), (c.toneMapping = m), (c.autoClear = u), (e.background = v));
  }
  _textureToCubeUV(e, a) {
    const o = this._renderer,
      s = e.mapping === Hd || e.mapping === Nd;
    s
      ? (this._cubemapMaterial === null && (this._cubemapMaterial = nS()),
        (this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1))
      : this._equirectMaterial === null && (this._equirectMaterial = sS());
    const n = s ? this._cubemapMaterial : this._equirectMaterial,
      r = new Mesh(this._lodPlanes[0], n),
      i = n.uniforms;
    i.envMap.value = e;
    const l = this._cubeSize;
    (oh(a, 0, 0, 3 * l, 2 * l), o.setRenderTarget(a), o.render(r, r0));
  }
  _applyPMREM(e) {
    const a = this._renderer,
      o = a.autoClear;
    a.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let n = 1; n < s; n++) {
      const r = Math.sqrt(this._sigmas[n] * this._sigmas[n] - this._sigmas[n - 1] * this._sigmas[n - 1]),
        i = aS[(s - n - 1) % aS.length];
      this._blur(e, n - 1, n, r, i);
    }
    a.autoClear = o;
  }
  _blur(e, a, o, s, n) {
    const r = this._pingPongRenderTarget;
    (this._halfBlur(e, r, a, o, s, "latitudinal", n), this._halfBlur(r, e, o, o, s, "longitudinal", n));
  }
  _halfBlur(e, a, o, s, n, r, i) {
    const l = this._renderer,
      d = this._blurMaterial;
    r !== "latitudinal" &&
      r !== "longitudinal" &&
      console.error("blur direction must be either latitudinal or longitudinal!");
    const c = 3,
      u = new Mesh(this._lodPlanes[s], d),
      m = d.uniforms,
      h = this._sizeLods[o] - 1,
      p = isFinite(n) ? Math.PI / (2 * h) : (2 * Math.PI) / (2 * al - 1),
      f = n / p,
      v = isFinite(n) ? 1 + Math.floor(c * f) : al;
    v > al &&
      console.warn(
        `sigmaRadians, ${n}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${al}`,
      );
    const g = [];
    let b = 0;
    for (let C = 0; C < al; ++C) {
      const E = C / f,
        A = Math.exp((-E * E) / 2);
      (g.push(A), C === 0 ? (b += A) : C < v && (b += 2 * A));
    }
    for (let C = 0; C < g.length; C++) g[C] = g[C] / b;
    ((m.envMap.value = e.texture),
      (m.samples.value = v),
      (m.weights.value = g),
      (m.latitudinal.value = r === "latitudinal"),
      i && (m.poleAxis.value = i));
    const { _lodMax: x } = this;
    ((m.dTheta.value = p), (m.mipInt.value = x - o));
    const y = this._sizeLods[s],
      M = 3 * y * (s > x - yd ? s - x + yd : 0),
      w = 4 * (this._cubeSize - y);
    (oh(a, M, w, 3 * y, 2 * y), l.setRenderTarget(a), l.render(u, r0));
  }
}
function t4(t) {
  const e = [],
    a = [],
    o = [];
  let s = t;
  const n = t - yd + 1 + Zx.length;
  for (let r = 0; r < n; r++) {
    const i = Math.pow(2, s);
    a.push(i);
    let l = 1 / i;
    (r > t - yd ? (l = Zx[r - t + yd - 1]) : r === 0 && (l = 0), o.push(l));
    const d = 1 / (i - 2),
      c = -d,
      u = 1 + d,
      m = [c, c, u, c, u, u, c, c, u, u, c, u],
      h = 6,
      p = 6,
      f = 3,
      v = 2,
      g = 1,
      b = new Float32Array(f * p * h),
      x = new Float32Array(v * p * h),
      y = new Float32Array(g * p * h);
    for (let w = 0; w < h; w++) {
      const C = ((w % 3) * 2) / 3 - 1,
        E = w > 2 ? 0 : -1,
        A = [C, E, 0, C + 2 / 3, E, 0, C + 2 / 3, E + 1, 0, C, E, 0, C + 2 / 3, E + 1, 0, C, E + 1, 0];
      (b.set(A, f * p * w), x.set(m, v * p * w));
      const S = [w, w, w, w, w, w];
      y.set(S, g * p * w);
    }
    const M = new BufferGeometry();
    (M.setAttribute("position", new BufferAttribute(b, f)),
      M.setAttribute("uv", new BufferAttribute(x, v)),
      M.setAttribute("faceIndex", new BufferAttribute(y, g)),
      e.push(M),
      s > yd && s--);
  }
  return { lodPlanes: e, sizeLods: a, sigmas: o };
}
function oS(t, e, a) {
  const o = new WebGLRenderTarget(t, e, a);
  return ((o.texture.mapping = Sf), (o.texture.name = "PMREM.cubeUv"), (o.scissorTest = !0), o);
}
function oh(t, e, a, o, s) {
  (t.viewport.set(e, a, o, s), t.scissor.set(e, a, o, s));
}
function o4(t, e, a) {
  const o = new Float32Array(al),
    s = new Vector3(0, 1, 0);
  return new ShaderMaterial({
    name: "SphericalGaussianBlur",
    defines: { n: al, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / a, CUBEUV_MAX_MIP: `${t}.0` },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: o },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s },
    },
    vertexShader: a1(),
    fragmentShader: `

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
		`,
    blending: mi,
    depthTest: !1,
    depthWrite: !1,
  });
}
function sS() {
  return new ShaderMaterial({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: a1(),
    fragmentShader: `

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
		`,
    blending: mi,
    depthTest: !1,
    depthWrite: !1,
  });
}
function nS() {
  return new ShaderMaterial({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: a1(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: mi,
    depthTest: !1,
    depthWrite: !1,
  });
}
function a1() {
  return `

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
	`;
}
function s4(t) {
  let e = new WeakMap(),
    a = null;
  function o(i) {
    if (i && i.isTexture) {
      const l = i.mapping,
        d = l === ab || l === tb,
        c = l === Hd || l === Nd;
      if (d || c) {
        let u = e.get(i);
        const m = u !== void 0 ? u.texture.pmremVersion : 0;
        if (i.isRenderTargetTexture && i.pmremVersion !== m)
          return (
            a === null && (a = new tS(t)),
            (u = d ? a.fromEquirectangular(i, u) : a.fromCubemap(i, u)),
            (u.texture.pmremVersion = i.pmremVersion),
            e.set(i, u),
            u.texture
          );
        if (u !== void 0) return u.texture;
        {
          const h = i.image;
          return (d && h && h.height > 0) || (c && h && s(h))
            ? (a === null && (a = new tS(t)),
              (u = d ? a.fromEquirectangular(i) : a.fromCubemap(i)),
              (u.texture.pmremVersion = i.pmremVersion),
              e.set(i, u),
              i.addEventListener("dispose", n),
              u.texture)
            : null;
        }
      }
    }
    return i;
  }
  function s(i) {
    let l = 0;
    const d = 6;
    for (let c = 0; c < d; c++) i[c] !== void 0 && l++;
    return l === d;
  }
  function n(i) {
    const l = i.target;
    l.removeEventListener("dispose", n);
    const d = e.get(l);
    d !== void 0 && (e.delete(l), d.dispose());
  }
  function r() {
    ((e = new WeakMap()), a !== null && (a.dispose(), (a = null)));
  }
  return { get: o, dispose: r };
}
function n4(t) {
  const e = {};
  function a(o) {
    if (e[o] !== void 0) return e[o];
    let s;
    switch (o) {
      case "WEBGL_depth_texture":
        s =
          t.getExtension("WEBGL_depth_texture") ||
          t.getExtension("MOZ_WEBGL_depth_texture") ||
          t.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s =
          t.getExtension("EXT_texture_filter_anisotropic") ||
          t.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s =
          t.getExtension("WEBGL_compressed_texture_s3tc") ||
          t.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s =
          t.getExtension("WEBGL_compressed_texture_pvrtc") ||
          t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = t.getExtension(o);
    }
    return ((e[o] = s), s);
  }
  return {
    has: function (o) {
      return a(o) !== null;
    },
    init: function () {
      (a("EXT_color_buffer_float"),
        a("WEBGL_clip_cull_distance"),
        a("OES_texture_float_linear"),
        a("EXT_color_buffer_half_float"),
        a("WEBGL_multisampled_render_to_texture"),
        a("WEBGL_render_shared_exponent"));
    },
    get: function (o) {
      const s = a(o);
      return (s === null && hd("THREE.WebGLRenderer: " + o + " extension not supported."), s);
    },
  };
}
function r4(t, e, a, o) {
  const s = {},
    n = new WeakMap();
  function r(u) {
    const m = u.target;
    m.index !== null && e.remove(m.index);
    for (const p in m.attributes) e.remove(m.attributes[p]);
    (m.removeEventListener("dispose", r), delete s[m.id]);
    const h = n.get(m);
    (h && (e.remove(h), n.delete(m)),
      o.releaseStatesOfGeometry(m),
      m.isInstancedBufferGeometry === !0 && delete m._maxInstanceCount,
      a.memory.geometries--);
  }
  function i(u, m) {
    return (s[m.id] === !0 || (m.addEventListener("dispose", r), (s[m.id] = !0), a.memory.geometries++), m);
  }
  function l(u) {
    const m = u.attributes;
    for (const h in m) e.update(m[h], t.ARRAY_BUFFER);
  }
  function d(u) {
    const m = [],
      h = u.index,
      p = u.attributes.position;
    let f = 0;
    if (h !== null) {
      const b = h.array;
      f = h.version;
      for (let x = 0, y = b.length; x < y; x += 3) {
        const M = b[x + 0],
          w = b[x + 1],
          C = b[x + 2];
        m.push(M, w, w, C, C, M);
      }
    } else if (p !== void 0) {
      const b = p.array;
      f = p.version;
      for (let x = 0, y = b.length / 3 - 1; x < y; x += 3) {
        const M = x + 0,
          w = x + 1,
          C = x + 2;
        m.push(M, w, w, C, C, M);
      }
    } else return;
    const v = new (YA(m) ? tE : aE)(m, 1);
    v.version = f;
    const g = n.get(u);
    (g && e.remove(g), n.set(u, v));
  }
  function c(u) {
    const m = n.get(u);
    if (m) {
      const h = u.index;
      h !== null && m.version < h.version && d(u);
    } else d(u);
    return n.get(u);
  }
  return { get: i, update: l, getWireframeAttribute: c };
}
function i4(t, e, a) {
  let o;
  function s(m) {
    o = m;
  }
  let n, r;
  function i(m) {
    ((n = m.type), (r = m.bytesPerElement));
  }
  function l(m, h) {
    (t.drawElements(o, h, n, m * r), a.update(h, o, 1));
  }
  function d(m, h, p) {
    p !== 0 && (t.drawElementsInstanced(o, h, n, m * r, p), a.update(h, o, p));
  }
  function c(m, h, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o, h, 0, n, m, 0, p);
    let v = 0;
    for (let g = 0; g < p; g++) v += h[g];
    a.update(v, o, 1);
  }
  function u(m, h, p, f) {
    if (p === 0) return;
    const v = e.get("WEBGL_multi_draw");
    if (v === null) for (let g = 0; g < m.length; g++) d(m[g] / r, h[g], f[g]);
    else {
      v.multiDrawElementsInstancedWEBGL(o, h, 0, n, m, 0, f, 0, p);
      let g = 0;
      for (let b = 0; b < p; b++) g += h[b] * f[b];
      a.update(g, o, 1);
    }
  }
  ((this.setMode = s),
    (this.setIndex = i),
    (this.render = l),
    (this.renderInstances = d),
    (this.renderMultiDraw = c),
    (this.renderMultiDrawInstances = u));
}
function l4(t) {
  const e = { geometries: 0, textures: 0 },
    a = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function o(n, r, i) {
    switch ((a.calls++, r)) {
      case t.TRIANGLES:
        a.triangles += i * (n / 3);
        break;
      case t.LINES:
        a.lines += i * (n / 2);
        break;
      case t.LINE_STRIP:
        a.lines += i * (n - 1);
        break;
      case t.LINE_LOOP:
        a.lines += i * n;
        break;
      case t.POINTS:
        a.points += i * n;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", r);
        break;
    }
  }
  function s() {
    ((a.calls = 0), (a.triangles = 0), (a.points = 0), (a.lines = 0));
  }
  return { memory: e, render: a, programs: null, autoReset: !0, reset: s, update: o };
}
function d4(t, e, a) {
  const o = new WeakMap(),
    s = new Vector4();
  function n(r, i, l) {
    const d = r.morphTargetInfluences,
      c = i.morphAttributes.position || i.morphAttributes.normal || i.morphAttributes.color,
      u = c !== void 0 ? c.length : 0;
    let m = o.get(i);
    if (m === void 0 || m.count !== u) {
      let A = function () {
        (C.dispose(), o.delete(i), i.removeEventListener("dispose", A));
      };
      m !== void 0 && m.texture.dispose();
      const h = i.morphAttributes.position !== void 0,
        p = i.morphAttributes.normal !== void 0,
        f = i.morphAttributes.color !== void 0,
        v = i.morphAttributes.position || [],
        g = i.morphAttributes.normal || [],
        b = i.morphAttributes.color || [];
      let x = 0;
      (h === !0 && (x = 1), p === !0 && (x = 2), f === !0 && (x = 3));
      let y = i.attributes.position.count * x,
        M = 1;
      y > e.maxTextureSize && ((M = Math.ceil(y / e.maxTextureSize)), (y = e.maxTextureSize));
      const w = new Float32Array(y * M * 4 * u),
        C = new DataArrayTexture(w, y, M, u);
      ((C.type = sr), (C.needsUpdate = !0));
      const E = x * 4;
      for (let S = 0; S < u; S++) {
        const k = v[S],
          q = g[S],
          R = b[S],
          I = y * M * 4 * S;
        for (let H = 0; H < k.count; H++) {
          const j = H * E;
          (h === !0 &&
            (s.fromBufferAttribute(k, H),
            (w[I + j + 0] = s.x),
            (w[I + j + 1] = s.y),
            (w[I + j + 2] = s.z),
            (w[I + j + 3] = 0)),
            p === !0 &&
              (s.fromBufferAttribute(q, H),
              (w[I + j + 4] = s.x),
              (w[I + j + 5] = s.y),
              (w[I + j + 6] = s.z),
              (w[I + j + 7] = 0)),
            f === !0 &&
              (s.fromBufferAttribute(R, H),
              (w[I + j + 8] = s.x),
              (w[I + j + 9] = s.y),
              (w[I + j + 10] = s.z),
              (w[I + j + 11] = R.itemSize === 4 ? s.w : 1)));
        }
      }
      ((m = { count: u, texture: C, size: new Vector2(y, M) }),
        o.set(i, m),
        i.addEventListener("dispose", A));
    }
    if (r.isInstancedMesh === !0 && r.morphTexture !== null)
      l.getUniforms().setValue(t, "morphTexture", r.morphTexture, a);
    else {
      let h = 0;
      for (let f = 0; f < d.length; f++) h += d[f];
      const p = i.morphTargetsRelative ? 1 : 1 - h;
      (l.getUniforms().setValue(t, "morphTargetBaseInfluence", p),
        l.getUniforms().setValue(t, "morphTargetInfluences", d));
    }
    (l.getUniforms().setValue(t, "morphTargetsTexture", m.texture, a),
      l.getUniforms().setValue(t, "morphTargetsTextureSize", m.size));
  }
  return { update: n };
}
function c4(t, e, a, o) {
  let s = new WeakMap();
  function n(l) {
    const d = o.render.frame,
      c = l.geometry,
      u = e.get(l, c);
    if (
      (s.get(u) !== d && (e.update(u), s.set(u, d)),
      l.isInstancedMesh &&
        (l.hasEventListener("dispose", i) === !1 && l.addEventListener("dispose", i),
        s.get(l) !== d &&
          (a.update(l.instanceMatrix, t.ARRAY_BUFFER),
          l.instanceColor !== null && a.update(l.instanceColor, t.ARRAY_BUFFER),
          s.set(l, d))),
      l.isSkinnedMesh)
    ) {
      const m = l.skeleton;
      s.get(m) !== d && (m.update(), s.set(m, d));
    }
    return u;
  }
  function r() {
    s = new WeakMap();
  }
  function i(l) {
    const d = l.target;
    (d.removeEventListener("dispose", i),
      a.remove(d.instanceMatrix),
      d.instanceColor !== null && a.remove(d.instanceColor));
  }
  return { update: n, dispose: r };
}
const xE = new Texture();
const rS = new DepthTexture(1, 1);
const SE = new DataArrayTexture();
const wE = new Data3DTexture();
const ME = new CubeTexture();
const iS = [];
const lS = [];
const dS = new Float32Array(16);
const cS = new Float32Array(9);
const uS = new Float32Array(4);
function tc(t, e, a) {
  const o = t[0];
  if (o <= 0 || o > 0) return t;
  const s = e * a;
  let n = iS[s];
  if ((n === void 0 && ((n = new Float32Array(s)), (iS[s] = n)), e !== 0)) {
    o.toArray(n, 0);
    for (let r = 1, i = 0; r !== e; ++r) ((i += a), t[r].toArray(n, i));
  }
  return n;
}
function Ro(t, e) {
  if (t.length !== e.length) return !1;
  for (let a = 0, o = t.length; a < o; a++) if (t[a] !== e[a]) return !1;
  return !0;
}
function qo(t, e) {
  for (let a = 0, o = e.length; a < o; a++) t[a] = e[a];
}
function Ef(t, e) {
  let a = lS[e];
  a === void 0 && ((a = new Int32Array(e)), (lS[e] = a));
  for (let o = 0; o !== e; ++o) a[o] = t.allocateTextureUnit();
  return a;
}
function u4(t, e) {
  const a = this.cache;
  a[0] !== e && (t.uniform1f(this.addr, e), (a[0] = e));
}
function m4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y) && (t.uniform2f(this.addr, e.x, e.y), (a[0] = e.x), (a[1] = e.y));
  else {
    if (Ro(a, e)) return;
    (t.uniform2fv(this.addr, e), qo(a, e));
  }
}
function h4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y || a[2] !== e.z) &&
      (t.uniform3f(this.addr, e.x, e.y, e.z), (a[0] = e.x), (a[1] = e.y), (a[2] = e.z));
  else if (e.r !== void 0)
    (a[0] !== e.r || a[1] !== e.g || a[2] !== e.b) &&
      (t.uniform3f(this.addr, e.r, e.g, e.b), (a[0] = e.r), (a[1] = e.g), (a[2] = e.b));
  else {
    if (Ro(a, e)) return;
    (t.uniform3fv(this.addr, e), qo(a, e));
  }
}
function p4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y || a[2] !== e.z || a[3] !== e.w) &&
      (t.uniform4f(this.addr, e.x, e.y, e.z, e.w), (a[0] = e.x), (a[1] = e.y), (a[2] = e.z), (a[3] = e.w));
  else {
    if (Ro(a, e)) return;
    (t.uniform4fv(this.addr, e), qo(a, e));
  }
}
function f4(t, e) {
  const a = this.cache,
    o = e.elements;
  if (o === void 0) {
    if (Ro(a, e)) return;
    (t.uniformMatrix2fv(this.addr, !1, e), qo(a, e));
  } else {
    if (Ro(a, o)) return;
    (uS.set(o), t.uniformMatrix2fv(this.addr, !1, uS), qo(a, o));
  }
}
function g4(t, e) {
  const a = this.cache,
    o = e.elements;
  if (o === void 0) {
    if (Ro(a, e)) return;
    (t.uniformMatrix3fv(this.addr, !1, e), qo(a, e));
  } else {
    if (Ro(a, o)) return;
    (cS.set(o), t.uniformMatrix3fv(this.addr, !1, cS), qo(a, o));
  }
}
function v4(t, e) {
  const a = this.cache,
    o = e.elements;
  if (o === void 0) {
    if (Ro(a, e)) return;
    (t.uniformMatrix4fv(this.addr, !1, e), qo(a, e));
  } else {
    if (Ro(a, o)) return;
    (dS.set(o), t.uniformMatrix4fv(this.addr, !1, dS), qo(a, o));
  }
}
function b4(t, e) {
  const a = this.cache;
  a[0] !== e && (t.uniform1i(this.addr, e), (a[0] = e));
}
function y4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y) && (t.uniform2i(this.addr, e.x, e.y), (a[0] = e.x), (a[1] = e.y));
  else {
    if (Ro(a, e)) return;
    (t.uniform2iv(this.addr, e), qo(a, e));
  }
}
function _4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y || a[2] !== e.z) &&
      (t.uniform3i(this.addr, e.x, e.y, e.z), (a[0] = e.x), (a[1] = e.y), (a[2] = e.z));
  else {
    if (Ro(a, e)) return;
    (t.uniform3iv(this.addr, e), qo(a, e));
  }
}
function x4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y || a[2] !== e.z || a[3] !== e.w) &&
      (t.uniform4i(this.addr, e.x, e.y, e.z, e.w), (a[0] = e.x), (a[1] = e.y), (a[2] = e.z), (a[3] = e.w));
  else {
    if (Ro(a, e)) return;
    (t.uniform4iv(this.addr, e), qo(a, e));
  }
}
function S4(t, e) {
  const a = this.cache;
  a[0] !== e && (t.uniform1ui(this.addr, e), (a[0] = e));
}
function w4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y) && (t.uniform2ui(this.addr, e.x, e.y), (a[0] = e.x), (a[1] = e.y));
  else {
    if (Ro(a, e)) return;
    (t.uniform2uiv(this.addr, e), qo(a, e));
  }
}
function M4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y || a[2] !== e.z) &&
      (t.uniform3ui(this.addr, e.x, e.y, e.z), (a[0] = e.x), (a[1] = e.y), (a[2] = e.z));
  else {
    if (Ro(a, e)) return;
    (t.uniform3uiv(this.addr, e), qo(a, e));
  }
}
function C4(t, e) {
  const a = this.cache;
  if (e.x !== void 0)
    (a[0] !== e.x || a[1] !== e.y || a[2] !== e.z || a[3] !== e.w) &&
      (t.uniform4ui(this.addr, e.x, e.y, e.z, e.w), (a[0] = e.x), (a[1] = e.y), (a[2] = e.z), (a[3] = e.w));
  else {
    if (Ro(a, e)) return;
    (t.uniform4uiv(this.addr, e), qo(a, e));
  }
}
function A4(t, e, a) {
  const o = this.cache,
    s = a.allocateTextureUnit();
  o[0] !== s && (t.uniform1i(this.addr, s), (o[0] = s));
  let n;
  (this.type === t.SAMPLER_2D_SHADOW ? ((rS.compareFunction = $A), (n = rS)) : (n = xE),
    a.setTexture2D(e || n, s));
}
function E4(t, e, a) {
  const o = this.cache,
    s = a.allocateTextureUnit();
  (o[0] !== s && (t.uniform1i(this.addr, s), (o[0] = s)), a.setTexture3D(e || wE, s));
}
function P4(t, e, a) {
  const o = this.cache,
    s = a.allocateTextureUnit();
  (o[0] !== s && (t.uniform1i(this.addr, s), (o[0] = s)), a.setTextureCube(e || ME, s));
}
function k4(t, e, a) {
  const o = this.cache,
    s = a.allocateTextureUnit();
  (o[0] !== s && (t.uniform1i(this.addr, s), (o[0] = s)), a.setTexture2DArray(e || SE, s));
}
function T4(t) {
  switch (t) {
    case 5126:
      return u4;
    case 35664:
      return m4;
    case 35665:
      return h4;
    case 35666:
      return p4;
    case 35674:
      return f4;
    case 35675:
      return g4;
    case 35676:
      return v4;
    case 5124:
    case 35670:
      return b4;
    case 35667:
    case 35671:
      return y4;
    case 35668:
    case 35672:
      return _4;
    case 35669:
    case 35673:
      return x4;
    case 5125:
      return S4;
    case 36294:
      return w4;
    case 36295:
      return M4;
    case 36296:
      return C4;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return A4;
    case 35679:
    case 36299:
    case 36307:
      return E4;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return P4;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return k4;
  }
}
function z4(t, e) {
  t.uniform1fv(this.addr, e);
}
function R4(t, e) {
  const a = tc(e, this.size, 2);
  t.uniform2fv(this.addr, a);
}
function q4(t, e) {
  const a = tc(e, this.size, 3);
  t.uniform3fv(this.addr, a);
}
function L4(t, e) {
  const a = tc(e, this.size, 4);
  t.uniform4fv(this.addr, a);
}
function D4(t, e) {
  const a = tc(e, this.size, 4);
  t.uniformMatrix2fv(this.addr, !1, a);
}
function F4(t, e) {
  const a = tc(e, this.size, 9);
  t.uniformMatrix3fv(this.addr, !1, a);
}
function B4(t, e) {
  const a = tc(e, this.size, 16);
  t.uniformMatrix4fv(this.addr, !1, a);
}
function j4(t, e) {
  t.uniform1iv(this.addr, e);
}
function I4(t, e) {
  t.uniform2iv(this.addr, e);
}
function H4(t, e) {
  t.uniform3iv(this.addr, e);
}
function N4(t, e) {
  t.uniform4iv(this.addr, e);
}
function G4(t, e) {
  t.uniform1uiv(this.addr, e);
}
function O4(t, e) {
  t.uniform2uiv(this.addr, e);
}
function V4(t, e) {
  t.uniform3uiv(this.addr, e);
}
function U4(t, e) {
  t.uniform4uiv(this.addr, e);
}
function W4(t, e, a) {
  const o = this.cache,
    s = e.length,
    n = Ef(a, s);
  Ro(o, n) || (t.uniform1iv(this.addr, n), qo(o, n));
  for (let r = 0; r !== s; ++r) a.setTexture2D(e[r] || xE, n[r]);
}
function K4(t, e, a) {
  const o = this.cache,
    s = e.length,
    n = Ef(a, s);
  Ro(o, n) || (t.uniform1iv(this.addr, n), qo(o, n));
  for (let r = 0; r !== s; ++r) a.setTexture3D(e[r] || wE, n[r]);
}
function $4(t, e, a) {
  const o = this.cache,
    s = e.length,
    n = Ef(a, s);
  Ro(o, n) || (t.uniform1iv(this.addr, n), qo(o, n));
  for (let r = 0; r !== s; ++r) a.setTextureCube(e[r] || ME, n[r]);
}
function Y4(t, e, a) {
  const o = this.cache,
    s = e.length,
    n = Ef(a, s);
  Ro(o, n) || (t.uniform1iv(this.addr, n), qo(o, n));
  for (let r = 0; r !== s; ++r) a.setTexture2DArray(e[r] || SE, n[r]);
}
function X4(t) {
  switch (t) {
    case 5126:
      return z4;
    case 35664:
      return R4;
    case 35665:
      return q4;
    case 35666:
      return L4;
    case 35674:
      return D4;
    case 35675:
      return F4;
    case 35676:
      return B4;
    case 5124:
    case 35670:
      return j4;
    case 35667:
    case 35671:
      return I4;
    case 35668:
    case 35672:
      return H4;
    case 35669:
    case 35673:
      return N4;
    case 5125:
      return G4;
    case 36294:
      return O4;
    case 36295:
      return V4;
    case 36296:
      return U4;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return W4;
    case 35679:
    case 36299:
    case 36307:
      return K4;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return $4;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Y4;
  }
}
class J4 {
  constructor(e, a, o) {
    ((this.id = e), (this.addr = o), (this.cache = []), (this.type = a.type), (this.setValue = T4(a.type)));
  }
}
class Q4 {
  constructor(e, a, o) {
    ((this.id = e),
      (this.addr = o),
      (this.cache = []),
      (this.type = a.type),
      (this.size = a.size),
      (this.setValue = X4(a.type)));
  }
}
class Z4 {
  constructor(e) {
    ((this.id = e), (this.seq = []), (this.map = {}));
  }
  setValue(e, a, o) {
    const s = this.seq;
    for (let n = 0, r = s.length; n !== r; ++n) {
      const i = s[n];
      i.setValue(e, a[i.id], o);
    }
  }
}
const u0 = /(\w+)(\])?(\[|\.)?/g;
function mS(t, e) {
  (t.seq.push(e), (t.map[e.id] = e));
}
function eH(t, e, a) {
  const o = t.name,
    s = o.length;
  for (u0.lastIndex = 0; ; ) {
    const n = u0.exec(o),
      r = u0.lastIndex;
    let i = n[1];
    const l = n[2] === "]",
      d = n[3];
    if ((l && (i = i | 0), d === void 0 || (d === "[" && r + 2 === s))) {
      mS(a, d === void 0 ? new J4(i, t, e) : new Q4(i, t, e));
      break;
    } else {
      let u = a.map[i];
      (u === void 0 && ((u = new Z4(i)), mS(a, u)), (a = u));
    }
  }
}
class Mp {
  constructor(e, a) {
    ((this.seq = []), (this.map = {}));
    const o = e.getProgramParameter(a, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < o; ++s) {
      const n = e.getActiveUniform(a, s),
        r = e.getUniformLocation(a, n.name);
      eH(n, r, this);
    }
  }
  setValue(e, a, o, s) {
    const n = this.map[a];
    n !== void 0 && n.setValue(e, o, s);
  }
  setOptional(e, a, o) {
    const s = a[o];
    s !== void 0 && this.setValue(e, o, s);
  }
  static upload(e, a, o, s) {
    for (let n = 0, r = a.length; n !== r; ++n) {
      const i = a[n],
        l = o[i.id];
      l.needsUpdate !== !1 && i.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, a) {
    const o = [];
    for (let s = 0, n = e.length; s !== n; ++s) {
      const r = e[s];
      r.id in a && o.push(r);
    }
    return o;
  }
}
function hS(t, e, a) {
  const o = t.createShader(e);
  return (t.shaderSource(o, a), t.compileShader(o), o);
}
const aH = 37297;
let tH = 0;
function oH(t, e) {
  const a = t.split(`
`),
    o = [],
    s = Math.max(e - 6, 0),
    n = Math.min(e + 6, a.length);
  for (let r = s; r < n; r++) {
    const i = r + 1;
    o.push(`${i === e ? ">" : " "} ${i}: ${a[r]}`);
  }
  return o.join(`
`);
}
const pS = new Matrix3();
function sH(t) {
  dt._getMatrix(pS, dt.workingColorSpace, t);
  const e = `mat3( ${pS.elements.map((a) => a.toFixed(4))} )`;
  switch (dt.getTransfer(t)) {
    case Up:
      return [e, "LinearTransferOETF"];
    case At:
      return [e, "sRGBTransferOETF"];
    default:
      return (console.warn("THREE.WebGLProgram: Unsupported color space: ", t), [e, "LinearTransferOETF"]);
  }
}
function fS(t, e, a) {
  const o = t.getShaderParameter(e, t.COMPILE_STATUS),
    s = t.getShaderInfoLog(e).trim();
  if (o && s === "") return "";
  const n = /ERROR: 0:(\d+)/.exec(s);
  if (n) {
    const r = parseInt(n[1]);
    return (
      a.toUpperCase() +
      `

` +
      s +
      `

` +
      oH(t.getShaderSource(e), r)
    );
  } else return s;
}
function nH(t, e) {
  const a = sH(e);
  return [`vec4 ${t}( vec4 value ) {`, `	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`, "}"].join(`
`);
}
function rH(t, e) {
  let a;
  switch (e) {
    case BD:
      a = "Linear";
      break;
    case jD:
      a = "Reinhard";
      break;
    case ID:
      a = "Cineon";
      break;
    case HD:
      a = "ACESFilmic";
      break;
    case GD:
      a = "AgX";
      break;
    case OD:
      a = "Neutral";
      break;
    case ND:
      a = "Custom";
      break;
    default:
      (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), (a = "Linear"));
  }
  return "vec3 " + t + "( vec3 color ) { return " + a + "ToneMapping( color ); }";
}
const sh = new Vector3();
function iH() {
  dt.getLuminanceCoefficients(sh);
  const t = sh.x.toFixed(4),
    e = sh.y.toFixed(4),
    a = sh.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function lH(t) {
  return [
    t.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    t.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(au).join(`
`);
}
function dH(t) {
  const e = [];
  for (const a in t) {
    const o = t[a];
    o !== !1 && e.push("#define " + a + " " + o);
  }
  return e.join(`
`);
}
function cH(t, e) {
  const a = {},
    o = t.getProgramParameter(e, t.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < o; s++) {
    const n = t.getActiveAttrib(e, s),
      r = n.name;
    let i = 1;
    (n.type === t.FLOAT_MAT2 && (i = 2),
      n.type === t.FLOAT_MAT3 && (i = 3),
      n.type === t.FLOAT_MAT4 && (i = 4),
      (a[r] = { type: n.type, location: t.getAttribLocation(e, r), locationSize: i }));
  }
  return a;
}
function au(t) {
  return t !== "";
}
function gS(t, e) {
  const a = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return t
    .replace(/NUM_DIR_LIGHTS/g, e.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, a)
    .replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, e.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function vS(t, e) {
  return t
    .replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const uH = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Db(t) {
  return t.replace(uH, hH);
}
const mH = new Map();
function hH(t, e) {
  let a = Ia[e];
  if (a === void 0) {
    const o = mH.get(e);
    if (o !== void 0)
      ((a = Ia[o]),
        console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, o));
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return Db(a);
}
const pH =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function bS(t) {
  return t.replace(pH, fH);
}
function fH(t, e, a, o) {
  let s = "";
  for (let n = parseInt(e); n < parseInt(a); n++)
    s += o.replace(/\[\s*i\s*\]/g, "[ " + n + " ]").replace(/UNROLLED_LOOP_INDEX/g, n);
  return s;
}
function yS(t) {
  let e = `precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;
  return (
    t.precision === "highp"
      ? (e += `
#define HIGH_PRECISION`)
      : t.precision === "mediump"
        ? (e += `
#define MEDIUM_PRECISION`)
        : t.precision === "lowp" &&
          (e += `
#define LOW_PRECISION`),
    e
  );
}
function gH(t) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return (
    t.shadowMapType === FA
      ? (e = "SHADOWMAP_TYPE_PCF")
      : t.shadowMapType === bD
        ? (e = "SHADOWMAP_TYPE_PCF_SOFT")
        : t.shadowMapType === yr && (e = "SHADOWMAP_TYPE_VSM"),
    e
  );
}
function vH(t) {
  let e = "ENVMAP_TYPE_CUBE";
  if (t.envMap)
    switch (t.envMapMode) {
      case Hd:
      case Nd:
        e = "ENVMAP_TYPE_CUBE";
        break;
      case Sf:
        e = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return e;
}
function bH(t) {
  let e = "ENVMAP_MODE_REFLECTION";
  if (t.envMap)
    switch (t.envMapMode) {
      case Nd:
        e = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return e;
}
function yH(t) {
  let e = "ENVMAP_BLENDING_NONE";
  if (t.envMap)
    switch (t.combine) {
      case BA:
        e = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case DD:
        e = "ENVMAP_BLENDING_MIX";
        break;
      case FD:
        e = "ENVMAP_BLENDING_ADD";
        break;
    }
  return e;
}
function _H(t) {
  const e = t.envMapCubeUVHeight;
  if (e === null) return null;
  const a = Math.log2(e) - 2,
    o = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, a), 112)), texelHeight: o, maxMip: a };
}
function xH(t, e, a, o) {
  const s = t.getContext(),
    n = a.defines;
  let r = a.vertexShader,
    i = a.fragmentShader;
  const l = gH(a),
    d = vH(a),
    c = bH(a),
    u = yH(a),
    m = _H(a),
    h = lH(a),
    p = dH(n),
    f = s.createProgram();
  let v,
    g,
    b = a.glslVersion
      ? "#version " +
        a.glslVersion +
        `
`
      : "";
  (a.isRawShaderMaterial
    ? ((v = ["#define SHADER_TYPE " + a.shaderType, "#define SHADER_NAME " + a.shaderName, p].filter(au)
        .join(`
`)),
      v.length > 0 &&
        (v += `
`),
      (g = ["#define SHADER_TYPE " + a.shaderType, "#define SHADER_NAME " + a.shaderName, p].filter(au).join(`
`)),
      g.length > 0 &&
        (g += `
`))
    : ((v = [
        yS(a),
        "#define SHADER_TYPE " + a.shaderType,
        "#define SHADER_NAME " + a.shaderName,
        p,
        a.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        a.batching ? "#define USE_BATCHING" : "",
        a.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        a.instancing ? "#define USE_INSTANCING" : "",
        a.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        a.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        a.useFog && a.fog ? "#define USE_FOG" : "",
        a.useFog && a.fogExp2 ? "#define FOG_EXP2" : "",
        a.map ? "#define USE_MAP" : "",
        a.envMap ? "#define USE_ENVMAP" : "",
        a.envMap ? "#define " + c : "",
        a.lightMap ? "#define USE_LIGHTMAP" : "",
        a.aoMap ? "#define USE_AOMAP" : "",
        a.bumpMap ? "#define USE_BUMPMAP" : "",
        a.normalMap ? "#define USE_NORMALMAP" : "",
        a.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        a.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        a.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        a.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        a.anisotropy ? "#define USE_ANISOTROPY" : "",
        a.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        a.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        a.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        a.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        a.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        a.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        a.specularMap ? "#define USE_SPECULARMAP" : "",
        a.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        a.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        a.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        a.metalnessMap ? "#define USE_METALNESSMAP" : "",
        a.alphaMap ? "#define USE_ALPHAMAP" : "",
        a.alphaHash ? "#define USE_ALPHAHASH" : "",
        a.transmission ? "#define USE_TRANSMISSION" : "",
        a.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        a.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        a.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        a.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        a.mapUv ? "#define MAP_UV " + a.mapUv : "",
        a.alphaMapUv ? "#define ALPHAMAP_UV " + a.alphaMapUv : "",
        a.lightMapUv ? "#define LIGHTMAP_UV " + a.lightMapUv : "",
        a.aoMapUv ? "#define AOMAP_UV " + a.aoMapUv : "",
        a.emissiveMapUv ? "#define EMISSIVEMAP_UV " + a.emissiveMapUv : "",
        a.bumpMapUv ? "#define BUMPMAP_UV " + a.bumpMapUv : "",
        a.normalMapUv ? "#define NORMALMAP_UV " + a.normalMapUv : "",
        a.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + a.displacementMapUv : "",
        a.metalnessMapUv ? "#define METALNESSMAP_UV " + a.metalnessMapUv : "",
        a.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + a.roughnessMapUv : "",
        a.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + a.anisotropyMapUv : "",
        a.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + a.clearcoatMapUv : "",
        a.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + a.clearcoatNormalMapUv : "",
        a.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + a.clearcoatRoughnessMapUv : "",
        a.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + a.iridescenceMapUv : "",
        a.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + a.iridescenceThicknessMapUv
          : "",
        a.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + a.sheenColorMapUv : "",
        a.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + a.sheenRoughnessMapUv : "",
        a.specularMapUv ? "#define SPECULARMAP_UV " + a.specularMapUv : "",
        a.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + a.specularColorMapUv : "",
        a.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + a.specularIntensityMapUv : "",
        a.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + a.transmissionMapUv : "",
        a.thicknessMapUv ? "#define THICKNESSMAP_UV " + a.thicknessMapUv : "",
        a.vertexTangents && a.flatShading === !1 ? "#define USE_TANGENT" : "",
        a.vertexColors ? "#define USE_COLOR" : "",
        a.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        a.vertexUv1s ? "#define USE_UV1" : "",
        a.vertexUv2s ? "#define USE_UV2" : "",
        a.vertexUv3s ? "#define USE_UV3" : "",
        a.pointsUvs ? "#define USE_POINTS_UV" : "",
        a.flatShading ? "#define FLAT_SHADED" : "",
        a.skinning ? "#define USE_SKINNING" : "",
        a.morphTargets ? "#define USE_MORPHTARGETS" : "",
        a.morphNormals && a.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        a.morphColors ? "#define USE_MORPHCOLORS" : "",
        a.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + a.morphTextureStride : "",
        a.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + a.morphTargetsCount : "",
        a.doubleSided ? "#define DOUBLE_SIDED" : "",
        a.flipSided ? "#define FLIP_SIDED" : "",
        a.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        a.shadowMapEnabled ? "#define " + l : "",
        a.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        a.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        a.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        a.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(au).join(`
`)),
      (g = [
        yS(a),
        "#define SHADER_TYPE " + a.shaderType,
        "#define SHADER_NAME " + a.shaderName,
        p,
        a.useFog && a.fog ? "#define USE_FOG" : "",
        a.useFog && a.fogExp2 ? "#define FOG_EXP2" : "",
        a.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        a.map ? "#define USE_MAP" : "",
        a.matcap ? "#define USE_MATCAP" : "",
        a.envMap ? "#define USE_ENVMAP" : "",
        a.envMap ? "#define " + d : "",
        a.envMap ? "#define " + c : "",
        a.envMap ? "#define " + u : "",
        m ? "#define CUBEUV_TEXEL_WIDTH " + m.texelWidth : "",
        m ? "#define CUBEUV_TEXEL_HEIGHT " + m.texelHeight : "",
        m ? "#define CUBEUV_MAX_MIP " + m.maxMip + ".0" : "",
        a.lightMap ? "#define USE_LIGHTMAP" : "",
        a.aoMap ? "#define USE_AOMAP" : "",
        a.bumpMap ? "#define USE_BUMPMAP" : "",
        a.normalMap ? "#define USE_NORMALMAP" : "",
        a.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        a.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        a.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        a.anisotropy ? "#define USE_ANISOTROPY" : "",
        a.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        a.clearcoat ? "#define USE_CLEARCOAT" : "",
        a.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        a.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        a.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        a.dispersion ? "#define USE_DISPERSION" : "",
        a.iridescence ? "#define USE_IRIDESCENCE" : "",
        a.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        a.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        a.specularMap ? "#define USE_SPECULARMAP" : "",
        a.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        a.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        a.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        a.metalnessMap ? "#define USE_METALNESSMAP" : "",
        a.alphaMap ? "#define USE_ALPHAMAP" : "",
        a.alphaTest ? "#define USE_ALPHATEST" : "",
        a.alphaHash ? "#define USE_ALPHAHASH" : "",
        a.sheen ? "#define USE_SHEEN" : "",
        a.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        a.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        a.transmission ? "#define USE_TRANSMISSION" : "",
        a.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        a.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        a.vertexTangents && a.flatShading === !1 ? "#define USE_TANGENT" : "",
        a.vertexColors || a.instancingColor || a.batchingColor ? "#define USE_COLOR" : "",
        a.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        a.vertexUv1s ? "#define USE_UV1" : "",
        a.vertexUv2s ? "#define USE_UV2" : "",
        a.vertexUv3s ? "#define USE_UV3" : "",
        a.pointsUvs ? "#define USE_POINTS_UV" : "",
        a.gradientMap ? "#define USE_GRADIENTMAP" : "",
        a.flatShading ? "#define FLAT_SHADED" : "",
        a.doubleSided ? "#define DOUBLE_SIDED" : "",
        a.flipSided ? "#define FLIP_SIDED" : "",
        a.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        a.shadowMapEnabled ? "#define " + l : "",
        a.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        a.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        a.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        a.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        a.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        a.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        a.toneMapping !== hi ? "#define TONE_MAPPING" : "",
        a.toneMapping !== hi ? Ia.tonemapping_pars_fragment : "",
        a.toneMapping !== hi ? rH("toneMapping", a.toneMapping) : "",
        a.dithering ? "#define DITHERING" : "",
        a.opaque ? "#define OPAQUE" : "",
        Ia.colorspace_pars_fragment,
        nH("linearToOutputTexel", a.outputColorSpace),
        iH(),
        a.useDepthPacking ? "#define DEPTH_PACKING " + a.depthPacking : "",
        `
`,
      ].filter(au).join(`
`))),
    (r = Db(r)),
    (r = gS(r, a)),
    (r = vS(r, a)),
    (i = Db(i)),
    (i = gS(i, a)),
    (i = vS(i, a)),
    (r = bS(r)),
    (i = bS(i)),
    a.isRawShaderMaterial !== !0 &&
      ((b = `#version 300 es
`),
      (v =
        [h, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        v),
      (g =
        [
          "#define varying in",
          a.glslVersion === Cx ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          a.glslVersion === Cx ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        g)));
  const x = b + v + r,
    y = b + g + i,
    M = hS(s, s.VERTEX_SHADER, x),
    w = hS(s, s.FRAGMENT_SHADER, y);
  (s.attachShader(f, M),
    s.attachShader(f, w),
    a.index0AttributeName !== void 0
      ? s.bindAttribLocation(f, 0, a.index0AttributeName)
      : a.morphTargets === !0 && s.bindAttribLocation(f, 0, "position"),
    s.linkProgram(f));
  function C(k) {
    if (t.debug.checkShaderErrors) {
      const q = s.getProgramInfoLog(f).trim(),
        R = s.getShaderInfoLog(M).trim(),
        I = s.getShaderInfoLog(w).trim();
      let H = !0,
        j = !0;
      if (s.getProgramParameter(f, s.LINK_STATUS) === !1)
        if (((H = !1), typeof t.debug.onShaderError == "function")) t.debug.onShaderError(s, f, M, w);
        else {
          const G = fS(s, M, "vertex"),
            N = fS(s, w, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(f, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              k.name +
              `
Material Type: ` +
              k.type +
              `

Program Info Log: ` +
              q +
              `
` +
              G +
              `
` +
              N,
          );
        }
      else
        q !== ""
          ? console.warn("THREE.WebGLProgram: Program Info Log:", q)
          : (R === "" || I === "") && (j = !1);
      j &&
        (k.diagnostics = {
          runnable: H,
          programLog: q,
          vertexShader: { log: R, prefix: v },
          fragmentShader: { log: I, prefix: g },
        });
    }
    (s.deleteShader(M), s.deleteShader(w), (E = new Mp(s, f)), (A = cH(s, f)));
  }
  let E;
  this.getUniforms = function () {
    return (E === void 0 && C(this), E);
  };
  let A;
  this.getAttributes = function () {
    return (A === void 0 && C(this), A);
  };
  let S = a.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (S === !1 && (S = s.getProgramParameter(f, aH)), S);
    }),
    (this.destroy = function () {
      (o.releaseStatesOfProgram(this), s.deleteProgram(f), (this.program = void 0));
    }),
    (this.type = a.shaderType),
    (this.name = a.shaderName),
    (this.id = tH++),
    (this.cacheKey = e),
    (this.usedTimes = 1),
    (this.program = f),
    (this.vertexShader = M),
    (this.fragmentShader = w),
    this
  );
}
let SH = 0;
class wH {
  constructor() {
    ((this.shaderCache = new Map()), (this.materialCache = new Map()));
  }
  update(e) {
    const a = e.vertexShader,
      o = e.fragmentShader,
      s = this._getShaderStage(a),
      n = this._getShaderStage(o),
      r = this._getShaderCacheForMaterial(e);
    return (r.has(s) === !1 && (r.add(s), s.usedTimes++), r.has(n) === !1 && (r.add(n), n.usedTimes++), this);
  }
  remove(e) {
    const a = this.materialCache.get(e);
    for (const o of a) (o.usedTimes--, o.usedTimes === 0 && this.shaderCache.delete(o.code));
    return (this.materialCache.delete(e), this);
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    (this.shaderCache.clear(), this.materialCache.clear());
  }
  _getShaderCacheForMaterial(e) {
    const a = this.materialCache;
    let o = a.get(e);
    return (o === void 0 && ((o = new Set()), a.set(e, o)), o);
  }
  _getShaderStage(e) {
    const a = this.shaderCache;
    let o = a.get(e);
    return (o === void 0 && ((o = new MH(e)), a.set(e, o)), o);
  }
}
class MH {
  constructor(e) {
    ((this.id = SH++), (this.code = e), (this.usedTimes = 0));
  }
}
function CH(t, e, a, o, s, n, r) {
  const i = new ZA(),
    l = new wH(),
    d = new Set(),
    c = [],
    u = s.logarithmicDepthBuffer,
    m = s.vertexTextures;
  let h = s.precision;
  const p = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite",
  };
  function f(A) {
    return (d.add(A), A === 0 ? "uv" : `uv${A}`);
  }
  function v(A, S, k, q, R) {
    const I = q.fog,
      H = R.geometry,
      j = A.isMeshStandardMaterial ? q.environment : null,
      G = (A.isMeshStandardMaterial ? a : e).get(A.envMap || j),
      N = G && G.mapping === Sf ? G.image.height : null,
      W = p[A.type];
    A.precision !== null &&
      ((h = s.getMaxPrecision(A.precision)),
      h !== A.precision &&
        console.warn(
          "THREE.WebGLProgram.getParameters:",
          A.precision,
          "not supported, using",
          h,
          "instead.",
        ));
    const ne = H.morphAttributes.position || H.morphAttributes.normal || H.morphAttributes.color,
      pe = ne !== void 0 ? ne.length : 0;
    let Pe = 0;
    (H.morphAttributes.position !== void 0 && (Pe = 1),
      H.morphAttributes.normal !== void 0 && (Pe = 2),
      H.morphAttributes.color !== void 0 && (Pe = 3));
    let Ue, Z, ge, ke;
    if (W) {
      const xt = or[W];
      ((Ue = xt.vertexShader), (Z = xt.fragmentShader));
    } else
      ((Ue = A.vertexShader),
        (Z = A.fragmentShader),
        l.update(A),
        (ge = l.getVertexShaderID(A)),
        (ke = l.getFragmentShaderID(A)));
    const we = t.getRenderTarget(),
      da = t.state.buffers.depth.getReversed(),
      xa = R.isInstancedMesh === !0,
      pa = R.isBatchedMesh === !0,
      $a = !!A.map,
      me = !!A.matcap,
      ye = !!G,
      B = !!A.aoMap,
      Ke = !!A.lightMap,
      _e = !!A.bumpMap,
      Ve = !!A.normalMap,
      Ce = !!A.displacementMap,
      Sa = !!A.emissiveMap,
      Ne = !!A.metalnessMap,
      L = !!A.roughnessMap,
      T = A.anisotropy > 0,
      $ = A.clearcoat > 0,
      ce = A.dispersion > 0,
      be = A.iridescence > 0,
      ue = A.sheen > 0,
      ta = A.transmission > 0,
      qe = T && !!A.anisotropyMap,
      We = $ && !!A.clearcoatMap,
      Ja = $ && !!A.clearcoatNormalMap,
      Se = $ && !!A.clearcoatRoughnessMap,
      Xe = be && !!A.iridescenceMap,
      wa = be && !!A.iridescenceThicknessMap,
      Pa = ue && !!A.sheenColorMap,
      Je = ue && !!A.sheenRoughnessMap,
      ot = !!A.specularMap,
      ja = !!A.specularColorMap,
      Tt = !!A.specularIntensityMap,
      O = ta && !!A.transmissionMap,
      De = ta && !!A.thicknessMap,
      re = !!A.gradientMap,
      ve = !!A.alphaMap,
      Ge = A.alphaTest > 0,
      je = !!A.alphaHash,
      La = !!A.extensions;
    let $t = hi;
    A.toneMapped && (we === null || we.isXRRenderTarget === !0) && ($t = t.toneMapping);
    const as = {
      shaderID: W,
      shaderType: A.type,
      shaderName: A.name,
      vertexShader: Ue,
      fragmentShader: Z,
      defines: A.defines,
      customVertexShaderID: ge,
      customFragmentShaderID: ke,
      isRawShaderMaterial: A.isRawShaderMaterial === !0,
      glslVersion: A.glslVersion,
      precision: h,
      batching: pa,
      batchingColor: pa && R._colorsTexture !== null,
      instancing: xa,
      instancingColor: xa && R.instanceColor !== null,
      instancingMorph: xa && R.morphTexture !== null,
      supportsVertexTextures: m,
      outputColorSpace:
        we === null ? t.outputColorSpace : we.isXRRenderTarget === !0 ? we.texture.colorSpace : gl,
      alphaToCoverage: !!A.alphaToCoverage,
      map: $a,
      matcap: me,
      envMap: ye,
      envMapMode: ye && G.mapping,
      envMapCubeUVHeight: N,
      aoMap: B,
      lightMap: Ke,
      bumpMap: _e,
      normalMap: Ve,
      displacementMap: m && Ce,
      emissiveMap: Sa,
      normalMapObjectSpace: Ve && A.normalMapType === $D,
      normalMapTangentSpace: Ve && A.normalMapType === KD,
      metalnessMap: Ne,
      roughnessMap: L,
      anisotropy: T,
      anisotropyMap: qe,
      clearcoat: $,
      clearcoatMap: We,
      clearcoatNormalMap: Ja,
      clearcoatRoughnessMap: Se,
      dispersion: ce,
      iridescence: be,
      iridescenceMap: Xe,
      iridescenceThicknessMap: wa,
      sheen: ue,
      sheenColorMap: Pa,
      sheenRoughnessMap: Je,
      specularMap: ot,
      specularColorMap: ja,
      specularIntensityMap: Tt,
      transmission: ta,
      transmissionMap: O,
      thicknessMap: De,
      gradientMap: re,
      opaque: A.transparent === !1 && A.blending === Gn && A.alphaToCoverage === !1,
      alphaMap: ve,
      alphaTest: Ge,
      alphaHash: je,
      combine: A.combine,
      mapUv: $a && f(A.map.channel),
      aoMapUv: B && f(A.aoMap.channel),
      lightMapUv: Ke && f(A.lightMap.channel),
      bumpMapUv: _e && f(A.bumpMap.channel),
      normalMapUv: Ve && f(A.normalMap.channel),
      displacementMapUv: Ce && f(A.displacementMap.channel),
      emissiveMapUv: Sa && f(A.emissiveMap.channel),
      metalnessMapUv: Ne && f(A.metalnessMap.channel),
      roughnessMapUv: L && f(A.roughnessMap.channel),
      anisotropyMapUv: qe && f(A.anisotropyMap.channel),
      clearcoatMapUv: We && f(A.clearcoatMap.channel),
      clearcoatNormalMapUv: Ja && f(A.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: Se && f(A.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Xe && f(A.iridescenceMap.channel),
      iridescenceThicknessMapUv: wa && f(A.iridescenceThicknessMap.channel),
      sheenColorMapUv: Pa && f(A.sheenColorMap.channel),
      sheenRoughnessMapUv: Je && f(A.sheenRoughnessMap.channel),
      specularMapUv: ot && f(A.specularMap.channel),
      specularColorMapUv: ja && f(A.specularColorMap.channel),
      specularIntensityMapUv: Tt && f(A.specularIntensityMap.channel),
      transmissionMapUv: O && f(A.transmissionMap.channel),
      thicknessMapUv: De && f(A.thicknessMap.channel),
      alphaMapUv: ve && f(A.alphaMap.channel),
      vertexTangents: !!H.attributes.tangent && (Ve || T),
      vertexColors: A.vertexColors,
      vertexAlphas: A.vertexColors === !0 && !!H.attributes.color && H.attributes.color.itemSize === 4,
      pointsUvs: R.isPoints === !0 && !!H.attributes.uv && ($a || ve),
      fog: !!I,
      useFog: A.fog === !0,
      fogExp2: !!I && I.isFogExp2,
      flatShading: A.flatShading === !0,
      sizeAttenuation: A.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: da,
      skinning: R.isSkinnedMesh === !0,
      morphTargets: H.morphAttributes.position !== void 0,
      morphNormals: H.morphAttributes.normal !== void 0,
      morphColors: H.morphAttributes.color !== void 0,
      morphTargetsCount: pe,
      morphTextureStride: Pe,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: r.numPlanes,
      numClipIntersection: r.numIntersection,
      dithering: A.dithering,
      shadowMapEnabled: t.shadowMap.enabled && k.length > 0,
      shadowMapType: t.shadowMap.type,
      toneMapping: $t,
      decodeVideoTexture: $a && A.map.isVideoTexture === !0 && dt.getTransfer(A.map.colorSpace) === At,
      decodeVideoTextureEmissive:
        Sa && A.emissiveMap.isVideoTexture === !0 && dt.getTransfer(A.emissiveMap.colorSpace) === At,
      premultipliedAlpha: A.premultipliedAlpha,
      doubleSided: A.side === ua,
      flipSided: A.side === Fs,
      useDepthPacking: A.depthPacking >= 0,
      depthPacking: A.depthPacking || 0,
      index0AttributeName: A.index0AttributeName,
      extensionClipCullDistance:
        La && A.extensions.clipCullDistance === !0 && o.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: ((La && A.extensions.multiDraw === !0) || pa) && o.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: o.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: A.customProgramCacheKey(),
    };
    return (
      (as.vertexUv1s = d.has(1)),
      (as.vertexUv2s = d.has(2)),
      (as.vertexUv3s = d.has(3)),
      d.clear(),
      as
    );
  }
  function g(A) {
    const S = [];
    if (
      (A.shaderID ? S.push(A.shaderID) : (S.push(A.customVertexShaderID), S.push(A.customFragmentShaderID)),
      A.defines !== void 0)
    )
      for (const k in A.defines) (S.push(k), S.push(A.defines[k]));
    return (
      A.isRawShaderMaterial === !1 && (b(S, A), x(S, A), S.push(t.outputColorSpace)),
      S.push(A.customProgramCacheKey),
      S.join()
    );
  }
  function b(A, S) {
    (A.push(S.precision),
      A.push(S.outputColorSpace),
      A.push(S.envMapMode),
      A.push(S.envMapCubeUVHeight),
      A.push(S.mapUv),
      A.push(S.alphaMapUv),
      A.push(S.lightMapUv),
      A.push(S.aoMapUv),
      A.push(S.bumpMapUv),
      A.push(S.normalMapUv),
      A.push(S.displacementMapUv),
      A.push(S.emissiveMapUv),
      A.push(S.metalnessMapUv),
      A.push(S.roughnessMapUv),
      A.push(S.anisotropyMapUv),
      A.push(S.clearcoatMapUv),
      A.push(S.clearcoatNormalMapUv),
      A.push(S.clearcoatRoughnessMapUv),
      A.push(S.iridescenceMapUv),
      A.push(S.iridescenceThicknessMapUv),
      A.push(S.sheenColorMapUv),
      A.push(S.sheenRoughnessMapUv),
      A.push(S.specularMapUv),
      A.push(S.specularColorMapUv),
      A.push(S.specularIntensityMapUv),
      A.push(S.transmissionMapUv),
      A.push(S.thicknessMapUv),
      A.push(S.combine),
      A.push(S.fogExp2),
      A.push(S.sizeAttenuation),
      A.push(S.morphTargetsCount),
      A.push(S.morphAttributeCount),
      A.push(S.numDirLights),
      A.push(S.numPointLights),
      A.push(S.numSpotLights),
      A.push(S.numSpotLightMaps),
      A.push(S.numHemiLights),
      A.push(S.numRectAreaLights),
      A.push(S.numDirLightShadows),
      A.push(S.numPointLightShadows),
      A.push(S.numSpotLightShadows),
      A.push(S.numSpotLightShadowsWithMaps),
      A.push(S.numLightProbes),
      A.push(S.shadowMapType),
      A.push(S.toneMapping),
      A.push(S.numClippingPlanes),
      A.push(S.numClipIntersection),
      A.push(S.depthPacking));
  }
  function x(A, S) {
    (i.disableAll(),
      S.supportsVertexTextures && i.enable(0),
      S.instancing && i.enable(1),
      S.instancingColor && i.enable(2),
      S.instancingMorph && i.enable(3),
      S.matcap && i.enable(4),
      S.envMap && i.enable(5),
      S.normalMapObjectSpace && i.enable(6),
      S.normalMapTangentSpace && i.enable(7),
      S.clearcoat && i.enable(8),
      S.iridescence && i.enable(9),
      S.alphaTest && i.enable(10),
      S.vertexColors && i.enable(11),
      S.vertexAlphas && i.enable(12),
      S.vertexUv1s && i.enable(13),
      S.vertexUv2s && i.enable(14),
      S.vertexUv3s && i.enable(15),
      S.vertexTangents && i.enable(16),
      S.anisotropy && i.enable(17),
      S.alphaHash && i.enable(18),
      S.batching && i.enable(19),
      S.dispersion && i.enable(20),
      S.batchingColor && i.enable(21),
      A.push(i.mask),
      i.disableAll(),
      S.fog && i.enable(0),
      S.useFog && i.enable(1),
      S.flatShading && i.enable(2),
      S.logarithmicDepthBuffer && i.enable(3),
      S.reverseDepthBuffer && i.enable(4),
      S.skinning && i.enable(5),
      S.morphTargets && i.enable(6),
      S.morphNormals && i.enable(7),
      S.morphColors && i.enable(8),
      S.premultipliedAlpha && i.enable(9),
      S.shadowMapEnabled && i.enable(10),
      S.doubleSided && i.enable(11),
      S.flipSided && i.enable(12),
      S.useDepthPacking && i.enable(13),
      S.dithering && i.enable(14),
      S.transmission && i.enable(15),
      S.sheen && i.enable(16),
      S.opaque && i.enable(17),
      S.pointsUvs && i.enable(18),
      S.decodeVideoTexture && i.enable(19),
      S.decodeVideoTextureEmissive && i.enable(20),
      S.alphaToCoverage && i.enable(21),
      A.push(i.mask));
  }
  function y(A) {
    const S = p[A.type];
    let k;
    if (S) {
      const q = or[S];
      k = MF.clone(q.uniforms);
    } else k = A.uniforms;
    return k;
  }
  function M(A, S) {
    let k;
    for (let q = 0, R = c.length; q < R; q++) {
      const I = c[q];
      if (I.cacheKey === S) {
        ((k = I), ++k.usedTimes);
        break;
      }
    }
    return (k === void 0 && ((k = new xH(t, S, A, n)), c.push(k)), k);
  }
  function w(A) {
    if (--A.usedTimes === 0) {
      const S = c.indexOf(A);
      ((c[S] = c[c.length - 1]), c.pop(), A.destroy());
    }
  }
  function C(A) {
    l.remove(A);
  }
  function E() {
    l.dispose();
  }
  return {
    getParameters: v,
    getProgramCacheKey: g,
    getUniforms: y,
    acquireProgram: M,
    releaseProgram: w,
    releaseShaderCache: C,
    programs: c,
    dispose: E,
  };
}
function AH() {
  let t = new WeakMap();
  function e(r) {
    return t.has(r);
  }
  function a(r) {
    let i = t.get(r);
    return (i === void 0 && ((i = {}), t.set(r, i)), i);
  }
  function o(r) {
    t.delete(r);
  }
  function s(r, i, l) {
    t.get(r)[i] = l;
  }
  function n() {
    t = new WeakMap();
  }
  return { has: e, get: a, remove: o, update: s, dispose: n };
}
function EH(t, e) {
  return t.groupOrder !== e.groupOrder
    ? t.groupOrder - e.groupOrder
    : t.renderOrder !== e.renderOrder
      ? t.renderOrder - e.renderOrder
      : t.material.id !== e.material.id
        ? t.material.id - e.material.id
        : t.z !== e.z
          ? t.z - e.z
          : t.id - e.id;
}
function _S(t, e) {
  return t.groupOrder !== e.groupOrder
    ? t.groupOrder - e.groupOrder
    : t.renderOrder !== e.renderOrder
      ? t.renderOrder - e.renderOrder
      : t.z !== e.z
        ? e.z - t.z
        : t.id - e.id;
}
function xS() {
  const t = [];
  let e = 0;
  const a = [],
    o = [],
    s = [];
  function n() {
    ((e = 0), (a.length = 0), (o.length = 0), (s.length = 0));
  }
  function r(u, m, h, p, f, v) {
    let g = t[e];
    return (
      g === void 0
        ? ((g = {
            id: u.id,
            object: u,
            geometry: m,
            material: h,
            groupOrder: p,
            renderOrder: u.renderOrder,
            z: f,
            group: v,
          }),
          (t[e] = g))
        : ((g.id = u.id),
          (g.object = u),
          (g.geometry = m),
          (g.material = h),
          (g.groupOrder = p),
          (g.renderOrder = u.renderOrder),
          (g.z = f),
          (g.group = v)),
      e++,
      g
    );
  }
  function i(u, m, h, p, f, v) {
    const g = r(u, m, h, p, f, v);
    h.transmission > 0 ? o.push(g) : h.transparent === !0 ? s.push(g) : a.push(g);
  }
  function l(u, m, h, p, f, v) {
    const g = r(u, m, h, p, f, v);
    h.transmission > 0 ? o.unshift(g) : h.transparent === !0 ? s.unshift(g) : a.unshift(g);
  }
  function d(u, m) {
    (a.length > 1 && a.sort(u || EH), o.length > 1 && o.sort(m || _S), s.length > 1 && s.sort(m || _S));
  }
  function c() {
    for (let u = e, m = t.length; u < m; u++) {
      const h = t[u];
      if (h.id === null) break;
      ((h.id = null), (h.object = null), (h.geometry = null), (h.material = null), (h.group = null));
    }
  }
  return { opaque: a, transmissive: o, transparent: s, init: n, push: i, unshift: l, finish: c, sort: d };
}
function PH() {
  let t = new WeakMap();
  function e(o, s) {
    const n = t.get(o);
    let r;
    return (
      n === void 0
        ? ((r = new xS()), t.set(o, [r]))
        : s >= n.length
          ? ((r = new xS()), n.push(r))
          : (r = n[s]),
      r
    );
  }
  function a() {
    t = new WeakMap();
  }
  return { get: e, dispose: a };
}
function kH() {
  const t = {};
  return {
    get: function (e) {
      if (t[e.id] !== void 0) return t[e.id];
      let a;
      switch (e.type) {
        case "DirectionalLight":
          a = { direction: new Vector3(), color: new Color() };
          break;
        case "SpotLight":
          a = {
            position: new Vector3(),
            direction: new Vector3(),
            color: new Color(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          a = { position: new Vector3(), color: new Color(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          a = { direction: new Vector3(), skyColor: new Color(), groundColor: new Color() };
          break;
        case "RectAreaLight":
          a = {
            color: new Color(),
            position: new Vector3(),
            halfWidth: new Vector3(),
            halfHeight: new Vector3(),
          };
          break;
      }
      return ((t[e.id] = a), a);
    },
  };
}
function TH() {
  const t = {};
  return {
    get: function (e) {
      if (t[e.id] !== void 0) return t[e.id];
      let a;
      switch (e.type) {
        case "DirectionalLight":
          a = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Vector2(),
          };
          break;
        case "SpotLight":
          a = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Vector2(),
          };
          break;
        case "PointLight":
          a = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Vector2(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((t[e.id] = a), a);
    },
  };
}
let zH = 0;
function RH(t, e) {
  return (e.castShadow ? 2 : 0) - (t.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (t.map ? 1 : 0);
}
function qH(t) {
  const e = new kH(),
    a = TH(),
    o = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let d = 0; d < 9; d++) o.probe.push(new Vector3());
  const s = new Vector3(),
    n = new Matrix4(),
    r = new Matrix4();
  function i(d) {
    let c = 0,
      u = 0,
      m = 0;
    for (let A = 0; A < 9; A++) o.probe[A].set(0, 0, 0);
    let h = 0,
      p = 0,
      f = 0,
      v = 0,
      g = 0,
      b = 0,
      x = 0,
      y = 0,
      M = 0,
      w = 0,
      C = 0;
    d.sort(RH);
    for (let A = 0, S = d.length; A < S; A++) {
      const k = d[A],
        q = k.color,
        R = k.intensity,
        I = k.distance,
        H = k.shadow && k.shadow.map ? k.shadow.map.texture : null;
      if (k.isAmbientLight) ((c += q.r * R), (u += q.g * R), (m += q.b * R));
      else if (k.isLightProbe) {
        for (let j = 0; j < 9; j++) o.probe[j].addScaledVector(k.sh.coefficients[j], R);
        C++;
      } else if (k.isDirectionalLight) {
        const j = e.get(k);
        if ((j.color.copy(k.color).multiplyScalar(k.intensity), k.castShadow)) {
          const G = k.shadow,
            N = a.get(k);
          ((N.shadowIntensity = G.intensity),
            (N.shadowBias = G.bias),
            (N.shadowNormalBias = G.normalBias),
            (N.shadowRadius = G.radius),
            (N.shadowMapSize = G.mapSize),
            (o.directionalShadow[h] = N),
            (o.directionalShadowMap[h] = H),
            (o.directionalShadowMatrix[h] = k.shadow.matrix),
            b++);
        }
        ((o.directional[h] = j), h++);
      } else if (k.isSpotLight) {
        const j = e.get(k);
        (j.position.setFromMatrixPosition(k.matrixWorld),
          j.color.copy(q).multiplyScalar(R),
          (j.distance = I),
          (j.coneCos = Math.cos(k.angle)),
          (j.penumbraCos = Math.cos(k.angle * (1 - k.penumbra))),
          (j.decay = k.decay),
          (o.spot[f] = j));
        const G = k.shadow;
        if (
          (k.map && ((o.spotLightMap[M] = k.map), M++, G.updateMatrices(k), k.castShadow && w++),
          (o.spotLightMatrix[f] = G.matrix),
          k.castShadow)
        ) {
          const N = a.get(k);
          ((N.shadowIntensity = G.intensity),
            (N.shadowBias = G.bias),
            (N.shadowNormalBias = G.normalBias),
            (N.shadowRadius = G.radius),
            (N.shadowMapSize = G.mapSize),
            (o.spotShadow[f] = N),
            (o.spotShadowMap[f] = H),
            y++);
        }
        f++;
      } else if (k.isRectAreaLight) {
        const j = e.get(k);
        (j.color.copy(q).multiplyScalar(R),
          j.halfWidth.set(k.width * 0.5, 0, 0),
          j.halfHeight.set(0, k.height * 0.5, 0),
          (o.rectArea[v] = j),
          v++);
      } else if (k.isPointLight) {
        const j = e.get(k);
        if (
          (j.color.copy(k.color).multiplyScalar(k.intensity),
          (j.distance = k.distance),
          (j.decay = k.decay),
          k.castShadow)
        ) {
          const G = k.shadow,
            N = a.get(k);
          ((N.shadowIntensity = G.intensity),
            (N.shadowBias = G.bias),
            (N.shadowNormalBias = G.normalBias),
            (N.shadowRadius = G.radius),
            (N.shadowMapSize = G.mapSize),
            (N.shadowCameraNear = G.camera.near),
            (N.shadowCameraFar = G.camera.far),
            (o.pointShadow[p] = N),
            (o.pointShadowMap[p] = H),
            (o.pointShadowMatrix[p] = k.shadow.matrix),
            x++);
        }
        ((o.point[p] = j), p++);
      } else if (k.isHemisphereLight) {
        const j = e.get(k);
        (j.skyColor.copy(k.color).multiplyScalar(R),
          j.groundColor.copy(k.groundColor).multiplyScalar(R),
          (o.hemi[g] = j),
          g++);
      }
    }
    (v > 0 &&
      (t.has("OES_texture_float_linear") === !0
        ? ((o.rectAreaLTC1 = Re.LTC_FLOAT_1), (o.rectAreaLTC2 = Re.LTC_FLOAT_2))
        : ((o.rectAreaLTC1 = Re.LTC_HALF_1), (o.rectAreaLTC2 = Re.LTC_HALF_2))),
      (o.ambient[0] = c),
      (o.ambient[1] = u),
      (o.ambient[2] = m));
    const E = o.hash;
    (E.directionalLength !== h ||
      E.pointLength !== p ||
      E.spotLength !== f ||
      E.rectAreaLength !== v ||
      E.hemiLength !== g ||
      E.numDirectionalShadows !== b ||
      E.numPointShadows !== x ||
      E.numSpotShadows !== y ||
      E.numSpotMaps !== M ||
      E.numLightProbes !== C) &&
      ((o.directional.length = h),
      (o.spot.length = f),
      (o.rectArea.length = v),
      (o.point.length = p),
      (o.hemi.length = g),
      (o.directionalShadow.length = b),
      (o.directionalShadowMap.length = b),
      (o.pointShadow.length = x),
      (o.pointShadowMap.length = x),
      (o.spotShadow.length = y),
      (o.spotShadowMap.length = y),
      (o.directionalShadowMatrix.length = b),
      (o.pointShadowMatrix.length = x),
      (o.spotLightMatrix.length = y + M - w),
      (o.spotLightMap.length = M),
      (o.numSpotLightShadowsWithMaps = w),
      (o.numLightProbes = C),
      (E.directionalLength = h),
      (E.pointLength = p),
      (E.spotLength = f),
      (E.rectAreaLength = v),
      (E.hemiLength = g),
      (E.numDirectionalShadows = b),
      (E.numPointShadows = x),
      (E.numSpotShadows = y),
      (E.numSpotMaps = M),
      (E.numLightProbes = C),
      (o.version = zH++));
  }
  function l(d, c) {
    let u = 0,
      m = 0,
      h = 0,
      p = 0,
      f = 0;
    const v = c.matrixWorldInverse;
    for (let g = 0, b = d.length; g < b; g++) {
      const x = d[g];
      if (x.isDirectionalLight) {
        const y = o.directional[u];
        (y.direction.setFromMatrixPosition(x.matrixWorld),
          s.setFromMatrixPosition(x.target.matrixWorld),
          y.direction.sub(s),
          y.direction.transformDirection(v),
          u++);
      } else if (x.isSpotLight) {
        const y = o.spot[h];
        (y.position.setFromMatrixPosition(x.matrixWorld),
          y.position.applyMatrix4(v),
          y.direction.setFromMatrixPosition(x.matrixWorld),
          s.setFromMatrixPosition(x.target.matrixWorld),
          y.direction.sub(s),
          y.direction.transformDirection(v),
          h++);
      } else if (x.isRectAreaLight) {
        const y = o.rectArea[p];
        (y.position.setFromMatrixPosition(x.matrixWorld),
          y.position.applyMatrix4(v),
          r.identity(),
          n.copy(x.matrixWorld),
          n.premultiply(v),
          r.extractRotation(n),
          y.halfWidth.set(x.width * 0.5, 0, 0),
          y.halfHeight.set(0, x.height * 0.5, 0),
          y.halfWidth.applyMatrix4(r),
          y.halfHeight.applyMatrix4(r),
          p++);
      } else if (x.isPointLight) {
        const y = o.point[m];
        (y.position.setFromMatrixPosition(x.matrixWorld), y.position.applyMatrix4(v), m++);
      } else if (x.isHemisphereLight) {
        const y = o.hemi[f];
        (y.direction.setFromMatrixPosition(x.matrixWorld), y.direction.transformDirection(v), f++);
      }
    }
  }
  return { setup: i, setupView: l, state: o };
}
function SS(t) {
  const e = new qH(t),
    a = [],
    o = [];
  function s(c) {
    ((d.camera = c), (a.length = 0), (o.length = 0));
  }
  function n(c) {
    a.push(c);
  }
  function r(c) {
    o.push(c);
  }
  function i() {
    e.setup(a);
  }
  function l(c) {
    e.setupView(a, c);
  }
  const d = { lightsArray: a, shadowsArray: o, camera: null, lights: e, transmissionRenderTarget: {} };
  return { init: s, state: d, setupLights: i, setupLightsView: l, pushLight: n, pushShadow: r };
}
function LH(t) {
  let e = new WeakMap();
  function a(s, n = 0) {
    const r = e.get(s);
    let i;
    return (
      r === void 0
        ? ((i = new SS(t)), e.set(s, [i]))
        : n >= r.length
          ? ((i = new SS(t)), r.push(i))
          : (i = r[n]),
      i
    );
  }
  function o() {
    e = new WeakMap();
  }
  return { get: a, dispose: o };
}
const DH = `void main() {
	gl_Position = vec4( position, 1.0 );
}`;
const FH = `uniform sampler2D shadow_pass;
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
}`;
function BH(t, e, a) {
  let o = new iE();
  const s = new Vector2(),
    n = new Vector2(),
    r = new Vector4(),
    i = new MeshDepthMaterial({ depthPacking: WD }),
    l = new MeshDistanceMaterial(),
    d = {},
    c = a.maxTextureSize,
    u = { [fi]: Fs, [Fs]: fi, [ua]: ua },
    m = new ShaderMaterial({
      defines: { VSM_SAMPLES: 8 },
      uniforms: { shadow_pass: { value: null }, resolution: { value: new Vector2() }, radius: { value: 4 } },
      vertexShader: DH,
      fragmentShader: FH,
    }),
    h = m.clone();
  h.defines.HORIZONTAL_PASS = 1;
  const p = new BufferGeometry();
  p.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const f = new Mesh(p, m),
    v = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = FA));
  let g = this.type;
  this.render = function (w, C, E) {
    if (v.enabled === !1 || (v.autoUpdate === !1 && v.needsUpdate === !1) || w.length === 0) return;
    const A = t.getRenderTarget(),
      S = t.getActiveCubeFace(),
      k = t.getActiveMipmapLevel(),
      q = t.state;
    (q.setBlending(mi),
      q.buffers.color.setClear(1, 1, 1, 1),
      q.buffers.depth.setTest(!0),
      q.setScissorTest(!1));
    const R = g !== yr && this.type === yr,
      I = g === yr && this.type !== yr;
    for (let H = 0, j = w.length; H < j; H++) {
      const G = w[H],
        N = G.shadow;
      if (N === void 0) {
        console.warn("THREE.WebGLShadowMap:", G, "has no shadow.");
        continue;
      }
      if (N.autoUpdate === !1 && N.needsUpdate === !1) continue;
      s.copy(N.mapSize);
      const W = N.getFrameExtents();
      if (
        (s.multiply(W),
        n.copy(N.mapSize),
        (s.x > c || s.y > c) &&
          (s.x > c && ((n.x = Math.floor(c / W.x)), (s.x = n.x * W.x), (N.mapSize.x = n.x)),
          s.y > c && ((n.y = Math.floor(c / W.y)), (s.y = n.y * W.y), (N.mapSize.y = n.y))),
        N.map === null || R === !0 || I === !0)
      ) {
        const pe = this.type !== yr ? { minFilter: hs, magFilter: hs } : {};
        (N.map !== null && N.map.dispose(),
          (N.map = new WebGLRenderTarget(s.x, s.y, pe)),
          (N.map.texture.name = G.name + ".shadowMap"),
          N.camera.updateProjectionMatrix());
      }
      (t.setRenderTarget(N.map), t.clear());
      const ne = N.getViewportCount();
      for (let pe = 0; pe < ne; pe++) {
        const Pe = N.getViewport(pe);
        (r.set(n.x * Pe.x, n.y * Pe.y, n.x * Pe.z, n.y * Pe.w),
          q.viewport(r),
          N.updateMatrices(G, pe),
          (o = N.getFrustum()),
          y(C, E, N.camera, G, this.type));
      }
      (N.isPointLightShadow !== !0 && this.type === yr && b(N, E), (N.needsUpdate = !1));
    }
    ((g = this.type), (v.needsUpdate = !1), t.setRenderTarget(A, S, k));
  };
  function b(w, C) {
    const E = e.update(f);
    (m.defines.VSM_SAMPLES !== w.blurSamples &&
      ((m.defines.VSM_SAMPLES = w.blurSamples),
      (h.defines.VSM_SAMPLES = w.blurSamples),
      (m.needsUpdate = !0),
      (h.needsUpdate = !0)),
      w.mapPass === null && (w.mapPass = new WebGLRenderTarget(s.x, s.y)),
      (m.uniforms.shadow_pass.value = w.map.texture),
      (m.uniforms.resolution.value = w.mapSize),
      (m.uniforms.radius.value = w.radius),
      t.setRenderTarget(w.mapPass),
      t.clear(),
      t.renderBufferDirect(C, null, E, m, f, null),
      (h.uniforms.shadow_pass.value = w.mapPass.texture),
      (h.uniforms.resolution.value = w.mapSize),
      (h.uniforms.radius.value = w.radius),
      t.setRenderTarget(w.map),
      t.clear(),
      t.renderBufferDirect(C, null, E, h, f, null));
  }
  function x(w, C, E, A) {
    let S = null;
    const k = E.isPointLight === !0 ? w.customDistanceMaterial : w.customDepthMaterial;
    if (k !== void 0) S = k;
    else if (
      ((S = E.isPointLight === !0 ? l : i),
      (t.localClippingEnabled &&
        C.clipShadows === !0 &&
        Array.isArray(C.clippingPlanes) &&
        C.clippingPlanes.length !== 0) ||
        (C.displacementMap && C.displacementScale !== 0) ||
        (C.alphaMap && C.alphaTest > 0) ||
        (C.map && C.alphaTest > 0))
    ) {
      const q = S.uuid,
        R = C.uuid;
      let I = d[q];
      I === void 0 && ((I = {}), (d[q] = I));
      let H = I[R];
      (H === void 0 && ((H = S.clone()), (I[R] = H), C.addEventListener("dispose", M)), (S = H));
    }
    if (
      ((S.visible = C.visible),
      (S.wireframe = C.wireframe),
      A === yr
        ? (S.side = C.shadowSide !== null ? C.shadowSide : C.side)
        : (S.side = C.shadowSide !== null ? C.shadowSide : u[C.side]),
      (S.alphaMap = C.alphaMap),
      (S.alphaTest = C.alphaTest),
      (S.map = C.map),
      (S.clipShadows = C.clipShadows),
      (S.clippingPlanes = C.clippingPlanes),
      (S.clipIntersection = C.clipIntersection),
      (S.displacementMap = C.displacementMap),
      (S.displacementScale = C.displacementScale),
      (S.displacementBias = C.displacementBias),
      (S.wireframeLinewidth = C.wireframeLinewidth),
      (S.linewidth = C.linewidth),
      E.isPointLight === !0 && S.isMeshDistanceMaterial === !0)
    ) {
      const q = t.properties.get(S);
      q.light = E;
    }
    return S;
  }
  function y(w, C, E, A, S) {
    if (w.visible === !1) return;
    if (
      w.layers.test(C.layers) &&
      (w.isMesh || w.isLine || w.isPoints) &&
      (w.castShadow || (w.receiveShadow && S === yr)) &&
      (!w.frustumCulled || o.intersectsObject(w))
    ) {
      w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse, w.matrixWorld);
      const R = e.update(w),
        I = w.material;
      if (Array.isArray(I)) {
        const H = R.groups;
        for (let j = 0, G = H.length; j < G; j++) {
          const N = H[j],
            W = I[N.materialIndex];
          if (W && W.visible) {
            const ne = x(w, W, A, S);
            (w.onBeforeShadow(t, w, C, E, R, ne, N),
              t.renderBufferDirect(E, null, R, ne, w, N),
              w.onAfterShadow(t, w, C, E, R, ne, N));
          }
        }
      } else if (I.visible) {
        const H = x(w, I, A, S);
        (w.onBeforeShadow(t, w, C, E, R, H, null),
          t.renderBufferDirect(E, null, R, H, w, null),
          w.onAfterShadow(t, w, C, E, R, H, null));
      }
    }
    const q = w.children;
    for (let R = 0, I = q.length; R < I; R++) y(q[R], C, E, A, S);
  }
  function M(w) {
    w.target.removeEventListener("dispose", M);
    for (const E in d) {
      const A = d[E],
        S = w.target.uuid;
      S in A && (A[S].dispose(), delete A[S]);
    }
  }
}
const jH = { [$v]: Yv, [Xv]: Zv, [Jv]: eb, [Id]: Qv, [Yv]: $v, [Zv]: Xv, [eb]: Jv, [Qv]: Id };
function IH(t, e) {
  function a() {
    let O = !1;
    const De = new Vector4();
    let re = null;
    const ve = new Vector4(0, 0, 0, 0);
    return {
      setMask: function (Ge) {
        re !== Ge && !O && (t.colorMask(Ge, Ge, Ge, Ge), (re = Ge));
      },
      setLocked: function (Ge) {
        O = Ge;
      },
      setClear: function (Ge, je, La, $t, as) {
        (as === !0 && ((Ge *= $t), (je *= $t), (La *= $t)),
          De.set(Ge, je, La, $t),
          ve.equals(De) === !1 && (t.clearColor(Ge, je, La, $t), ve.copy(De)));
      },
      reset: function () {
        ((O = !1), (re = null), ve.set(-1, 0, 0, 0));
      },
    };
  }
  function o() {
    let O = !1,
      De = !1,
      re = null,
      ve = null,
      Ge = null;
    return {
      setReversed: function (je) {
        if (De !== je) {
          const La = e.get("EXT_clip_control");
          De
            ? La.clipControlEXT(La.LOWER_LEFT_EXT, La.ZERO_TO_ONE_EXT)
            : La.clipControlEXT(La.LOWER_LEFT_EXT, La.NEGATIVE_ONE_TO_ONE_EXT);
          const $t = Ge;
          ((Ge = null), this.setClear($t));
        }
        De = je;
      },
      getReversed: function () {
        return De;
      },
      setTest: function (je) {
        je ? we(t.DEPTH_TEST) : da(t.DEPTH_TEST);
      },
      setMask: function (je) {
        re !== je && !O && (t.depthMask(je), (re = je));
      },
      setFunc: function (je) {
        if ((De && (je = jH[je]), ve !== je)) {
          switch (je) {
            case $v:
              t.depthFunc(t.NEVER);
              break;
            case Yv:
              t.depthFunc(t.ALWAYS);
              break;
            case Xv:
              t.depthFunc(t.LESS);
              break;
            case Id:
              t.depthFunc(t.LEQUAL);
              break;
            case Jv:
              t.depthFunc(t.EQUAL);
              break;
            case Qv:
              t.depthFunc(t.GEQUAL);
              break;
            case Zv:
              t.depthFunc(t.GREATER);
              break;
            case eb:
              t.depthFunc(t.NOTEQUAL);
              break;
            default:
              t.depthFunc(t.LEQUAL);
          }
          ve = je;
        }
      },
      setLocked: function (je) {
        O = je;
      },
      setClear: function (je) {
        Ge !== je && (De && (je = 1 - je), t.clearDepth(je), (Ge = je));
      },
      reset: function () {
        ((O = !1), (re = null), (ve = null), (Ge = null), (De = !1));
      },
    };
  }
  function s() {
    let O = !1,
      De = null,
      re = null,
      ve = null,
      Ge = null,
      je = null,
      La = null,
      $t = null,
      as = null;
    return {
      setTest: function (xt) {
        O || (xt ? we(t.STENCIL_TEST) : da(t.STENCIL_TEST));
      },
      setMask: function (xt) {
        De !== xt && !O && (t.stencilMask(xt), (De = xt));
      },
      setFunc: function (xt, An, ur) {
        (re !== xt || ve !== An || Ge !== ur) && (t.stencilFunc(xt, An, ur), (re = xt), (ve = An), (Ge = ur));
      },
      setOp: function (xt, An, ur) {
        (je !== xt || La !== An || $t !== ur) && (t.stencilOp(xt, An, ur), (je = xt), (La = An), ($t = ur));
      },
      setLocked: function (xt) {
        O = xt;
      },
      setClear: function (xt) {
        as !== xt && (t.clearStencil(xt), (as = xt));
      },
      reset: function () {
        ((O = !1),
          (De = null),
          (re = null),
          (ve = null),
          (Ge = null),
          (je = null),
          (La = null),
          ($t = null),
          (as = null));
      },
    };
  }
  const n = new a(),
    r = new o(),
    i = new s(),
    l = new WeakMap(),
    d = new WeakMap();
  let c = {},
    u = {},
    m = new WeakMap(),
    h = [],
    p = null,
    f = !1,
    v = null,
    g = null,
    b = null,
    x = null,
    y = null,
    M = null,
    w = null,
    C = new Color(0, 0, 0),
    E = 0,
    A = !1,
    S = null,
    k = null,
    q = null,
    R = null,
    I = null;
  const H = t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let j = !1,
    G = 0;
  const N = t.getParameter(t.VERSION);
  N.indexOf("WebGL") !== -1
    ? ((G = parseFloat(/^WebGL (\d)/.exec(N)[1])), (j = G >= 1))
    : N.indexOf("OpenGL ES") !== -1 && ((G = parseFloat(/^OpenGL ES (\d)/.exec(N)[1])), (j = G >= 2));
  let W = null,
    ne = {};
  const pe = t.getParameter(t.SCISSOR_BOX),
    Pe = t.getParameter(t.VIEWPORT),
    Ue = new Vector4().fromArray(pe),
    Z = new Vector4().fromArray(Pe);
  function ge(O, De, re, ve) {
    const Ge = new Uint8Array(4),
      je = t.createTexture();
    (t.bindTexture(O, je),
      t.texParameteri(O, t.TEXTURE_MIN_FILTER, t.NEAREST),
      t.texParameteri(O, t.TEXTURE_MAG_FILTER, t.NEAREST));
    for (let La = 0; La < re; La++)
      O === t.TEXTURE_3D || O === t.TEXTURE_2D_ARRAY
        ? t.texImage3D(De, 0, t.RGBA, 1, 1, ve, 0, t.RGBA, t.UNSIGNED_BYTE, Ge)
        : t.texImage2D(De + La, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, Ge);
    return je;
  }
  const ke = {};
  ((ke[t.TEXTURE_2D] = ge(t.TEXTURE_2D, t.TEXTURE_2D, 1)),
    (ke[t.TEXTURE_CUBE_MAP] = ge(t.TEXTURE_CUBE_MAP, t.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (ke[t.TEXTURE_2D_ARRAY] = ge(t.TEXTURE_2D_ARRAY, t.TEXTURE_2D_ARRAY, 1, 1)),
    (ke[t.TEXTURE_3D] = ge(t.TEXTURE_3D, t.TEXTURE_3D, 1, 1)),
    n.setClear(0, 0, 0, 1),
    r.setClear(1),
    i.setClear(0),
    we(t.DEPTH_TEST),
    r.setFunc(Id),
    _e(!1),
    Ve(_x),
    we(t.CULL_FACE),
    B(mi));
  function we(O) {
    c[O] !== !0 && (t.enable(O), (c[O] = !0));
  }
  function da(O) {
    c[O] !== !1 && (t.disable(O), (c[O] = !1));
  }
  function xa(O, De) {
    return u[O] !== De
      ? (t.bindFramebuffer(O, De),
        (u[O] = De),
        O === t.DRAW_FRAMEBUFFER && (u[t.FRAMEBUFFER] = De),
        O === t.FRAMEBUFFER && (u[t.DRAW_FRAMEBUFFER] = De),
        !0)
      : !1;
  }
  function pa(O, De) {
    let re = h,
      ve = !1;
    if (O) {
      ((re = m.get(De)), re === void 0 && ((re = []), m.set(De, re)));
      const Ge = O.textures;
      if (re.length !== Ge.length || re[0] !== t.COLOR_ATTACHMENT0) {
        for (let je = 0, La = Ge.length; je < La; je++) re[je] = t.COLOR_ATTACHMENT0 + je;
        ((re.length = Ge.length), (ve = !0));
      }
    } else re[0] !== t.BACK && ((re[0] = t.BACK), (ve = !0));
    ve && t.drawBuffers(re);
  }
  function $a(O) {
    return p !== O ? (t.useProgram(O), (p = O), !0) : !1;
  }
  const me = { [el]: t.FUNC_ADD, [yD]: t.FUNC_SUBTRACT, [_D]: t.FUNC_REVERSE_SUBTRACT };
  ((me[xD] = t.MIN), (me[SD] = t.MAX));
  const ye = {
    [wD]: t.ZERO,
    [Hy]: t.ONE,
    [MD]: t.SRC_COLOR,
    [Kv]: t.SRC_ALPHA,
    [TD]: t.SRC_ALPHA_SATURATE,
    [PD]: t.DST_COLOR,
    [AD]: t.DST_ALPHA,
    [CD]: t.ONE_MINUS_SRC_COLOR,
    [Vp]: t.ONE_MINUS_SRC_ALPHA,
    [kD]: t.ONE_MINUS_DST_COLOR,
    [ED]: t.ONE_MINUS_DST_ALPHA,
    [zD]: t.CONSTANT_COLOR,
    [RD]: t.ONE_MINUS_CONSTANT_COLOR,
    [qD]: t.CONSTANT_ALPHA,
    [LD]: t.ONE_MINUS_CONSTANT_ALPHA,
  };
  function B(O, De, re, ve, Ge, je, La, $t, as, xt) {
    if (O === mi) {
      f === !0 && (da(t.BLEND), (f = !1));
      return;
    }
    if ((f === !1 && (we(t.BLEND), (f = !0)), O !== Iy)) {
      if (O !== v || xt !== A) {
        if (((g !== el || y !== el) && (t.blendEquation(t.FUNC_ADD), (g = el), (y = el)), xt))
          switch (O) {
            case Gn:
              t.blendFuncSeparate(t.ONE, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA);
              break;
            case qa:
              t.blendFunc(t.ONE, t.ONE);
              break;
            case xx:
              t.blendFuncSeparate(t.ZERO, t.ONE_MINUS_SRC_COLOR, t.ZERO, t.ONE);
              break;
            case Sx:
              t.blendFuncSeparate(t.ZERO, t.SRC_COLOR, t.ZERO, t.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", O);
              break;
          }
        else
          switch (O) {
            case Gn:
              t.blendFuncSeparate(t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA);
              break;
            case qa:
              t.blendFunc(t.SRC_ALPHA, t.ONE);
              break;
            case xx:
              t.blendFuncSeparate(t.ZERO, t.ONE_MINUS_SRC_COLOR, t.ZERO, t.ONE);
              break;
            case Sx:
              t.blendFunc(t.ZERO, t.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", O);
              break;
          }
        ((b = null), (x = null), (M = null), (w = null), C.set(0, 0, 0), (E = 0), (v = O), (A = xt));
      }
      return;
    }
    ((Ge = Ge || De),
      (je = je || re),
      (La = La || ve),
      (De !== g || Ge !== y) && (t.blendEquationSeparate(me[De], me[Ge]), (g = De), (y = Ge)),
      (re !== b || ve !== x || je !== M || La !== w) &&
        (t.blendFuncSeparate(ye[re], ye[ve], ye[je], ye[La]), (b = re), (x = ve), (M = je), (w = La)),
      ($t.equals(C) === !1 || as !== E) && (t.blendColor($t.r, $t.g, $t.b, as), C.copy($t), (E = as)),
      (v = O),
      (A = !1));
  }
  function Ke(O, De) {
    O.side === ua ? da(t.CULL_FACE) : we(t.CULL_FACE);
    let re = O.side === Fs;
    (De && (re = !re),
      _e(re),
      O.blending === Gn && O.transparent === !1
        ? B(mi)
        : B(
            O.blending,
            O.blendEquation,
            O.blendSrc,
            O.blendDst,
            O.blendEquationAlpha,
            O.blendSrcAlpha,
            O.blendDstAlpha,
            O.blendColor,
            O.blendAlpha,
            O.premultipliedAlpha,
          ),
      r.setFunc(O.depthFunc),
      r.setTest(O.depthTest),
      r.setMask(O.depthWrite),
      n.setMask(O.colorWrite));
    const ve = O.stencilWrite;
    (i.setTest(ve),
      ve &&
        (i.setMask(O.stencilWriteMask),
        i.setFunc(O.stencilFunc, O.stencilRef, O.stencilFuncMask),
        i.setOp(O.stencilFail, O.stencilZFail, O.stencilZPass)),
      Sa(O.polygonOffset, O.polygonOffsetFactor, O.polygonOffsetUnits),
      O.alphaToCoverage === !0 ? we(t.SAMPLE_ALPHA_TO_COVERAGE) : da(t.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function _e(O) {
    S !== O && (O ? t.frontFace(t.CW) : t.frontFace(t.CCW), (S = O));
  }
  function Ve(O) {
    (O !== gD
      ? (we(t.CULL_FACE),
        O !== k &&
          (O === _x ? t.cullFace(t.BACK) : O === vD ? t.cullFace(t.FRONT) : t.cullFace(t.FRONT_AND_BACK)))
      : da(t.CULL_FACE),
      (k = O));
  }
  function Ce(O) {
    O !== q && (j && t.lineWidth(O), (q = O));
  }
  function Sa(O, De, re) {
    O
      ? (we(t.POLYGON_OFFSET_FILL), (R !== De || I !== re) && (t.polygonOffset(De, re), (R = De), (I = re)))
      : da(t.POLYGON_OFFSET_FILL);
  }
  function Ne(O) {
    O ? we(t.SCISSOR_TEST) : da(t.SCISSOR_TEST);
  }
  function L(O) {
    (O === void 0 && (O = t.TEXTURE0 + H - 1), W !== O && (t.activeTexture(O), (W = O)));
  }
  function T(O, De, re) {
    re === void 0 && (W === null ? (re = t.TEXTURE0 + H - 1) : (re = W));
    let ve = ne[re];
    (ve === void 0 && ((ve = { type: void 0, texture: void 0 }), (ne[re] = ve)),
      (ve.type !== O || ve.texture !== De) &&
        (W !== re && (t.activeTexture(re), (W = re)),
        t.bindTexture(O, De || ke[O]),
        (ve.type = O),
        (ve.texture = De)));
  }
  function $() {
    const O = ne[W];
    O !== void 0 &&
      O.type !== void 0 &&
      (t.bindTexture(O.type, null), (O.type = void 0), (O.texture = void 0));
  }
  function ce() {
    try {
      t.compressedTexImage2D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function be() {
    try {
      t.compressedTexImage3D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function ue() {
    try {
      t.texSubImage2D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function ta() {
    try {
      t.texSubImage3D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function qe() {
    try {
      t.compressedTexSubImage2D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function We() {
    try {
      t.compressedTexSubImage3D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Ja() {
    try {
      t.texStorage2D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Se() {
    try {
      t.texStorage3D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Xe() {
    try {
      t.texImage2D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function wa() {
    try {
      t.texImage3D.apply(t, arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Pa(O) {
    Ue.equals(O) === !1 && (t.scissor(O.x, O.y, O.z, O.w), Ue.copy(O));
  }
  function Je(O) {
    Z.equals(O) === !1 && (t.viewport(O.x, O.y, O.z, O.w), Z.copy(O));
  }
  function ot(O, De) {
    let re = d.get(De);
    re === void 0 && ((re = new WeakMap()), d.set(De, re));
    let ve = re.get(O);
    ve === void 0 && ((ve = t.getUniformBlockIndex(De, O.name)), re.set(O, ve));
  }
  function ja(O, De) {
    const ve = d.get(De).get(O);
    l.get(De) !== ve && (t.uniformBlockBinding(De, ve, O.__bindingPointIndex), l.set(De, ve));
  }
  function Tt() {
    (t.disable(t.BLEND),
      t.disable(t.CULL_FACE),
      t.disable(t.DEPTH_TEST),
      t.disable(t.POLYGON_OFFSET_FILL),
      t.disable(t.SCISSOR_TEST),
      t.disable(t.STENCIL_TEST),
      t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),
      t.blendEquation(t.FUNC_ADD),
      t.blendFunc(t.ONE, t.ZERO),
      t.blendFuncSeparate(t.ONE, t.ZERO, t.ONE, t.ZERO),
      t.blendColor(0, 0, 0, 0),
      t.colorMask(!0, !0, !0, !0),
      t.clearColor(0, 0, 0, 0),
      t.depthMask(!0),
      t.depthFunc(t.LESS),
      r.setReversed(!1),
      t.clearDepth(1),
      t.stencilMask(4294967295),
      t.stencilFunc(t.ALWAYS, 0, 4294967295),
      t.stencilOp(t.KEEP, t.KEEP, t.KEEP),
      t.clearStencil(0),
      t.cullFace(t.BACK),
      t.frontFace(t.CCW),
      t.polygonOffset(0, 0),
      t.activeTexture(t.TEXTURE0),
      t.bindFramebuffer(t.FRAMEBUFFER, null),
      t.bindFramebuffer(t.DRAW_FRAMEBUFFER, null),
      t.bindFramebuffer(t.READ_FRAMEBUFFER, null),
      t.useProgram(null),
      t.lineWidth(1),
      t.scissor(0, 0, t.canvas.width, t.canvas.height),
      t.viewport(0, 0, t.canvas.width, t.canvas.height),
      (c = {}),
      (W = null),
      (ne = {}),
      (u = {}),
      (m = new WeakMap()),
      (h = []),
      (p = null),
      (f = !1),
      (v = null),
      (g = null),
      (b = null),
      (x = null),
      (y = null),
      (M = null),
      (w = null),
      (C = new Color(0, 0, 0)),
      (E = 0),
      (A = !1),
      (S = null),
      (k = null),
      (q = null),
      (R = null),
      (I = null),
      Ue.set(0, 0, t.canvas.width, t.canvas.height),
      Z.set(0, 0, t.canvas.width, t.canvas.height),
      n.reset(),
      r.reset(),
      i.reset());
  }
  return {
    buffers: { color: n, depth: r, stencil: i },
    enable: we,
    disable: da,
    bindFramebuffer: xa,
    drawBuffers: pa,
    useProgram: $a,
    setBlending: B,
    setMaterial: Ke,
    setFlipSided: _e,
    setCullFace: Ve,
    setLineWidth: Ce,
    setPolygonOffset: Sa,
    setScissorTest: Ne,
    activeTexture: L,
    bindTexture: T,
    unbindTexture: $,
    compressedTexImage2D: ce,
    compressedTexImage3D: be,
    texImage2D: Xe,
    texImage3D: wa,
    updateUBOMapping: ot,
    uniformBlockBinding: ja,
    texStorage2D: Ja,
    texStorage3D: Se,
    texSubImage2D: ue,
    texSubImage3D: ta,
    compressedTexSubImage2D: qe,
    compressedTexSubImage3D: We,
    scissor: Pa,
    viewport: Je,
    reset: Tt,
  };
}
function HH(t, e, a, o, s, n, r) {
  const i = e.has("WEBGL_multisampled_render_to_texture")
      ? e.get("WEBGL_multisampled_render_to_texture")
      : null,
    l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    d = new Vector2(),
    c = new WeakMap();
  let u;
  const m = new WeakMap();
  let h = !1;
  try {
    h = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function p(L, T) {
    return h ? new OffscreenCanvas(L, T) : Kp("canvas");
  }
  function f(L, T, $) {
    let ce = 1;
    const be = Ne(L);
    if (((be.width > $ || be.height > $) && (ce = $ / Math.max(be.width, be.height)), ce < 1))
      if (
        (typeof HTMLImageElement < "u" && L instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && L instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && L instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && L instanceof VideoFrame)
      ) {
        const ue = Math.floor(ce * be.width),
          ta = Math.floor(ce * be.height);
        u === void 0 && (u = p(ue, ta));
        const qe = T ? p(ue, ta) : u;
        return (
          (qe.width = ue),
          (qe.height = ta),
          qe.getContext("2d").drawImage(L, 0, 0, ue, ta),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              be.width +
              "x" +
              be.height +
              ") to (" +
              ue +
              "x" +
              ta +
              ").",
          ),
          qe
        );
      } else
        return (
          "data" in L &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" + be.width + "x" + be.height + ").",
            ),
          L
        );
    return L;
  }
  function v(L) {
    return L.generateMipmaps;
  }
  function g(L) {
    t.generateMipmap(L);
  }
  function b(L) {
    return L.isWebGLCubeRenderTarget
      ? t.TEXTURE_CUBE_MAP
      : L.isWebGL3DRenderTarget
        ? t.TEXTURE_3D
        : L.isWebGLArrayRenderTarget || L.isCompressedArrayTexture
          ? t.TEXTURE_2D_ARRAY
          : t.TEXTURE_2D;
  }
  function x(L, T, $, ce, be = !1) {
    if (L !== null) {
      if (t[L] !== void 0) return t[L];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + L + "'");
    }
    let ue = T;
    if (
      (T === t.RED &&
        ($ === t.FLOAT && (ue = t.R32F),
        $ === t.HALF_FLOAT && (ue = t.R16F),
        $ === t.UNSIGNED_BYTE && (ue = t.R8)),
      T === t.RED_INTEGER &&
        ($ === t.UNSIGNED_BYTE && (ue = t.R8UI),
        $ === t.UNSIGNED_SHORT && (ue = t.R16UI),
        $ === t.UNSIGNED_INT && (ue = t.R32UI),
        $ === t.BYTE && (ue = t.R8I),
        $ === t.SHORT && (ue = t.R16I),
        $ === t.INT && (ue = t.R32I)),
      T === t.RG &&
        ($ === t.FLOAT && (ue = t.RG32F),
        $ === t.HALF_FLOAT && (ue = t.RG16F),
        $ === t.UNSIGNED_BYTE && (ue = t.RG8)),
      T === t.RG_INTEGER &&
        ($ === t.UNSIGNED_BYTE && (ue = t.RG8UI),
        $ === t.UNSIGNED_SHORT && (ue = t.RG16UI),
        $ === t.UNSIGNED_INT && (ue = t.RG32UI),
        $ === t.BYTE && (ue = t.RG8I),
        $ === t.SHORT && (ue = t.RG16I),
        $ === t.INT && (ue = t.RG32I)),
      T === t.RGB_INTEGER &&
        ($ === t.UNSIGNED_BYTE && (ue = t.RGB8UI),
        $ === t.UNSIGNED_SHORT && (ue = t.RGB16UI),
        $ === t.UNSIGNED_INT && (ue = t.RGB32UI),
        $ === t.BYTE && (ue = t.RGB8I),
        $ === t.SHORT && (ue = t.RGB16I),
        $ === t.INT && (ue = t.RGB32I)),
      T === t.RGBA_INTEGER &&
        ($ === t.UNSIGNED_BYTE && (ue = t.RGBA8UI),
        $ === t.UNSIGNED_SHORT && (ue = t.RGBA16UI),
        $ === t.UNSIGNED_INT && (ue = t.RGBA32UI),
        $ === t.BYTE && (ue = t.RGBA8I),
        $ === t.SHORT && (ue = t.RGBA16I),
        $ === t.INT && (ue = t.RGBA32I)),
      T === t.RGB && $ === t.UNSIGNED_INT_5_9_9_9_REV && (ue = t.RGB9_E5),
      T === t.RGBA)
    ) {
      const ta = be ? Up : dt.getTransfer(ce);
      ($ === t.FLOAT && (ue = t.RGBA32F),
        $ === t.HALF_FLOAT && (ue = t.RGBA16F),
        $ === t.UNSIGNED_BYTE && (ue = ta === At ? t.SRGB8_ALPHA8 : t.RGBA8),
        $ === t.UNSIGNED_SHORT_4_4_4_4 && (ue = t.RGBA4),
        $ === t.UNSIGNED_SHORT_5_5_5_1 && (ue = t.RGB5_A1));
    }
    return (
      (ue === t.R16F ||
        ue === t.R32F ||
        ue === t.RG16F ||
        ue === t.RG32F ||
        ue === t.RGBA16F ||
        ue === t.RGBA32F) &&
        e.get("EXT_color_buffer_float"),
      ue
    );
  }
  function y(L, T) {
    let $;
    return (
      L
        ? T === null || T === fl || T === Gd
          ? ($ = t.DEPTH24_STENCIL8)
          : T === sr
            ? ($ = t.DEPTH32F_STENCIL8)
            : T === Ru &&
              (($ = t.DEPTH24_STENCIL8),
              console.warn(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : T === null || T === fl || T === Gd
          ? ($ = t.DEPTH_COMPONENT24)
          : T === sr
            ? ($ = t.DEPTH_COMPONENT32F)
            : T === Ru && ($ = t.DEPTH_COMPONENT16),
      $
    );
  }
  function M(L, T) {
    return v(L) === !0 || (L.isFramebufferTexture && L.minFilter !== hs && L.minFilter !== Ls)
      ? Math.log2(Math.max(T.width, T.height)) + 1
      : L.mipmaps !== void 0 && L.mipmaps.length > 0
        ? L.mipmaps.length
        : L.isCompressedTexture && Array.isArray(L.image)
          ? T.mipmaps.length
          : 1;
  }
  function w(L) {
    const T = L.target;
    (T.removeEventListener("dispose", w), E(T), T.isVideoTexture && c.delete(T));
  }
  function C(L) {
    const T = L.target;
    (T.removeEventListener("dispose", C), S(T));
  }
  function E(L) {
    const T = o.get(L);
    if (T.__webglInit === void 0) return;
    const $ = L.source,
      ce = m.get($);
    if (ce) {
      const be = ce[T.__cacheKey];
      (be.usedTimes--, be.usedTimes === 0 && A(L), Object.keys(ce).length === 0 && m.delete($));
    }
    o.remove(L);
  }
  function A(L) {
    const T = o.get(L);
    t.deleteTexture(T.__webglTexture);
    const $ = L.source,
      ce = m.get($);
    (delete ce[T.__cacheKey], r.memory.textures--);
  }
  function S(L) {
    const T = o.get(L);
    if ((L.depthTexture && (L.depthTexture.dispose(), o.remove(L.depthTexture)), L.isWebGLCubeRenderTarget))
      for (let ce = 0; ce < 6; ce++) {
        if (Array.isArray(T.__webglFramebuffer[ce]))
          for (let be = 0; be < T.__webglFramebuffer[ce].length; be++)
            t.deleteFramebuffer(T.__webglFramebuffer[ce][be]);
        else t.deleteFramebuffer(T.__webglFramebuffer[ce]);
        T.__webglDepthbuffer && t.deleteRenderbuffer(T.__webglDepthbuffer[ce]);
      }
    else {
      if (Array.isArray(T.__webglFramebuffer))
        for (let ce = 0; ce < T.__webglFramebuffer.length; ce++)
          t.deleteFramebuffer(T.__webglFramebuffer[ce]);
      else t.deleteFramebuffer(T.__webglFramebuffer);
      if (
        (T.__webglDepthbuffer && t.deleteRenderbuffer(T.__webglDepthbuffer),
        T.__webglMultisampledFramebuffer && t.deleteFramebuffer(T.__webglMultisampledFramebuffer),
        T.__webglColorRenderbuffer)
      )
        for (let ce = 0; ce < T.__webglColorRenderbuffer.length; ce++)
          T.__webglColorRenderbuffer[ce] && t.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);
      T.__webglDepthRenderbuffer && t.deleteRenderbuffer(T.__webglDepthRenderbuffer);
    }
    const $ = L.textures;
    for (let ce = 0, be = $.length; ce < be; ce++) {
      const ue = o.get($[ce]);
      (ue.__webglTexture && (t.deleteTexture(ue.__webglTexture), r.memory.textures--), o.remove($[ce]));
    }
    o.remove(L);
  }
  let k = 0;
  function q() {
    k = 0;
  }
  function R() {
    const L = k;
    return (
      L >= s.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            L +
            " texture units while this GPU supports only " +
            s.maxTextures,
        ),
      (k += 1),
      L
    );
  }
  function I(L) {
    const T = [];
    return (
      T.push(L.wrapS),
      T.push(L.wrapT),
      T.push(L.wrapR || 0),
      T.push(L.magFilter),
      T.push(L.minFilter),
      T.push(L.anisotropy),
      T.push(L.internalFormat),
      T.push(L.format),
      T.push(L.type),
      T.push(L.generateMipmaps),
      T.push(L.premultiplyAlpha),
      T.push(L.flipY),
      T.push(L.unpackAlignment),
      T.push(L.colorSpace),
      T.join()
    );
  }
  function H(L, T) {
    const $ = o.get(L);
    if (
      (L.isVideoTexture && Ce(L),
      L.isRenderTargetTexture === !1 && L.version > 0 && $.__version !== L.version)
    ) {
      const ce = L.image;
      if (ce === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (ce.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Z($, L, T);
        return;
      }
    }
    a.bindTexture(t.TEXTURE_2D, $.__webglTexture, t.TEXTURE0 + T);
  }
  function j(L, T) {
    const $ = o.get(L);
    if (L.version > 0 && $.__version !== L.version) {
      Z($, L, T);
      return;
    }
    a.bindTexture(t.TEXTURE_2D_ARRAY, $.__webglTexture, t.TEXTURE0 + T);
  }
  function G(L, T) {
    const $ = o.get(L);
    if (L.version > 0 && $.__version !== L.version) {
      Z($, L, T);
      return;
    }
    a.bindTexture(t.TEXTURE_3D, $.__webglTexture, t.TEXTURE0 + T);
  }
  function N(L, T) {
    const $ = o.get(L);
    if (L.version > 0 && $.__version !== L.version) {
      ge($, L, T);
      return;
    }
    a.bindTexture(t.TEXTURE_CUBE_MAP, $.__webglTexture, t.TEXTURE0 + T);
  }
  const W = { [pl]: t.REPEAT, [ol]: t.CLAMP_TO_EDGE, [ob]: t.MIRRORED_REPEAT },
    ne = {
      [hs]: t.NEAREST,
      [VD]: t.NEAREST_MIPMAP_NEAREST,
      [Rm]: t.NEAREST_MIPMAP_LINEAR,
      [Ls]: t.LINEAR,
      [Lg]: t.LINEAR_MIPMAP_NEAREST,
      [sl]: t.LINEAR_MIPMAP_LINEAR,
    },
    pe = {
      [YD]: t.NEVER,
      [aF]: t.ALWAYS,
      [XD]: t.LESS,
      [$A]: t.LEQUAL,
      [JD]: t.EQUAL,
      [eF]: t.GEQUAL,
      [QD]: t.GREATER,
      [ZD]: t.NOTEQUAL,
    };
  function Pe(L, T) {
    if (
      (T.type === sr &&
        e.has("OES_texture_float_linear") === !1 &&
        (T.magFilter === Ls ||
          T.magFilter === Lg ||
          T.magFilter === Rm ||
          T.magFilter === sl ||
          T.minFilter === Ls ||
          T.minFilter === Lg ||
          T.minFilter === Rm ||
          T.minFilter === sl) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      t.texParameteri(L, t.TEXTURE_WRAP_S, W[T.wrapS]),
      t.texParameteri(L, t.TEXTURE_WRAP_T, W[T.wrapT]),
      (L === t.TEXTURE_3D || L === t.TEXTURE_2D_ARRAY) && t.texParameteri(L, t.TEXTURE_WRAP_R, W[T.wrapR]),
      t.texParameteri(L, t.TEXTURE_MAG_FILTER, ne[T.magFilter]),
      t.texParameteri(L, t.TEXTURE_MIN_FILTER, ne[T.minFilter]),
      T.compareFunction &&
        (t.texParameteri(L, t.TEXTURE_COMPARE_MODE, t.COMPARE_REF_TO_TEXTURE),
        t.texParameteri(L, t.TEXTURE_COMPARE_FUNC, pe[T.compareFunction])),
      e.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        T.magFilter === hs ||
        (T.minFilter !== Rm && T.minFilter !== sl) ||
        (T.type === sr && e.has("OES_texture_float_linear") === !1)
      )
        return;
      if (T.anisotropy > 1 || o.get(T).__currentAnisotropy) {
        const $ = e.get("EXT_texture_filter_anisotropic");
        (t.texParameterf(L, $.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(T.anisotropy, s.getMaxAnisotropy())),
          (o.get(T).__currentAnisotropy = T.anisotropy));
      }
    }
  }
  function Ue(L, T) {
    let $ = !1;
    L.__webglInit === void 0 && ((L.__webglInit = !0), T.addEventListener("dispose", w));
    const ce = T.source;
    let be = m.get(ce);
    be === void 0 && ((be = {}), m.set(ce, be));
    const ue = I(T);
    if (ue !== L.__cacheKey) {
      (be[ue] === void 0 &&
        ((be[ue] = { texture: t.createTexture(), usedTimes: 0 }), r.memory.textures++, ($ = !0)),
        be[ue].usedTimes++);
      const ta = be[L.__cacheKey];
      (ta !== void 0 && (be[L.__cacheKey].usedTimes--, ta.usedTimes === 0 && A(T)),
        (L.__cacheKey = ue),
        (L.__webglTexture = be[ue].texture));
    }
    return $;
  }
  function Z(L, T, $) {
    let ce = t.TEXTURE_2D;
    ((T.isDataArrayTexture || T.isCompressedArrayTexture) && (ce = t.TEXTURE_2D_ARRAY),
      T.isData3DTexture && (ce = t.TEXTURE_3D));
    const be = Ue(L, T),
      ue = T.source;
    a.bindTexture(ce, L.__webglTexture, t.TEXTURE0 + $);
    const ta = o.get(ue);
    if (ue.version !== ta.__version || be === !0) {
      a.activeTexture(t.TEXTURE0 + $);
      const qe = dt.getPrimaries(dt.workingColorSpace),
        We = T.colorSpace === Mr ? null : dt.getPrimaries(T.colorSpace),
        Ja = T.colorSpace === Mr || qe === We ? t.NONE : t.BROWSER_DEFAULT_WEBGL;
      (t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, T.flipY),
        t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha),
        t.pixelStorei(t.UNPACK_ALIGNMENT, T.unpackAlignment),
        t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ja));
      let Se = f(T.image, !1, s.maxTextureSize);
      Se = Sa(T, Se);
      const Xe = n.convert(T.format, T.colorSpace),
        wa = n.convert(T.type);
      let Pa = x(T.internalFormat, Xe, wa, T.colorSpace, T.isVideoTexture);
      Pe(ce, T);
      let Je;
      const ot = T.mipmaps,
        ja = T.isVideoTexture !== !0,
        Tt = ta.__version === void 0 || be === !0,
        O = ue.dataReady,
        De = M(T, Se);
      if (T.isDepthTexture)
        ((Pa = y(T.format === Od, T.type)),
          Tt &&
            (ja
              ? a.texStorage2D(t.TEXTURE_2D, 1, Pa, Se.width, Se.height)
              : a.texImage2D(t.TEXTURE_2D, 0, Pa, Se.width, Se.height, 0, Xe, wa, null)));
      else if (T.isDataTexture)
        if (ot.length > 0) {
          ja && Tt && a.texStorage2D(t.TEXTURE_2D, De, Pa, ot[0].width, ot[0].height);
          for (let re = 0, ve = ot.length; re < ve; re++)
            ((Je = ot[re]),
              ja
                ? O && a.texSubImage2D(t.TEXTURE_2D, re, 0, 0, Je.width, Je.height, Xe, wa, Je.data)
                : a.texImage2D(t.TEXTURE_2D, re, Pa, Je.width, Je.height, 0, Xe, wa, Je.data));
          T.generateMipmaps = !1;
        } else
          ja
            ? (Tt && a.texStorage2D(t.TEXTURE_2D, De, Pa, Se.width, Se.height),
              O && a.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, Se.width, Se.height, Xe, wa, Se.data))
            : a.texImage2D(t.TEXTURE_2D, 0, Pa, Se.width, Se.height, 0, Xe, wa, Se.data);
      else if (T.isCompressedTexture)
        if (T.isCompressedArrayTexture) {
          ja && Tt && a.texStorage3D(t.TEXTURE_2D_ARRAY, De, Pa, ot[0].width, ot[0].height, Se.depth);
          for (let re = 0, ve = ot.length; re < ve; re++)
            if (((Je = ot[re]), T.format !== Nn))
              if (Xe !== null)
                if (ja) {
                  if (O)
                    if (T.layerUpdates.size > 0) {
                      const Ge = Qx(Je.width, Je.height, T.format, T.type);
                      for (const je of T.layerUpdates) {
                        const La = Je.data.subarray(
                          (je * Ge) / Je.data.BYTES_PER_ELEMENT,
                          ((je + 1) * Ge) / Je.data.BYTES_PER_ELEMENT,
                        );
                        a.compressedTexSubImage3D(
                          t.TEXTURE_2D_ARRAY,
                          re,
                          0,
                          0,
                          je,
                          Je.width,
                          Je.height,
                          1,
                          Xe,
                          La,
                        );
                      }
                      T.clearLayerUpdates();
                    } else
                      a.compressedTexSubImage3D(
                        t.TEXTURE_2D_ARRAY,
                        re,
                        0,
                        0,
                        0,
                        Je.width,
                        Je.height,
                        Se.depth,
                        Xe,
                        Je.data,
                      );
                } else
                  a.compressedTexImage3D(
                    t.TEXTURE_2D_ARRAY,
                    re,
                    Pa,
                    Je.width,
                    Je.height,
                    Se.depth,
                    0,
                    Je.data,
                    0,
                    0,
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              ja
                ? O &&
                  a.texSubImage3D(
                    t.TEXTURE_2D_ARRAY,
                    re,
                    0,
                    0,
                    0,
                    Je.width,
                    Je.height,
                    Se.depth,
                    Xe,
                    wa,
                    Je.data,
                  )
                : a.texImage3D(t.TEXTURE_2D_ARRAY, re, Pa, Je.width, Je.height, Se.depth, 0, Xe, wa, Je.data);
        } else {
          ja && Tt && a.texStorage2D(t.TEXTURE_2D, De, Pa, ot[0].width, ot[0].height);
          for (let re = 0, ve = ot.length; re < ve; re++)
            ((Je = ot[re]),
              T.format !== Nn
                ? Xe !== null
                  ? ja
                    ? O && a.compressedTexSubImage2D(t.TEXTURE_2D, re, 0, 0, Je.width, Je.height, Xe, Je.data)
                    : a.compressedTexImage2D(t.TEXTURE_2D, re, Pa, Je.width, Je.height, 0, Je.data)
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : ja
                  ? O && a.texSubImage2D(t.TEXTURE_2D, re, 0, 0, Je.width, Je.height, Xe, wa, Je.data)
                  : a.texImage2D(t.TEXTURE_2D, re, Pa, Je.width, Je.height, 0, Xe, wa, Je.data));
        }
      else if (T.isDataArrayTexture)
        if (ja) {
          if ((Tt && a.texStorage3D(t.TEXTURE_2D_ARRAY, De, Pa, Se.width, Se.height, Se.depth), O))
            if (T.layerUpdates.size > 0) {
              const re = Qx(Se.width, Se.height, T.format, T.type);
              for (const ve of T.layerUpdates) {
                const Ge = Se.data.subarray(
                  (ve * re) / Se.data.BYTES_PER_ELEMENT,
                  ((ve + 1) * re) / Se.data.BYTES_PER_ELEMENT,
                );
                a.texSubImage3D(t.TEXTURE_2D_ARRAY, 0, 0, 0, ve, Se.width, Se.height, 1, Xe, wa, Ge);
              }
              T.clearLayerUpdates();
            } else
              a.texSubImage3D(t.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Se.width, Se.height, Se.depth, Xe, wa, Se.data);
        } else a.texImage3D(t.TEXTURE_2D_ARRAY, 0, Pa, Se.width, Se.height, Se.depth, 0, Xe, wa, Se.data);
      else if (T.isData3DTexture)
        ja
          ? (Tt && a.texStorage3D(t.TEXTURE_3D, De, Pa, Se.width, Se.height, Se.depth),
            O && a.texSubImage3D(t.TEXTURE_3D, 0, 0, 0, 0, Se.width, Se.height, Se.depth, Xe, wa, Se.data))
          : a.texImage3D(t.TEXTURE_3D, 0, Pa, Se.width, Se.height, Se.depth, 0, Xe, wa, Se.data);
      else if (T.isFramebufferTexture) {
        if (Tt)
          if (ja) a.texStorage2D(t.TEXTURE_2D, De, Pa, Se.width, Se.height);
          else {
            let re = Se.width,
              ve = Se.height;
            for (let Ge = 0; Ge < De; Ge++)
              (a.texImage2D(t.TEXTURE_2D, Ge, Pa, re, ve, 0, Xe, wa, null), (re >>= 1), (ve >>= 1));
          }
      } else if (ot.length > 0) {
        if (ja && Tt) {
          const re = Ne(ot[0]);
          a.texStorage2D(t.TEXTURE_2D, De, Pa, re.width, re.height);
        }
        for (let re = 0, ve = ot.length; re < ve; re++)
          ((Je = ot[re]),
            ja
              ? O && a.texSubImage2D(t.TEXTURE_2D, re, 0, 0, Xe, wa, Je)
              : a.texImage2D(t.TEXTURE_2D, re, Pa, Xe, wa, Je));
        T.generateMipmaps = !1;
      } else if (ja) {
        if (Tt) {
          const re = Ne(Se);
          a.texStorage2D(t.TEXTURE_2D, De, Pa, re.width, re.height);
        }
        O && a.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, Xe, wa, Se);
      } else a.texImage2D(t.TEXTURE_2D, 0, Pa, Xe, wa, Se);
      (v(T) && g(ce), (ta.__version = ue.version), T.onUpdate && T.onUpdate(T));
    }
    L.__version = T.version;
  }
  function ge(L, T, $) {
    if (T.image.length !== 6) return;
    const ce = Ue(L, T),
      be = T.source;
    a.bindTexture(t.TEXTURE_CUBE_MAP, L.__webglTexture, t.TEXTURE0 + $);
    const ue = o.get(be);
    if (be.version !== ue.__version || ce === !0) {
      a.activeTexture(t.TEXTURE0 + $);
      const ta = dt.getPrimaries(dt.workingColorSpace),
        qe = T.colorSpace === Mr ? null : dt.getPrimaries(T.colorSpace),
        We = T.colorSpace === Mr || ta === qe ? t.NONE : t.BROWSER_DEFAULT_WEBGL;
      (t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, T.flipY),
        t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha),
        t.pixelStorei(t.UNPACK_ALIGNMENT, T.unpackAlignment),
        t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, We));
      const Ja = T.isCompressedTexture || T.image[0].isCompressedTexture,
        Se = T.image[0] && T.image[0].isDataTexture,
        Xe = [];
      for (let ve = 0; ve < 6; ve++)
        (!Ja && !Se
          ? (Xe[ve] = f(T.image[ve], !0, s.maxCubemapSize))
          : (Xe[ve] = Se ? T.image[ve].image : T.image[ve]),
          (Xe[ve] = Sa(T, Xe[ve])));
      const wa = Xe[0],
        Pa = n.convert(T.format, T.colorSpace),
        Je = n.convert(T.type),
        ot = x(T.internalFormat, Pa, Je, T.colorSpace),
        ja = T.isVideoTexture !== !0,
        Tt = ue.__version === void 0 || ce === !0,
        O = be.dataReady;
      let De = M(T, wa);
      Pe(t.TEXTURE_CUBE_MAP, T);
      let re;
      if (Ja) {
        ja && Tt && a.texStorage2D(t.TEXTURE_CUBE_MAP, De, ot, wa.width, wa.height);
        for (let ve = 0; ve < 6; ve++) {
          re = Xe[ve].mipmaps;
          for (let Ge = 0; Ge < re.length; Ge++) {
            const je = re[Ge];
            T.format !== Nn
              ? Pa !== null
                ? ja
                  ? O &&
                    a.compressedTexSubImage2D(
                      t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                      Ge,
                      0,
                      0,
                      je.width,
                      je.height,
                      Pa,
                      je.data,
                    )
                  : a.compressedTexImage2D(
                      t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                      Ge,
                      ot,
                      je.width,
                      je.height,
                      0,
                      je.data,
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : ja
                ? O &&
                  a.texSubImage2D(
                    t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                    Ge,
                    0,
                    0,
                    je.width,
                    je.height,
                    Pa,
                    Je,
                    je.data,
                  )
                : a.texImage2D(
                    t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                    Ge,
                    ot,
                    je.width,
                    je.height,
                    0,
                    Pa,
                    Je,
                    je.data,
                  );
          }
        }
      } else {
        if (((re = T.mipmaps), ja && Tt)) {
          re.length > 0 && De++;
          const ve = Ne(Xe[0]);
          a.texStorage2D(t.TEXTURE_CUBE_MAP, De, ot, ve.width, ve.height);
        }
        for (let ve = 0; ve < 6; ve++)
          if (Se) {
            ja
              ? O &&
                a.texSubImage2D(
                  t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                  0,
                  0,
                  0,
                  Xe[ve].width,
                  Xe[ve].height,
                  Pa,
                  Je,
                  Xe[ve].data,
                )
              : a.texImage2D(
                  t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                  0,
                  ot,
                  Xe[ve].width,
                  Xe[ve].height,
                  0,
                  Pa,
                  Je,
                  Xe[ve].data,
                );
            for (let Ge = 0; Ge < re.length; Ge++) {
              const La = re[Ge].image[ve].image;
              ja
                ? O &&
                  a.texSubImage2D(
                    t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                    Ge + 1,
                    0,
                    0,
                    La.width,
                    La.height,
                    Pa,
                    Je,
                    La.data,
                  )
                : a.texImage2D(
                    t.TEXTURE_CUBE_MAP_POSITIVE_X + ve,
                    Ge + 1,
                    ot,
                    La.width,
                    La.height,
                    0,
                    Pa,
                    Je,
                    La.data,
                  );
            }
          } else {
            ja
              ? O && a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + ve, 0, 0, 0, Pa, Je, Xe[ve])
              : a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + ve, 0, ot, Pa, Je, Xe[ve]);
            for (let Ge = 0; Ge < re.length; Ge++) {
              const je = re[Ge];
              ja
                ? O && a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + ve, Ge + 1, 0, 0, Pa, Je, je.image[ve])
                : a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + ve, Ge + 1, ot, Pa, Je, je.image[ve]);
            }
          }
      }
      (v(T) && g(t.TEXTURE_CUBE_MAP), (ue.__version = be.version), T.onUpdate && T.onUpdate(T));
    }
    L.__version = T.version;
  }
  function ke(L, T, $, ce, be, ue) {
    const ta = n.convert($.format, $.colorSpace),
      qe = n.convert($.type),
      We = x($.internalFormat, ta, qe, $.colorSpace),
      Ja = o.get(T),
      Se = o.get($);
    if (((Se.__renderTarget = T), !Ja.__hasExternalTextures)) {
      const Xe = Math.max(1, T.width >> ue),
        wa = Math.max(1, T.height >> ue);
      be === t.TEXTURE_3D || be === t.TEXTURE_2D_ARRAY
        ? a.texImage3D(be, ue, We, Xe, wa, T.depth, 0, ta, qe, null)
        : a.texImage2D(be, ue, We, Xe, wa, 0, ta, qe, null);
    }
    (a.bindFramebuffer(t.FRAMEBUFFER, L),
      Ve(T)
        ? i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, ce, be, Se.__webglTexture, 0, _e(T))
        : (be === t.TEXTURE_2D ||
            (be >= t.TEXTURE_CUBE_MAP_POSITIVE_X && be <= t.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          t.framebufferTexture2D(t.FRAMEBUFFER, ce, be, Se.__webglTexture, ue),
      a.bindFramebuffer(t.FRAMEBUFFER, null));
  }
  function we(L, T, $) {
    if ((t.bindRenderbuffer(t.RENDERBUFFER, L), T.depthBuffer)) {
      const ce = T.depthTexture,
        be = ce && ce.isDepthTexture ? ce.type : null,
        ue = y(T.stencilBuffer, be),
        ta = T.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
        qe = _e(T);
      (Ve(T)
        ? i.renderbufferStorageMultisampleEXT(t.RENDERBUFFER, qe, ue, T.width, T.height)
        : $
          ? t.renderbufferStorageMultisample(t.RENDERBUFFER, qe, ue, T.width, T.height)
          : t.renderbufferStorage(t.RENDERBUFFER, ue, T.width, T.height),
        t.framebufferRenderbuffer(t.FRAMEBUFFER, ta, t.RENDERBUFFER, L));
    } else {
      const ce = T.textures;
      for (let be = 0; be < ce.length; be++) {
        const ue = ce[be],
          ta = n.convert(ue.format, ue.colorSpace),
          qe = n.convert(ue.type),
          We = x(ue.internalFormat, ta, qe, ue.colorSpace),
          Ja = _e(T);
        $ && Ve(T) === !1
          ? t.renderbufferStorageMultisample(t.RENDERBUFFER, Ja, We, T.width, T.height)
          : Ve(T)
            ? i.renderbufferStorageMultisampleEXT(t.RENDERBUFFER, Ja, We, T.width, T.height)
            : t.renderbufferStorage(t.RENDERBUFFER, We, T.width, T.height);
      }
    }
    t.bindRenderbuffer(t.RENDERBUFFER, null);
  }
  function da(L, T) {
    if (T && T.isWebGLCubeRenderTarget)
      throw new Error("Depth Texture with cube render targets is not supported");
    if ((a.bindFramebuffer(t.FRAMEBUFFER, L), !(T.depthTexture && T.depthTexture.isDepthTexture)))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const ce = o.get(T.depthTexture);
    ((ce.__renderTarget = T),
      (!ce.__webglTexture ||
        T.depthTexture.image.width !== T.width ||
        T.depthTexture.image.height !== T.height) &&
        ((T.depthTexture.image.width = T.width),
        (T.depthTexture.image.height = T.height),
        (T.depthTexture.needsUpdate = !0)),
      H(T.depthTexture, 0));
    const be = ce.__webglTexture,
      ue = _e(T);
    if (T.depthTexture.format === wd)
      Ve(T)
        ? i.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.TEXTURE_2D, be, 0, ue)
        : t.framebufferTexture2D(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.TEXTURE_2D, be, 0);
    else if (T.depthTexture.format === Od)
      Ve(T)
        ? i.framebufferTexture2DMultisampleEXT(
            t.FRAMEBUFFER,
            t.DEPTH_STENCIL_ATTACHMENT,
            t.TEXTURE_2D,
            be,
            0,
            ue,
          )
        : t.framebufferTexture2D(t.FRAMEBUFFER, t.DEPTH_STENCIL_ATTACHMENT, t.TEXTURE_2D, be, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function xa(L) {
    const T = o.get(L),
      $ = L.isWebGLCubeRenderTarget === !0;
    if (T.__boundDepthTexture !== L.depthTexture) {
      const ce = L.depthTexture;
      if ((T.__depthDisposeCallback && T.__depthDisposeCallback(), ce)) {
        const be = () => {
          (delete T.__boundDepthTexture,
            delete T.__depthDisposeCallback,
            ce.removeEventListener("dispose", be));
        };
        (ce.addEventListener("dispose", be), (T.__depthDisposeCallback = be));
      }
      T.__boundDepthTexture = ce;
    }
    if (L.depthTexture && !T.__autoAllocateDepthBuffer) {
      if ($) throw new Error("target.depthTexture not supported in Cube render targets");
      da(T.__webglFramebuffer, L);
    } else if ($) {
      T.__webglDepthbuffer = [];
      for (let ce = 0; ce < 6; ce++)
        if ((a.bindFramebuffer(t.FRAMEBUFFER, T.__webglFramebuffer[ce]), T.__webglDepthbuffer[ce] === void 0))
          ((T.__webglDepthbuffer[ce] = t.createRenderbuffer()), we(T.__webglDepthbuffer[ce], L, !1));
        else {
          const be = L.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
            ue = T.__webglDepthbuffer[ce];
          (t.bindRenderbuffer(t.RENDERBUFFER, ue),
            t.framebufferRenderbuffer(t.FRAMEBUFFER, be, t.RENDERBUFFER, ue));
        }
    } else if ((a.bindFramebuffer(t.FRAMEBUFFER, T.__webglFramebuffer), T.__webglDepthbuffer === void 0))
      ((T.__webglDepthbuffer = t.createRenderbuffer()), we(T.__webglDepthbuffer, L, !1));
    else {
      const ce = L.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
        be = T.__webglDepthbuffer;
      (t.bindRenderbuffer(t.RENDERBUFFER, be),
        t.framebufferRenderbuffer(t.FRAMEBUFFER, ce, t.RENDERBUFFER, be));
    }
    a.bindFramebuffer(t.FRAMEBUFFER, null);
  }
  function pa(L, T, $) {
    const ce = o.get(L);
    (T !== void 0 && ke(ce.__webglFramebuffer, L, L.texture, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, 0),
      $ !== void 0 && xa(L));
  }
  function $a(L) {
    const T = L.texture,
      $ = o.get(L),
      ce = o.get(T);
    L.addEventListener("dispose", C);
    const be = L.textures,
      ue = L.isWebGLCubeRenderTarget === !0,
      ta = be.length > 1;
    if (
      (ta ||
        (ce.__webglTexture === void 0 && (ce.__webglTexture = t.createTexture()),
        (ce.__version = T.version),
        r.memory.textures++),
      ue)
    ) {
      $.__webglFramebuffer = [];
      for (let qe = 0; qe < 6; qe++)
        if (T.mipmaps && T.mipmaps.length > 0) {
          $.__webglFramebuffer[qe] = [];
          for (let We = 0; We < T.mipmaps.length; We++) $.__webglFramebuffer[qe][We] = t.createFramebuffer();
        } else $.__webglFramebuffer[qe] = t.createFramebuffer();
    } else {
      if (T.mipmaps && T.mipmaps.length > 0) {
        $.__webglFramebuffer = [];
        for (let qe = 0; qe < T.mipmaps.length; qe++) $.__webglFramebuffer[qe] = t.createFramebuffer();
      } else $.__webglFramebuffer = t.createFramebuffer();
      if (ta)
        for (let qe = 0, We = be.length; qe < We; qe++) {
          const Ja = o.get(be[qe]);
          Ja.__webglTexture === void 0 && ((Ja.__webglTexture = t.createTexture()), r.memory.textures++);
        }
      if (L.samples > 0 && Ve(L) === !1) {
        (($.__webglMultisampledFramebuffer = t.createFramebuffer()),
          ($.__webglColorRenderbuffer = []),
          a.bindFramebuffer(t.FRAMEBUFFER, $.__webglMultisampledFramebuffer));
        for (let qe = 0; qe < be.length; qe++) {
          const We = be[qe];
          (($.__webglColorRenderbuffer[qe] = t.createRenderbuffer()),
            t.bindRenderbuffer(t.RENDERBUFFER, $.__webglColorRenderbuffer[qe]));
          const Ja = n.convert(We.format, We.colorSpace),
            Se = n.convert(We.type),
            Xe = x(We.internalFormat, Ja, Se, We.colorSpace, L.isXRRenderTarget === !0),
            wa = _e(L);
          (t.renderbufferStorageMultisample(t.RENDERBUFFER, wa, Xe, L.width, L.height),
            t.framebufferRenderbuffer(
              t.FRAMEBUFFER,
              t.COLOR_ATTACHMENT0 + qe,
              t.RENDERBUFFER,
              $.__webglColorRenderbuffer[qe],
            ));
        }
        (t.bindRenderbuffer(t.RENDERBUFFER, null),
          L.depthBuffer &&
            (($.__webglDepthRenderbuffer = t.createRenderbuffer()), we($.__webglDepthRenderbuffer, L, !0)),
          a.bindFramebuffer(t.FRAMEBUFFER, null));
      }
    }
    if (ue) {
      (a.bindTexture(t.TEXTURE_CUBE_MAP, ce.__webglTexture), Pe(t.TEXTURE_CUBE_MAP, T));
      for (let qe = 0; qe < 6; qe++)
        if (T.mipmaps && T.mipmaps.length > 0)
          for (let We = 0; We < T.mipmaps.length; We++)
            ke(
              $.__webglFramebuffer[qe][We],
              L,
              T,
              t.COLOR_ATTACHMENT0,
              t.TEXTURE_CUBE_MAP_POSITIVE_X + qe,
              We,
            );
        else ke($.__webglFramebuffer[qe], L, T, t.COLOR_ATTACHMENT0, t.TEXTURE_CUBE_MAP_POSITIVE_X + qe, 0);
      (v(T) && g(t.TEXTURE_CUBE_MAP), a.unbindTexture());
    } else if (ta) {
      for (let qe = 0, We = be.length; qe < We; qe++) {
        const Ja = be[qe],
          Se = o.get(Ja);
        (a.bindTexture(t.TEXTURE_2D, Se.__webglTexture),
          Pe(t.TEXTURE_2D, Ja),
          ke($.__webglFramebuffer, L, Ja, t.COLOR_ATTACHMENT0 + qe, t.TEXTURE_2D, 0),
          v(Ja) && g(t.TEXTURE_2D));
      }
      a.unbindTexture();
    } else {
      let qe = t.TEXTURE_2D;
      if (
        ((L.isWebGL3DRenderTarget || L.isWebGLArrayRenderTarget) &&
          (qe = L.isWebGL3DRenderTarget ? t.TEXTURE_3D : t.TEXTURE_2D_ARRAY),
        a.bindTexture(qe, ce.__webglTexture),
        Pe(qe, T),
        T.mipmaps && T.mipmaps.length > 0)
      )
        for (let We = 0; We < T.mipmaps.length; We++)
          ke($.__webglFramebuffer[We], L, T, t.COLOR_ATTACHMENT0, qe, We);
      else ke($.__webglFramebuffer, L, T, t.COLOR_ATTACHMENT0, qe, 0);
      (v(T) && g(qe), a.unbindTexture());
    }
    L.depthBuffer && xa(L);
  }
  function me(L) {
    const T = L.textures;
    for (let $ = 0, ce = T.length; $ < ce; $++) {
      const be = T[$];
      if (v(be)) {
        const ue = b(L),
          ta = o.get(be).__webglTexture;
        (a.bindTexture(ue, ta), g(ue), a.unbindTexture());
      }
    }
  }
  const ye = [],
    B = [];
  function Ke(L) {
    if (L.samples > 0) {
      if (Ve(L) === !1) {
        const T = L.textures,
          $ = L.width,
          ce = L.height;
        let be = t.COLOR_BUFFER_BIT;
        const ue = L.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
          ta = o.get(L),
          qe = T.length > 1;
        if (qe)
          for (let We = 0; We < T.length; We++)
            (a.bindFramebuffer(t.FRAMEBUFFER, ta.__webglMultisampledFramebuffer),
              t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + We, t.RENDERBUFFER, null),
              a.bindFramebuffer(t.FRAMEBUFFER, ta.__webglFramebuffer),
              t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + We, t.TEXTURE_2D, null, 0));
        (a.bindFramebuffer(t.READ_FRAMEBUFFER, ta.__webglMultisampledFramebuffer),
          a.bindFramebuffer(t.DRAW_FRAMEBUFFER, ta.__webglFramebuffer));
        for (let We = 0; We < T.length; We++) {
          if (
            (L.resolveDepthBuffer &&
              (L.depthBuffer && (be |= t.DEPTH_BUFFER_BIT),
              L.stencilBuffer && L.resolveStencilBuffer && (be |= t.STENCIL_BUFFER_BIT)),
            qe)
          ) {
            t.framebufferRenderbuffer(
              t.READ_FRAMEBUFFER,
              t.COLOR_ATTACHMENT0,
              t.RENDERBUFFER,
              ta.__webglColorRenderbuffer[We],
            );
            const Ja = o.get(T[We]).__webglTexture;
            t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, Ja, 0);
          }
          (t.blitFramebuffer(0, 0, $, ce, 0, 0, $, ce, be, t.NEAREST),
            l === !0 &&
              ((ye.length = 0),
              (B.length = 0),
              ye.push(t.COLOR_ATTACHMENT0 + We),
              L.depthBuffer &&
                L.resolveDepthBuffer === !1 &&
                (ye.push(ue), B.push(ue), t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER, B)),
              t.invalidateFramebuffer(t.READ_FRAMEBUFFER, ye)));
        }
        if ((a.bindFramebuffer(t.READ_FRAMEBUFFER, null), a.bindFramebuffer(t.DRAW_FRAMEBUFFER, null), qe))
          for (let We = 0; We < T.length; We++) {
            (a.bindFramebuffer(t.FRAMEBUFFER, ta.__webglMultisampledFramebuffer),
              t.framebufferRenderbuffer(
                t.FRAMEBUFFER,
                t.COLOR_ATTACHMENT0 + We,
                t.RENDERBUFFER,
                ta.__webglColorRenderbuffer[We],
              ));
            const Ja = o.get(T[We]).__webglTexture;
            (a.bindFramebuffer(t.FRAMEBUFFER, ta.__webglFramebuffer),
              t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + We, t.TEXTURE_2D, Ja, 0));
          }
        a.bindFramebuffer(t.DRAW_FRAMEBUFFER, ta.__webglMultisampledFramebuffer);
      } else if (L.depthBuffer && L.resolveDepthBuffer === !1 && l) {
        const T = L.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
        t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER, [T]);
      }
    }
  }
  function _e(L) {
    return Math.min(s.maxSamples, L.samples);
  }
  function Ve(L) {
    const T = o.get(L);
    return (
      L.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && T.__useRenderToTexture !== !1
    );
  }
  function Ce(L) {
    const T = r.render.frame;
    c.get(L) !== T && (c.set(L, T), L.update());
  }
  function Sa(L, T) {
    const $ = L.colorSpace,
      ce = L.format,
      be = L.type;
    return (
      L.isCompressedTexture === !0 ||
        L.isVideoTexture === !0 ||
        ($ !== gl &&
          $ !== Mr &&
          (dt.getTransfer($) === At
            ? (ce !== Nn || be !== Br) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : console.error("THREE.WebGLTextures: Unsupported texture color space:", $))),
      T
    );
  }
  function Ne(L) {
    return (
      typeof HTMLImageElement < "u" && L instanceof HTMLImageElement
        ? ((d.width = L.naturalWidth || L.width), (d.height = L.naturalHeight || L.height))
        : typeof VideoFrame < "u" && L instanceof VideoFrame
          ? ((d.width = L.displayWidth), (d.height = L.displayHeight))
          : ((d.width = L.width), (d.height = L.height)),
      d
    );
  }
  ((this.allocateTextureUnit = R),
    (this.resetTextureUnits = q),
    (this.setTexture2D = H),
    (this.setTexture2DArray = j),
    (this.setTexture3D = G),
    (this.setTextureCube = N),
    (this.rebindTextures = pa),
    (this.setupRenderTarget = $a),
    (this.updateRenderTargetMipmap = me),
    (this.updateMultisampleRenderTarget = Ke),
    (this.setupDepthRenderbuffer = xa),
    (this.setupFrameBufferTexture = ke),
    (this.useMultisampledRTT = Ve));
}
function NH(t, e) {
  function a(o, s = Mr) {
    let n;
    const r = dt.getTransfer(s);
    if (o === Br) return t.UNSIGNED_BYTE;
    if (o === Gy) return t.UNSIGNED_SHORT_4_4_4_4;
    if (o === Oy) return t.UNSIGNED_SHORT_5_5_5_1;
    if (o === NA) return t.UNSIGNED_INT_5_9_9_9_REV;
    if (o === IA) return t.BYTE;
    if (o === HA) return t.SHORT;
    if (o === Ru) return t.UNSIGNED_SHORT;
    if (o === Ny) return t.INT;
    if (o === fl) return t.UNSIGNED_INT;
    if (o === sr) return t.FLOAT;
    if (o === $u) return t.HALF_FLOAT;
    if (o === GA) return t.ALPHA;
    if (o === OA) return t.RGB;
    if (o === Nn) return t.RGBA;
    if (o === VA) return t.LUMINANCE;
    if (o === UA) return t.LUMINANCE_ALPHA;
    if (o === wd) return t.DEPTH_COMPONENT;
    if (o === Od) return t.DEPTH_STENCIL;
    if (o === Vy) return t.RED;
    if (o === Uy) return t.RED_INTEGER;
    if (o === WA) return t.RG;
    if (o === Wy) return t.RG_INTEGER;
    if (o === Ky) return t.RGBA_INTEGER;
    if (o === yp || o === _p || o === xp || o === Sp)
      if (r === At)
        if (((n = e.get("WEBGL_compressed_texture_s3tc_srgb")), n !== null)) {
          if (o === yp) return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (o === _p) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (o === xp) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (o === Sp) return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((n = e.get("WEBGL_compressed_texture_s3tc")), n !== null)) {
        if (o === yp) return n.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (o === _p) return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (o === xp) return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (o === Sp) return n.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (o === sb || o === nb || o === rb || o === ib)
      if (((n = e.get("WEBGL_compressed_texture_pvrtc")), n !== null)) {
        if (o === sb) return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (o === nb) return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (o === rb) return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (o === ib) return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (o === lb || o === db || o === cb)
      if (((n = e.get("WEBGL_compressed_texture_etc")), n !== null)) {
        if (o === lb || o === db) return r === At ? n.COMPRESSED_SRGB8_ETC2 : n.COMPRESSED_RGB8_ETC2;
        if (o === cb) return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : n.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      o === ub ||
      o === mb ||
      o === hb ||
      o === pb ||
      o === fb ||
      o === gb ||
      o === vb ||
      o === bb ||
      o === yb ||
      o === _b ||
      o === xb ||
      o === Sb ||
      o === wb ||
      o === Mb
    )
      if (((n = e.get("WEBGL_compressed_texture_astc")), n !== null)) {
        if (o === ub)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : n.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (o === mb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : n.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (o === hb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : n.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (o === pb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : n.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (o === fb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : n.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (o === gb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : n.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (o === vb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : n.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (o === bb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : n.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (o === yb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : n.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (o === _b)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : n.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (o === xb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : n.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (o === Sb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : n.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (o === wb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : n.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (o === Mb)
          return r === At ? n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : n.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (o === wp || o === Cb || o === Ab)
      if (((n = e.get("EXT_texture_compression_bptc")), n !== null)) {
        if (o === wp)
          return r === At ? n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : n.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (o === Cb) return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (o === Ab) return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (o === KA || o === Eb || o === Pb || o === kb)
      if (((n = e.get("EXT_texture_compression_rgtc")), n !== null)) {
        if (o === wp) return n.COMPRESSED_RED_RGTC1_EXT;
        if (o === Eb) return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (o === Pb) return n.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (o === kb) return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return o === Gd ? t.UNSIGNED_INT_24_8 : t[o] !== void 0 ? t[o] : null;
  }
  return { convert: a };
}
const GH = { type: "move" };
class m0 {
  constructor() {
    ((this._targetRay = null), (this._grip = null), (this._hand = null));
  }
  getHandSpace() {
    return (
      this._hand === null &&
        ((this._hand = new Group()),
        (this._hand.matrixAutoUpdate = !1),
        (this._hand.visible = !1),
        (this._hand.joints = {}),
        (this._hand.inputState = { pinching: !1 })),
      this._hand
    );
  }
  getTargetRaySpace() {
    return (
      this._targetRay === null &&
        ((this._targetRay = new Group()),
        (this._targetRay.matrixAutoUpdate = !1),
        (this._targetRay.visible = !1),
        (this._targetRay.hasLinearVelocity = !1),
        (this._targetRay.linearVelocity = new Vector3()),
        (this._targetRay.hasAngularVelocity = !1),
        (this._targetRay.angularVelocity = new Vector3())),
      this._targetRay
    );
  }
  getGripSpace() {
    return (
      this._grip === null &&
        ((this._grip = new Group()),
        (this._grip.matrixAutoUpdate = !1),
        (this._grip.visible = !1),
        (this._grip.hasLinearVelocity = !1),
        (this._grip.linearVelocity = new Vector3()),
        (this._grip.hasAngularVelocity = !1),
        (this._grip.angularVelocity = new Vector3())),
      this._grip
    );
  }
  dispatchEvent(e) {
    return (
      this._targetRay !== null && this._targetRay.dispatchEvent(e),
      this._grip !== null && this._grip.dispatchEvent(e),
      this._hand !== null && this._hand.dispatchEvent(e),
      this
    );
  }
  connect(e) {
    if (e && e.hand) {
      const a = this._hand;
      if (a) for (const o of e.hand.values()) this._getHandJoint(a, o);
    }
    return (this.dispatchEvent({ type: "connected", data: e }), this);
  }
  disconnect(e) {
    return (
      this.dispatchEvent({ type: "disconnected", data: e }),
      this._targetRay !== null && (this._targetRay.visible = !1),
      this._grip !== null && (this._grip.visible = !1),
      this._hand !== null && (this._hand.visible = !1),
      this
    );
  }
  update(e, a, o) {
    let s = null,
      n = null,
      r = null;
    const i = this._targetRay,
      l = this._grip,
      d = this._hand;
    if (e && a.session.visibilityState !== "visible-blurred") {
      if (d && e.hand) {
        r = !0;
        for (const f of e.hand.values()) {
          const v = a.getJointPose(f, o),
            g = this._getHandJoint(d, f);
          (v !== null &&
            (g.matrix.fromArray(v.transform.matrix),
            g.matrix.decompose(g.position, g.rotation, g.scale),
            (g.matrixWorldNeedsUpdate = !0),
            (g.jointRadius = v.radius)),
            (g.visible = v !== null));
        }
        const c = d.joints["index-finger-tip"],
          u = d.joints["thumb-tip"],
          m = c.position.distanceTo(u.position),
          h = 0.02,
          p = 0.005;
        d.inputState.pinching && m > h + p
          ? ((d.inputState.pinching = !1),
            this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this }))
          : !d.inputState.pinching &&
            m <= h - p &&
            ((d.inputState.pinching = !0),
            this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else
        l !== null &&
          e.gripSpace &&
          ((n = a.getPose(e.gripSpace, o)),
          n !== null &&
            (l.matrix.fromArray(n.transform.matrix),
            l.matrix.decompose(l.position, l.rotation, l.scale),
            (l.matrixWorldNeedsUpdate = !0),
            n.linearVelocity
              ? ((l.hasLinearVelocity = !0), l.linearVelocity.copy(n.linearVelocity))
              : (l.hasLinearVelocity = !1),
            n.angularVelocity
              ? ((l.hasAngularVelocity = !0), l.angularVelocity.copy(n.angularVelocity))
              : (l.hasAngularVelocity = !1)));
      i !== null &&
        ((s = a.getPose(e.targetRaySpace, o)),
        s === null && n !== null && (s = n),
        s !== null &&
          (i.matrix.fromArray(s.transform.matrix),
          i.matrix.decompose(i.position, i.rotation, i.scale),
          (i.matrixWorldNeedsUpdate = !0),
          s.linearVelocity
            ? ((i.hasLinearVelocity = !0), i.linearVelocity.copy(s.linearVelocity))
            : (i.hasLinearVelocity = !1),
          s.angularVelocity
            ? ((i.hasAngularVelocity = !0), i.angularVelocity.copy(s.angularVelocity))
            : (i.hasAngularVelocity = !1),
          this.dispatchEvent(GH)));
    }
    return (
      i !== null && (i.visible = s !== null),
      l !== null && (l.visible = n !== null),
      d !== null && (d.visible = r !== null),
      this
    );
  }
  _getHandJoint(e, a) {
    if (e.joints[a.jointName] === void 0) {
      const o = new Group();
      ((o.matrixAutoUpdate = !1), (o.visible = !1), (e.joints[a.jointName] = o), e.add(o));
    }
    return e.joints[a.jointName];
  }
}
const OH = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`;
const VH = `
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

}`;
class UH {
  constructor() {
    ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
  }
  init(e, a, o) {
    if (this.texture === null) {
      const s = new Texture(),
        n = e.properties.get(s);
      ((n.__webglTexture = a.texture),
        (a.depthNear != o.depthNear || a.depthFar != o.depthFar) &&
          ((this.depthNear = a.depthNear), (this.depthFar = a.depthFar)),
        (this.texture = s));
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const a = e.cameras[0].viewport,
        o = new ShaderMaterial({
          vertexShader: OH,
          fragmentShader: VH,
          uniforms: {
            depthColor: { value: this.texture },
            depthWidth: { value: a.z },
            depthHeight: { value: a.w },
          },
        });
      this.mesh = new Mesh(new PlaneGeometry(20, 20), o);
    }
    return this.mesh;
  }
  reset() {
    ((this.texture = null), (this.mesh = null));
  }
  getDepthTexture() {
    return this.texture;
  }
}
class WH extends Xd {
  constructor(e, a) {
    super();
    const o = this;
    let s = null,
      n = 1,
      r = null,
      i = "local-floor",
      l = 1,
      d = null,
      c = null,
      u = null,
      m = null,
      h = null,
      p = null;
    const f = new UH(),
      v = a.getContextAttributes();
    let g = null,
      b = null;
    const x = [],
      y = [],
      M = new Vector2();
    let w = null;
    const C = new PerspectiveCamera();
    C.viewport = new Vector4();
    const E = new PerspectiveCamera();
    E.viewport = new Vector4();
    const A = [C, E],
      S = new ArrayCamera();
    let k = null,
      q = null;
    ((this.cameraAutoUpdate = !0),
      (this.enabled = !1),
      (this.isPresenting = !1),
      (this.getController = function (Z) {
        let ge = x[Z];
        return (ge === void 0 && ((ge = new m0()), (x[Z] = ge)), ge.getTargetRaySpace());
      }),
      (this.getControllerGrip = function (Z) {
        let ge = x[Z];
        return (ge === void 0 && ((ge = new m0()), (x[Z] = ge)), ge.getGripSpace());
      }),
      (this.getHand = function (Z) {
        let ge = x[Z];
        return (ge === void 0 && ((ge = new m0()), (x[Z] = ge)), ge.getHandSpace());
      }));
    function R(Z) {
      const ge = y.indexOf(Z.inputSource);
      if (ge === -1) return;
      const ke = x[ge];
      ke !== void 0 &&
        (ke.update(Z.inputSource, Z.frame, d || r), ke.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function I() {
      (s.removeEventListener("select", R),
        s.removeEventListener("selectstart", R),
        s.removeEventListener("selectend", R),
        s.removeEventListener("squeeze", R),
        s.removeEventListener("squeezestart", R),
        s.removeEventListener("squeezeend", R),
        s.removeEventListener("end", I),
        s.removeEventListener("inputsourceschange", H));
      for (let Z = 0; Z < x.length; Z++) {
        const ge = y[Z];
        ge !== null && ((y[Z] = null), x[Z].disconnect(ge));
      }
      ((k = null),
        (q = null),
        f.reset(),
        e.setRenderTarget(g),
        (h = null),
        (m = null),
        (u = null),
        (s = null),
        (b = null),
        Ue.stop(),
        (o.isPresenting = !1),
        e.setPixelRatio(w),
        e.setSize(M.width, M.height, !1),
        o.dispatchEvent({ type: "sessionend" }));
    }
    ((this.setFramebufferScaleFactor = function (Z) {
      ((n = Z),
        o.isPresenting === !0 &&
          console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting."));
    }),
      (this.setReferenceSpaceType = function (Z) {
        ((i = Z),
          o.isPresenting === !0 &&
            console.warn("THREE.WebXRManager: Cannot change reference space type while presenting."));
      }),
      (this.getReferenceSpace = function () {
        return d || r;
      }),
      (this.setReferenceSpace = function (Z) {
        d = Z;
      }),
      (this.getBaseLayer = function () {
        return m !== null ? m : h;
      }),
      (this.getBinding = function () {
        return u;
      }),
      (this.getFrame = function () {
        return p;
      }),
      (this.getSession = function () {
        return s;
      }),
      (this.setSession = async function (Z) {
        if (((s = Z), s !== null)) {
          if (
            ((g = e.getRenderTarget()),
            s.addEventListener("select", R),
            s.addEventListener("selectstart", R),
            s.addEventListener("selectend", R),
            s.addEventListener("squeeze", R),
            s.addEventListener("squeezestart", R),
            s.addEventListener("squeezeend", R),
            s.addEventListener("end", I),
            s.addEventListener("inputsourceschange", H),
            v.xrCompatible !== !0 && (await a.makeXRCompatible()),
            (w = e.getPixelRatio()),
            e.getSize(M),
            s.renderState.layers === void 0)
          ) {
            const ge = {
              antialias: v.antialias,
              alpha: !0,
              depth: v.depth,
              stencil: v.stencil,
              framebufferScaleFactor: n,
            };
            ((h = new XRWebGLLayer(s, a, ge)),
              s.updateRenderState({ baseLayer: h }),
              e.setPixelRatio(1),
              e.setSize(h.framebufferWidth, h.framebufferHeight, !1),
              (b = new WebGLRenderTarget(h.framebufferWidth, h.framebufferHeight, {
                format: Nn,
                type: Br,
                colorSpace: e.outputColorSpace,
                stencilBuffer: v.stencil,
              })));
          } else {
            let ge = null,
              ke = null,
              we = null;
            v.depth &&
              ((we = v.stencil ? a.DEPTH24_STENCIL8 : a.DEPTH_COMPONENT24),
              (ge = v.stencil ? Od : wd),
              (ke = v.stencil ? Gd : fl));
            const da = { colorFormat: a.RGBA8, depthFormat: we, scaleFactor: n };
            ((u = new XRWebGLBinding(s, a)),
              (m = u.createProjectionLayer(da)),
              s.updateRenderState({ layers: [m] }),
              e.setPixelRatio(1),
              e.setSize(m.textureWidth, m.textureHeight, !1),
              (b = new WebGLRenderTarget(m.textureWidth, m.textureHeight, {
                format: Nn,
                type: Br,
                depthTexture: new DepthTexture(
                  m.textureWidth,
                  m.textureHeight,
                  ke,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  ge,
                ),
                stencilBuffer: v.stencil,
                colorSpace: e.outputColorSpace,
                samples: v.antialias ? 4 : 0,
                resolveDepthBuffer: m.ignoreDepthValues === !1,
              })));
          }
          ((b.isXRRenderTarget = !0),
            this.setFoveation(l),
            (d = null),
            (r = await s.requestReferenceSpace(i)),
            Ue.setContext(s),
            Ue.start(),
            (o.isPresenting = !0),
            o.dispatchEvent({ type: "sessionstart" }));
        }
      }),
      (this.getEnvironmentBlendMode = function () {
        if (s !== null) return s.environmentBlendMode;
      }),
      (this.getDepthTexture = function () {
        return f.getDepthTexture();
      }));
    function H(Z) {
      for (let ge = 0; ge < Z.removed.length; ge++) {
        const ke = Z.removed[ge],
          we = y.indexOf(ke);
        we >= 0 && ((y[we] = null), x[we].disconnect(ke));
      }
      for (let ge = 0; ge < Z.added.length; ge++) {
        const ke = Z.added[ge];
        let we = y.indexOf(ke);
        if (we === -1) {
          for (let xa = 0; xa < x.length; xa++)
            if (xa >= y.length) {
              (y.push(ke), (we = xa));
              break;
            } else if (y[xa] === null) {
              ((y[xa] = ke), (we = xa));
              break;
            }
          if (we === -1) break;
        }
        const da = x[we];
        da && da.connect(ke);
      }
    }
    const j = new Vector3(),
      G = new Vector3();
    function N(Z, ge, ke) {
      (j.setFromMatrixPosition(ge.matrixWorld), G.setFromMatrixPosition(ke.matrixWorld));
      const we = j.distanceTo(G),
        da = ge.projectionMatrix.elements,
        xa = ke.projectionMatrix.elements,
        pa = da[14] / (da[10] - 1),
        $a = da[14] / (da[10] + 1),
        me = (da[9] + 1) / da[5],
        ye = (da[9] - 1) / da[5],
        B = (da[8] - 1) / da[0],
        Ke = (xa[8] + 1) / xa[0],
        _e = pa * B,
        Ve = pa * Ke,
        Ce = we / (-B + Ke),
        Sa = Ce * -B;
      if (
        (ge.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale),
        Z.translateX(Sa),
        Z.translateZ(Ce),
        Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale),
        Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),
        da[10] === -1)
      )
        (Z.projectionMatrix.copy(ge.projectionMatrix),
          Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse));
      else {
        const Ne = pa + Ce,
          L = $a + Ce,
          T = _e - Sa,
          $ = Ve + (we - Sa),
          ce = ((me * $a) / L) * Ne,
          be = ((ye * $a) / L) * Ne;
        (Z.projectionMatrix.makePerspective(T, $, ce, be, Ne, L),
          Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert());
      }
    }
    function W(Z, ge) {
      (ge === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(ge.matrixWorld, Z.matrix),
        Z.matrixWorldInverse.copy(Z.matrixWorld).invert());
    }
    this.updateCamera = function (Z) {
      if (s === null) return;
      let ge = Z.near,
        ke = Z.far;
      (f.texture !== null && (f.depthNear > 0 && (ge = f.depthNear), f.depthFar > 0 && (ke = f.depthFar)),
        (S.near = E.near = C.near = ge),
        (S.far = E.far = C.far = ke),
        (k !== S.near || q !== S.far) &&
          (s.updateRenderState({ depthNear: S.near, depthFar: S.far }), (k = S.near), (q = S.far)),
        (C.layers.mask = Z.layers.mask | 2),
        (E.layers.mask = Z.layers.mask | 4),
        (S.layers.mask = C.layers.mask | E.layers.mask));
      const we = Z.parent,
        da = S.cameras;
      W(S, we);
      for (let xa = 0; xa < da.length; xa++) W(da[xa], we);
      (da.length === 2 ? N(S, C, E) : S.projectionMatrix.copy(C.projectionMatrix), ne(Z, S, we));
    };
    function ne(Z, ge, ke) {
      (ke === null
        ? Z.matrix.copy(ge.matrixWorld)
        : (Z.matrix.copy(ke.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(ge.matrixWorld)),
        Z.matrix.decompose(Z.position, Z.quaternion, Z.scale),
        Z.updateMatrixWorld(!0),
        Z.projectionMatrix.copy(ge.projectionMatrix),
        Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),
        Z.isPerspectiveCamera &&
          ((Z.fov = Tb * 2 * Math.atan(1 / Z.projectionMatrix.elements[5])), (Z.zoom = 1)));
    }
    ((this.getCamera = function () {
      return S;
    }),
      (this.getFoveation = function () {
        if (!(m === null && h === null)) return l;
      }),
      (this.setFoveation = function (Z) {
        ((l = Z),
          m !== null && (m.fixedFoveation = Z),
          h !== null && h.fixedFoveation !== void 0 && (h.fixedFoveation = Z));
      }),
      (this.hasDepthSensing = function () {
        return f.texture !== null;
      }),
      (this.getDepthSensingMesh = function () {
        return f.getMesh(S);
      }));
    let pe = null;
    function Pe(Z, ge) {
      if (((c = ge.getViewerPose(d || r)), (p = ge), c !== null)) {
        const ke = c.views;
        h !== null && (e.setRenderTargetFramebuffer(b, h.framebuffer), e.setRenderTarget(b));
        let we = !1;
        ke.length !== S.cameras.length && ((S.cameras.length = 0), (we = !0));
        for (let xa = 0; xa < ke.length; xa++) {
          const pa = ke[xa];
          let $a = null;
          if (h !== null) $a = h.getViewport(pa);
          else {
            const ye = u.getViewSubImage(m, pa);
            (($a = ye.viewport),
              xa === 0 &&
                (e.setRenderTargetTextures(
                  b,
                  ye.colorTexture,
                  m.ignoreDepthValues ? void 0 : ye.depthStencilTexture,
                ),
                e.setRenderTarget(b)));
          }
          let me = A[xa];
          (me === void 0 &&
            ((me = new PerspectiveCamera()),
            me.layers.enable(xa),
            (me.viewport = new Vector4()),
            (A[xa] = me)),
            me.matrix.fromArray(pa.transform.matrix),
            me.matrix.decompose(me.position, me.quaternion, me.scale),
            me.projectionMatrix.fromArray(pa.projectionMatrix),
            me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),
            me.viewport.set($a.x, $a.y, $a.width, $a.height),
            xa === 0 && (S.matrix.copy(me.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)),
            we === !0 && S.cameras.push(me));
        }
        const da = s.enabledFeatures;
        if (da && da.includes("depth-sensing")) {
          const xa = u.getDepthInformation(ke[0]);
          xa && xa.isValid && xa.texture && f.init(e, xa, s.renderState);
        }
      }
      for (let ke = 0; ke < x.length; ke++) {
        const we = y[ke],
          da = x[ke];
        we !== null && da !== void 0 && da.update(we, ge, d || r);
      }
      (pe && pe(Z, ge),
        ge.detectedPlanes && o.dispatchEvent({ type: "planesdetected", data: ge }),
        (p = null));
    }
    const Ue = new _E();
    (Ue.setAnimationLoop(Pe),
      (this.setAnimationLoop = function (Z) {
        pe = Z;
      }),
      (this.dispose = function () {}));
  }
}
const ji = new Euler();
const KH = new Matrix4();
function $H(t, e) {
  function a(v, g) {
    (v.matrixAutoUpdate === !0 && v.updateMatrix(), g.value.copy(v.matrix));
  }
  function o(v, g) {
    (g.color.getRGB(v.fogColor.value, oE(t)),
      g.isFog
        ? ((v.fogNear.value = g.near), (v.fogFar.value = g.far))
        : g.isFogExp2 && (v.fogDensity.value = g.density));
  }
  function s(v, g, b, x, y) {
    g.isMeshBasicMaterial || g.isMeshLambertMaterial
      ? n(v, g)
      : g.isMeshToonMaterial
        ? (n(v, g), u(v, g))
        : g.isMeshPhongMaterial
          ? (n(v, g), c(v, g))
          : g.isMeshStandardMaterial
            ? (n(v, g), m(v, g), g.isMeshPhysicalMaterial && h(v, g, y))
            : g.isMeshMatcapMaterial
              ? (n(v, g), p(v, g))
              : g.isMeshDepthMaterial
                ? n(v, g)
                : g.isMeshDistanceMaterial
                  ? (n(v, g), f(v, g))
                  : g.isMeshNormalMaterial
                    ? n(v, g)
                    : g.isLineBasicMaterial
                      ? (r(v, g), g.isLineDashedMaterial && i(v, g))
                      : g.isPointsMaterial
                        ? l(v, g, b, x)
                        : g.isSpriteMaterial
                          ? d(v, g)
                          : g.isShadowMaterial
                            ? (v.color.value.copy(g.color), (v.opacity.value = g.opacity))
                            : g.isShaderMaterial && (g.uniformsNeedUpdate = !1);
  }
  function n(v, g) {
    ((v.opacity.value = g.opacity),
      g.color && v.diffuse.value.copy(g.color),
      g.emissive && v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),
      g.map && ((v.map.value = g.map), a(g.map, v.mapTransform)),
      g.alphaMap && ((v.alphaMap.value = g.alphaMap), a(g.alphaMap, v.alphaMapTransform)),
      g.bumpMap &&
        ((v.bumpMap.value = g.bumpMap),
        a(g.bumpMap, v.bumpMapTransform),
        (v.bumpScale.value = g.bumpScale),
        g.side === Fs && (v.bumpScale.value *= -1)),
      g.normalMap &&
        ((v.normalMap.value = g.normalMap),
        a(g.normalMap, v.normalMapTransform),
        v.normalScale.value.copy(g.normalScale),
        g.side === Fs && v.normalScale.value.negate()),
      g.displacementMap &&
        ((v.displacementMap.value = g.displacementMap),
        a(g.displacementMap, v.displacementMapTransform),
        (v.displacementScale.value = g.displacementScale),
        (v.displacementBias.value = g.displacementBias)),
      g.emissiveMap && ((v.emissiveMap.value = g.emissiveMap), a(g.emissiveMap, v.emissiveMapTransform)),
      g.specularMap && ((v.specularMap.value = g.specularMap), a(g.specularMap, v.specularMapTransform)),
      g.alphaTest > 0 && (v.alphaTest.value = g.alphaTest));
    const b = e.get(g),
      x = b.envMap,
      y = b.envMapRotation;
    (x &&
      ((v.envMap.value = x),
      ji.copy(y),
      (ji.x *= -1),
      (ji.y *= -1),
      (ji.z *= -1),
      x.isCubeTexture && x.isRenderTargetTexture === !1 && ((ji.y *= -1), (ji.z *= -1)),
      v.envMapRotation.value.setFromMatrix4(KH.makeRotationFromEuler(ji)),
      (v.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1),
      (v.reflectivity.value = g.reflectivity),
      (v.ior.value = g.ior),
      (v.refractionRatio.value = g.refractionRatio)),
      g.lightMap &&
        ((v.lightMap.value = g.lightMap),
        (v.lightMapIntensity.value = g.lightMapIntensity),
        a(g.lightMap, v.lightMapTransform)),
      g.aoMap &&
        ((v.aoMap.value = g.aoMap),
        (v.aoMapIntensity.value = g.aoMapIntensity),
        a(g.aoMap, v.aoMapTransform)));
  }
  function r(v, g) {
    (v.diffuse.value.copy(g.color),
      (v.opacity.value = g.opacity),
      g.map && ((v.map.value = g.map), a(g.map, v.mapTransform)));
  }
  function i(v, g) {
    ((v.dashSize.value = g.dashSize),
      (v.totalSize.value = g.dashSize + g.gapSize),
      (v.scale.value = g.scale));
  }
  function l(v, g, b, x) {
    (v.diffuse.value.copy(g.color),
      (v.opacity.value = g.opacity),
      (v.size.value = g.size * b),
      (v.scale.value = x * 0.5),
      g.map && ((v.map.value = g.map), a(g.map, v.uvTransform)),
      g.alphaMap && ((v.alphaMap.value = g.alphaMap), a(g.alphaMap, v.alphaMapTransform)),
      g.alphaTest > 0 && (v.alphaTest.value = g.alphaTest));
  }
  function d(v, g) {
    (v.diffuse.value.copy(g.color),
      (v.opacity.value = g.opacity),
      (v.rotation.value = g.rotation),
      g.map && ((v.map.value = g.map), a(g.map, v.mapTransform)),
      g.alphaMap && ((v.alphaMap.value = g.alphaMap), a(g.alphaMap, v.alphaMapTransform)),
      g.alphaTest > 0 && (v.alphaTest.value = g.alphaTest));
  }
  function c(v, g) {
    (v.specular.value.copy(g.specular), (v.shininess.value = Math.max(g.shininess, 1e-4)));
  }
  function u(v, g) {
    g.gradientMap && (v.gradientMap.value = g.gradientMap);
  }
  function m(v, g) {
    ((v.metalness.value = g.metalness),
      g.metalnessMap && ((v.metalnessMap.value = g.metalnessMap), a(g.metalnessMap, v.metalnessMapTransform)),
      (v.roughness.value = g.roughness),
      g.roughnessMap && ((v.roughnessMap.value = g.roughnessMap), a(g.roughnessMap, v.roughnessMapTransform)),
      g.envMap && (v.envMapIntensity.value = g.envMapIntensity));
  }
  function h(v, g, b) {
    ((v.ior.value = g.ior),
      g.sheen > 0 &&
        (v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),
        (v.sheenRoughness.value = g.sheenRoughness),
        g.sheenColorMap &&
          ((v.sheenColorMap.value = g.sheenColorMap), a(g.sheenColorMap, v.sheenColorMapTransform)),
        g.sheenRoughnessMap &&
          ((v.sheenRoughnessMap.value = g.sheenRoughnessMap),
          a(g.sheenRoughnessMap, v.sheenRoughnessMapTransform))),
      g.clearcoat > 0 &&
        ((v.clearcoat.value = g.clearcoat),
        (v.clearcoatRoughness.value = g.clearcoatRoughness),
        g.clearcoatMap &&
          ((v.clearcoatMap.value = g.clearcoatMap), a(g.clearcoatMap, v.clearcoatMapTransform)),
        g.clearcoatRoughnessMap &&
          ((v.clearcoatRoughnessMap.value = g.clearcoatRoughnessMap),
          a(g.clearcoatRoughnessMap, v.clearcoatRoughnessMapTransform)),
        g.clearcoatNormalMap &&
          ((v.clearcoatNormalMap.value = g.clearcoatNormalMap),
          a(g.clearcoatNormalMap, v.clearcoatNormalMapTransform),
          v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),
          g.side === Fs && v.clearcoatNormalScale.value.negate())),
      g.dispersion > 0 && (v.dispersion.value = g.dispersion),
      g.iridescence > 0 &&
        ((v.iridescence.value = g.iridescence),
        (v.iridescenceIOR.value = g.iridescenceIOR),
        (v.iridescenceThicknessMinimum.value = g.iridescenceThicknessRange[0]),
        (v.iridescenceThicknessMaximum.value = g.iridescenceThicknessRange[1]),
        g.iridescenceMap &&
          ((v.iridescenceMap.value = g.iridescenceMap), a(g.iridescenceMap, v.iridescenceMapTransform)),
        g.iridescenceThicknessMap &&
          ((v.iridescenceThicknessMap.value = g.iridescenceThicknessMap),
          a(g.iridescenceThicknessMap, v.iridescenceThicknessMapTransform))),
      g.transmission > 0 &&
        ((v.transmission.value = g.transmission),
        (v.transmissionSamplerMap.value = b.texture),
        v.transmissionSamplerSize.value.set(b.width, b.height),
        g.transmissionMap &&
          ((v.transmissionMap.value = g.transmissionMap), a(g.transmissionMap, v.transmissionMapTransform)),
        (v.thickness.value = g.thickness),
        g.thicknessMap &&
          ((v.thicknessMap.value = g.thicknessMap), a(g.thicknessMap, v.thicknessMapTransform)),
        (v.attenuationDistance.value = g.attenuationDistance),
        v.attenuationColor.value.copy(g.attenuationColor)),
      g.anisotropy > 0 &&
        (v.anisotropyVector.value.set(
          g.anisotropy * Math.cos(g.anisotropyRotation),
          g.anisotropy * Math.sin(g.anisotropyRotation),
        ),
        g.anisotropyMap &&
          ((v.anisotropyMap.value = g.anisotropyMap), a(g.anisotropyMap, v.anisotropyMapTransform))),
      (v.specularIntensity.value = g.specularIntensity),
      v.specularColor.value.copy(g.specularColor),
      g.specularColorMap &&
        ((v.specularColorMap.value = g.specularColorMap), a(g.specularColorMap, v.specularColorMapTransform)),
      g.specularIntensityMap &&
        ((v.specularIntensityMap.value = g.specularIntensityMap),
        a(g.specularIntensityMap, v.specularIntensityMapTransform)));
  }
  function p(v, g) {
    g.matcap && (v.matcap.value = g.matcap);
  }
  function f(v, g) {
    const b = e.get(g).light;
    (v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),
      (v.nearDistance.value = b.shadow.camera.near),
      (v.farDistance.value = b.shadow.camera.far));
  }
  return { refreshFogUniforms: o, refreshMaterialUniforms: s };
}
function YH(t, e, a, o) {
  let s = {},
    n = {},
    r = [];
  const i = t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(b, x) {
    const y = x.program;
    o.uniformBlockBinding(b, y);
  }
  function d(b, x) {
    let y = s[b.id];
    y === void 0 && (p(b), (y = c(b)), (s[b.id] = y), b.addEventListener("dispose", v));
    const M = x.program;
    o.updateUBOMapping(b, M);
    const w = e.render.frame;
    n[b.id] !== w && (m(b), (n[b.id] = w));
  }
  function c(b) {
    const x = u();
    b.__bindingPointIndex = x;
    const y = t.createBuffer(),
      M = b.__size,
      w = b.usage;
    return (
      t.bindBuffer(t.UNIFORM_BUFFER, y),
      t.bufferData(t.UNIFORM_BUFFER, M, w),
      t.bindBuffer(t.UNIFORM_BUFFER, null),
      t.bindBufferBase(t.UNIFORM_BUFFER, x, y),
      y
    );
  }
  function u() {
    for (let b = 0; b < i; b++) if (r.indexOf(b) === -1) return (r.push(b), b);
    return (
      console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),
      0
    );
  }
  function m(b) {
    const x = s[b.id],
      y = b.uniforms,
      M = b.__cache;
    t.bindBuffer(t.UNIFORM_BUFFER, x);
    for (let w = 0, C = y.length; w < C; w++) {
      const E = Array.isArray(y[w]) ? y[w] : [y[w]];
      for (let A = 0, S = E.length; A < S; A++) {
        const k = E[A];
        if (h(k, w, A, M) === !0) {
          const q = k.__offset,
            R = Array.isArray(k.value) ? k.value : [k.value];
          let I = 0;
          for (let H = 0; H < R.length; H++) {
            const j = R[H],
              G = f(j);
            typeof j == "number" || typeof j == "boolean"
              ? ((k.__data[0] = j), t.bufferSubData(t.UNIFORM_BUFFER, q + I, k.__data))
              : j.isMatrix3
                ? ((k.__data[0] = j.elements[0]),
                  (k.__data[1] = j.elements[1]),
                  (k.__data[2] = j.elements[2]),
                  (k.__data[3] = 0),
                  (k.__data[4] = j.elements[3]),
                  (k.__data[5] = j.elements[4]),
                  (k.__data[6] = j.elements[5]),
                  (k.__data[7] = 0),
                  (k.__data[8] = j.elements[6]),
                  (k.__data[9] = j.elements[7]),
                  (k.__data[10] = j.elements[8]),
                  (k.__data[11] = 0))
                : (j.toArray(k.__data, I), (I += G.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          t.bufferSubData(t.UNIFORM_BUFFER, q, k.__data);
        }
      }
    }
    t.bindBuffer(t.UNIFORM_BUFFER, null);
  }
  function h(b, x, y, M) {
    const w = b.value,
      C = x + "_" + y;
    if (M[C] === void 0)
      return (typeof w == "number" || typeof w == "boolean" ? (M[C] = w) : (M[C] = w.clone()), !0);
    {
      const E = M[C];
      if (typeof w == "number" || typeof w == "boolean") {
        if (E !== w) return ((M[C] = w), !0);
      } else if (E.equals(w) === !1) return (E.copy(w), !0);
    }
    return !1;
  }
  function p(b) {
    const x = b.uniforms;
    let y = 0;
    const M = 16;
    for (let C = 0, E = x.length; C < E; C++) {
      const A = Array.isArray(x[C]) ? x[C] : [x[C]];
      for (let S = 0, k = A.length; S < k; S++) {
        const q = A[S],
          R = Array.isArray(q.value) ? q.value : [q.value];
        for (let I = 0, H = R.length; I < H; I++) {
          const j = R[I],
            G = f(j),
            N = y % M,
            W = N % G.boundary,
            ne = N + W;
          ((y += W),
            ne !== 0 && M - ne < G.storage && (y += M - ne),
            (q.__data = new Float32Array(G.storage / Float32Array.BYTES_PER_ELEMENT)),
            (q.__offset = y),
            (y += G.storage));
        }
      }
    }
    const w = y % M;
    return (w > 0 && (y += M - w), (b.__size = y), (b.__cache = {}), this);
  }
  function f(b) {
    const x = { boundary: 0, storage: 0 };
    return (
      typeof b == "number" || typeof b == "boolean"
        ? ((x.boundary = 4), (x.storage = 4))
        : b.isVector2
          ? ((x.boundary = 8), (x.storage = 8))
          : b.isVector3 || b.isColor
            ? ((x.boundary = 16), (x.storage = 12))
            : b.isVector4
              ? ((x.boundary = 16), (x.storage = 16))
              : b.isMatrix3
                ? ((x.boundary = 48), (x.storage = 48))
                : b.isMatrix4
                  ? ((x.boundary = 64), (x.storage = 64))
                  : b.isTexture
                    ? console.warn(
                        "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                      )
                    : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", b),
      x
    );
  }
  function v(b) {
    const x = b.target;
    x.removeEventListener("dispose", v);
    const y = r.indexOf(x.__bindingPointIndex);
    (r.splice(y, 1), t.deleteBuffer(s[x.id]), delete s[x.id], delete n[x.id]);
  }
  function g() {
    for (const b in s) t.deleteBuffer(s[b]);
    ((r = []), (s = {}), (n = {}));
  }
  return { bind: l, update: d, dispose: g };
}
class WebGLRenderer {
  constructor(e = {}) {
    const {
      canvas: a = oF(),
      context: o = null,
      depth: s = !0,
      stencil: n = !1,
      alpha: r = !1,
      antialias: i = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: d = !1,
      powerPreference: c = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: m = !1,
    } = e;
    this.isWebGLRenderer = !0;
    let h;
    if (o !== null) {
      if (typeof WebGLRenderingContext < "u" && o instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      h = o.getContextAttributes().alpha;
    } else h = r;
    const p = new Uint32Array(4),
      f = new Int32Array(4);
    let v = null,
      g = null;
    const b = [],
      x = [];
    ((this.domElement = a),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this._outputColorSpace = fn),
      (this.toneMapping = hi),
      (this.toneMappingExposure = 1));
    const y = this;
    let M = !1,
      w = 0,
      C = 0,
      E = null,
      A = -1,
      S = null;
    const k = new Vector4(),
      q = new Vector4();
    let R = null;
    const I = new Color(0);
    let H = 0,
      j = a.width,
      G = a.height,
      N = 1,
      W = null,
      ne = null;
    const pe = new Vector4(0, 0, j, G),
      Pe = new Vector4(0, 0, j, G);
    let Ue = !1;
    const Z = new iE();
    let ge = !1,
      ke = !1;
    const we = new Matrix4(),
      da = new Matrix4(),
      xa = new Vector3(),
      pa = new Vector4(),
      $a = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let me = !1;
    function ye() {
      return E === null ? N : 1;
    }
    let B = o;
    function Ke(z, V) {
      return a.getContext(z, V);
    }
    try {
      const z = {
        alpha: !0,
        depth: s,
        stencil: n,
        antialias: i,
        premultipliedAlpha: l,
        preserveDrawingBuffer: d,
        powerPreference: c,
        failIfMajorPerformanceCaveat: u,
      };
      if (
        ("setAttribute" in a && a.setAttribute("data-engine", `three.js r${jy}`),
        a.addEventListener("webglcontextlost", ve, !1),
        a.addEventListener("webglcontextrestored", Ge, !1),
        a.addEventListener("webglcontextcreationerror", je, !1),
        B === null)
      ) {
        const V = "webgl2";
        if (((B = Ke(V, z)), B === null))
          throw Ke(V)
            ? new Error("Error creating WebGL context with your selected attributes.")
            : new Error("Error creating WebGL context.");
      }
    } catch (z) {
      throw (console.error("THREE.WebGLRenderer: " + z.message), z);
    }
    let _e, Ve, Ce, Sa, Ne, L, T, $, ce, be, ue, ta, qe, We, Ja, Se, Xe, wa, Pa, Je, ot, ja, Tt, O;
    function De() {
      ((_e = new n4(B)),
        _e.init(),
        (ja = new NH(B, _e)),
        (Ve = new ZI(B, _e, e, ja)),
        (Ce = new IH(B, _e)),
        Ve.reverseDepthBuffer && m && Ce.buffers.depth.setReversed(!0),
        (Sa = new l4(B)),
        (Ne = new AH()),
        (L = new HH(B, _e, Ce, Ne, Ve, ja, Sa)),
        (T = new a4(y)),
        ($ = new s4(y)),
        (ce = new fB(B)),
        (Tt = new JI(B, ce)),
        (be = new r4(B, ce, Sa, Tt)),
        (ue = new c4(B, be, ce, Sa)),
        (Pa = new d4(B, Ve, L)),
        (Se = new e4(Ne)),
        (ta = new CH(y, T, $, _e, Ve, Tt, Se)),
        (qe = new $H(y, Ne)),
        (We = new PH()),
        (Ja = new LH(_e)),
        (wa = new XI(y, T, $, Ce, ue, h, l)),
        (Xe = new BH(y, ue, Ve)),
        (O = new YH(B, Sa, Ve, Ce)),
        (Je = new QI(B, _e, Sa)),
        (ot = new i4(B, _e, Sa)),
        (Sa.programs = ta.programs),
        (y.capabilities = Ve),
        (y.extensions = _e),
        (y.properties = Ne),
        (y.renderLists = We),
        (y.shadowMap = Xe),
        (y.state = Ce),
        (y.info = Sa));
    }
    De();
    const re = new WH(y, B);
    ((this.xr = re),
      (this.getContext = function () {
        return B;
      }),
      (this.getContextAttributes = function () {
        return B.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        const z = _e.get("WEBGL_lose_context");
        z && z.loseContext();
      }),
      (this.forceContextRestore = function () {
        const z = _e.get("WEBGL_lose_context");
        z && z.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return N;
      }),
      (this.setPixelRatio = function (z) {
        z !== void 0 && ((N = z), this.setSize(j, G, !1));
      }),
      (this.getSize = function (z) {
        return z.set(j, G);
      }),
      (this.setSize = function (z, V, J = !0) {
        if (re.isPresenting) {
          console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        ((j = z),
          (G = V),
          (a.width = Math.floor(z * N)),
          (a.height = Math.floor(V * N)),
          J === !0 && ((a.style.width = z + "px"), (a.style.height = V + "px")),
          this.setViewport(0, 0, z, V));
      }),
      (this.getDrawingBufferSize = function (z) {
        return z.set(j * N, G * N).floor();
      }),
      (this.setDrawingBufferSize = function (z, V, J) {
        ((j = z),
          (G = V),
          (N = J),
          (a.width = Math.floor(z * J)),
          (a.height = Math.floor(V * J)),
          this.setViewport(0, 0, z, V));
      }),
      (this.getCurrentViewport = function (z) {
        return z.copy(k);
      }),
      (this.getViewport = function (z) {
        return z.copy(pe);
      }),
      (this.setViewport = function (z, V, J, ee) {
        (z.isVector4 ? pe.set(z.x, z.y, z.z, z.w) : pe.set(z, V, J, ee),
          Ce.viewport(k.copy(pe).multiplyScalar(N).round()));
      }),
      (this.getScissor = function (z) {
        return z.copy(Pe);
      }),
      (this.setScissor = function (z, V, J, ee) {
        (z.isVector4 ? Pe.set(z.x, z.y, z.z, z.w) : Pe.set(z, V, J, ee),
          Ce.scissor(q.copy(Pe).multiplyScalar(N).round()));
      }),
      (this.getScissorTest = function () {
        return Ue;
      }),
      (this.setScissorTest = function (z) {
        Ce.setScissorTest((Ue = z));
      }),
      (this.setOpaqueSort = function (z) {
        W = z;
      }),
      (this.setTransparentSort = function (z) {
        ne = z;
      }),
      (this.getClearColor = function (z) {
        return z.copy(wa.getClearColor());
      }),
      (this.setClearColor = function () {
        wa.setClearColor.apply(wa, arguments);
      }),
      (this.getClearAlpha = function () {
        return wa.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        wa.setClearAlpha.apply(wa, arguments);
      }),
      (this.clear = function (z = !0, V = !0, J = !0) {
        let ee = 0;
        if (z) {
          let U = !1;
          if (E !== null) {
            const xe = E.texture.format;
            U = xe === Ky || xe === Wy || xe === Uy;
          }
          if (U) {
            const xe = E.texture.type,
              Fe = xe === Br || xe === fl || xe === Ru || xe === Gd || xe === Gy || xe === Oy,
              $e = wa.getClearColor(),
              ea = wa.getClearAlpha(),
              ka = $e.r,
              za = $e.g,
              fa = $e.b;
            Fe
              ? ((p[0] = ka), (p[1] = za), (p[2] = fa), (p[3] = ea), B.clearBufferuiv(B.COLOR, 0, p))
              : ((f[0] = ka), (f[1] = za), (f[2] = fa), (f[3] = ea), B.clearBufferiv(B.COLOR, 0, f));
          } else ee |= B.COLOR_BUFFER_BIT;
        }
        (V && (ee |= B.DEPTH_BUFFER_BIT),
          J && ((ee |= B.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          B.clear(ee));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        (a.removeEventListener("webglcontextlost", ve, !1),
          a.removeEventListener("webglcontextrestored", Ge, !1),
          a.removeEventListener("webglcontextcreationerror", je, !1),
          wa.dispose(),
          We.dispose(),
          Ja.dispose(),
          Ne.dispose(),
          T.dispose(),
          $.dispose(),
          ue.dispose(),
          Tt.dispose(),
          O.dispose(),
          ta.dispose(),
          re.dispose(),
          re.removeEventListener("sessionstart", $1),
          re.removeEventListener("sessionend", Y1),
          ki.stop());
      }));
    function ve(z) {
      (z.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), (M = !0));
    }
    function Ge() {
      (console.log("THREE.WebGLRenderer: Context Restored."), (M = !1));
      const z = Sa.autoReset,
        V = Xe.enabled,
        J = Xe.autoUpdate,
        ee = Xe.needsUpdate,
        U = Xe.type;
      (De(), (Sa.autoReset = z), (Xe.enabled = V), (Xe.autoUpdate = J), (Xe.needsUpdate = ee), (Xe.type = U));
    }
    function je(z) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", z.statusMessage);
    }
    function La(z) {
      const V = z.target;
      (V.removeEventListener("dispose", La), $t(V));
    }
    function $t(z) {
      (as(z), Ne.remove(z));
    }
    function as(z) {
      const V = Ne.get(z).programs;
      V !== void 0 &&
        (V.forEach(function (J) {
          ta.releaseProgram(J);
        }),
        z.isShaderMaterial && ta.releaseShaderCache(z));
    }
    this.renderBufferDirect = function (z, V, J, ee, U, xe) {
      V === null && (V = $a);
      const Fe = U.isMesh && U.matrixWorld.determinant() < 0,
        $e = H5(z, V, J, ee, U);
      Ce.setMaterial(ee, Fe);
      let ea = J.index,
        ka = 1;
      if (ee.wireframe === !0) {
        if (((ea = be.getWireframeAttribute(J)), ea === void 0)) return;
        ka = 2;
      }
      const za = J.drawRange,
        fa = J.attributes.position;
      let lt = za.start * ka,
        gt = (za.start + za.count) * ka;
      (xe !== null && ((lt = Math.max(lt, xe.start * ka)), (gt = Math.min(gt, (xe.start + xe.count) * ka))),
        ea !== null
          ? ((lt = Math.max(lt, 0)), (gt = Math.min(gt, ea.count)))
          : fa != null && ((lt = Math.max(lt, 0)), (gt = Math.min(gt, fa.count))));
      const mo = gt - lt;
      if (mo < 0 || mo === 1 / 0) return;
      Tt.setup(U, ee, $e, J, ea);
      let Yt,
        ht = Je;
      if ((ea !== null && ((Yt = ce.get(ea)), (ht = ot), ht.setIndex(Yt)), U.isMesh))
        ee.wireframe === !0
          ? (Ce.setLineWidth(ee.wireframeLinewidth * ye()), ht.setMode(B.LINES))
          : ht.setMode(B.TRIANGLES);
      else if (U.isLine) {
        let ya = ee.linewidth;
        (ya === void 0 && (ya = 1),
          Ce.setLineWidth(ya * ye()),
          U.isLineSegments
            ? ht.setMode(B.LINES)
            : U.isLineLoop
              ? ht.setMode(B.LINE_LOOP)
              : ht.setMode(B.LINE_STRIP));
      } else U.isPoints ? ht.setMode(B.POINTS) : U.isSprite && ht.setMode(B.TRIANGLES);
      if (U.isBatchedMesh)
        if (U._multiDrawInstances !== null)
          ht.renderMultiDrawInstances(
            U._multiDrawStarts,
            U._multiDrawCounts,
            U._multiDrawCount,
            U._multiDrawInstances,
          );
        else if (_e.get("WEBGL_multi_draw"))
          ht.renderMultiDraw(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount);
        else {
          const ya = U._multiDrawStarts,
            Ko = U._multiDrawCounts,
            vt = U._multiDrawCount,
            En = ea ? ce.get(ea).bytesPerElement : 1,
            Al = Ne.get(ee).currentProgram.getUniforms();
          for (let Os = 0; Os < vt; Os++) (Al.setValue(B, "_gl_DrawID", Os), ht.render(ya[Os] / En, Ko[Os]));
        }
      else if (U.isInstancedMesh) ht.renderInstances(lt, mo, U.count);
      else if (J.isInstancedBufferGeometry) {
        const ya = J._maxInstanceCount !== void 0 ? J._maxInstanceCount : 1 / 0,
          Ko = Math.min(J.instanceCount, ya);
        ht.renderInstances(lt, mo, Ko);
      } else ht.render(lt, mo);
    };
    function xt(z, V, J) {
      z.transparent === !0 && z.side === ua && z.forceSinglePass === !1
        ? ((z.side = Fs),
          (z.needsUpdate = !0),
          bm(z, V, J),
          (z.side = fi),
          (z.needsUpdate = !0),
          bm(z, V, J),
          (z.side = ua))
        : bm(z, V, J);
    }
    ((this.compile = function (z, V, J = null) {
      (J === null && (J = z),
        (g = Ja.get(J)),
        g.init(V),
        x.push(g),
        J.traverseVisible(function (U) {
          U.isLight && U.layers.test(V.layers) && (g.pushLight(U), U.castShadow && g.pushShadow(U));
        }),
        z !== J &&
          z.traverseVisible(function (U) {
            U.isLight && U.layers.test(V.layers) && (g.pushLight(U), U.castShadow && g.pushShadow(U));
          }),
        g.setupLights());
      const ee = new Set();
      return (
        z.traverse(function (U) {
          if (!(U.isMesh || U.isPoints || U.isLine || U.isSprite)) return;
          const xe = U.material;
          if (xe)
            if (Array.isArray(xe))
              for (let Fe = 0; Fe < xe.length; Fe++) {
                const $e = xe[Fe];
                (xt($e, J, U), ee.add($e));
              }
            else (xt(xe, J, U), ee.add(xe));
        }),
        x.pop(),
        (g = null),
        ee
      );
    }),
      (this.compileAsync = function (z, V, J = null) {
        const ee = this.compile(z, V, J);
        return new Promise((U) => {
          function xe() {
            if (
              (ee.forEach(function (Fe) {
                Ne.get(Fe).currentProgram.isReady() && ee.delete(Fe);
              }),
              ee.size === 0)
            ) {
              U(z);
              return;
            }
            setTimeout(xe, 10);
          }
          _e.get("KHR_parallel_shader_compile") !== null ? xe() : setTimeout(xe, 10);
        });
      }));
    let An = null;
    function ur(z) {
      An && An(z);
    }
    function $1() {
      ki.stop();
    }
    function Y1() {
      ki.start();
    }
    const ki = new _E();
    (ki.setAnimationLoop(ur),
      typeof self < "u" && ki.setContext(self),
      (this.setAnimationLoop = function (z) {
        ((An = z), re.setAnimationLoop(z), z === null ? ki.stop() : ki.start());
      }),
      re.addEventListener("sessionstart", $1),
      re.addEventListener("sessionend", Y1),
      (this.render = function (z, V) {
        if (V !== void 0 && V.isCamera !== !0) {
          console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (M === !0) return;
        if (
          (z.matrixWorldAutoUpdate === !0 && z.updateMatrixWorld(),
          V.parent === null && V.matrixWorldAutoUpdate === !0 && V.updateMatrixWorld(),
          re.enabled === !0 &&
            re.isPresenting === !0 &&
            (re.cameraAutoUpdate === !0 && re.updateCamera(V), (V = re.getCamera())),
          z.isScene === !0 && z.onBeforeRender(y, z, V, E),
          (g = Ja.get(z, x.length)),
          g.init(V),
          x.push(g),
          da.multiplyMatrices(V.projectionMatrix, V.matrixWorldInverse),
          Z.setFromProjectionMatrix(da),
          (ke = this.localClippingEnabled),
          (ge = Se.init(this.clippingPlanes, ke)),
          (v = We.get(z, b.length)),
          v.init(),
          b.push(v),
          re.enabled === !0 && re.isPresenting === !0)
        ) {
          const xe = y.xr.getDepthSensingMesh();
          xe !== null && Qf(xe, V, -1 / 0, y.sortObjects);
        }
        (Qf(z, V, 0, y.sortObjects),
          v.finish(),
          y.sortObjects === !0 && v.sort(W, ne),
          (me = re.enabled === !1 || re.isPresenting === !1 || re.hasDepthSensing() === !1),
          me && wa.addToRenderList(v, z),
          this.info.render.frame++,
          ge === !0 && Se.beginShadows());
        const J = g.state.shadowsArray;
        (Xe.render(J, z, V), ge === !0 && Se.endShadows(), this.info.autoReset === !0 && this.info.reset());
        const ee = v.opaque,
          U = v.transmissive;
        if ((g.setupLights(), V.isArrayCamera)) {
          const xe = V.cameras;
          if (U.length > 0)
            for (let Fe = 0, $e = xe.length; Fe < $e; Fe++) {
              const ea = xe[Fe];
              J1(ee, U, z, ea);
            }
          me && wa.render(z);
          for (let Fe = 0, $e = xe.length; Fe < $e; Fe++) {
            const ea = xe[Fe];
            X1(v, z, ea, ea.viewport);
          }
        } else (U.length > 0 && J1(ee, U, z, V), me && wa.render(z), X1(v, z, V));
        (E !== null && (L.updateMultisampleRenderTarget(E), L.updateRenderTargetMipmap(E)),
          z.isScene === !0 && z.onAfterRender(y, z, V),
          Tt.resetDefaultState(),
          (A = -1),
          (S = null),
          x.pop(),
          x.length > 0
            ? ((g = x[x.length - 1]), ge === !0 && Se.setGlobalState(y.clippingPlanes, g.state.camera))
            : (g = null),
          b.pop(),
          b.length > 0 ? (v = b[b.length - 1]) : (v = null));
      }));
    function Qf(z, V, J, ee) {
      if (z.visible === !1) return;
      if (z.layers.test(V.layers)) {
        if (z.isGroup) J = z.renderOrder;
        else if (z.isLOD) z.autoUpdate === !0 && z.update(V);
        else if (z.isLight) (g.pushLight(z), z.castShadow && g.pushShadow(z));
        else if (z.isSprite) {
          if (!z.frustumCulled || Z.intersectsSprite(z)) {
            ee && pa.setFromMatrixPosition(z.matrixWorld).applyMatrix4(da);
            const Fe = ue.update(z),
              $e = z.material;
            $e.visible && v.push(z, Fe, $e, J, pa.z, null);
          }
        } else if ((z.isMesh || z.isLine || z.isPoints) && (!z.frustumCulled || Z.intersectsObject(z))) {
          const Fe = ue.update(z),
            $e = z.material;
          if (
            (ee &&
              (z.boundingSphere !== void 0
                ? (z.boundingSphere === null && z.computeBoundingSphere(), pa.copy(z.boundingSphere.center))
                : (Fe.boundingSphere === null && Fe.computeBoundingSphere(),
                  pa.copy(Fe.boundingSphere.center)),
              pa.applyMatrix4(z.matrixWorld).applyMatrix4(da)),
            Array.isArray($e))
          ) {
            const ea = Fe.groups;
            for (let ka = 0, za = ea.length; ka < za; ka++) {
              const fa = ea[ka],
                lt = $e[fa.materialIndex];
              lt && lt.visible && v.push(z, Fe, lt, J, pa.z, fa);
            }
          } else $e.visible && v.push(z, Fe, $e, J, pa.z, null);
        }
      }
      const xe = z.children;
      for (let Fe = 0, $e = xe.length; Fe < $e; Fe++) Qf(xe[Fe], V, J, ee);
    }
    function X1(z, V, J, ee) {
      const U = z.opaque,
        xe = z.transmissive,
        Fe = z.transparent;
      (g.setupLightsView(J),
        ge === !0 && Se.setGlobalState(y.clippingPlanes, J),
        ee && Ce.viewport(k.copy(ee)),
        U.length > 0 && vm(U, V, J),
        xe.length > 0 && vm(xe, V, J),
        Fe.length > 0 && vm(Fe, V, J),
        Ce.buffers.depth.setTest(!0),
        Ce.buffers.depth.setMask(!0),
        Ce.buffers.color.setMask(!0),
        Ce.setPolygonOffset(!1));
    }
    function J1(z, V, J, ee) {
      if ((J.isScene === !0 ? J.overrideMaterial : null) !== null) return;
      g.state.transmissionRenderTarget[ee.id] === void 0 &&
        (g.state.transmissionRenderTarget[ee.id] = new WebGLRenderTarget(1, 1, {
          generateMipmaps: !0,
          type: _e.has("EXT_color_buffer_half_float") || _e.has("EXT_color_buffer_float") ? $u : Br,
          minFilter: sl,
          samples: 4,
          stencilBuffer: n,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: dt.workingColorSpace,
        }));
      const xe = g.state.transmissionRenderTarget[ee.id],
        Fe = ee.viewport || k;
      xe.setSize(Fe.z, Fe.w);
      const $e = y.getRenderTarget();
      (y.setRenderTarget(xe),
        y.getClearColor(I),
        (H = y.getClearAlpha()),
        H < 1 && y.setClearColor(16777215, 0.5),
        y.clear(),
        me && wa.render(J));
      const ea = y.toneMapping;
      y.toneMapping = hi;
      const ka = ee.viewport;
      if (
        (ee.viewport !== void 0 && (ee.viewport = void 0),
        g.setupLightsView(ee),
        ge === !0 && Se.setGlobalState(y.clippingPlanes, ee),
        vm(z, J, ee),
        L.updateMultisampleRenderTarget(xe),
        L.updateRenderTargetMipmap(xe),
        _e.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let za = !1;
        for (let fa = 0, lt = V.length; fa < lt; fa++) {
          const gt = V[fa],
            mo = gt.object,
            Yt = gt.geometry,
            ht = gt.material,
            ya = gt.group;
          if (ht.side === ua && mo.layers.test(ee.layers)) {
            const Ko = ht.side;
            ((ht.side = Fs),
              (ht.needsUpdate = !0),
              Q1(mo, J, ee, Yt, ht, ya),
              (ht.side = Ko),
              (ht.needsUpdate = !0),
              (za = !0));
          }
        }
        za === !0 && (L.updateMultisampleRenderTarget(xe), L.updateRenderTargetMipmap(xe));
      }
      (y.setRenderTarget($e),
        y.setClearColor(I, H),
        ka !== void 0 && (ee.viewport = ka),
        (y.toneMapping = ea));
    }
    function vm(z, V, J) {
      const ee = V.isScene === !0 ? V.overrideMaterial : null;
      for (let U = 0, xe = z.length; U < xe; U++) {
        const Fe = z[U],
          $e = Fe.object,
          ea = Fe.geometry,
          ka = ee === null ? Fe.material : ee,
          za = Fe.group;
        $e.layers.test(J.layers) && Q1($e, V, J, ea, ka, za);
      }
    }
    function Q1(z, V, J, ee, U, xe) {
      (z.onBeforeRender(y, V, J, ee, U, xe),
        z.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse, z.matrixWorld),
        z.normalMatrix.getNormalMatrix(z.modelViewMatrix),
        U.onBeforeRender(y, V, J, ee, z, xe),
        U.transparent === !0 && U.side === ua && U.forceSinglePass === !1
          ? ((U.side = Fs),
            (U.needsUpdate = !0),
            y.renderBufferDirect(J, V, ee, U, z, xe),
            (U.side = fi),
            (U.needsUpdate = !0),
            y.renderBufferDirect(J, V, ee, U, z, xe),
            (U.side = ua))
          : y.renderBufferDirect(J, V, ee, U, z, xe),
        z.onAfterRender(y, V, J, ee, U, xe));
    }
    function bm(z, V, J) {
      V.isScene !== !0 && (V = $a);
      const ee = Ne.get(z),
        U = g.state.lights,
        xe = g.state.shadowsArray,
        Fe = U.state.version,
        $e = ta.getParameters(z, U.state, xe, V, J),
        ea = ta.getProgramCacheKey($e);
      let ka = ee.programs;
      ((ee.environment = z.isMeshStandardMaterial ? V.environment : null),
        (ee.fog = V.fog),
        (ee.envMap = (z.isMeshStandardMaterial ? $ : T).get(z.envMap || ee.environment)),
        (ee.envMapRotation =
          ee.environment !== null && z.envMap === null ? V.environmentRotation : z.envMapRotation),
        ka === void 0 && (z.addEventListener("dispose", La), (ka = new Map()), (ee.programs = ka)));
      let za = ka.get(ea);
      if (za !== void 0) {
        if (ee.currentProgram === za && ee.lightsStateVersion === Fe) return (e_(z, $e), za);
      } else
        (($e.uniforms = ta.getUniforms(z)),
          z.onBeforeCompile($e, y),
          (za = ta.acquireProgram($e, ea)),
          ka.set(ea, za),
          (ee.uniforms = $e.uniforms));
      const fa = ee.uniforms;
      return (
        ((!z.isShaderMaterial && !z.isRawShaderMaterial) || z.clipping === !0) &&
          (fa.clippingPlanes = Se.uniform),
        e_(z, $e),
        (ee.needsLights = G5(z)),
        (ee.lightsStateVersion = Fe),
        ee.needsLights &&
          ((fa.ambientLightColor.value = U.state.ambient),
          (fa.lightProbe.value = U.state.probe),
          (fa.directionalLights.value = U.state.directional),
          (fa.directionalLightShadows.value = U.state.directionalShadow),
          (fa.spotLights.value = U.state.spot),
          (fa.spotLightShadows.value = U.state.spotShadow),
          (fa.rectAreaLights.value = U.state.rectArea),
          (fa.ltc_1.value = U.state.rectAreaLTC1),
          (fa.ltc_2.value = U.state.rectAreaLTC2),
          (fa.pointLights.value = U.state.point),
          (fa.pointLightShadows.value = U.state.pointShadow),
          (fa.hemisphereLights.value = U.state.hemi),
          (fa.directionalShadowMap.value = U.state.directionalShadowMap),
          (fa.directionalShadowMatrix.value = U.state.directionalShadowMatrix),
          (fa.spotShadowMap.value = U.state.spotShadowMap),
          (fa.spotLightMatrix.value = U.state.spotLightMatrix),
          (fa.spotLightMap.value = U.state.spotLightMap),
          (fa.pointShadowMap.value = U.state.pointShadowMap),
          (fa.pointShadowMatrix.value = U.state.pointShadowMatrix)),
        (ee.currentProgram = za),
        (ee.uniformsList = null),
        za
      );
    }
    function Z1(z) {
      if (z.uniformsList === null) {
        const V = z.currentProgram.getUniforms();
        z.uniformsList = Mp.seqWithValue(V.seq, z.uniforms);
      }
      return z.uniformsList;
    }
    function e_(z, V) {
      const J = Ne.get(z);
      ((J.outputColorSpace = V.outputColorSpace),
        (J.batching = V.batching),
        (J.batchingColor = V.batchingColor),
        (J.instancing = V.instancing),
        (J.instancingColor = V.instancingColor),
        (J.instancingMorph = V.instancingMorph),
        (J.skinning = V.skinning),
        (J.morphTargets = V.morphTargets),
        (J.morphNormals = V.morphNormals),
        (J.morphColors = V.morphColors),
        (J.morphTargetsCount = V.morphTargetsCount),
        (J.numClippingPlanes = V.numClippingPlanes),
        (J.numIntersection = V.numClipIntersection),
        (J.vertexAlphas = V.vertexAlphas),
        (J.vertexTangents = V.vertexTangents),
        (J.toneMapping = V.toneMapping));
    }
    function H5(z, V, J, ee, U) {
      (V.isScene !== !0 && (V = $a), L.resetTextureUnits());
      const xe = V.fog,
        Fe = ee.isMeshStandardMaterial ? V.environment : null,
        $e = E === null ? y.outputColorSpace : E.isXRRenderTarget === !0 ? E.texture.colorSpace : gl,
        ea = (ee.isMeshStandardMaterial ? $ : T).get(ee.envMap || Fe),
        ka = ee.vertexColors === !0 && !!J.attributes.color && J.attributes.color.itemSize === 4,
        za = !!J.attributes.tangent && (!!ee.normalMap || ee.anisotropy > 0),
        fa = !!J.morphAttributes.position,
        lt = !!J.morphAttributes.normal,
        gt = !!J.morphAttributes.color;
      let mo = hi;
      ee.toneMapped && (E === null || E.isXRRenderTarget === !0) && (mo = y.toneMapping);
      const Yt = J.morphAttributes.position || J.morphAttributes.normal || J.morphAttributes.color,
        ht = Yt !== void 0 ? Yt.length : 0,
        ya = Ne.get(ee),
        Ko = g.state.lights;
      if (ge === !0 && (ke === !0 || z !== S)) {
        const vs = z === S && ee.id === A;
        Se.setState(ee, z, vs);
      }
      let vt = !1;
      ee.version === ya.__version
        ? ((ya.needsLights && ya.lightsStateVersion !== Ko.state.version) ||
            ya.outputColorSpace !== $e ||
            (U.isBatchedMesh && ya.batching === !1) ||
            (!U.isBatchedMesh && ya.batching === !0) ||
            (U.isBatchedMesh && ya.batchingColor === !0 && U.colorTexture === null) ||
            (U.isBatchedMesh && ya.batchingColor === !1 && U.colorTexture !== null) ||
            (U.isInstancedMesh && ya.instancing === !1) ||
            (!U.isInstancedMesh && ya.instancing === !0) ||
            (U.isSkinnedMesh && ya.skinning === !1) ||
            (!U.isSkinnedMesh && ya.skinning === !0) ||
            (U.isInstancedMesh && ya.instancingColor === !0 && U.instanceColor === null) ||
            (U.isInstancedMesh && ya.instancingColor === !1 && U.instanceColor !== null) ||
            (U.isInstancedMesh && ya.instancingMorph === !0 && U.morphTexture === null) ||
            (U.isInstancedMesh && ya.instancingMorph === !1 && U.morphTexture !== null) ||
            ya.envMap !== ea ||
            (ee.fog === !0 && ya.fog !== xe) ||
            (ya.numClippingPlanes !== void 0 &&
              (ya.numClippingPlanes !== Se.numPlanes || ya.numIntersection !== Se.numIntersection)) ||
            ya.vertexAlphas !== ka ||
            ya.vertexTangents !== za ||
            ya.morphTargets !== fa ||
            ya.morphNormals !== lt ||
            ya.morphColors !== gt ||
            ya.toneMapping !== mo ||
            ya.morphTargetsCount !== ht) &&
          (vt = !0)
        : ((vt = !0), (ya.__version = ee.version));
      let En = ya.currentProgram;
      vt === !0 && (En = bm(ee, V, U));
      let Al = !1,
        Os = !1,
        vc = !1;
      const Bt = En.getUniforms(),
        ln = ya.uniforms;
      if (
        (Ce.useProgram(En.program) && ((Al = !0), (Os = !0), (vc = !0)),
        ee.id !== A && ((A = ee.id), (Os = !0)),
        Al || S !== z)
      ) {
        (Ce.buffers.depth.getReversed()
          ? (we.copy(z.projectionMatrix), nF(we), rF(we), Bt.setValue(B, "projectionMatrix", we))
          : Bt.setValue(B, "projectionMatrix", z.projectionMatrix),
          Bt.setValue(B, "viewMatrix", z.matrixWorldInverse));
        const Ps = Bt.map.cameraPosition;
        (Ps !== void 0 && Ps.setValue(B, xa.setFromMatrixPosition(z.matrixWorld)),
          Ve.logarithmicDepthBuffer && Bt.setValue(B, "logDepthBufFC", 2 / (Math.log(z.far + 1) / Math.LN2)),
          (ee.isMeshPhongMaterial ||
            ee.isMeshToonMaterial ||
            ee.isMeshLambertMaterial ||
            ee.isMeshBasicMaterial ||
            ee.isMeshStandardMaterial ||
            ee.isShaderMaterial) &&
            Bt.setValue(B, "isOrthographic", z.isOrthographicCamera === !0),
          S !== z && ((S = z), (Os = !0), (vc = !0)));
      }
      if (U.isSkinnedMesh) {
        (Bt.setOptional(B, U, "bindMatrix"), Bt.setOptional(B, U, "bindMatrixInverse"));
        const vs = U.skeleton;
        vs &&
          (vs.boneTexture === null && vs.computeBoneTexture(),
          Bt.setValue(B, "boneTexture", vs.boneTexture, L));
      }
      U.isBatchedMesh &&
        (Bt.setOptional(B, U, "batchingTexture"),
        Bt.setValue(B, "batchingTexture", U._matricesTexture, L),
        Bt.setOptional(B, U, "batchingIdTexture"),
        Bt.setValue(B, "batchingIdTexture", U._indirectTexture, L),
        Bt.setOptional(B, U, "batchingColorTexture"),
        U._colorsTexture !== null && Bt.setValue(B, "batchingColorTexture", U._colorsTexture, L));
      const dn = J.morphAttributes;
      if (
        ((dn.position !== void 0 || dn.normal !== void 0 || dn.color !== void 0) && Pa.update(U, J, En),
        (Os || ya.receiveShadow !== U.receiveShadow) &&
          ((ya.receiveShadow = U.receiveShadow), Bt.setValue(B, "receiveShadow", U.receiveShadow)),
        ee.isMeshGouraudMaterial &&
          ee.envMap !== null &&
          ((ln.envMap.value = ea),
          (ln.flipEnvMap.value = ea.isCubeTexture && ea.isRenderTargetTexture === !1 ? -1 : 1)),
        ee.isMeshStandardMaterial &&
          ee.envMap === null &&
          V.environment !== null &&
          (ln.envMapIntensity.value = V.environmentIntensity),
        Os &&
          (Bt.setValue(B, "toneMappingExposure", y.toneMappingExposure),
          ya.needsLights && N5(ln, vc),
          xe && ee.fog === !0 && qe.refreshFogUniforms(ln, xe),
          qe.refreshMaterialUniforms(ln, ee, N, G, g.state.transmissionRenderTarget[z.id]),
          Mp.upload(B, Z1(ya), ln, L)),
        ee.isShaderMaterial &&
          ee.uniformsNeedUpdate === !0 &&
          (Mp.upload(B, Z1(ya), ln, L), (ee.uniformsNeedUpdate = !1)),
        ee.isSpriteMaterial && Bt.setValue(B, "center", U.center),
        Bt.setValue(B, "modelViewMatrix", U.modelViewMatrix),
        Bt.setValue(B, "normalMatrix", U.normalMatrix),
        Bt.setValue(B, "modelMatrix", U.matrixWorld),
        ee.isShaderMaterial || ee.isRawShaderMaterial)
      ) {
        const vs = ee.uniformsGroups;
        for (let Ps = 0, Zf = vs.length; Ps < Zf; Ps++) {
          const Ti = vs[Ps];
          (O.update(Ti, En), O.bind(Ti, En));
        }
      }
      return En;
    }
    function N5(z, V) {
      ((z.ambientLightColor.needsUpdate = V),
        (z.lightProbe.needsUpdate = V),
        (z.directionalLights.needsUpdate = V),
        (z.directionalLightShadows.needsUpdate = V),
        (z.pointLights.needsUpdate = V),
        (z.pointLightShadows.needsUpdate = V),
        (z.spotLights.needsUpdate = V),
        (z.spotLightShadows.needsUpdate = V),
        (z.rectAreaLights.needsUpdate = V),
        (z.hemisphereLights.needsUpdate = V));
    }
    function G5(z) {
      return (
        z.isMeshLambertMaterial ||
        z.isMeshToonMaterial ||
        z.isMeshPhongMaterial ||
        z.isMeshStandardMaterial ||
        z.isShadowMaterial ||
        (z.isShaderMaterial && z.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return w;
    }),
      (this.getActiveMipmapLevel = function () {
        return C;
      }),
      (this.getRenderTarget = function () {
        return E;
      }),
      (this.setRenderTargetTextures = function (z, V, J) {
        ((Ne.get(z.texture).__webglTexture = V), (Ne.get(z.depthTexture).__webglTexture = J));
        const ee = Ne.get(z);
        ((ee.__hasExternalTextures = !0),
          (ee.__autoAllocateDepthBuffer = J === void 0),
          ee.__autoAllocateDepthBuffer ||
            (_e.has("WEBGL_multisampled_render_to_texture") === !0 &&
              (console.warn(
                "THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided",
              ),
              (ee.__useRenderToTexture = !1))));
      }),
      (this.setRenderTargetFramebuffer = function (z, V) {
        const J = Ne.get(z);
        ((J.__webglFramebuffer = V), (J.__useDefaultFramebuffer = V === void 0));
      }),
      (this.setRenderTarget = function (z, V = 0, J = 0) {
        ((E = z), (w = V), (C = J));
        let ee = !0,
          U = null,
          xe = !1,
          Fe = !1;
        if (z) {
          const ea = Ne.get(z);
          if (ea.__useDefaultFramebuffer !== void 0) (Ce.bindFramebuffer(B.FRAMEBUFFER, null), (ee = !1));
          else if (ea.__webglFramebuffer === void 0) L.setupRenderTarget(z);
          else if (ea.__hasExternalTextures)
            L.rebindTextures(z, Ne.get(z.texture).__webglTexture, Ne.get(z.depthTexture).__webglTexture);
          else if (z.depthBuffer) {
            const fa = z.depthTexture;
            if (ea.__boundDepthTexture !== fa) {
              if (fa !== null && Ne.has(fa) && (z.width !== fa.image.width || z.height !== fa.image.height))
                throw new Error(
                  "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
                );
              L.setupDepthRenderbuffer(z);
            }
          }
          const ka = z.texture;
          (ka.isData3DTexture || ka.isDataArrayTexture || ka.isCompressedArrayTexture) && (Fe = !0);
          const za = Ne.get(z).__webglFramebuffer;
          (z.isWebGLCubeRenderTarget
            ? (Array.isArray(za[V]) ? (U = za[V][J]) : (U = za[V]), (xe = !0))
            : z.samples > 0 && L.useMultisampledRTT(z) === !1
              ? (U = Ne.get(z).__webglMultisampledFramebuffer)
              : Array.isArray(za)
                ? (U = za[J])
                : (U = za),
            k.copy(z.viewport),
            q.copy(z.scissor),
            (R = z.scissorTest));
        } else (k.copy(pe).multiplyScalar(N).floor(), q.copy(Pe).multiplyScalar(N).floor(), (R = Ue));
        if (
          (Ce.bindFramebuffer(B.FRAMEBUFFER, U) && ee && Ce.drawBuffers(z, U),
          Ce.viewport(k),
          Ce.scissor(q),
          Ce.setScissorTest(R),
          xe)
        ) {
          const ea = Ne.get(z.texture);
          B.framebufferTexture2D(
            B.FRAMEBUFFER,
            B.COLOR_ATTACHMENT0,
            B.TEXTURE_CUBE_MAP_POSITIVE_X + V,
            ea.__webglTexture,
            J,
          );
        } else if (Fe) {
          const ea = Ne.get(z.texture),
            ka = V || 0;
          B.framebufferTextureLayer(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, ea.__webglTexture, J || 0, ka);
        }
        A = -1;
      }),
      (this.readRenderTargetPixels = function (z, V, J, ee, U, xe, Fe) {
        if (!(z && z.isWebGLRenderTarget)) {
          console.error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
          return;
        }
        let $e = Ne.get(z).__webglFramebuffer;
        if ((z.isWebGLCubeRenderTarget && Fe !== void 0 && ($e = $e[Fe]), $e)) {
          Ce.bindFramebuffer(B.FRAMEBUFFER, $e);
          try {
            const ea = z.texture,
              ka = ea.format,
              za = ea.type;
            if (!Ve.textureFormatReadable(ka)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
              );
              return;
            }
            if (!Ve.textureTypeReadable(za)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
              return;
            }
            V >= 0 &&
              V <= z.width - ee &&
              J >= 0 &&
              J <= z.height - U &&
              B.readPixels(V, J, ee, U, ja.convert(ka), ja.convert(za), xe);
          } finally {
            const ea = E !== null ? Ne.get(E).__webglFramebuffer : null;
            Ce.bindFramebuffer(B.FRAMEBUFFER, ea);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (z, V, J, ee, U, xe, Fe) {
        if (!(z && z.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let $e = Ne.get(z).__webglFramebuffer;
        if ((z.isWebGLCubeRenderTarget && Fe !== void 0 && ($e = $e[Fe]), $e)) {
          const ea = z.texture,
            ka = ea.format,
            za = ea.type;
          if (!Ve.textureFormatReadable(ka))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
            );
          if (!Ve.textureTypeReadable(za))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
            );
          if (V >= 0 && V <= z.width - ee && J >= 0 && J <= z.height - U) {
            Ce.bindFramebuffer(B.FRAMEBUFFER, $e);
            const fa = B.createBuffer();
            (B.bindBuffer(B.PIXEL_PACK_BUFFER, fa),
              B.bufferData(B.PIXEL_PACK_BUFFER, xe.byteLength, B.STREAM_READ),
              B.readPixels(V, J, ee, U, ja.convert(ka), ja.convert(za), 0));
            const lt = E !== null ? Ne.get(E).__webglFramebuffer : null;
            Ce.bindFramebuffer(B.FRAMEBUFFER, lt);
            const gt = B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              B.flush(),
              await sF(B, gt, 4),
              B.bindBuffer(B.PIXEL_PACK_BUFFER, fa),
              B.getBufferSubData(B.PIXEL_PACK_BUFFER, 0, xe),
              B.deleteBuffer(fa),
              B.deleteSync(gt),
              xe
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
        }
      }),
      (this.copyFramebufferToTexture = function (z, V = null, J = 0) {
        z.isTexture !== !0 &&
          (hd("WebGLRenderer: copyFramebufferToTexture function signature has changed."),
          (V = arguments[0] || null),
          (z = arguments[1]));
        const ee = Math.pow(2, -J),
          U = Math.floor(z.image.width * ee),
          xe = Math.floor(z.image.height * ee),
          Fe = V !== null ? V.x : 0,
          $e = V !== null ? V.y : 0;
        (L.setTexture2D(z, 0), B.copyTexSubImage2D(B.TEXTURE_2D, J, 0, 0, Fe, $e, U, xe), Ce.unbindTexture());
      }));
    const O5 = B.createFramebuffer(),
      V5 = B.createFramebuffer();
    ((this.copyTextureToTexture = function (z, V, J = null, ee = null, U = 0, xe = null) {
      (z.isTexture !== !0 &&
        (hd("WebGLRenderer: copyTextureToTexture function signature has changed."),
        (ee = arguments[0] || null),
        (z = arguments[1]),
        (V = arguments[2]),
        (xe = arguments[3] || 0),
        (J = null)),
        xe === null &&
          (U !== 0
            ? (hd(
                "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
              ),
              (xe = U),
              (U = 0))
            : (xe = 0)));
      let Fe, $e, ea, ka, za, fa, lt, gt, mo;
      const Yt = z.isCompressedTexture ? z.mipmaps[xe] : z.image;
      if (J !== null)
        ((Fe = J.max.x - J.min.x),
          ($e = J.max.y - J.min.y),
          (ea = J.isBox3 ? J.max.z - J.min.z : 1),
          (ka = J.min.x),
          (za = J.min.y),
          (fa = J.isBox3 ? J.min.z : 0));
      else {
        const dn = Math.pow(2, -U);
        ((Fe = Math.floor(Yt.width * dn)),
          ($e = Math.floor(Yt.height * dn)),
          z.isDataArrayTexture
            ? (ea = Yt.depth)
            : z.isData3DTexture
              ? (ea = Math.floor(Yt.depth * dn))
              : (ea = 1),
          (ka = 0),
          (za = 0),
          (fa = 0));
      }
      ee !== null ? ((lt = ee.x), (gt = ee.y), (mo = ee.z)) : ((lt = 0), (gt = 0), (mo = 0));
      const ht = ja.convert(V.format),
        ya = ja.convert(V.type);
      let Ko;
      (V.isData3DTexture
        ? (L.setTexture3D(V, 0), (Ko = B.TEXTURE_3D))
        : V.isDataArrayTexture || V.isCompressedArrayTexture
          ? (L.setTexture2DArray(V, 0), (Ko = B.TEXTURE_2D_ARRAY))
          : (L.setTexture2D(V, 0), (Ko = B.TEXTURE_2D)),
        B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL, V.flipY),
        B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL, V.premultiplyAlpha),
        B.pixelStorei(B.UNPACK_ALIGNMENT, V.unpackAlignment));
      const vt = B.getParameter(B.UNPACK_ROW_LENGTH),
        En = B.getParameter(B.UNPACK_IMAGE_HEIGHT),
        Al = B.getParameter(B.UNPACK_SKIP_PIXELS),
        Os = B.getParameter(B.UNPACK_SKIP_ROWS),
        vc = B.getParameter(B.UNPACK_SKIP_IMAGES);
      (B.pixelStorei(B.UNPACK_ROW_LENGTH, Yt.width),
        B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, Yt.height),
        B.pixelStorei(B.UNPACK_SKIP_PIXELS, ka),
        B.pixelStorei(B.UNPACK_SKIP_ROWS, za),
        B.pixelStorei(B.UNPACK_SKIP_IMAGES, fa));
      const Bt = z.isDataArrayTexture || z.isData3DTexture,
        ln = V.isDataArrayTexture || V.isData3DTexture;
      if (z.isDepthTexture) {
        const dn = Ne.get(z),
          vs = Ne.get(V),
          Ps = Ne.get(dn.__renderTarget),
          Zf = Ne.get(vs.__renderTarget);
        (Ce.bindFramebuffer(B.READ_FRAMEBUFFER, Ps.__webglFramebuffer),
          Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER, Zf.__webglFramebuffer));
        for (let Ti = 0; Ti < ea; Ti++)
          (Bt &&
            (B.framebufferTextureLayer(
              B.READ_FRAMEBUFFER,
              B.COLOR_ATTACHMENT0,
              Ne.get(z).__webglTexture,
              U,
              fa + Ti,
            ),
            B.framebufferTextureLayer(
              B.DRAW_FRAMEBUFFER,
              B.COLOR_ATTACHMENT0,
              Ne.get(V).__webglTexture,
              xe,
              mo + Ti,
            )),
            B.blitFramebuffer(ka, za, Fe, $e, lt, gt, Fe, $e, B.DEPTH_BUFFER_BIT, B.NEAREST));
        (Ce.bindFramebuffer(B.READ_FRAMEBUFFER, null), Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER, null));
      } else if (U !== 0 || z.isRenderTargetTexture || Ne.has(z)) {
        const dn = Ne.get(z),
          vs = Ne.get(V);
        (Ce.bindFramebuffer(B.READ_FRAMEBUFFER, O5), Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER, V5));
        for (let Ps = 0; Ps < ea; Ps++)
          (Bt
            ? B.framebufferTextureLayer(
                B.READ_FRAMEBUFFER,
                B.COLOR_ATTACHMENT0,
                dn.__webglTexture,
                U,
                fa + Ps,
              )
            : B.framebufferTexture2D(
                B.READ_FRAMEBUFFER,
                B.COLOR_ATTACHMENT0,
                B.TEXTURE_2D,
                dn.__webglTexture,
                U,
              ),
            ln
              ? B.framebufferTextureLayer(
                  B.DRAW_FRAMEBUFFER,
                  B.COLOR_ATTACHMENT0,
                  vs.__webglTexture,
                  xe,
                  mo + Ps,
                )
              : B.framebufferTexture2D(
                  B.DRAW_FRAMEBUFFER,
                  B.COLOR_ATTACHMENT0,
                  B.TEXTURE_2D,
                  vs.__webglTexture,
                  xe,
                ),
            U !== 0
              ? B.blitFramebuffer(ka, za, Fe, $e, lt, gt, Fe, $e, B.COLOR_BUFFER_BIT, B.NEAREST)
              : ln
                ? B.copyTexSubImage3D(Ko, xe, lt, gt, mo + Ps, ka, za, Fe, $e)
                : B.copyTexSubImage2D(Ko, xe, lt, gt, ka, za, Fe, $e));
        (Ce.bindFramebuffer(B.READ_FRAMEBUFFER, null), Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER, null));
      } else
        ln
          ? z.isDataTexture || z.isData3DTexture
            ? B.texSubImage3D(Ko, xe, lt, gt, mo, Fe, $e, ea, ht, ya, Yt.data)
            : V.isCompressedArrayTexture
              ? B.compressedTexSubImage3D(Ko, xe, lt, gt, mo, Fe, $e, ea, ht, Yt.data)
              : B.texSubImage3D(Ko, xe, lt, gt, mo, Fe, $e, ea, ht, ya, Yt)
          : z.isDataTexture
            ? B.texSubImage2D(B.TEXTURE_2D, xe, lt, gt, Fe, $e, ht, ya, Yt.data)
            : z.isCompressedTexture
              ? B.compressedTexSubImage2D(B.TEXTURE_2D, xe, lt, gt, Yt.width, Yt.height, ht, Yt.data)
              : B.texSubImage2D(B.TEXTURE_2D, xe, lt, gt, Fe, $e, ht, ya, Yt);
      (B.pixelStorei(B.UNPACK_ROW_LENGTH, vt),
        B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, En),
        B.pixelStorei(B.UNPACK_SKIP_PIXELS, Al),
        B.pixelStorei(B.UNPACK_SKIP_ROWS, Os),
        B.pixelStorei(B.UNPACK_SKIP_IMAGES, vc),
        xe === 0 && V.generateMipmaps && B.generateMipmap(Ko),
        Ce.unbindTexture());
    }),
      (this.copyTextureToTexture3D = function (z, V, J = null, ee = null, U = 0) {
        return (
          z.isTexture !== !0 &&
            (hd("WebGLRenderer: copyTextureToTexture3D function signature has changed."),
            (J = arguments[0] || null),
            (ee = arguments[1] || null),
            (z = arguments[2]),
            (V = arguments[3]),
            (U = arguments[4] || 0)),
          hd(
            'WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.',
          ),
          this.copyTextureToTexture(z, V, J, ee, U)
        );
      }),
      (this.initRenderTarget = function (z) {
        Ne.get(z).__webglFramebuffer === void 0 && L.setupRenderTarget(z);
      }),
      (this.initTexture = function (z) {
        (z.isCubeTexture
          ? L.setTextureCube(z, 0)
          : z.isData3DTexture
            ? L.setTexture3D(z, 0)
            : z.isDataArrayTexture || z.isCompressedArrayTexture
              ? L.setTexture2DArray(z, 0)
              : L.setTexture2D(z, 0),
          Ce.unbindTexture());
      }),
      (this.resetState = function () {
        ((w = 0), (C = 0), (E = null), Ce.reset(), Tt.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  get coordinateSystem() {
    return Ar;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const a = this.getContext();
    ((a.drawingBufferColorspace = dt._getDrawingBufferColorSpace(e)),
      (a.unpackColorSpace = dt._getUnpackColorSpace()));
  }
}

export { WebGLRenderer };
