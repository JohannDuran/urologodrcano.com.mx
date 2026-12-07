import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { PartId } from '../data'
import {
  dustFrag,
  dustVert,
  glowFrag,
  glowVert,
  laserFrag,
  laserVert,
  organFrag,
  organVert,
  tunnelFrag,
  tunnelVert,
} from './shaders'

const COLOR = new THREE.Color('#6a1fb0')
const RIM = new THREE.Color('#dcb0ff')
const HOT = new THREE.Color('#ff7ae0')

/* ------------------------------------------------------------------ */
/* Materiales                                                          */
/* ------------------------------------------------------------------ */

export function organMaterial(alpha = 1) {
  return new THREE.ShaderMaterial({
    vertexShader: organVert,
    fragmentShader: organFrag,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uBreath: { value: 1 },
      uColor: { value: COLOR.clone() },
      uRim: { value: RIM.clone() },
      uHot: { value: HOT.clone() },
      uGlow: { value: 0 },
      uAlpha: { value: alpha },
      uDim: { value: 0 },
    },
  })
}

function additive(vertexShader: string, fragmentShader: string, uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  })
}

/* ------------------------------------------------------------------ */
/* Geometrías                                                          */
/* ------------------------------------------------------------------ */

/** Riñón en forma de frijol: esfera deformada con la hendidura (hilio) hacia +x. */
export function kidneyGeometry() {
  let g: THREE.BufferGeometry = new THREE.SphereGeometry(1, 44, 30)
  const pos = g.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const y = v.y
    let x = v.x * 0.62 + 0.2 * y * y
    const dent = Math.exp(-(y * y) / 0.11 - (v.z * v.z) / 0.3) * Math.max(v.x, 0)
    x -= dent * 0.58
    pos.setXYZ(i, x, y, v.z * 0.5)
  }
  g.deleteAttribute('uv')
  g.deleteAttribute('normal')
  g = mergeVertices(g, 1e-4)
  g.computeVertexNormals()
  return g
}

function ellipsoid(sx: number, sy: number, sz: number, seg = 28) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75))
  g.scale(sx, sy, sz)
  return g
}

function tube(points: [number, number, number][], radius: number, segs = 36) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  return new THREE.TubeGeometry(curve, segs, radius, 10, false)
}

/* ------------------------------------------------------------------ */
/* Escena exterior: riñón de cristal con un cálculo dentro              */
/* ------------------------------------------------------------------ */

export type Outer = ReturnType<typeof buildOuter>

export function buildOuter() {
  const group = new THREE.Group()
  const mats: THREE.ShaderMaterial[] = []

  const kidneyMat = organMaterial(1.15)
  mats.push(kidneyMat)
  const kidney = new THREE.Mesh(kidneyGeometry(), kidneyMat)
  const SCALE = 1.7
  kidney.scale.setScalar(SCALE)
  group.add(kidney)

  // Cálculo (piedra) ámbar que se ve a través del cristal
  const stoneMat = new THREE.MeshBasicMaterial({ color: '#ffb23c' })
  const stone = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1), stoneMat)
  stone.position.set(-0.18, -0.34, 0.05)
  kidney.add(stone)
  const stoneGlowMat = additive(glowVert, glowFrag, { uColor: { value: new THREE.Color('#ff9a2a') }, uPower: { value: 0.9 } })
  const stoneGlow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), stoneGlowMat)
  stoneGlow.scale.setScalar(1.5)
  group.add(stoneGlow)

  // Anillos del "portal" alrededor del hilio
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#e6c4ff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const ringGeo = new THREE.TorusGeometry(0.46, 0.012, 8, 72)
  const ringA = new THREE.Mesh(ringGeo, ringMat)
  const ringB = new THREE.Mesh(ringGeo, ringMat)
  for (const r of [ringA, ringB]) {
    r.rotation.y = Math.PI / 2
    r.position.set(0.12, 0, 0)
    kidney.add(r)
  }

  // Polvo flotante
  const dust = makeDust(260, 6.5, 11, '#d6a6ff')
  group.add(dust.points)

  return { group, kidney, stoneMat, stone, stoneGlow, stoneGlowMat, ringA, ringB, ringMat, dust, mats, SCALE }
}

