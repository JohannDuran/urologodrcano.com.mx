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
  'reseccion-transuretral-de-prostata': ['prostate', 'urethra'],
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
