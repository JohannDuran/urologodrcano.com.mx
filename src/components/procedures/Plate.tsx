import { useId, type CSSProperties, type ReactNode } from 'react'
import type { PlateId } from '@/data/procedures-meta'
import { cn } from '@/lib/cn'

/**
 * Láminas ilustradas (SVG propio) de cada procedimiento, en la paleta de la marca.
 * Esquemáticas: sirven para ubicar la zona y el instrumental, no son fotos clínicas.
 * Cada lámina tiene 3 marcadores numerados que se explican en la leyenda de la página.
 */

const W = 400
const H = 340

/* Clases reutilizables (Tailwind) */
const tissue = 'fill-brand-100 stroke-brand-700'
const tissueDeep = 'fill-brand-300 stroke-brand-700'
const target = 'fill-brand-500 stroke-brand-800'
const lumen = 'fill-brand-50 stroke-brand-700'
const tool = 'fill-none stroke-ink'
const cut = 'fill-none stroke-brand-800 plate-march'

type Marker = [cx: number, cy: number, tx: number, ty: number]
type Scene = { art: ReactNode; markers: [Marker, Marker, Marker] }

/* ---------------------------- Piezas anatómicas ---------------------------- */

function Kidney({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={2 / s} strokeLinejoin="round">
      <path
        className={tissue}
        d="M58 2 C20 2 0 36 4 76 C8 120 34 148 66 148 C92 148 98 128 84 114 C70 100 66 90 78 78 C96 60 96 30 80 14 C74 7 66 2 58 2 Z"
      />
      {/* cálices y pelvis renal */}
      <g className="fill-none stroke-brand-300" strokeWidth={5 / s} strokeLinecap="round">
        <path d="M74 94 C60 88 48 78 44 64" />
        <path d="M72 96 C56 98 44 106 40 118" />
        <path d="M74 92 C60 74 56 54 58 38" />
      </g>
    </g>
  )
}

function Tube({ d, w = 9 }: { d: string; w?: number }) {
  return (
    <>
      <path d={d} className="fill-none stroke-brand-700" strokeWidth={w + 3} strokeLinecap="round" />
      <path d={d} className="fill-none stroke-brand-50" strokeWidth={w - 2} strokeLinecap="round" />
    </>
  )
}

function Bladder() {
  return (
    <path
      className={tissue}
      strokeWidth={2}
      strokeLinejoin="round"
      d="M158 262 C156 242 244 242 242 262 C252 292 232 322 200 322 C168 322 148 292 158 262 Z"
    />
  )
}

function Stone({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        className="fill-white stroke-ink"
        strokeWidth={2}
        strokeLinejoin="round"
        d={`M${-r} ${-r * 0.2} L${-r * 0.4} ${-r} L${r * 0.7} ${-r * 0.8} L${r} ${r * 0.1} L${r * 0.4} ${r} L${-r * 0.6} ${r * 0.8} Z`}
      />
      <path className="fill-none stroke-brand-300" strokeWidth={1.5} d={`M${-r * 0.4} ${-r * 0.3} L${r * 0.3} ${r * 0.2}`} />
    </g>
  )
}

function Sparks({ x, y }: { x: number; y: number }) {
  const rays = [
    [-14, -10],
    [0, -16],
    [14, -10],
    [-17, 4],
    [17, 4],
  ]
  return (
    <g stroke="currentColor" className="text-brand-500" strokeWidth={2.5} strokeLinecap="round">
      {rays.map(([dx, dy]) => (
        <line key={`${dx}${dy}`} x1={x + dx * 0.45} y1={y + dy * 0.45} x2={x + dx} y2={y + dy} />
      ))}
    </g>
  )
}


