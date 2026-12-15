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
  laserLight.position.set(0, -0.8, STONE_Z + 1.3)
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
  // Entra desde abajo (las 6 en punto, vista desde el endoscopio)
  const laserDir = new THREE.Vector3(0, -1.55, 0.85).normalize()
  laser.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), laserDir)
  // Punta del láser cuando toca el cálculo; con el scroll se retrae a lo largo de laserDir
  const LASER_TIP = new THREE.Vector3(0, -0.1, STONE_Z + 0.4)
  laser.position.copy(LASER_TIP)
  group.add(laser)

  const glowMat = additive(glowVert, glowFrag, { uColor: { value: new THREE.Color('#ffb36a') }, uPower: { value: 0 } })
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), glowMat)
  glow.position.set(0, -0.08, STONE_Z + 0.9)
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

  // Segundo cálculo (Cirugía Percutánea): más grande, llega desde el fondo,
  // ondas de energía lo agrietan, estalla y los fragmentos se aspiran por la camisa.
  const stone2Mat = anatomyMaterial(LOOKS.stone, { seed: 4.3 })
  stone2Mat.transparent = false
  stone2Mat.uniforms.uBreath.value = 0
  ;(stone2Mat.uniforms.uHot.value as THREE.Color).set('#ff9a3c')
  const STONE2_R = 0.6
  const stone2 = new THREE.Mesh(stoneGeometry(STONE2_R, 5, 7), stone2Mat)
  stone2.position.set(0, 0, STONE_Z)
  stone2.visible = false
  group.add(stone2)

  // Acceso percutáneo: un orificio en la pared del riñón, la camisa (tubo) que sale de él
  // y el láser que pasa por dentro del tubo hasta el cálculo.
  const WALL_R = 1.7
  const accessAng = -0.42 // cerca de las 4, visto desde el endoscopio
  const ACCESS = new THREE.Vector3(Math.cos(accessAng) * WALL_R, Math.sin(accessAng) * WALL_R, STONE_Z - 0.15)
  const wallNormal = new THREE.Vector3(-Math.cos(accessAng), -Math.sin(accessAng), 0)
  const accessDir = new THREE.Vector3(0, 0, STONE_Z).sub(ACCESS).normalize()
  const ACCESS_MAX = ACCESS.distanceTo(new THREE.Vector3(0, 0, STONE_Z)) - STONE2_R - 0.55

  const hole = new THREE.Group()
  const holeDark = new THREE.Mesh(
    new THREE.CircleGeometry(0.2, 40),
    new THREE.MeshBasicMaterial({ color: '#160404', side: THREE.DoubleSide }),
  )
  const holeRim = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.3, 40),
    new THREE.MeshStandardMaterial({ color: '#8a2c24', roughness: 0.55, emissive: '#3a0a06', emissiveIntensity: 0.4, side: THREE.DoubleSide }),
  )
  holeRim.position.z = 0.006
  holeDark.position.z = 0.012
  hole.add(holeDark, holeRim)
  hole.position.copy(ACCESS)
  hole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), wallNormal)
  hole.scale.setScalar(0)
  hole.visible = false
  group.add(hole)

  const tubeGeo = new THREE.CylinderGeometry(0.11, 0.11, 1, 28, 1, true)
  tubeGeo.translate(0, 0.5, 0)
  const tube = new THREE.Mesh(
    tubeGeo,
    new THREE.MeshStandardMaterial({ color: '#c3ccd2', metalness: 0.85, roughness: 0.28, side: THREE.DoubleSide }),
  )
  const tubeLip = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.022, 10, 28),
    new THREE.MeshStandardMaterial({ color: '#e6ecef', metalness: 0.9, roughness: 0.2 }),
  )
  tubeLip.rotation.x = Math.PI / 2
  tube.add(tubeLip)
  tube.position.copy(ACCESS)
  tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), accessDir)
  tube.visible = false
  group.add(tube)

  const laser2Mat = additive(laserVert, laserFrag, { uTime: { value: 0 }, uPower: { value: 0 } })
  const laser2Geo = new THREE.PlaneGeometry(0.15, 1)
  laser2Geo.translate(0, 0.5, 0)
  const laser2 = new THREE.Group()
  const b1 = new THREE.Mesh(laser2Geo, laser2Mat)
  const b2 = new THREE.Mesh(laser2Geo, laser2Mat)
  b2.rotation.y = Math.PI / 2
  laser2.add(b1, b2)
  laser2.quaternion.copy(tube.quaternion)
  laser2.visible = false
  group.add(laser2)

  const pulseLight = new THREE.PointLight('#ffb070', 0, 9, 2)
  group.add(pulseLight)

  const frag2Mat = new THREE.MeshStandardMaterial({
    color: '#d6bb85',
    roughness: 0.65,
    flatShading: true,
    emissive: '#1f5f78',
    emissiveIntensity: 0.35,
  })
  const frags2 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.085, 0), frag2Mat, FRAGMENTS + 14)
  frags2.frustumCulled = false
  frags2.visible = false
  const frag2Data = Array.from({ length: FRAGMENTS + 14 }, () => ({
    dir: new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 1.2 - 0.4).normalize(),
    speed: 0.6 + Math.random() * 1.2,
    spin: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8),
    size: 0.5 + Math.random() * 1.4,
    swirl: 3 + Math.random() * 4,
    delay: Math.random() * 0.25,
  }))
  group.add(frags2)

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
    laser,
    laserDir,
    LASER_TIP,
    laserMat,
    laserLight,
    glow,
    glowMat,
    frags,
    fragData,
    stone2,
    stone2Mat,
    STONE2_R,
    ACCESS,
    accessDir,
    ACCESS_MAX,
    hole,
    tube,
    laser2,
    laser2Mat,
    pulseLight,
    frags2,
    frag2Data,
    dust,
  }
}