/* ------------------------------------------------------------------ */
/* Escena interior: túnel, cálculo, láser y fragmentos                  */
/* ------------------------------------------------------------------ */

export type Inner = ReturnType<typeof buildInner>

const FRAGMENTS = 46

export function buildInner() {
  const group = new THREE.Group()

  const tunnelGeo = new THREE.CylinderGeometry(1.75, 1.75, 34, 60, 70, true)
  tunnelGeo.rotateX(Math.PI / 2)
  const tunnelMat = new THREE.ShaderMaterial({
    vertexShader: tunnelVert,
    fragmentShader: tunnelFrag,
    side: THREE.BackSide,
    uniforms: { uTime: { value: 0 }, uRelief: { value: 0 } },
  })
  const tunnel = new THREE.Mesh(tunnelGeo, tunnelMat)
  tunnel.position.z = -2
  group.add(tunnel)

  // Cálculo con relieve irregular
  const stoneGeo = new THREE.IcosahedronGeometry(0.62, 2)
  const sp = stoneGeo.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < sp.count; i++) {
    v.fromBufferAttribute(sp, i)
    const n = Math.sin(v.x * 7.1 + v.y * 3.3) * Math.cos(v.y * 6.2 - v.z * 4.1) * 0.5 + Math.sin(v.z * 9.3 + v.x * 2.1) * 0.25
    v.multiplyScalar(1 + n * 0.22)
    sp.setXYZ(i, v.x * 1.1, v.y * 0.92, v.z)
  }
  stoneGeo.computeVertexNormals()
  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#e3a23a',
    roughness: 0.55,
    metalness: 0.08,
    flatShading: true,
    emissive: '#8a3d00',
    emissiveIntensity: 0.55,
  })
  const stone = new THREE.Mesh(stoneGeo, stoneMat)
  const STONE_Z = -6
  stone.position.set(0, 0, STONE_Z)
  group.add(stone)

  // Luces
  group.add(new THREE.AmbientLight('#7a4fb0', 1.1))
  const key = new THREE.DirectionalLight('#ffe6c8', 2.2)
  key.position.set(-1.5, 2, 2)
  group.add(key)
  const laserLight = new THREE.PointLight('#ff5fd0', 0, 9, 2)
  laserLight.position.set(0.7, 0.6, STONE_Z + 1.3)
  group.add(laserLight)

  // Láser: dos planos cruzados (siempre visibles desde cualquier ángulo)
  const laserMat = additive(laserVert, laserFrag, { uTime: { value: 0 }, uPower: { value: 0 } })
  const laser = new THREE.Group()
  const planeGeo = new THREE.PlaneGeometry(0.34, 14)
  planeGeo.translate(0, 7, 0)
  const l1 = new THREE.Mesh(planeGeo, laserMat)
  const l2 = new THREE.Mesh(planeGeo, laserMat)
  l2.rotation.y = Math.PI / 2
  laser.add(l1, l2)
  const laserDir = new THREE.Vector3(1.25, 0.95, 0.85).normalize()
  laser.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), laserDir)
  laser.position.set(0.15, 0.1, STONE_Z + 0.4)
  group.add(laser)

  const glowMat = additive(glowVert, glowFrag, { uColor: { value: new THREE.Color('#ff7be5') }, uPower: { value: 0 } })
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), glowMat)
  glow.position.set(0.1, 0.05, STONE_Z + 0.9)
  group.add(glow)

  // Fragmentos
  const fragMat = new THREE.MeshStandardMaterial({
    color: '#f0b04a',
    roughness: 0.5,
    flatShading: true,
    emissive: '#8a3d00',
    emissiveIntensity: 0.5,
  })
  const frags = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.1, 0), fragMat, FRAGMENTS)
  frags.frustumCulled = false
  frags.visible = false
  const fragData = Array.from({ length: FRAGMENTS }, () => {
    const dir = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 1.4 - 0.2).normalize()
    return {
      dir,
      speed: 0.9 + Math.random() * 1.9,
      spin: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      size: 0.6 + Math.random() * 1.5,
    }
  })
  group.add(frags)

  const dust = makeDust(420, 3.2, 34, '#f3c4ff')
  dust.points.position.z = -2
  group.add(dust.points)

  return {
    group,
    tunnelMat,
    stone,
    stoneMat,
    STONE_Z,
    laserMat,
    laserLight,
    glow,
    glowMat,
    frags,
    fragData,
    dust,
  }
}

