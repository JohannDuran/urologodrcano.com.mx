import { CONDITIONS, HERO, SURGERIES, URGENT } from '@/data/site'

/** Piezas del sistema urinario que dibuja la escena 3D. */
export type PartId =
  | 'kidneyL'
  | 'kidneyR'
  | 'ureterL'
  | 'ureterR'
  | 'bladder'
  | 'prostate'
  | 'urethra'
  | 'testisL'
  | 'testisR'
  | 'external'
  | 'vessels'

/** Qué piezas se iluminan al elegir cada procedimiento. */
export const PROCEDURE_PARTS: Record<string, PartId[]> = {
  'litotricia-laser': ['kidneyL', 'kidneyR', 'ureterL', 'ureterR'],
  'nefrolitotomia-percutanea-laser': ['kidneyL', 'kidneyR'],
  'prostatectomia-radical': ['prostate'],
  'prostatectomia-radical-laparoscopica': ['prostate'],
  'reseccion-transuretral-de-prostata': ['prostate', 'urethra'],
  'cirugia-laser-de-prostata-holep': ['prostate', 'urethra'],
  'nefrectomia-laparoscopica': ['kidneyL', 'kidneyR'],
  'reseccion-transuretral-de-vejiga': ['bladder', 'urethra'],
  vasectomia: ['testisL', 'testisR'],
  orquiectomia: ['testisL', 'testisR'],
  'cirugia-de-varicocele': ['testisL', 'testisR'],
  'cirugia-de-hidrocele': ['testisL', 'testisR'],
  circuncision: ['external'],
}

/** Capítulos de la película (el héroe es el capítulo 0). */
export const CHAPTERS = [
  { id: 'hero', label: 'Inicio' },
  { id: 'enfoque', label: 'Nuestro enfoque' },
  { id: 'cirugia', label: 'Cirugía de mínima invasión' },
  { id: 'padecimientos', label: 'Padecimientos' },
  { id: 'selector', label: 'Procedimientos' },
] as const

export type ChapterId = (typeof CHAPTERS)[number]['id']

/** Tarjetas de la pantalla dividida: salen de los 3 pilares y de las urgencias 24/7 del sitio original. */
export const APPROACH = [
  { title: 'Atención humana', text: HERO.pillars[0] },
  { title: 'Tratamientos al día', text: HERO.pillars[1] },
  { title: 'Tecnología de vanguardia', text: HERO.pillars[2] },
  {
    title: 'Urgencias 24/7',
    text: 'Estamos para servirte, en cualquier momento. Atendemos urgencias 24/7.',
  },
] as const

/** Tres técnicas de cirugía (misma información que el sitio original). */
export const TECHNIQUES = SURGERIES.items

/**
 * Padecimientos en el orden en que se "construye" el sistema (de abajo hacia arriba):
 * testículos → próstata → vía urinaria (cálculos) → riñones.
 */
export const BUILD_ORDER = [CONDITIONS.items[3], CONDITIONS.items[1], CONDITIONS.items[0], CONDITIONS.items[2]] as const

export { URGENT }

/** Secciones del sitio: cada una es una página propia (el inicio solo las lista). */
export type SectionKind = 'film' | 'info'
export const SECTIONS = [
  { path: '/enfoque', title: 'Nuestro enfoque', blurb: 'Cómo atendemos: trato humano, tratamientos al día y tecnología.', kind: 'film' },
  { path: '/cirugia', title: 'Cirugía de mínima invasión', blurb: 'Entra al riñón y mira cómo se trata un cálculo con láser.', kind: 'film' },
  { path: '/padecimientos', title: 'Padecimientos', blurb: 'Los problemas urológicos más frecuentes, explicados paso a paso.', kind: 'film' },
  { path: '/procedimientos', title: 'Procedimientos', blurb: 'Elige un procedimiento y mira qué parte del cuerpo interviene.', kind: 'film' },
  { path: '/doctor', title: 'Dr. Vicente Cano ', blurb: 'Formación, certificaciones y filosofía de atención.', kind: 'info' },
  { path: '/testimonios', title: 'Testimonios', blurb: 'Lo que cuentan quienes ya se atendieron.', kind: 'info' },
  { path: '/contacto', title: 'Urgencias y ubicación', blurb: 'Atención 24/7, consultorios y cómo llegar.', kind: 'info' },
  { path: '/preguntas', title: 'Preguntas frecuentes', blurb: 'Respuestas claras a las dudas más comunes.', kind: 'info' },
  { path: '/blog', title: 'Blog', blurb: 'Artículos para entender tu salud urológica.', kind: 'info' },
] as const

export type Section = (typeof SECTIONS)[number]

/** Siguiente sección en el recorrido (la última no tiene). */
export function nextSection(path: string): Section | undefined {
  const i = SECTIONS.findIndex((s) => s.path === path)
  return i >= 0 ? SECTIONS[i + 1] : undefined
}
