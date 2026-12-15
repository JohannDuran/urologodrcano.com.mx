import * as THREE from 'three'
import { bean } from './shape'

/**
 * Corte anatómico del riñón: la cara plana del corte se pinta una sola vez en un lienzo
 * (corteza, pirámides de la médula, cálices, pelvis, grasa del seno y vasos) y se muestra
 * con material húmedo y relieve. Es la imagen que ven los cirujanos en un corte coronal.
 */

type Pt = [number, number]

/** Contorno del riñón en el plano del corte. */
function outline(cut: number): Pt[] {
  const sz = cut / 0.5
  const R = Math.sqrt(Math.max(0, 1 - sz * sz))
  const pts: Pt[] = []
  const N = 160
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2
    const p = bean(R * Math.cos(t), R * Math.sin(t), sz)
    pts.push([p[0], p[1]])
  }
  return pts
}

const rnd = (() => {
  let s = 1337
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
})()

export function buildSection(cut: number) {
  const pts = outline(cut)
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const x0 = Math.min(...xs)
  const x1 = Math.max(...xs)
  const y0 = Math.min(...ys)
  const y1 = Math.max(...ys)

  const S = 560
  const pad = 14
  const cw = Math.ceil((x1 - x0) * S + pad * 2)
  const ch = Math.ceil((y1 - y0) * S + pad * 2)
  const X = (x: number) => (x - x0) * S + pad
  const Y = (y: number) => (y1 - y) * S + pad

  const make = () => {
    const c = document.createElement('canvas')
    c.width = cw
    c.height = ch
    return c
  }
  const colorCv = make()
  const heightCv = make()
  const g = colorCv.getContext('2d')!
  const h = heightCv.getContext('2d')!

  const path = new Path2D()
  pts.forEach((p, i) => (i ? path.lineTo(X(p[0]), Y(p[1])) : path.moveTo(X(p[0]), Y(p[1]))))
  path.closePath()
  const inside = (x: number, y: number) => g.isPointInPath(path, X(x), Y(y))

  /* ---- corteza ---- */
  const grad = g.createRadialGradient(X(-0.1), Y(0), 10, X(-0.1), Y(0), S * 0.95)
  grad.addColorStop(0, '#bd6a4c')
  grad.addColorStop(0.7, '#b05d42')
  grad.addColorStop(1, '#8f4733')
  g.fillStyle = grad
  g.fill(path)
  h.fillStyle = 'rgb(150,150,150)'
  h.fill(path)

  // Centro del seno renal y pirámides
  const C: Pt = [-0.02, 0]
  const dirs = [64, 92, 122, 152, 180, 208, 238, 268, 298]
  const pyr: { apex: Pt; base: Pt; ang: number; r: number }[] = []
  for (const a of dirs) {
    const th = (a * Math.PI) / 180
    const d: Pt = [Math.cos(th), Math.sin(th)]
    let r = 0.2
    while (r < 1.4 && inside(C[0] + d[0] * r, C[1] + d[1] * r)) r += 0.01
    const rb = Math.min(r - 0.17, 0.2 + 0.44)
    pyr.push({ ang: th, r: rb, apex: [C[0] + d[0] * 0.2, C[1] + d[1] * 0.2], base: [C[0] + d[0] * rb, C[1] + d[1] * rb] })
  }

  g.save()
  g.clip(path)
  h.save()
  h.clip(path)
  for (const p of pyr) {
    const n: Pt = [-Math.sin(p.ang), Math.cos(p.ang)]
    const w = 0.115
    const A = [X(p.apex[0]), Y(p.apex[1])]
    const B1 = [X(p.base[0] + n[0] * w), Y(p.base[1] + n[1] * w)]
    const B2 = [X(p.base[0] - n[0] * w), Y(p.base[1] - n[1] * w)]
    const Bc = [X(p.base[0] + (p.base[0] - p.apex[0]) * 0.18), Y(p.base[1] + (p.base[1] - p.apex[1]) * 0.18)]
    const lg = g.createLinearGradient(A[0], A[1], X(p.base[0]), Y(p.base[1]))
    lg.addColorStop(0, '#9a3a36')
    lg.addColorStop(0.55, '#7a2428')
    lg.addColorStop(1, '#5a161d')
    g.fillStyle = lg
    g.beginPath()
    g.moveTo(A[0], A[1])
    g.lineTo(B1[0], B1[1])
    g.quadraticCurveTo(Bc[0], Bc[1], B2[0], B2[1])
    g.closePath()
    g.fill()
    // estrías radiales (túbulos)
    g.strokeStyle = 'rgba(255,170,150,0.16)'
    g.lineWidth = 1.2
    for (let k = -4; k <= 4; k++) {
      const f = k / 5
      g.beginPath()
      g.moveTo(A[0], A[1])
      g.lineTo(X(p.base[0] + n[0] * w * f * 0.95), Y(p.base[1] + n[1] * w * f * 0.95))
      g.stroke()
    }
    h.fillStyle = 'rgb(110,110,110)'
    h.beginPath()
    h.moveTo(A[0], A[1])
    h.lineTo(B1[0], B1[1])
    h.quadraticCurveTo(Bc[0], Bc[1], B2[0], B2[1])
    h.closePath()
    h.fill()
  }

  /* ---- seno renal: grasa, pelvis, cálices y vasos ---- */
  const sinus = (ctx: CanvasRenderingContext2D, fill: string | CanvasGradient) => {
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.ellipse(X(C[0] + 0.1), Y(0), 0.27 * S, 0.4 * S, 0, 0, Math.PI * 2)
    ctx.fill()
    // abertura hacia el hilio
    ctx.beginPath()
    ctx.moveTo(X(C[0] + 0.1), Y(0.3))
    ctx.lineTo(X(0.9), Y(0.34))
    ctx.lineTo(X(0.9), Y(-0.34))
    ctx.lineTo(X(C[0] + 0.1), Y(-0.3))
    ctx.fill()
  }
  const sg = g.createRadialGradient(X(0.1), Y(0), 5, X(0.1), Y(0), 0.42 * S)
  sg.addColorStop(0, '#d9bd7c')
  sg.addColorStop(1, '#b8975a')
  sinus(g, sg)
  sinus(h, 'rgb(70,70,70)')

  // grasa del seno: pequeñas gotas
  for (let i = 0; i < 90; i++) {
    const a = rnd() * Math.PI * 2
    const r = Math.sqrt(rnd()) * 0.34
    const x = C[0] + 0.12 + Math.cos(a) * r * 0.8
    const y = Math.sin(a) * r * 1.1
    g.fillStyle = `rgba(255,${230 + Math.floor(rnd() * 20)},${170 + Math.floor(rnd() * 40)},0.35)`
    g.beginPath()
    g.arc(X(x), Y(y), 3 + rnd() * 7, 0, Math.PI * 2)
    g.fill()
  }

  // cálices menores (copas) y mayores, y pelvis renal
  g.lineCap = 'round'
  h.lineCap = 'round'
  const pelvis: Pt = [C[0] + 0.2, 0.0]
  const majors: Pt[] = [
    [C[0] + 0.02, 0.2],
    [C[0] - 0.02, 0.0],
    [C[0] + 0.02, -0.2],
  ]
  const stroke = (ctx: CanvasRenderingContext2D, a: Pt, b: Pt, w: number, col: string) => {
    ctx.strokeStyle = col
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(X(a[0]), Y(a[1]))
    ctx.lineTo(X(b[0]), Y(b[1]))
    ctx.stroke()
  }
  for (const m of majors) {
    stroke(g, pelvis, m, 0.07 * S, '#c98f84')
    stroke(h, pelvis, m, 0.07 * S, 'rgb(35,35,35)')
  }
  for (const p of pyr) {
    // cada pirámide termina en una papila rodeada por un cáliz menor
    const nearest = majors.reduce((b, m) => (Math.hypot(m[0] - p.apex[0], m[1] - p.apex[1]) < Math.hypot(b[0] - p.apex[0], b[1] - p.apex[1]) ? m : b))
    stroke(g, nearest, p.apex, 0.05 * S, '#c98f84')
    stroke(h, nearest, p.apex, 0.05 * S, 'rgb(35,35,35)')
    g.fillStyle = '#bd7f75'
    g.beginPath()
    g.arc(X(p.apex[0]), Y(p.apex[1]), 0.062 * S, 0, Math.PI * 2)
    g.fill()
    g.fillStyle = '#8f4a48'
    g.beginPath()
    g.arc(X(p.apex[0]), Y(p.apex[1]), 0.034 * S, 0, Math.PI * 2)
    g.fill()
    h.fillStyle = 'rgb(28,28,28)'
    h.beginPath()
    h.arc(X(p.apex[0]), Y(p.apex[1]), 0.05 * S, 0, Math.PI * 2)
    h.fill()
  }
  g.fillStyle = '#c98f84'
  g.beginPath()
  g.ellipse(X(pelvis[0]), Y(pelvis[1]), 0.1 * S, 0.14 * S, 0, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#a8645e'
  g.beginPath()
  g.ellipse(X(pelvis[0]), Y(pelvis[1]), 0.062 * S, 0.095 * S, 0, 0, Math.PI * 2)
  g.fill()
  h.fillStyle = 'rgb(25,25,25)'
  h.beginPath()
  h.ellipse(X(pelvis[0]), Y(pelvis[1]), 0.09 * S, 0.12 * S, 0, 0, Math.PI * 2)
  h.fill()

  // vasos del hilio en corte: arteria (roja) y vena (azul-violeta)
  const vessel = (x: number, y: number, r: number, outer: string, inner: string) => {
    g.fillStyle = outer
    g.beginPath()
    g.arc(X(x), Y(y), r * S, 0, Math.PI * 2)
    g.fill()
    g.fillStyle = inner
    g.beginPath()
    g.arc(X(x), Y(y), r * S * 0.66, 0, Math.PI * 2)
    g.fill()
    h.fillStyle = 'rgb(40,40,40)'
    h.beginPath()
    h.arc(X(x), Y(y), r * S * 0.8, 0, Math.PI * 2)
    h.fill()
  }
  vessel(0.34, 0.2, 0.055, '#a02030', '#6a0f1c')
  vessel(0.4, -0.02, 0.075, '#6a5ca8', '#3b3475')
  vessel(0.3, 0.34, 0.03, '#a02030', '#6a0f1c')
  vessel(0.36, -0.28, 0.035, '#6a5ca8', '#3b3475')

  g.restore()
  h.restore()

  // Granulado fino sobre toda la superficie
  g.save()
  g.clip(path)
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * cw
    const y = rnd() * ch
    g.fillStyle = `rgba(${rnd() > 0.5 ? '255,220,190' : '60,10,10'},${0.025 + rnd() * 0.05})`
    g.fillRect(x, y, 1 + rnd() * 2.4, 1 + rnd() * 2.4)
  }
  g.restore()

  // Suaviza el mapa de relieve
  const soft = make()
  const sc = soft.getContext('2d')!
  sc.filter = 'blur(2.5px)'
  sc.drawImage(heightCv, 0, 0)

  const map = new THREE.CanvasTexture(colorCv)
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = 4
  const bump = new THREE.CanvasTexture(soft)

  const geo = new THREE.ShapeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))), 1)
  const uv = geo.attributes.uv
  const pos = geo.attributes.position
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) - x0) / (x1 - x0), (pos.getY(i) - y0) / (y1 - y0))
  // El lienzo tiene margen: reescala el UV al área dibujada
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) * (cw - pad * 2) + pad) / cw, 1 - (1 - uv.getY(i)) * ((ch - pad * 2) / ch) - pad / ch)
  }
  const mat = new THREE.MeshPhysicalMaterial({
    map,
    bumpMap: bump,
    bumpScale: 4,
    roughness: 0.52,
    clearcoat: 0.3,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.5,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.z = cut - 0.004

  // Dónde va el cálculo: en la copa del cáliz menor más bajo
  const low = pyr.reduce((b, p) => (p.apex[1] < b.apex[1] ? p : b))
  const stoneAt = new THREE.Vector3(low.apex[0] - 0.01, low.apex[1] - 0.012, cut + 0.035)
  return { mesh, stoneAt }
}
