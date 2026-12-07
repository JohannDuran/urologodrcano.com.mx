import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { registerLenis } from '@/lib/scroll'
import { CHAPTERS, type ChapterId, type PartId } from '../data'
import { buildInner, buildOuter, buildSystem } from './scenes'

gsap.registerPlugin(ScrollTrigger)

export type FilmEngine = {
  destroy: () => void
  setFocus: (parts: PartId[]) => void
}

export type FilmHooks = {
  /** Capítulo activo (0 = inicio). */
  onChapter: (index: number) => void
  /** Se llama si WebGL no está disponible o se pierde el contexto. */
  onFail: () => void
  onReady: () => void
}

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
const damp = (cur: number, target: number, lambda: number, dt: number) => lerp(cur, target, 1 - Math.exp(-lambda * dt))

/** Interpolación por tramos: [[x0,y0],[x1,y1],...] */
function curve(x: number, pts: [number, number][]) {
  if (x <= pts[0][0]) return pts[0][1]
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const [x0, y0] = pts[i - 1]
      const [x1, y1] = pts[i]
      return lerp(y0, y1, easeInOut((x - x0) / (x1 - x0)))
    }
  }
  return pts[pts.length - 1][1]
}

type Pose = {
  px: number
  py: number
  pz: number
  lx: number
  ly: number
  lz: number
  fov: number
  sx: number
  sy: number
}

const newPose = (): Pose => ({ px: 0, py: 0, pz: 8, lx: 0, ly: 0, lz: 0, fov: 36, sx: 0, sy: 0 })

/* ------------------------------------------------------------------ */
/* Motor                                                               */
/* ------------------------------------------------------------------ */

