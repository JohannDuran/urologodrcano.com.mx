import { useId, type CSSProperties, type ReactNode } from 'react'
import type { PlateId } from '@/data/procedures-meta'
import { cn } from '@/lib/cn'

/**
 * Láminas de cada procedimiento: la anatomía es una imagen renderizada con volumen, luz y textura
 * de tejido (`public/images/plates/<id>.webp`), y encima va una capa SVG con lo que debe ser nítido
 * y animado: el contorno de la zona tratada y los 3 marcadores numerados de la leyenda.
 * Son esquemas para ubicar la zona y el instrumental, no fotos clínicas.
 */

const W = 400
const H = 340

type Marker = [cx: number, cy: number, tx: number, ty: number]
type Lens = { cx: number; cy: number; r: number; from: [number, number] }
type Scene = {
  /** Detrás de la imagen (por ejemplo, el exterior del cuerpo). */
  under?: ReactNode
  /** Encima de la imagen: contornos de corte y marcas. */
  over?: ReactNode
  lens?: Lens
  markers: [Marker, Marker, Marker]
}

/** Contorno punteado de la zona tratada: filete blanco debajo para que se lea sobre el tejido. */
function Cut({ d, ellipse, line, width = 2.5 }: { d?: string; ellipse?: [number, number, number, number]; line?: [number, number, number, number]; width?: number }) {
  const common = { fill: 'none', strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  const dash = '7 6'
  const shape = (cls: string, w: number, dashed: boolean, extra?: object) => {
    const props = { ...common, className: cls, strokeWidth: w, strokeDasharray: dashed ? dash : undefined, ...extra }
    if (d) return <path d={d} {...props} />
    if (ellipse) return <ellipse cx={ellipse[0]} cy={ellipse[1]} rx={ellipse[2]} ry={ellipse[3]} {...props} />
    if (line) return <line x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} {...props} />
    return null
  }
  return (
    <>
      {shape('stroke-white/70', width + 3.5, false)}
      {shape('stroke-brand-800 plate-march', width, true)}
    </>
  )
}

/** Marco de la lupa: aro de la marca y línea que lo une con la zona real. */
function LensFrame({ cx, cy, r, from }: Lens) {
  return (
    <>
      <line x1={from[0]} y1={from[1]} x2={cx - r * 0.72} y2={cy + r * 0.7} className="stroke-white/80" strokeWidth={4.5} />
      <line x1={from[0]} y1={from[1]} x2={cx - r * 0.72} y2={cy + r * 0.7} className="stroke-brand-700" strokeWidth={1.5} strokeDasharray="3 4" />
      <circle cx={cx} cy={cy} r={r + 5} className="fill-none stroke-brand-200" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={r} className="fill-none stroke-brand-700" strokeWidth={2.5} />
    </>
  )
}