/** Lupa: recuadro circular con un detalle ampliado (cálculo, fibra láser y fragmentos). */
function StoneLens({ cx, cy, r, from }: { cx: number; cy: number; r: number; from: [number, number] }) {
  const id = useId().replace(/:/g, '')
  const k = r / 60
  return (
    <g>
      <defs>
        <clipPath id={`lens-${id}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      {/* línea que une el detalle con la zona real */}
      <line x1={from[0]} y1={from[1]} x2={cx - r * 0.72} y2={cy + r * 0.7} className="stroke-brand-700" strokeWidth={1.5} strokeDasharray="3 4" />
      <circle cx={cx} cy={cy} r={r + 5} className="fill-white stroke-brand-200" strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={r} className="fill-brand-50" />
      <g clipPath={`url(#lens-${id})`}>
        <g transform={`translate(${cx} ${cy}) scale(${k})`}>
          {[
            [34, -26, 6],
            [40, 8, 5],
            [18, -42, 4.5],
            [-34, -26, 4.5],
            [32, 38, 5.5],
            [-4, 44, 4],
          ].map(([x, y, rr]) => (
            <Stone key={`${x}${y}`} x={x} y={y} r={rr} />
          ))}
          <g transform="translate(-4 -2) scale(1)">
            <Stone x={0} y={0} r={22} />
          </g>
          <path className="fill-none stroke-ink" strokeWidth={1.6 / k} d="M-9 -10 L2 2 L-5 14" strokeLinejoin="round" />
          <path className="fill-none stroke-ink" strokeWidth={6} strokeLinecap="round" d="M-62 58 L-20 22" />
          <path className="fill-none stroke-white" strokeWidth={2.2} strokeLinecap="round" d="M-62 58 L-20 22" />
          <path className="fill-none stroke-brand-500" strokeWidth={3.5} strokeLinecap="round" d="M-18 20 L-10 13" />
          <g transform="translate(-6 8)">
            <Sparks x={0} y={0} />
          </g>
        </g>
      </g>
      <circle cx={cx} cy={cy} r={r} className="fill-none stroke-brand-700" strokeWidth={2.5} />
    </g>
  )
}

/** Pelvis masculina (vista frontal): vejiga, uretra y uréteres. */
function PelvisBase({ bladderClass = tissue }: { bladderClass?: string }) {
  return (
    <>
      <Tube d="M150 4 C150 20 156 34 164 46" w={8} />
      <Tube d="M250 4 C250 20 244 34 236 46" w={8} />
      <path
        className={bladderClass}
        strokeWidth={2}
        strokeLinejoin="round"
        d="M140 74 C138 28 262 28 260 74 C260 102 238 126 218 136 L182 136 C162 126 142 102 140 74 Z"
      />
      <Tube d="M200 200 L200 340" w={10} />
    </>
  )
}

/** Escroto (vista frontal) con ambos testículos. */
function ScrotumBase({ children }: { children?: ReactNode }) {
  return (
    <>
      <path
        className="fill-brand-50 stroke-brand-300"
        strokeWidth={2}
        strokeLinejoin="round"
        d="M116 112 C100 184 124 266 200 284 C276 266 300 184 284 112 C256 96 144 96 116 112 Z"
      />
      <path className="fill-none stroke-brand-200" strokeWidth={2} d="M200 108 L200 282" />
      {children}
    </>
  )
}

function Testis({ cx, cy = 208, flip = false, cls = tissue }: { cx: number; cy?: number; flip?: boolean; cls?: string }) {
  const rot = flip ? -10 : 10
  const side = flip ? 1 : -1
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={30} ry={42} transform={`rotate(${rot} ${cx} ${cy})`} className={cls} strokeWidth={2} />
      {/* epidídimo */}
      <path
        className="fill-none stroke-brand-400"
        strokeWidth={7}
        strokeLinecap="round"
        d={`M${cx + side * 24} ${cy - 22} C${cx + side * 34} ${cy - 2} ${cx + side * 32} ${cy + 22} ${cx + side * 18} ${cy + 36}`}
      />
    </g>
  )
}

/* ------------------------------ Escenas ------------------------------ */

const SCENES: Record<PlateId, Scene> = {
  litotricia: {
    art: (
      <>
        <Kidney x={70} y={14} />
        <Tube d="M146 112 C158 140 164 168 156 198 C150 224 164 244 178 262" />
        <Bladder />
        <Tube d="M200 316 L200 340" w={10} />
        <Stone x={157} y={192} r={9} />
        {/* ureteroscopio */}
        <path className={tool} strokeWidth={4.5} strokeLinecap="round" d="M200 340 L200 312 C200 286 184 278 178 262 C168 246 160 234 157 214" />
        <path className="fill-none stroke-brand-500" strokeWidth={3} strokeLinecap="round" d="M157 213 L157 201" />
        <StoneLens cx={316} cy={116} r={66} from={[168, 186]} />
      </>
    ),
    markers: [
      [66, 190, 148, 192],
      [66, 246, 156, 208],
      [316, 298, 204, 308],
    ],
  },

  percutanea: {
    art: (
      <>
        {/* superficie del cuerpo (espalda) */}
        <path className="fill-white" d="M276 0 L400 0 L400 196 C300 160 262 84 276 0 Z" />
        <path className="fill-none stroke-brand-700" strokeWidth={3} strokeLinecap="round" d="M276 0 C262 84 300 160 400 196" />
        <Kidney x={92} y={34} s={1.35} />
        <Stone x={152} y={204} r={12} />
        {/* túnel de acceso */}
        <path className="fill-none stroke-ink" strokeWidth={13} strokeLinecap="round" d="M318 20 L170 190" />
        <path className="fill-none stroke-white" strokeWidth={7} strokeLinecap="round" d="M318 20 L170 190" />
        <path className="fill-none stroke-ink" strokeWidth={3} strokeLinecap="round" d="M334 4 L172 188" />
        <path className="fill-none stroke-brand-500" strokeWidth={3} strokeLinecap="round" d="M168 192 L158 198" />
        <StoneLens cx={318} cy={254} r={56} from={[166, 208]} />
      </>
    ),
    markers: [
      [62, 262, 142, 214],
      [350, 124, 232, 112],
      [356, 40, 330, 18],
    ],
  },

  prostatectomia: {
    art: (
      <>
        <PelvisBase />
        {/* vesículas seminales */}
        <path className={tissueDeep} strokeWidth={2} strokeLinejoin="round" d="M170 140 C150 128 130 132 120 118 C117 111 126 106 133 111 C146 120 160 124 174 130 Z" />
        <path className={tissueDeep} strokeWidth={2} strokeLinejoin="round" d="M230 140 C250 128 270 132 280 118 C283 111 274 106 267 111 C254 120 240 124 226 130 Z" />
        {/* próstata */}
        <path className={target} strokeWidth={2} strokeLinejoin="round" d="M158 142 C158 128 242 128 242 142 C248 172 228 208 200 216 C172 208 152 172 158 142 Z" />
        <path className="fill-none stroke-brand-50" strokeWidth={6} d="M200 134 L200 214" />
        {/* lo que se extirpa */}
        <path
          className={cut}
          strokeWidth={2.5}
          strokeDasharray="7 6"
          strokeLinejoin="round"
          d="M112 118 C130 110 170 124 200 126 C230 124 270 110 288 118 C296 134 270 138 250 144 C258 182 236 228 200 238 C164 228 142 182 150 144 C130 138 104 134 112 118 Z"
        />
        {/* unión de la uretra con el cuello de la vejiga */}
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
    art: (
      <>
        <PelvisBase />
        {/* próstata agrandada */}
        <path className={tissueDeep} strokeWidth={2} strokeLinejoin="round" d="M148 148 C146 118 254 118 252 148 C262 184 238 230 200 240 C162 230 138 184 148 148 Z" />
        {/* canal ampliado */}
        <path className={cn(lumen, 'plate-march')} strokeWidth={2.5} strokeDasharray="6 5" strokeLinejoin="round" d="M184 128 L216 128 L224 166 L216 232 L184 232 L176 166 Z" />
        {/* resectoscopio */}
        <path className={tool} strokeWidth={7} strokeLinecap="round" d="M200 340 L200 160" />
        <path className="fill-none stroke-white" strokeWidth={3} strokeLinecap="round" d="M200 340 L200 160" />
        <path className="fill-none stroke-ink" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" d="M191 150 C192 134 208 134 209 150" />
      </>
    ),
    markers: [
      [338, 190, 246, 184],
      [316, 304, 205, 296],
      [62, 172, 180, 170],
    ],
  },

  nefrectomia: {
    art: (
      <>
        {/* pared abdominal */}
        <path className="fill-white" d="M0 0 L400 0 L400 44 C280 20 120 20 0 44 Z" />
        <path className="fill-none stroke-brand-700" strokeWidth={3} d="M0 44 C120 20 280 20 400 44" />
        <Kidney x={112} y={74} s={1.3} />
        {/* margen de resección y tumor */}
        <circle cx={130} cy={218} r={20} className={target} strokeWidth={2} />
        <circle cx={130} cy={218} r={31} className={cut} strokeWidth={2.5} strokeDasharray="6 5" />
        {/* instrumentos por incisiones pequeñas */}
        {[
          [108, 36, 126, 194],
          [200, 28, 136, 198],
          [296, 36, 146, 206],
        ].map(([x1, y1, x2, y2]) => (
          <g key={x1}>
            <rect x={x1 - 6} y={y1 - 7} width={12} height={14} rx={3} className="fill-ink" />
            <line x1={x1} y1={y1} x2={x2} y2={y2} className={tool} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        ))}
      </>
    ),
    markers: [
      [56, 270, 108, 232],
      [340, 100, 262, 60],
      [330, 214, 214, 150],
    ],
  },

  rtuv: {
    art: (
      <>
        <Tube d="M200 246 L200 340" w={10} />
        <path className={tissue} strokeWidth={2} strokeLinejoin="round" d="M108 150 C108 74 292 74 292 150 C292 216 252 252 200 252 C148 252 108 216 108 150 Z" />
        <path className="fill-brand-50 stroke-brand-200" strokeWidth={1.5} strokeLinejoin="round" d="M124 150 C124 90 276 90 276 150 C276 204 242 236 200 236 C158 236 124 204 124 150 Z" />
        {/* tumor papilar */}
        <g className={target} strokeWidth={1.5}>
          <circle cx={136} cy={126} r={9} />
          <circle cx={150} cy={112} r={10} />
          <circle cx={165} cy={122} r={8} />
          <circle cx={150} cy={134} r={10} />
          <circle cx={135} cy={142} r={7} />
        </g>
        {/* resectoscopio */}
        <path className={tool} strokeWidth={6} strokeLinecap="round" d="M200 340 L200 256 C200 226 184 206 168 174" />
        <path className="fill-none stroke-white" strokeWidth={2.2} strokeLinecap="round" d="M200 340 L200 256 C200 226 184 206 168 174" />
        <path className="fill-none stroke-ink" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" d="M158 172 C150 160 170 156 176 168" />
        {/* muestra para patología */}
        <rect x={306} y={112} width={40} height={64} rx={8} className="fill-white stroke-ink" strokeWidth={2.5} />
        <rect x={300} y={106} width={52} height={10} rx={4} className="fill-ink" />
        <path className="fill-brand-500" d="M314 150 C318 140 334 140 338 150 L338 166 C338 170 314 170 314 166 Z" />
      </>
    ),
    markers: [
      [60, 96, 130, 122],
      [316, 292, 204, 296],
      [366, 210, 340, 168],
    ],
  },

  vasectomia: {
    art: (
      <ScrotumBase>
        <Testis cx={160} />
        <Testis cx={240} flip />
        {/* conductos deferentes con sección */}
        {[1, -1].map((dir) => {
          const x = (v: number) => (dir === 1 ? v : W - v)
          return (
            <g key={dir}>
              <path
                className="fill-none stroke-brand-700"
                strokeWidth={4}
                strokeLinecap="round"
                d={`M${x(138)} 222 C${x(116)} 206 ${x(116)} 162 ${x(142)} 140 C${x(160)} 124 ${x(164)} 112 ${x(164)} 106`}
              />
              <path
                className="fill-none stroke-brand-700"
                strokeWidth={4}
                strokeLinecap="round"
                d={`M${x(164)} 92 L${x(164)} 36`}
              />
              <line x1={x(156)} y1={106} x2={x(172)} y2={106} className="stroke-ink" strokeWidth={3.5} strokeLinecap="round" />
              <line x1={x(156)} y1={92} x2={x(172)} y2={92} className="stroke-ink" strokeWidth={3.5} strokeLinecap="round" />
            </g>
          )
        })}
        <circle cx={164} cy={99} r={17} className={cut} strokeWidth={2.5} strokeDasharray="5 5" />
      </ScrotumBase>
    ),
    markers: [
      [60, 150, 122, 170],
      [90, 52, 148, 90],
      [330, 250, 262, 232],
    ],
  },

  orquiectomia: {
    art: (
      <ScrotumBase>
        <Testis cx={160} cls={target} />
        <Testis cx={240} flip />
        <path className={cut} strokeWidth={2.5} strokeDasharray="6 5" d="M160 160 C130 168 118 206 130 244 C142 268 178 266 192 244 C204 216 192 170 160 160 Z" />
        {/* cordones espermáticos */}
        <path className="fill-none stroke-brand-700" strokeWidth={4} strokeLinecap="round" d="M156 166 C150 140 160 110 162 70" />
        <path className="fill-none stroke-brand-700" strokeWidth={4} strokeLinecap="round" d="M244 166 C250 140 240 110 238 70" />
        {/* incisión en la ingle */}
        <path className="fill-none stroke-ink" strokeWidth={3.5} strokeLinecap="round" d="M104 70 C140 62 180 66 214 52" />
        {[120, 142, 164, 186].map((x, i) => (
          <line key={x} x1={x} y1={64 - (i === 3 ? 6 : 0)} x2={x} y2={76 - (i === 3 ? 6 : 0)} className="stroke-ink" strokeWidth={2} strokeLinecap="round" />
        ))}
      </ScrotumBase>
    ),
    markers: [
      [60, 230, 130, 220],
      [92, 130, 156, 112],
      [330, 70, 214, 56],
    ],
  },

  varicocele: {
    art: (
      <ScrotumBase>
        <Testis cx={160} />
        <Testis cx={240} flip />
        <path className="fill-none stroke-brand-700" strokeWidth={4} strokeLinecap="round" d="M244 166 C250 140 240 110 238 40" />
        {/* venas dilatadas */}
        <g className="fill-none stroke-brand-500" strokeWidth={5.5} strokeLinecap="round">
          <path d="M156 164 C132 148 176 132 148 114 C124 100 172 88 150 64 C142 54 150 48 154 40" />
          <path d="M164 168 C186 150 142 136 172 118 C196 102 150 90 172 66 C178 58 172 50 168 40" />
          <path d="M150 168 C124 156 128 128 150 126 C176 124 160 100 156 92" />
        </g>
        <ellipse cx={156} cy={116} rx={36} ry={62} className={cut} strokeWidth={2.5} strokeDasharray="6 5" />
      </ScrotumBase>
    ),
    markers: [
      [70, 100, 130, 112],
      [330, 100, 240, 90],
      [330, 250, 264, 232],
    ],
  },

  hidrocele: {
    art: (
      <ScrotumBase>
        <Testis cx={240} flip />
        <path className="fill-none stroke-brand-700" strokeWidth={4} strokeLinecap="round" d="M244 166 C250 140 240 110 238 40" />
        {/* bolsa con líquido */}
        <ellipse cx={156} cy={206} rx={50} ry={70} className="fill-brand-200/70 stroke-brand-500" strokeWidth={2.5} />
        <g className="fill-none stroke-brand-400" strokeWidth={2} strokeLinecap="round">
          <path d="M124 160 q6 -5 12 0 t12 0" />
          <path d="M120 250 q6 -5 12 0 t12 0 t12 0" />
          <path d="M172 262 q6 -5 12 0" />
        </g>
        <ellipse cx={160} cy={210} rx={23} ry={33} transform="rotate(10 160 210)" className={tissue} strokeWidth={2} />
        <path className="fill-none stroke-brand-700" strokeWidth={4} strokeLinecap="round" d="M156 166 C150 140 160 110 162 40" />
        {/* incisión */}
        <path className="fill-none stroke-ink" strokeWidth={3.5} strokeLinecap="round" d="M108 220 L124 244" />
      </ScrotumBase>
    ),
    markers: [
      [60, 130, 132, 176],
      [330, 250, 262, 232],
      [60, 270, 114, 232],
    ],
  },

  circuncision: {
    art: (
      <>
        {/* cuerpo del pene (vista lateral), con difuminado hacia la base */}
        <defs>
          <linearGradient id="shaft-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#f0dbfc" stopOpacity="0" />
            <stop offset="0.45" stopColor="#f0dbfc" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="shaft-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#6713a0" stopOpacity="0" />
            <stop offset="0.5" stopColor="#6713a0" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path fill="url(#shaft-fade)" d="M30 130 L252 130 C264 130 268 142 268 150 L268 190 C268 198 264 210 252 210 L30 210 Z" />
        <path fill="none" stroke="url(#shaft-line)" strokeWidth={2} d="M30 130 L252 130 M30 210 L252 210" />
        <path className="fill-none stroke-brand-200" strokeWidth={2} d="M80 170 L236 170" strokeDasharray="2 6" strokeLinecap="round" />
        {/* glande */}
        <path className={tissueDeep} strokeWidth={2} strokeLinejoin="round" d="M262 134 C310 128 344 150 346 170 C344 190 310 212 262 206 Z" />
        {/* prepucio que se retira */}
        <path
          className="fill-brand-500/35 stroke-brand-800"
          strokeWidth={2}
          strokeLinejoin="round"
          d="M236 126 C290 118 360 140 366 170 C360 200 290 222 236 214 C246 190 246 150 236 126 Z"
        />
        <g className="fill-none stroke-brand-200" strokeWidth={2} strokeLinecap="round">
          <path d="M340 156 C350 166 350 174 340 184" />
          <path d="M350 160 C356 168 356 172 350 180" />
        </g>
        {/* línea de corte */}
        <line x1={232} y1={110} x2={232} y2={230} className={cut} strokeWidth={3} strokeDasharray="7 6" strokeLinecap="round" />
      </>
    ),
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
            <pattern id={`dots-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.1" className="fill-brand-200" />
            </pattern>
          </defs>
          <rect width={W} height={H} className="fill-brand-50" />
          <rect width={W} height={H} fill={`url(#dots-${uid})`} opacity={0.7} />
        </>
      )}

      <g>{scene.art}</g>

      {!compact &&
        scene.markers.map(([cx, cy, tx, ty], i) => (
          <g key={i} className="plate-marker" style={{ '--i': i } as CSSProperties}>
            <line x1={cx} y1={cy} x2={tx} y2={ty} className="stroke-ink" strokeWidth={1.5} />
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