/* ------------------------------------------------------------------ */
/* Sistema urinario esquemático (lo que se "construye" y se explora)    */
/* ------------------------------------------------------------------ */

export type Part = {
  id: PartId
  mesh: THREE.Mesh
  mat: THREE.ShaderMaterial
  home: THREE.Vector3
  /** Ventana del progreso de construcción [inicio, fin] en que aparece. */
  window: [number, number]
  glow: number
  dim: number
}

export type System = ReturnType<typeof buildSystem>

export function buildSystem() {
  const group = new THREE.Group()
  const parts: Part[] = []

  const add = (id: PartId, geo: THREE.BufferGeometry, pos: [number, number, number], window: [number, number], rotY = 0) => {
    const mat = organMaterial(1)
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(...pos)
    mesh.rotation.y = rotY
    group.add(mesh)
    parts.push({ id, mesh, mat, home: new THREE.Vector3(...pos), window, glow: 0, dim: 0 })
    return mesh
  }

  const kGeo = kidneyGeometry()
  const k = add('kidneyL', kGeo, [-1.3, 1.55, 0], [0.7, 0.9])
  k.scale.setScalar(0.82)
  const k2 = add('kidneyR', kGeo, [1.3, 1.55, 0], [0.7, 0.9], Math.PI)
  k2.scale.setScalar(0.82)

  add('ureterL', tube([[-1.05, 1.45, 0], [-0.85, 0.75, 0.06], [-0.55, 0.05, 0.08], [-0.3, -0.2, 0.02]], 0.05), [0, 0, 0], [0.56, 0.72])
  add('ureterR', tube([[1.05, 1.45, 0], [0.85, 0.75, 0.06], [0.55, 0.05, 0.08], [0.3, -0.2, 0.02]], 0.05), [0, 0, 0], [0.56, 0.72])

  add('bladder', ellipsoid(0.66, 0.58, 0.58, 32), [0, -0.62, 0], [0.42, 0.58])
  add('prostate', ellipsoid(0.34, 0.27, 0.3, 24), [0, -1.38, 0], [0.28, 0.44])
  add('urethra', tube([[0, -1.55, 0], [0, -1.95, 0.05], [0, -2.25, 0.12]], 0.045, 14), [0, 0, 0], [0.0, 0.14])
  const ext = add('external', new THREE.CapsuleGeometry(0.15, 0.55, 8, 16), [0, -2.35, 0.14], [0.0, 0.14])
  ext.rotation.z = 0
  add('testisL', ellipsoid(0.3, 0.38, 0.3, 24), [-0.58, -2.75, 0.02], [0.1, 0.3])
  add('testisR', ellipsoid(0.3, 0.38, 0.3, 24), [0.58, -2.75, 0.02], [0.1, 0.3])

  // Los tubos tienen su posición dentro de la geometría: su "home" es el centro real
  for (const p of parts) {
    if (p.id === 'ureterL') p.home.set(-0.7, 0.6, 0)
    if (p.id === 'ureterR') p.home.set(0.7, 0.6, 0)
    if (p.id === 'urethra') p.home.set(0, -1.9, 0)
  }

  const dust = makeDust(160, 5, 12, '#d6a6ff')
  group.add(dust.points)

  return { group, parts, dust }
}

/* ------------------------------------------------------------------ */
/* Polvo (puntos) con sombreador propio                                */
/* ------------------------------------------------------------------ */

function makeDust(count: number, radius: number, range: number, color: string) {
  const geo = new THREE.BufferGeometry()
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt(Math.random()) * radius
    const a = Math.random() * Math.PI * 2
    pos[i * 3] = Math.cos(a) * r
    pos[i * 3 + 1] = Math.sin(a) * r
    pos[i * 3 + 2] = Math.random() * range
    seed[i] = Math.random()
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  const mat = new THREE.ShaderMaterial({
    vertexShader: dustVert,
    fragmentShader: dustFrag,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 1.1 },
      uSpeed: { value: 0.35 },
      uRange: { value: range },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: 0.9 },
    },
  })
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  return { points, mat }
}