const SCENES: Record<PlateId, Scene> = {
  litotricia: {
    lens: { cx: 316, cy: 116, r: 66, from: [168, 186] },
    markers: [
      [66, 190, 148, 192],
      [66, 246, 156, 208],
      [316, 298, 204, 308],
    ],
  },

  percutanea: {
    under: <path className="fill-white" d="M276 0 L400 0 L400 196 C300 160 262 84 276 0 Z" />,
    lens: { cx: 318, cy: 254, r: 56, from: [166, 208] },
    markers: [
      [62, 262, 142, 214],
      [350, 124, 232, 112],
      [356, 40, 330, 18],
    ],
  },

  prostatectomia: {
    over: (
      <>
        {/* lo que se extirpa */}
        <Cut d="M112 118 C130 110 170 124 200 126 C230 124 270 110 288 118 C296 134 270 138 250 144 C258 182 236 228 200 238 C164 228 142 182 150 144 C130 138 104 134 112 118 Z" />
        {/* unión de la uretra con el cuello de la vejiga */}
        <path className="fill-none stroke-white/70" strokeWidth={6.5} strokeLinecap="round" d="M186 250 L214 250" />
        <path className="fill-none stroke-ink" strokeWidth={3} strokeLinecap="round" strokeDasharray="2 5" d="M186 250 L214 250" />
      </>
    ),
    markers: [
      [340, 186, 236, 178],
      [346, 98, 278, 110],
      [60, 262, 187, 250],
    ],
  },

  rtup: {
    over: <Cut d="M184 128 C176 150 172 190 180 232 L220 232 C228 190 224 150 216 128 Z" />,
    markers: [
      [338, 190, 246, 184],
      [316, 304, 205, 296],
      [62, 172, 180, 170],
    ],
  },

  'prostatectomia-laparoscopica': {
    over: (
      <Cut d="M112 118 C130 110 170 124 200 126 C230 124 270 110 288 118 C296 134 270 138 250 144 C258 182 236 228 200 238 C164 228 142 182 150 144 C130 138 104 134 112 118 Z" />
    ),
    markers: [
      [340, 200, 232, 186],
      [52, 92, 126, 88],
      [348, 92, 198, 88],
    ],
  },

  holep: {
    markers: [
      [62, 176, 176, 176],
      [338, 226, 226, 206],
      [316, 304, 205, 296],
    ],
  },

  nefrectomia: {
    over: <Cut ellipse={[130, 218, 31, 31]} />,
    markers: [
      [56, 270, 108, 232],
      [340, 100, 262, 60],
      [330, 214, 214, 150],
    ],
  },

  rtuv: {
    markers: [
      [60, 96, 130, 122],
      [316, 292, 204, 296],
      [366, 210, 340, 168],
    ],
  },

  vasectomia: {
    over: <Cut ellipse={[164, 99, 17, 17]} />,
    markers: [
      [60, 150, 122, 170],
      [90, 52, 148, 90],
      [330, 250, 262, 232],
    ],
  },

  orquiectomia: {
    over: <Cut d="M160 160 C130 168 118 206 130 244 C142 268 178 266 192 244 C204 216 192 170 160 160 Z" />,
    markers: [
      [60, 230, 130, 220],
      [92, 130, 156, 112],
      [330, 70, 214, 56],
    ],
  },

  varicocele: {
    over: <Cut ellipse={[156, 116, 36, 62]} />,
    markers: [
      [70, 100, 130, 112],
      [330, 100, 240, 90],
      [330, 250, 264, 232],
    ],
  },

  hidrocele: {
    markers: [
      [60, 130, 132, 176],
      [330, 250, 262, 232],
      [60, 270, 114, 232],
    ],
  },

  circuncision: {
    over: <Cut line={[232, 110, 232, 230]} width={3} />,
    markers: [
      [330, 84, 322, 140],
      [330, 268, 296, 176],
      [170, 70, 232, 112],
    ],
  },
}

/* ------------------------------ Componente ------------------------------ */

export function Plate({
  id,
  label,
  compact = false,
  className,
}: {
  id: PlateId
  label: string
  compact?: boolean
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const scene = SCENES[id]
  const src = `/images/plates/${id}${compact ? '-sm' : ''}.webp`

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      className={cn('block h-auto w-full', className)}
      preserveAspectRatio="xMidYMid meet"
    >
      {!compact && (
        <>
          <defs>
            <radialGradient id={`bg-${uid}`} cx="50%" cy="42%" r="75%">
              <stop offset="0" style={{ stopColor: 'var(--color-brand-50)' }} />
              <stop offset="0.65" style={{ stopColor: 'var(--color-brand-50)' }} />
              <stop offset="1" style={{ stopColor: 'var(--color-brand-100)' }} />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill={`url(#bg-${uid})`} />
        </>
      )}

      {scene.under}
      <image href={src} x={0} y={0} width={W} height={H} preserveAspectRatio="xMidYMid meet" />

      {scene.over}
      {!compact && scene.lens && <LensFrame {...scene.lens} />}

      {!compact &&
        scene.markers.map(([cx, cy, tx, ty], i) => (
          <g key={i} className="plate-marker" style={{ '--i': i } as CSSProperties}>
            <line x1={cx} y1={cy} x2={tx} y2={ty} className="stroke-white/80" strokeWidth={4} />
            <line x1={cx} y1={cy} x2={tx} y2={ty} className="stroke-ink" strokeWidth={1.5} />
            <circle cx={tx} cy={ty} r={4.4} className="fill-white" />
            <circle cx={tx} cy={ty} r={3.2} className="fill-ink" />
            <circle cx={cx} cy={cy} r={12.5} className="fill-ink" />
            <text
              x={cx}
              y={cy + 0.5}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-white font-display"
              fontSize={14}
              fontWeight={600}
            >
              {i + 1}
            </text>
          </g>
        ))}
    </svg>
  )
}
