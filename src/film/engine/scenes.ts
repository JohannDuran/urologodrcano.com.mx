import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { PartId } from '../data'
import { anatomyMaterial, LOOKS, type AnatomyMaterial } from './anatomy'
import { dustFrag, dustVert, glowFrag, glowVert, laserFrag, laserVert, tunnelFrag, tunnelVert } from './shaders'
import { buildSection } from './section'
import { bean } from './shape'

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

/** Luces de estudio: principal cálida, contraluz magenta de la marca y relleno frío. */
function studioLights(group: THREE.Group) {
  const key = new THREE.DirectionalLight('#fff1e6', 2.0)
  key.position.set(-2.5, 3.2, 4)
  const rim = new THREE.DirectionalLight('#b04dff', 1.5)
  rim.position.set(3.5, 1.2, -3)
  const fill = new THREE.DirectionalLight('#7aa8ff', 0.4)
  fill.position.set(3, -2, 3)
  group.add(key, rim, fill, new THREE.AmbientLight('#4a2a70', 0.35))
}

/* ------------------------------------------------------------------ */
/* Geometrías                                                          */
/* ------------------------------------------------------------------ */

export function kidneyGeometry() {
  let g: THREE.BufferGeometry = new THREE.SphereGeometry(1, 72, 52)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const p = bean(pos.getX(i), pos.getY(i), pos.getZ(i))
    pos.setXYZ(i, p[0], p[1], p[2])
  }
  g.deleteAttribute('uv')
  g.deleteAttribute('normal')
  g = mergeVertices(g, 1e-4)
  g.computeVertexNormals()
  return g
}

function ellipsoid(sx: number, sy: number, sz: number, seg = 40) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75))
  g.scale(sx, sy, sz)
  return g
}

function tube(points: [number, number, number][], radius: number, segs = 48, radial = 14) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  return new THREE.TubeGeometry(curve, segs, radius, radial, false)
}

/** Próstata: forma de castaña (más ancha arriba, se afina hacia la uretra). */
function prostateGeometry() {
  const g = new THREE.SphereGeometry(1, 40, 30)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const taper = 1 + 0.38 * y
    pos.setXYZ(i, x * 0.38 * taper, y * 0.3, z * 0.3 * taper)
  }
  g.computeVertexNormals()
  return g
}

/** Vejiga: cúpula con base aplanada y leve pliegue en la parte superior. */
function bladderGeometry() {
  const g = new THREE.SphereGeometry(1, 56, 42)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    let y = pos.getY(i)
    const z = pos.getZ(i)
    if (y < 0) y *= 0.82
    const dome = y > 0 ? 1 + 0.06 * y : 1
    pos.setXYZ(i, x * 0.66 * dome, y * 0.58, z * 0.56 * dome)
  }
  g.computeVertexNormals()
  return g
}

/* ------------------------------------------------------------------ */
/* Escena exterior: riñón en corte anatómico con un cálculo en un cáliz */
/* ------------------------------------------------------------------ */

export type Outer = ReturnType<typeof buildOuter>

const CUT_Z = 0.02