/* ------------------------------------------------------------------ */
/* Laparoscopía: la cámara entra por un trocar a la cavidad abdominal   */
/* ------------------------------------------------------------------ */

export type Lap = ReturnType<typeof buildLap>

const LAP_LOOKS = {
  wall: {
    colorA: '#8e3a33',
    colorB: '#c66a5c',
    vein: '#6a1a1e',
    veins: 0.4,
    freq: 2,
    bump: 0.06,
    lobe: 0.08,
    roughness: 0.4,
    clearcoat: 0.7,
    sss: '#c23a30',
    sssPower: 2,
  },
  liver: {
    colorA: '#3e0f0d',
    colorB: '#74261c',
    vein: '#2a0608',
    veins: 0.25,
    freq: 5,
    bump: 0.02,
    lobe: 0.04,
    roughness: 0.25,
    clearcoat: 0.95,
    sss: '#8a1f1a',
    sssPower: 2.6,
  },
  bowel: {
    colorA: '#b8655b',
    colorB: '#e3a092',
    vein: '#9a2c34',
    veins: 0.8,
    freq: 8,
    bump: 0.04,
    lobe: 0.03,
    roughness: 0.3,
    clearcoat: 0.9,
    sss: '#d0574a',
    sssPower: 1.8,
  },
  fat: {
    colorA: '#a8782a',
    colorB: '#d6ae58',
    vein: '#b0442e',
    veins: 0.35,
    freq: 6,
    bump: 0.08,
    lobe: 0.1,
    roughness: 0.38,
    clearcoat: 0.7,
    sss: '#e0a040',
    sssPower: 1.6,
  },
}

/** Esfera deformada con ruido suave (órganos y grasa con forma orgánica). */
function blob(sx: number, sy: number, sz: number, seed: number, amp = 0.12, seg = 48) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75))
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    const z = p.getZ(i)
    const n = Math.sin(x * 2.3 + seed) * Math.cos(y * 2.9 + seed * 1.7) * Math.sin(z * 2.1 + seed * 0.6)
    const k = 1 + n * amp
    p.setXYZ(i, x * sx * k, y * sy * k, z * sz * k)
  }
  g.computeVertexNormals()
  return g
}