export function startFilm(root: HTMLElement, hooks: FilmHooks): FilmEngine | null {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-canvas]')
  const stage = root.querySelector<HTMLElement>('[data-stage]')
  const iris = root.querySelector<HTMLElement>('[data-iris]')
  if (!canvas || !stage) return null

  ScrollTrigger.config({ ignoreMobileResize: true })
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !coarse,
      powerPreference: 'high-performance',
      stencil: false,
    })
  } catch {
    return null
  }
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.95
  let dprMax = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2)
  renderer.setPixelRatio(dprMax)

  const scene = new THREE.Scene()
  // Luz de entorno de estudio: da reflejos y volumen realistas a los órganos
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.4
  pmrem.dispose()
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80)

  const outer = buildOuter()
  const inner = buildInner()
  const system = buildSystem()
  scene.add(outer.group, inner.group, system.group)
  inner.group.visible = false
  system.group.visible = false

  const timeMats: { uniforms: Record<string, THREE.IUniform> }[] = [
    ...outer.mats,
    inner.tunnelMat,
    inner.laserMat,
    outer.dust.mat,
    inner.dust.mat,
    system.dust.mat,
    ...system.parts.map((p) => p.mat),
  ]

  /* ---------------- Tamaño ---------------- */
  let W = 1
  let H = 1
  const resize = () => {
    const r = stage.getBoundingClientRect()
    W = Math.max(1, Math.round(r.width))
    H = Math.max(1, Math.round(r.height))
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(stage)
  resize()

  /* ---------------- Progreso por capítulo (ScrollTrigger) ---------------- */
  const P: Record<ChapterId, number> = { hero: 0, enfoque: 0, cirugia: 0, padecimientos: 0, selector: 0 }
  const triggers: ScrollTrigger[] = []

  type Win = { el: HTMLElement; s: number; e: number; f: number }
  const wins: Record<string, Win[]> = {}
  const track = root.querySelector<HTMLElement>('[data-track]')
  const cards = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-card]')) : []
  let travel = 0
  let activeCard = -1

  const measure = () => {
    if (!track || !track.parentElement) return
    travel = Math.max(0, track.scrollWidth - track.parentElement.clientWidth)
  }

  const applyWindows = (id: string, p: number) => {
    for (const w of wins[id] ?? []) {
      const a = smooth(w.s, w.s + w.f, p) * (1 - smooth(w.e - w.f, w.e, p))
      const st = w.el.style
      st.opacity = a.toFixed(3)
      st.transform = `translate3d(0, ${((1 - a) * 18).toFixed(1)}px, 0)`
      st.visibility = a < 0.01 ? 'hidden' : 'visible'
      st.pointerEvents = a < 0.5 ? 'none' : 'auto'
    }
  }

  for (const ch of CHAPTERS) {
    const el = root.querySelector<HTMLElement>(`[data-ch="${ch.id}"]`)
    if (!el) continue
    wins[ch.id] = Array.from(el.querySelectorAll<HTMLElement>('[data-win]')).map((node) => {
      const [s, e, f] = (node.dataset.win ?? '0 1').split(' ').map(Number)
      return { el: node, s, e, f: f || 0.07 }
    })
    applyWindows(ch.id, 0)
    triggers.push(
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress
          P[ch.id] = p
          el.style.setProperty('--p', p.toFixed(4))
          applyWindows(ch.id, p)
          if (ch.id === 'enfoque' && track) {
            const pc = clamp01((p - 0.07) / 0.82)
            track.style.transform = `translate3d(${(-pc * travel).toFixed(1)}px,0,0)`
            const idx = Math.round(pc * (cards.length - 1))
            if (idx !== activeCard) {
              activeCard = idx
              cards.forEach((c, i) => c.toggleAttribute('data-on', i === idx))
              root.style.setProperty('--card', String(idx + 1))
            }
          }
        },
      }),
    )
  }

  triggers.push(
    ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => root.style.setProperty('--fp', self.progress.toFixed(4)),
    }),
  )

  let running = true
  triggers.push(
    ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        running = self.isActive
      },
    }),
  )

  const onRefresh = () => measure()
  ScrollTrigger.addEventListener('refresh', onRefresh)
  measure()

  /* ---------------- Scroll suave (solo ratón) ---------------- */
  let lenis: Lenis | null = null
  const lenisTick = (time: number) => lenis?.raf(time * 1000)
  if (canHover) {
    lenis = new Lenis({ lerp: 0.11, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(lenisTick)
    gsap.ticker.lagSmoothing(0)
    registerLenis(lenis)
  }

  /* ---------------- Puntero ---------------- */
  const ptr = { x: 0, y: 0, cx: 0, cy: 0 }
  const onPointer = (e: PointerEvent) => {
    ptr.x = (e.clientX / window.innerWidth) * 2 - 1
    ptr.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  if (canHover) window.addEventListener('pointermove', onPointer, { passive: true })

  /* ---------------- Enfoque (selector) ---------------- */
  const focus = new Set<PartId>()
  const setFocus = (parts: PartId[]) => {
    focus.clear()
    for (const p of parts) focus.add(p)
  }

  /* ---------------- Cámara ---------------- */
  const cur = newPose()
  const tgt = newPose()
  let sceneKey = ''
  let snap = true
  let t = 0
  let lastChapter = -1
  let irisHole = 90

  const fitDist = (w: number, h: number, fov: number, hFrac: number, wFrac: number) => {
    const k = 2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2)
    return Math.max(h / hFrac, w / (wFrac * (W / H))) / k
  }

  const setTarget = (
    pos: [number, number, number],
    look: [number, number, number],
    fov: number,
    sx: number,
    sy: number,
  ) => {
    tgt.px = pos[0]
    tgt.py = pos[1]
    tgt.pz = pos[2]
    tgt.lx = look[0]
    tgt.ly = look[1]
    tgt.lz = look[2]
    tgt.fov = fov
    tgt.sx = sx
    tgt.sy = sy
  }

  const evaluate = (dt: number) => {
    const portrait = W / H < 1
    ptr.cx = damp(ptr.cx, ptr.x, 3, dt)
    ptr.cy = damp(ptr.cy, ptr.y, 3, dt)
    const hover = ptr.cx
    const hoverY = ptr.cy

    const c = P.cirugia
    let key = 'outer'
    let phase: 'hero' | 'enfoque' | 'cirugia' | 'build' | 'selector' = 'hero'

    if (P.selector > 0.0001) phase = 'selector'
    else if (P.padecimientos > 0.0001) phase = 'build'
    else if (P.cirugia > 0.0001) phase = 'cirugia'
    else if (P.enfoque > 0.0001) phase = 'enfoque'

    if (phase === 'cirugia') key = c < 0.24 ? 'outer' : c < 0.94 ? 'inner' : 'system'
    else if (phase === 'build' || phase === 'selector') key = 'system'

    const chapter = phase === 'hero' ? 0 : phase === 'enfoque' ? 1 : phase === 'cirugia' ? 2 : phase === 'build' ? 3 : 4
    if (chapter !== lastChapter) {
      lastChapter = chapter
      hooks.onChapter(chapter)
    }

    /* Visibilidad de escenas + portal oscuro */
    outer.group.visible = key === 'outer'
    inner.group.visible = key === 'inner'
    system.group.visible = key === 'system'
    if (key !== sceneKey) {
      sceneKey = key
      snap = true // al cambiar de escena la cámara salta (todo está oscuro)
    }
    const dark = phase === 'cirugia' ? Math.max(smooth(0.1, 0.235, c) * (1 - smooth(0.245, 0.3, c)), smooth(0.86, 0.935, c) * (1 - smooth(0.945, 1, c))) : 0
    if (iris) {
      const hole = lerp(92, -16, dark)
      if (Math.abs(hole - irisHole) > 0.25) {
        irisHole = hole
        iris.style.setProperty('--hole', hole.toFixed(2))
        iris.style.visibility = dark < 0.004 ? 'hidden' : 'visible'
      }
    }

    /* ------------ Poses por fase ------------ */
    const kidney = outer.kidney
    const dHero = fitDist(2.5, 3.5, 36, portrait ? 0.4 : 0.62, portrait ? 0.62 : 0.36)
    const dSplit = fitDist(2.5, 3.5, 36, portrait ? 0.34 : 0.36, portrait ? 0.55 : 0.3)
    const splitY = portrait ? 0.185 : 0.175

    if (phase === 'hero' || phase === 'enfoque' || (phase === 'cirugia' && key === 'outer')) {
      let rotY: number
      let d: number
      let fov = 36
      let sx = portrait ? 0 : 0.2
      let sy = portrait ? 0.14 : 0
      let ring = 0
      if (phase === 'hero') {
        const h = easeInOut(P.hero)
        rotY = 0.5 + h * 0.9
        d = lerp(dHero, dSplit, h)
        sx = lerp(sx, 0, h)
        sy = lerp(sy, splitY, h)
      } else if (phase === 'enfoque') {
        const e = easeInOut(P.enfoque)
        rotY = lerp(1.4, Math.PI * 1.5, e)
        d = lerp(dSplit, dSplit * 0.94, e)
        sx = 0
        sy = splitY
        ring = smooth(0.62, 1, P.enfoque) * 0.8
      } else {
        const u = clamp01(c / 0.24)
        const e = easeInOut(u)
        rotY = Math.PI * 1.5
        d = lerp(dSplit * 0.94, 1.15, e * e)
        fov = lerp(36, 66, e * e)
        sx = portrait ? 0 : lerp(0, 0.16, smooth(0, 0.08, c))
        sy = lerp(splitY, 0, e)
        ring = 0.8 + 0.2 * u
      }
      kidney.rotation.y = rotY + Math.sin(t * 0.35) * 0.06
      kidney.rotation.x = 0.1 + hoverY * -0.08
      kidney.rotation.z = 0.04 + hover * 0.05
      outer.group.position.y = Math.sin(t * 0.8) * 0.05
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.1)
      outer.ringMat.opacity = ring * (0.55 + 0.45 * pulse)
      outer.ringA.scale.setScalar(1 + ((t * 0.5) % 1) * 0.55)
      outer.ringB.scale.setScalar(1 + (((t * 0.5) + 0.5) % 1) * 0.55)
      outer.stoneMat.emissiveIntensity = 0.22 + pulse * 0.35
      outer.stone.getWorldPosition(outer.stoneGlow.position)
      outer.stoneGlow.quaternion.copy(camera.quaternion)
      outer.stoneGlowMat.uniforms.uPower.value = 0.55 + 0.35 * pulse
      setTarget([hover * 0.25, -hoverY * 0.18, d], [0, 0, 0], fov, sx, sy)
    } else if (key === 'inner') {
      // Cámara dentro del riñón: avanza por el túnel hasta el cálculo
      const z = curve(c, [
        [0.24, 12],
        [0.58, -2],
        [0.78, -2],
        [0.94, -9],
      ])
      const sway = Math.sin(t * 0.5) * 0.1
      inner.head.position.set(cur.px, cur.py + 0.05, cur.pz - 0.2)
      setTarget([sway + hover * 0.2, Math.cos(t * 0.4) * 0.07 - hoverY * 0.12, z], [0, 0, z - 6], 52, portrait ? 0 : 0.16, portrait ? 0.07 : 0)

      // Piedra y láser
      const power = smooth(0.4, 0.47, c) * (1 - smooth(0.7, 0.76, c))
      const f = clamp01((c - 0.47) / 0.28)
      const shake = power * (1 - smooth(0.5, 0.56, f)) * 0.045
      const gone = smooth(0.48, 0.56, f)
      inner.stone.visible = gone < 0.999
      inner.stone.position.set(Math.sin(t * 61) * shake, Math.cos(t * 53) * shake, inner.STONE_Z)
      inner.stone.rotation.y = t * 0.25
      inner.stone.rotation.x = 0.4 + t * 0.12
      inner.stone.scale.setScalar(lerp(1, 0.55, smooth(0.2, 0.5, f)) * (1 - gone))
      inner.laserMat.uniforms.uPower.value = power
      inner.glowMat.uniforms.uPower.value = power * (0.8 + 0.2 * Math.sin(t * 40))
      inner.laserLight.intensity = power * 60
      inner.glow.quaternion.copy(camera.quaternion)
      inner.stoneMat.uniforms.uGlow.value = power * 0.9
      inner.tunnelMat.uniforms.uRelief.value = smooth(0.72, 0.9, c)

      // Fragmentos
      const fp = clamp01((c - 0.52) / 0.38)
      inner.frags.visible = fp > 0
      if (fp > 0) {
        const m = new THREE.Matrix4()
        const q = new THREE.Quaternion()
        const e = new THREE.Euler()
        const s = new THREE.Vector3()
        const pos = new THREE.Vector3()
        const burst = 1 - Math.pow(1 - fp, 3)
        for (let i = 0; i < inner.fragData.length; i++) {
          const d = inner.fragData[i]
          pos.copy(d.dir).multiplyScalar(burst * d.speed * 2.1)
          pos.y -= fp * fp * 0.9
          pos.z += inner.STONE_Z + burst * 1.4
          e.set(d.spin.x * fp, d.spin.y * fp, d.spin.z * fp)
          q.setFromEuler(e)
          s.setScalar(d.size * (1 - smooth(0.4, 0.78, fp)))
          m.compose(pos, q, s)
          inner.frags.setMatrixAt(i, m)
        }
        inner.frags.instanceMatrix.needsUpdate = true
      }
    } else {
      // Sistema urinario: se construye de abajo hacia arriba y luego se explora
      const building = phase === 'build'
      const exploring = phase === 'selector'
      const b = building ? P.padecimientos : exploring ? 1 : 0
      const fullH = 5.7
      const fullW = 3.8
      const dFull = fitDist(fullW, fullH, 36, portrait ? 0.4 : 0.72, portrait ? 0.86 : 0.46)
      const dNear = fitDist(3.8, 3.1, 36, portrait ? 0.36 : 0.62, portrait ? 0.8 : 0.4)
      const pull = smooth(0.86, 0.97, b)
      const y = curve(b, [
        [0, -2.35],
        [0.2, -2.4],
        [0.38, -1.35],
        [0.52, -0.55],
        [0.66, 0.35],
        [0.82, 1.4],
        [1, 1.4],
      ])
      let lookY = lerp(y, -0.32, pull)
      let d = lerp(dNear, dFull, pull)
      let lookX = 0
      if (exploring && focus.size) {
        let cx = 0
        let cy = 0
        for (const id of focus) {
          const p = system.parts.find((q) => q.id === id)
          if (p) {
            cx += p.home.x
            cy += p.home.y
          }
        }
        cx /= focus.size
        cy /= focus.size
        lookX = cx * 0.55
        lookY = lerp(lookY, cy, 0.7)
        d *= 0.8
      }
      const az = building ? -0.5 + P.padecimientos * 0.9 : 0.4 + hover * 0.35
      const sxm = portrait ? 0 : 0.19
      const sym = portrait ? lerp(0.11, 0.19, pull) : lerp(0, -0.05, pull)
      setTarget([lookX + Math.sin(az) * d, lookY + 0.35 + -hoverY * 0.3, Math.cos(az) * d], [lookX, lookY, 0], 36, sxm, sym)

      // Ensamblado y brillos
      for (const p of system.parts) {
        const a = smooth(p.window[0], p.window[1], b)
        p.mesh.visible = a > 0.002
        const m = p.mat.uniforms
        m.uAlpha.value = a
        p.mesh.scale.setScalar(p.id.startsWith('kidney') ? 0.82 * (0.55 + 0.45 * a) : 0.55 + 0.45 * a)
        const wantGlow = focus.has(p.id) ? 1 : 0
        const wantDim = exploring && focus.size && !focus.has(p.id) ? 1 : 0
        p.glow = damp(p.glow, wantGlow, 9, dt)
        p.dim = damp(p.dim, wantDim, 7, dt)
        // Brillo de "obra terminada" al aparecer cada pieza
        const flash = a > 0 && a < 1 ? Math.sin(a * Math.PI) * 0.7 : 0
        m.uGlow.value = Math.max(p.glow, flash)
        m.uDim.value = p.dim
        // las piezas suben ligeramente al aparecer
        p.mesh.position.y = (p.id.startsWith('kidney') || p.id.startsWith('testis') || p.id === 'bladder' || p.id === 'prostate' || p.id === 'external' ? p.home.y : 0) - (1 - a) * 0.9
      }
    }

    /* ------------ Aplicar cámara con inercia ------------ */
    const k = snap ? 1 : 1 - Math.exp(-7 * dt)
    snap = false
    cur.px += (tgt.px - cur.px) * k
    cur.py += (tgt.py - cur.py) * k
    cur.pz += (tgt.pz - cur.pz) * k
    cur.lx += (tgt.lx - cur.lx) * k
    cur.ly += (tgt.ly - cur.ly) * k
    cur.lz += (tgt.lz - cur.lz) * k
    cur.fov += (tgt.fov - cur.fov) * k
    cur.sx += (tgt.sx - cur.sx) * k
    cur.sy += (tgt.sy - cur.sy) * k

    camera.position.set(cur.px, cur.py, cur.pz)
    camera.lookAt(cur.lx, cur.ly, cur.lz)
    if (Math.abs(camera.fov - cur.fov) > 0.001) camera.fov = cur.fov
    const vis = Math.min(window.innerHeight, H)
    camera.setViewOffset(W, H, -cur.sx * W, cur.sy * vis, W, H)
    camera.updateProjectionMatrix()
  }

  /* ---------------- Bucle ---------------- */
  let frames = 0
  let acc = 0
  let ready = false
  const tick = (_time: number, deltaMs: number) => {
    if (!running || document.hidden) return
    const dt = Math.min(deltaMs / 1000, 0.05)
    t += dt
    for (const m of timeMats) {
      const u = m.uniforms
      if (u.uTime) u.uTime.value = t
    }
    evaluate(dt)
    renderer.render(scene, camera)

    if (!ready) {
      ready = true
      hooks.onReady()
    }

    // Calidad adaptable: si va lento, baja la resolución poco a poco
    acc += deltaMs
    if (++frames === 50) {
      const avg = acc / frames
      if (avg > 24 && dprMax > 1) {
        dprMax = Math.max(1, dprMax - 0.25)
        renderer.setPixelRatio(dprMax)
        resize()
      }
      frames = 0
      acc = 0
    }
  }
  gsap.ticker.add(tick)

  const onLost = (e: Event) => {
    e.preventDefault()
    hooks.onFail()
  }
  canvas.addEventListener('webglcontextlost', onLost)

  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
    ScrollTrigger.update()
  })

  return {
    setFocus,
    destroy() {
      gsap.ticker.remove(tick)
      gsap.ticker.remove(lenisTick)
      canvas.removeEventListener('webglcontextlost', onLost)
      window.removeEventListener('pointermove', onPointer)
      ScrollTrigger.removeEventListener('refresh', onRefresh)
      ro.disconnect()
      for (const tr of triggers) tr.kill()
      if (lenis) {
        registerLenis(null)
        lenis.destroy()
      }
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        m.geometry?.dispose?.()
        const mat = m.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
        else mat?.dispose?.()
      })
      envTex.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      for (const id in wins)
        for (const w of wins[id]) {
          w.el.style.cssText = ''
        }
      if (track) track.style.transform = ''
    },
  }
}