export function buildOuter() {
  const group = new THREE.Group()
  const mats: AnatomyMaterial[] = []
  studioLights(group)

  const SCALE = 1.7
  const kidney = new THREE.Group()
  kidney.scale.setScalar(SCALE)
  group.add(kidney)

  const shellMat = anatomyMaterial(LOOKS.kidney, { cut: CUT_Z, seed: 1.3 })
  mats.push(shellMat)
  const shell = new THREE.Mesh(kidneyGeometry(), shellMat)
  kidney.add(shell)

  // Superficie del corte: corteza, pirámides renales, cálices y seno renal
  const section = buildSection(CUT_Z)
  kidney.add(section.mesh)

  // Cálculo ámbar dentro de un cáliz inferior
  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#caa566',
    roughness: 0.62,
    metalness: 0.02,
    flatShading: true,
    emissive: '#ff8a1f',
    emissiveIntensity: 0.25,
  })
  const stone = new THREE.Mesh(stoneGeometry(0.075, 3, 7), stoneMat)
  stone.position.copy(section.stoneAt)
  kidney.add(stone)
  const stoneGlowMat = additive(glowVert, glowFrag, { uColor: { value: new THREE.Color('#ff9a2a') }, uPower: { value: 0.9 } })
  const stoneGlow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), stoneGlowMat)
  stoneGlow.scale.setScalar(1.1)
  group.add(stoneGlow)

  // Vasos y uréter en el hilio (arteria, vena y uréter hacia abajo)
  const artery = anatomyMaterial(LOOKS.vessel, { seed: 2.1 })
  const vein = anatomyMaterial(LOOKS.vein, { seed: 4.7 })
  const ureter = anatomyMaterial(LOOKS.ureter, { seed: 6.2 })
  mats.push(artery, vein, ureter)
  kidney.add(
    new THREE.Mesh(tube([[0.05, 0.12, -0.04], [0.3, 0.15, -0.05], [0.64, 0.24, -0.06], [0.98, 0.52, -0.06]], 0.035, 36, 12), artery),
    new THREE.Mesh(tube([[0.05, -0.02, -0.1], [0.34, 0.0, -0.1], [0.68, 0.06, -0.1], [1.02, 0.22, -0.1]], 0.05, 36, 12), vein),
    new THREE.Mesh(tube([[0.0, -0.12, -0.04], [0.25, -0.24, -0.04], [0.55, -0.55, -0.04], [0.66, -1.0, -0.04], [0.66, -1.5, -0.04]], 0.04, 48, 12), ureter),
  )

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

  const dust = makeDust(200, 6.5, 11, '#d6a6ff')
  group.add(dust.points)

  return { group, kidney, stoneMat, stone, stoneGlow, stoneGlowMat, ringA, ringB, ringMat, dust, mats, SCALE }
}

/** Cálculo irregular (tipo "mora"): esfera con crestas y protuberancias. */
function stoneGeometry(radius: number, detail: number, seed: number) {
  const g = new THREE.IcosahedronGeometry(radius, detail)
  const sp = g.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < sp.count; i++) {
    v.fromBufferAttribute(sp, i)
    const n =
      Math.sin(v.x * (9 / radius) * 0.3 + seed) * Math.cos(v.y * (8 / radius) * 0.3 - seed * 0.7) * 0.5 +
      Math.sin(v.z * (17 / radius) * 0.3 + v.x * (5 / radius) * 0.3) * 0.28 +
      Math.abs(Math.sin(v.y * (30 / radius) * 0.3 + v.z * (22 / radius) * 0.3 + seed)) * 0.22
    v.multiplyScalar(1 + n * 0.28)
    sp.setXYZ(i, v.x * 1.12, v.y * 0.9, v.z)
  }
  g.computeVertexNormals()
  return g
}

/* ------------------------------------------------------------------ */
/* Escena interior: endoscopía dentro del riñón, cálculo, láser         */
/* ------------------------------------------------------------------ */

export type Inner = ReturnType<typeof buildInner>

const FRAGMENTS = 46

