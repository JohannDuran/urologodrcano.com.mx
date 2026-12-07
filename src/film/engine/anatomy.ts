import * as THREE from 'three'
import { noiseGLSL } from './shaders'

/**
 * Materiales anatómicos: PBR de three (luz de entorno, brillo húmedo, reflejos) con textura
 * procedural en el sombreador (ruido 3D): sin imágenes que descargar y sin costuras.
 */

export type Look = {
  /** Color base en dos tonos (el ruido mezcla entre ambos). */
  colorA: string
  colorB: string
  /** Color de los vasos superficiales y cuánto se notan (0 = sin vasos). */
  vein: string
  veins: number
  /** Frecuencia del relieve fino y fuerza (bump). */
  freq: number
  bump: number
  /** Relieve ancho (lóbulos, pliegues). */
  lobe: number
  roughness: number
  clearcoat: number
  /** Luz que "atraviesa" el tejido en los bordes (rojiza). */
  sss: string
  sssPower: number
  /** Cara interior (si el material se ve por dentro). */
  inner?: string
  sheen?: number
}

export type AnatomyMaterial = THREE.MeshPhysicalMaterial & { uniforms: Record<string, THREE.IUniform> }

const hot = new THREE.Color('#ff6fb0')

/** ¿Pantalla táctil? Menos octavas de ruido para cuidar la batería. */
const coarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches

export function anatomyMaterial(look: Look, opts: { cut?: number; seed?: number; shared?: Record<string, THREE.IUniform> } = {}): AnatomyMaterial {
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    roughness: look.roughness,
    metalness: 0,
    clearcoat: look.clearcoat,
    clearcoatRoughness: 0.18,
    sheen: look.sheen ?? 0.35,
    sheenRoughness: 0.5,
    sheenColor: new THREE.Color(look.sss),
    envMapIntensity: 0.85,
    transparent: true,
    side: opts.cut !== undefined ? THREE.DoubleSide : THREE.FrontSide,
  }) as AnatomyMaterial

  const u: Record<string, THREE.IUniform> = opts.shared ?? {
    uTime: { value: 0 },
    uBreath: { value: 1 },
    uGlow: { value: 0 },
    uAlpha: { value: 1 },
    uDim: { value: 0 },
  }
  const own: Record<string, THREE.IUniform> = {
    uA: { value: new THREE.Color(look.colorA) },
    uB: { value: new THREE.Color(look.colorB) },
    uVein: { value: new THREE.Color(look.vein) },
    uInner: { value: new THREE.Color(look.inner ?? look.colorB) },
    uSSS: { value: new THREE.Color(look.sss) },
    uHot: { value: hot.clone() },
    uCut: { value: opts.cut ?? 9 },
    uSeed: { value: opts.seed ?? 0 },
    uParams: { value: new THREE.Vector4(look.freq, look.bump, look.lobe, look.veins) },
    uSSSPower: { value: look.sssPower },
  }
  const all = { ...u, ...own }
  mat.uniforms = all

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, all)

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform float uBreath;
         varying vec3 vObj;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vObj = position;
         transformed += normal * sin(uTime * 1.25 + position.y * 2.2 + position.x * 1.6) * 0.012 * uBreath;`,
      )

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         #define OCT ${coarse ? 2 : 3}
         uniform float uGlow; uniform float uAlpha; uniform float uDim;
         uniform vec3 uA; uniform vec3 uB; uniform vec3 uVein; uniform vec3 uInner; uniform vec3 uSSS; uniform vec3 uHot;
         uniform float uCut; uniform float uSeed; uniform vec4 uParams; uniform float uSSSPower;
         uniform mat3 normalMatrix;
         varying vec3 vObj;
         ${noiseGLSL}`,
      )
      .replace(
        'void main() {',
        `void main() {
         if (vObj.z > uCut) discard;
         vec3 gObj = vec3(0.0);
         float nfx = 0.0;
         float cutEdge = 0.0;`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         {
           vec3 q = vObj * uParams.x + uSeed;
           vec4 nf = fbmd(q);
           vec4 lb = noised(vObj * 2.1 + uSeed * 1.7);
           nfx = nf.x;
           gObj = nf.yzw * uParams.x * uParams.y + lb.yzw * uParams.z;
           vec3 col = mix(uA, uB, clamp(nf.x * 1.5 + 0.5, 0.0, 1.0));
           // vasos superficiales: ramas finas (cresta del ruido)
           float vn = noised(vObj * (uParams.x * 0.55) + uSeed + 3.3).x;
           float vm = smoothstep(0.07, 0.0, abs(vn)) * uParams.w;
           float vn2 = noised(vObj * (uParams.x * 1.1) + uSeed + 8.1).x;
           vm += smoothstep(0.05, 0.0, abs(vn2)) * uParams.w * 0.55;
           col = mix(col, uVein, clamp(vm, 0.0, 1.0) * 0.85);
           if (!gl_FrontFacing) col = uInner * (0.8 + 0.4 * nf.x);
           // borde del corte: color claro del grosor de la corteza
           cutEdge = smoothstep(uCut - 0.022, uCut - 0.004, vObj.z) * step(vObj.z, uCut);
           col = mix(col, vec3(0.92, 0.66, 0.5), cutEdge * (uCut < 5.0 ? 1.0 : 0.0));
           diffuseColor.rgb = col;
         }`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         roughnessFactor = clamp(roughnessFactor + nfx * 0.22, 0.06, 1.0);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
         {
           vec3 gv = normalMatrix * gObj;
           gv -= dot(gv, normal) * normal;
           normal = normalize(normal - gv);
         }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         {
           float fr = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), uSSSPower);
           totalEmissiveRadiance += uSSS * fr * 0.34;
           totalEmissiveRadiance += uHot * uGlow * (0.22 + fr * 1.2);
         }`,
      )
      .replace(
        '#include <opaque_fragment>',
        `outgoingLight *= mix(1.0, 0.3, uDim);
         diffuseColor.a *= uAlpha * mix(1.0, 0.3, uDim);
         #include <opaque_fragment>`,
      )
  }
  mat.customProgramCacheKey = () => `anat-${coarse ? 2 : 3}-${opts.cut !== undefined ? 'c' : 'f'}`
  return mat
}