export function buildLap() {
  const group = new THREE.Group()
  const mats: AnatomyMaterial[] = []
  const mat = (look: typeof LAP_LOOKS.wall, seed: number) => {
    const m = anatomyMaterial(look, { seed })
    m.transparent = false
    mats.push(m)
    return m
  }

  // Luz del laparoscopio (va con la cámara) y un poco de ambiente rojizo
  const scopeLight = new THREE.PointLight('#fff2e4', 70, 22, 1.6)
  group.add(scopeLight)
  group.add(new THREE.AmbientLight('#5a2018', 0.55))
  const fill = new THREE.DirectionalLight('#ffd9c4', 0.5)
  fill.position.set(-2, 3, 4)
  group.add(fill)

  // Pared de la cavidad (peritoneo), vista por dentro
  const wallMat = mat(LAP_LOOKS.wall, 2.2)
  wallMat.side = THREE.BackSide
  const wall = new THREE.Mesh(blob(7, 4.6, 7.4, 1.1, 0.06, 64), wallMat)
  wall.position.set(0, 0.2, -1)
  group.add(wall)

  // Hígado: arriba a la derecha, grande, liso y brillante
  const liver = new THREE.Mesh(blob(2.9, 1.05, 2.1, 3.3, 0.1, 64), mat(LAP_LOOKS.liver, 4.1))
  liver.position.set(2.4, 2.35, -2.4)
  liver.rotation.set(0.15, -0.35, -0.32)
  group.add(liver)

  // Riñón (con su grasa perirrenal) al fondo, en el centro
  const kidney = new THREE.Mesh(kidneyGeometry(), mat(LOOKS.kidney as typeof LAP_LOOKS.wall, 5.7))
  kidney.scale.setScalar(1.45)
  kidney.position.set(0.35, -0.35, -3.6)
  kidney.rotation.set(0.25, 0.5, -0.15)
  group.add(kidney)
  const fatMat = mat(LAP_LOOKS.fat, 6.3)
  ;[
    [-0.9, -0.9, -3.4, 0.8, 0.55, 0.6, 1],
    [1.5, -1.0, -3.3, 0.75, 0.5, 0.6, 2],
    [0.4, 0.75, -3.9, 0.9, 0.45, 0.6, 3],
    [1.4, 0.4, -4.1, 0.6, 0.45, 0.5, 4],
    [-0.5, 0.3, -4.2, 0.7, 0.5, 0.5, 5],
  ].forEach(([x, y, z, sx, sy, sz, s]) => {
    const f = new THREE.Mesh(blob(sx, sy, sz, s * 1.9, 0.2, 32), fatMat)
    f.position.set(x, y, z)
    group.add(f)
  })
  // Vasos renales saliendo del hilio
  const vessel = new THREE.Mesh(
    tube([[0.0, -0.3, -3.2], [-0.6, -0.15, -3.0], [-1.3, 0.05, -3.2], [-2.2, 0.2, -3.6]], 0.15, 40, 12),
    mat(LOOKS.vessel as typeof LAP_LOOKS.wall, 7.2),
  )
  group.add(vessel)

  // Asas de intestino: abajo a la izquierda, se enciman
  const bowelMat = mat(LAP_LOOKS.bowel, 8.4)
  const loops: [number, number, number][][] = [
    [[-4.2, -1.2, -1.2], [-3.2, -1.9, -0.4], [-2.2, -1.4, -0.9], [-1.4, -2.0, -0.2], [-0.4, -2.3, -0.8], [0.6, -2.5, -0.1]],
    [[-4.0, -0.2, -2.6], [-3.0, -0.8, -1.8], [-2.0, -0.4, -2.4], [-1.2, -1.1, -1.7], [-1.9, -1.7, -1.1], [-3.0, -2.4, -1.6]],
    [[-3.6, -2.6, 0.6], [-2.6, -2.0, 1.0], [-1.6, -2.7, 0.7], [-0.6, -2.2, 1.1], [0.4, -2.8, 0.8]],
    [[-1.0, -2.6, -2.4], [-0.2, -1.8, -2.0], [0.8, -2.2, -1.6], [1.8, -1.7, -1.9], [2.6, -2.4, -1.2]],
  ]
  loops.forEach((pts) => group.add(new THREE.Mesh(tube(pts, 0.36, 90, 18), bowelMat)))
  // Epiplón: grasa sobre el intestino
  ;[
    [-2.6, -1.0, -2.0, 0.6],
  ].forEach(([x, y, z, r], i) => {
    const f = new THREE.Mesh(blob(r * 1.4, r, r, 9 + i, 0.25, 28), fatMat)
    f.position.set(x, y, z)
    group.add(f)
  })

  // Trocar: tubo metálico que atraviesa la pared; la cámara entra por aquí
  const steel = new THREE.MeshStandardMaterial({ color: '#9aa4ab', metalness: 0.9, roughness: 0.32, side: THREE.DoubleSide })
  const trocarGeo = new THREE.CylinderGeometry(0.55, 0.55, 4, 40, 1, true)
  trocarGeo.rotateX(Math.PI / 2)
  const trocar = new THREE.Mesh(trocarGeo, steel)
  trocar.position.set(0, 0.2, 7.6)
  group.add(trocar)
  const trocarLip = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 12, 40), steel)
  trocarLip.position.set(0, 0.2, 5.6)
  group.add(trocarLip)

  // Pinza laparoscópica que entra desde la derecha
  const grasper = new THREE.Group()
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 7, 20), new THREE.MeshStandardMaterial({ color: '#2b2f33', metalness: 0.6, roughness: 0.4 }))
  shaft.position.y = 3.5
  const jawMat = new THREE.MeshStandardMaterial({ color: '#c9d0d5', metalness: 0.95, roughness: 0.22 })
  const jawGeo = new THREE.BoxGeometry(0.05, 0.42, 0.09)
  jawGeo.translate(0, -0.21, 0)
  const jawA = new THREE.Mesh(jawGeo, jawMat)
  const jawB = new THREE.Mesh(jawGeo, jawMat)
  grasper.add(shaft, jawA, jawB)
  const grasperDir = new THREE.Vector3(-0.55, 0.35, -0.75).normalize()
  grasper.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), grasperDir.clone().negate())
  const GRASPER_TIP = new THREE.Vector3(1.0, -0.55, -2.55)
  grasper.position.copy(GRASPER_TIP)
  group.add(grasper)

  return { group, mats, scopeLight, trocar, grasper, grasperDir, GRASPER_TIP, jawA, jawB }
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