export function buildInner() {
  const group = new THREE.Group()

  const tunnelGeo = new THREE.CylinderGeometry(1.75, 1.75, 34, 72, 90, true)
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

  // Cálculo con relieve irregular (oxalato de calcio: ocre, rugoso)
  const stoneMat = anatomyMaterial(LOOKS.stone, { seed: 9.1 })
  stoneMat.transparent = false
  stoneMat.uniforms.uBreath.value = 0
  ;(stoneMat.uniforms.uHot.value as THREE.Color).set('#ff9a3c')
  const stone = new THREE.Mesh(stoneGeometry(0.62, 5, 3), stoneMat)
  const STONE_Z = -6
  stone.position.set(0, 0, STONE_Z)
  group.add(stone)

  // Luz del endoscopio (sigue a la cámara) y luces de apoyo
  const head = new THREE.PointLight('#ffe3d0', 40, 18, 2)
  group.add(head)
  group.add(new THREE.AmbientLight('#80402a', 0.5))
  const laserLight = new THREE.PointLight('#ffb070', 0, 9, 2)
  laserLight.position.set(0.7, 0.6, STONE_Z + 1.3)
  group.add(laserLight)

  // Láser: dos planos cruzados (siempre visibles desde cualquier ángulo)
  const laserMat = additive(laserVert, laserFrag, { uTime: { value: 0 }, uPower: { value: 0 } })
  const laser = new THREE.Group()
  const planeGeo = new THREE.PlaneGeometry(0.2, 14)
  planeGeo.translate(0, 7, 0)
  const l1 = new THREE.Mesh(planeGeo, laserMat)
  const l2 = new THREE.Mesh(planeGeo, laserMat)
  l2.rotation.y = Math.PI / 2
  laser.add(l1, l2)
  const laserDir = new THREE.Vector3(1.25, 0.95, 0.85).normalize()
  laser.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), laserDir)
  laser.position.set(0.15, 0.1, STONE_Z + 0.4)
  group.add(laser)

  const glowMat = additive(glowVert, glowFrag, { uColor: { value: new THREE.Color('#ffb36a') }, uPower: { value: 0 } })
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), glowMat)
  glow.position.set(0.1, 0.05, STONE_Z + 0.9)
  group.add(glow)

  // Fragmentos del cálculo
  const fragMat = new THREE.MeshStandardMaterial({
    color: '#c9a566',
    roughness: 0.7,
    flatShading: true,
    emissive: '#7a3606',
    emissiveIntensity: 0.18,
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

  // Partículas en suspensión (sedimento en el líquido de irrigación)
  const dust = makeDust(260, 3.2, 34, '#ffd9c8')
  dust.mat.uniforms.uOpacity.value = 0.45
  dust.points.position.z = -2
  group.add(dust.points)

  return {
    group,
    head,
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
/* Sistema urinario (lo que se "construye" y se explora)                */
/* ------------------------------------------------------------------ */

export type Part = {
  id: PartId
  mesh: THREE.Mesh
  mat: AnatomyMaterial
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
  studioLights(group)

  const add = (
    id: PartId,
    geo: THREE.BufferGeometry,
    look: keyof typeof LOOKS,
    pos: [number, number, number],
    window: [number, number],
    rotY = 0,
    seed = 0,
  ) => {
    const mat = anatomyMaterial(LOOKS[look], { seed })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(...pos)
    mesh.rotation.y = rotY
    group.add(mesh)
    parts.push({ id, mesh, mat, home: new THREE.Vector3(...pos), window, glow: 0, dim: 0 })
    return mesh
  }
  /** Pieza hija que comparte brillo, atenuación y aparición con su órgano. */
  const child = (parent: Part, geo: THREE.BufferGeometry, look: keyof typeof LOOKS, seed = 0) => {
    const m = new THREE.Mesh(geo, anatomyMaterial(LOOKS[look], { seed, shared: parent.mat.uniforms }))
    parent.mesh.add(m)
    return m
  }

  const kGeo = kidneyGeometry()
  const k = add('kidneyL', kGeo, 'kidney', [-1.3, 1.55, 0], [0.7, 0.9], 0, 1.3)
  k.scale.setScalar(0.82)
  const k2 = add('kidneyR', kGeo, 'kidney', [1.3, 1.55, 0], [0.7, 0.9], Math.PI, 5.9)
  k2.scale.setScalar(0.82)

  add('ureterL', tube([[-1.05, 1.45, 0], [-0.9, 0.8, 0.05], [-0.62, 0.1, 0.08], [-0.34, -0.22, 0.03]], 0.05, 64, 12), 'ureter', [0, 0, 0], [0.56, 0.72], 0, 2.2)
  add('ureterR', tube([[1.05, 1.45, 0], [0.9, 0.8, 0.05], [0.62, 0.1, 0.08], [0.34, -0.22, 0.03]], 0.05, 64, 12), 'ureter', [0, 0, 0], [0.56, 0.72], 0, 3.4)

  add('bladder', bladderGeometry(), 'bladder', [0, -0.62, 0], [0.42, 0.58], 0, 4.1)
  const pr = add('prostate', prostateGeometry(), 'prostate', [0, -1.38, 0], [0.28, 0.44], 0, 7.7)
  pr.rotation.x = 0.1
  add('urethra', tube([[0, -1.5, 0], [0, -1.95, 0.05], [0, -2.25, 0.12]], 0.045, 24, 12), 'ureter', [0, 0, 0], [0.0, 0.14], 0, 1.1)
  const ext = add('external', new THREE.CapsuleGeometry(0.15, 0.55, 12, 24), 'prostate', [0, -2.35, 0.14], [0.0, 0.14], 0, 8.8)
  ext.rotation.z = 0
  add('testisL', ellipsoid(0.3, 0.38, 0.3, 40), 'testis', [-0.58, -2.75, 0.02], [0.1, 0.3], 0, 3.3)
  add('testisR', ellipsoid(0.3, 0.38, 0.3, 40), 'testis', [0.58, -2.75, 0.02], [0.1, 0.3], 0, 6.6)

  // Aorta y vena cava con las arterias y venas renales (tubos que se unen a cada riñón)
  const vess = add(
    'vessels',
    tube([[-0.07, 1.9, -0.18], [-0.07, 1.0, -0.18], [-0.08, 0.2, -0.18], [-0.12, -0.45, -0.16]], 0.07, 64, 14),
    'vessel',
    [0, 0, 0],
    [0.62, 0.78],
    0,
    5.5,
  )
  const vp = parts[parts.length - 1]
  child(vp, tube([[0.1, 1.9, -0.2], [0.1, 1.0, -0.2], [0.1, 0.2, -0.2], [0.12, -0.45, -0.18]], 0.085, 64, 14), 'vein', 2.4)
  child(vp, tube([[-0.07, 1.25, -0.18], [-0.35, 1.38, -0.12], [-0.7, 1.5, -0.04], [-0.98, 1.55, 0.0]], 0.032, 40, 10), 'vessel', 1.4)
  child(vp, tube([[0.1, 1.15, -0.2], [0.4, 1.3, -0.12], [0.72, 1.46, -0.04], [1.0, 1.55, 0.0]], 0.032, 40, 10), 'vessel', 1.9)
  child(vp, tube([[0.1, 1.0, -0.2], [0.42, 1.06, -0.1], [0.74, 1.34, -0.02], [1.0, 1.5, 0.02]], 0.04, 40, 10), 'vein', 3.8)
  child(vp, tube([[-0.07, 1.02, -0.18], [-0.38, 1.12, -0.1], [-0.72, 1.4, -0.02], [-0.98, 1.5, 0.02]], 0.04, 40, 10), 'vein', 4.4)
  vess.renderOrder = 0

  // Epidídimo y cordón espermático de cada testículo
  for (const sx of [-1, 1]) {
    const t = parts.find((p) => p.id === (sx < 0 ? 'testisL' : 'testisR'))!
    child(t, tube([[0.12 * -sx, 0.32, -0.12], [0.2 * -sx, 0.05, -0.2], [0.12 * -sx, -0.3, -0.12]], 0.05, 24, 10), 'ureter', 2.6)
    child(t, tube([[0.02 * sx, 0.34, 0.0], [-0.08 * sx, 0.7, 0.0], [-0.28 * sx, 1.1, 0.05], [-0.5 * sx, 1.0, 0.1]], 0.045, 40, 10), 'ureter', 3.9)
    child(t, tube([[0.1 * -sx, 0.34, -0.04], [0.0, 0.72, -0.05], [-0.2 * sx, 1.12, 0.0]], 0.022, 30, 8), 'vessel', 1.7)
  }

  // Los tubos tienen su posición dentro de la geometría: su "home" es el centro real
  for (const p of parts) {
    if (p.id === 'ureterL') p.home.set(-0.7, 0.6, 0)
    if (p.id === 'ureterR') p.home.set(0.7, 0.6, 0)
    if (p.id === 'urethra') p.home.set(0, -1.9, 0)
    if (p.id === 'vessels') p.home.set(0, 0.8, 0)
  }

  const dust = makeDust(120, 5, 12, '#d6a6ff')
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