/* ------------------------------------------------------------------ */
/* Aspectos de cada órgano                                              */
/* ------------------------------------------------------------------ */

export const LOOKS = {
  kidney: {
    colorA: '#6e1f1c',
    colorB: '#a13a2e',
    vein: '#4a0d12',
    veins: 0.9,
    freq: 7,
    bump: 0.05,
    lobe: 0.05,
    roughness: 0.42,
    clearcoat: 0.55,
    sss: '#b22a2a',
    sssPower: 2.2,
    inner: '#c26b4a',
  },
  ureter: {
    colorA: '#b9776a',
    colorB: '#d9a08f',
    vein: '#8a2d33',
    veins: 0.5,
    freq: 9,
    bump: 0.05,
    lobe: 0.02,
    roughness: 0.36,
    clearcoat: 0.5,
    sss: '#c8473f',
    sssPower: 2.0,
  },
  bladder: {
    colorA: '#b06a60',
    colorB: '#d3a090',
    vein: '#9a3a40',
    veins: 0.3,
    freq: 5,
    bump: 0.03,
    lobe: 0.02,
    roughness: 0.38,
    clearcoat: 0.5,
    sss: '#c04440',
    sssPower: 2.0,
  },
  prostate: {
    colorA: '#a85a4d',
    colorB: '#c98774',
    vein: '#7c2630',
    veins: 0.5,
    freq: 8,
    bump: 0.05,
    lobe: 0.04,
    roughness: 0.46,
    clearcoat: 0.35,
    sss: '#b53d38',
    sssPower: 2.2,
  },
  testis: {
    colorA: '#d9c4b4',
    colorB: '#eadccd',
    vein: '#a24a4f',
    veins: 0.75,
    freq: 6,
    bump: 0.025,
    lobe: 0.015,
    roughness: 0.26,
    clearcoat: 0.8,
    sss: '#c98a80',
    sssPower: 2.4,
  },
  vessel: {
    colorA: '#9a2230',
    colorB: '#b8333f',
    vein: '#6b1320',
    veins: 0.15,
    freq: 10,
    bump: 0.04,
    lobe: 0.01,
    roughness: 0.3,
    clearcoat: 0.6,
    sss: '#d04050',
    sssPower: 2.0,
  },
  vein: {
    colorA: '#3b3a7a',
    colorB: '#5a4f9a',
    vein: '#2a2860',
    veins: 0.1,
    freq: 10,
    bump: 0.04,
    lobe: 0.01,
    roughness: 0.3,
    clearcoat: 0.6,
    sss: '#6a5cc0',
    sssPower: 2.0,
  },
  stone: {
    colorA: '#a98448',
    colorB: '#d7b878',
    vein: '#6a4a22',
    veins: 0.25,
    freq: 5,
    bump: 0.22,
    lobe: 0.2,
    roughness: 0.72,
    clearcoat: 0,
    sss: '#a86a22',
    sssPower: 2.6,
    sheen: 0,
  },
} satisfies Record<string, Look>
