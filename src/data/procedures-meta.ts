/**
 * Datos ligeros de los procedimientos (nombre, grupo, ilustración): se cargan con la página
 * principal para el menú y la portada. El contenido largo vive en `procedures.ts` y solo se
 * descarga al abrir una página de procedimiento.
 */

export type PlateId =
  | 'litotricia'
  | 'percutanea'
  | 'prostatectomia'
  | 'prostatectomia-laparoscopica'
  | 'rtup'
  | 'holep'
  | 'nefrectomia'
  | 'rtuv'
  | 'vasectomia'
  | 'orquiectomia'
  | 'varicocele'
  | 'hidrocele'
  | 'circuncision'

export type GroupId = 'litiasis' | 'prostata' | 'renal' | 'vejiga' | 'testicular' | 'otras'

export type ProcedureMeta = {
  slug: string
  /** Texto del menú (igual que en el sitio original). */
  menuLabel: string
  /** Título de la página. */
  name: string
  groupId: GroupId
  tagline: string
  plate: PlateId
  /** Leyenda de la ilustración: un texto por cada número marcado en la lámina. */
  key: [string, string, string]
}

export const GROUPS: { id: GroupId; title: string; blurb: string }[] = [
  {
    id: 'litiasis',
    title: 'Cirugía de litiasis',
    blurb: 'Para cálculos (piedras) en el riñón y en el uréter.',
  },
  {
    id: 'prostata',
    title: 'Cirugía prostática',
    blurb: 'Para el cáncer de próstata y el crecimiento prostático obstructivo.',
  },
  { id: 'renal', title: 'Cirugía renal', blurb: 'Para tumores y enfermedades del riñón.' },
  { id: 'vejiga', title: 'Cirugía de vejiga', blurb: 'Para tumores de la vejiga.' },
  {
    id: 'testicular',
    title: 'Cirugía testicular',
    blurb: 'Para anticoncepción, tumores y padecimientos del escroto.',
  },
  { id: 'otras', title: 'Otras cirugías', blurb: 'Procedimientos urológicos frecuentes.' },
]

export const PROCEDURE_META: ProcedureMeta[] = [
  {
    slug: 'litotricia-laser',
    menuLabel: 'Litotricia láser',
    name: 'Litotricia láser',
    groupId: 'litiasis',
    tagline: 'Rompe los cálculos del uréter o del riñón con láser, sin cortes en la piel.',
    plate: 'litotricia',
    key: ['Cálculo en el uréter', 'Fibra láser en la punta', 'Ureteroscopio (por la uretra)'],
  },
  {
    slug: 'nefrolitotomia-percutanea-laser',
    menuLabel: 'Nefrolitotomía Percutánea Láser',
    name: 'Nefrolitotomía percutánea con láser (MiniPERC)',
    groupId: 'litiasis',
    tagline: 'Resuelve cálculos renales grandes a través de una incisión pequeña en la espalda.',
    plate: 'percutanea',
    key: ['Cálculo dentro del riñón', 'Túnel de acceso desde la espalda', 'Endoscopio y fibra láser'],
  },
  {
    slug: 'prostatectomia-radical',
    menuLabel: 'Prostatectomía radical',
    name: 'Prostatectomía radical',
    groupId: 'prostata',
    tagline: 'Extirpa la próstata para tratar el cáncer de próstata localizado.',
    plate: 'prostatectomia',
    key: ['Próstata (se extirpa)', 'Vesículas seminales', 'Uretra, que se une de nuevo al cuello de la vejiga'],
  },
  {
    slug: 'prostatectomia-radical-laparoscopica',
    menuLabel: 'Prostatectomía radical laparoscópica (PRL)',
    name: 'Prostatectomía radical laparoscópica (PRL)',
    groupId: 'prostata',
    tagline: 'Extirpa la próstata con cáncer localizado a través de incisiones pequeñas y con una cámara.',
    plate: 'prostatectomia-laparoscopica',
    key: ['Próstata y vesículas seminales (se extirpan)', 'Instrumentos por incisiones pequeñas', 'Laparoscopio (cámara)'],
  },
  {
    slug: 'reseccion-transuretral-de-prostata',
    menuLabel: 'Resección transuretral de próstata',
    name: 'Resección transuretral de próstata (RTUP)',
    groupId: 'prostata',
    tagline: 'Retira el tejido que obstruye el paso de la orina, sin incisiones externas.',
    plate: 'rtup',
    key: ['Próstata agrandada', 'Resectoscopio (por la uretra)', 'Canal ampliado para orinar'],
  },
  {
    slug: 'cirugia-laser-de-prostata-holep',
    menuLabel: 'Cirugía láser de próstata (HoLEP)',
    name: 'Cirugía láser de próstata (HoLEP)',
    groupId: 'prostata',
    tagline: 'Retira con láser el tejido prostático que obstruye el paso de la orina, sin cortes en la piel.',
    plate: 'holep',
    key: ['Tejido prostático que obstruye', 'Fibra láser de holmio', 'Endoscopio (por la uretra)'],
  },
  {
    slug: 'nefrectomia-laparoscopica',
    menuLabel: 'Nefrectomía Laparoscópica',
    name: 'Nefrectomía laparoscópica',
    groupId: 'renal',
    tagline: 'Retira el tumor o el riñón enfermo con incisiones pequeñas y una cámara.',
    plate: 'nefrectomia',
    key: ['Tumor renal', 'Instrumentos por incisiones pequeñas', 'Tejido sano que se conserva'],
  },
  {
    slug: 'reseccion-transuretral-de-vejiga',
    menuLabel: 'Especialista en RTUV en Mérida',
    name: 'Resección transuretral de vejiga (RTUV)',
    groupId: 'vejiga',
    tagline: 'Retira tumores de la vejiga y los envía a estudio, entrando por la uretra.',
    plate: 'rtuv',
    key: ['Tumor en la pared de la vejiga', 'Resectoscopio (por la uretra)', 'Muestra para patología'],
  },
  {
    slug: 'vasectomia',
    menuLabel: 'Vasectomía',
    name: 'Vasectomía',
    groupId: 'testicular',
    tagline: 'Método anticonceptivo masculino permanente: breve y con anestesia local.',
    plate: 'vasectomia',
    key: ['Conducto deferente', 'Sección y sellado del conducto', 'Testículo'],
  },
  {
    slug: 'orquiectomia',
    menuLabel: 'Orquiectomía',
    name: 'Orquiectomía',
    groupId: 'testicular',
    tagline: 'Extirpa uno o ambos testículos, con mayor frecuencia por sospecha de cáncer.',
    plate: 'orquiectomia',
    key: ['Testículo que se extirpa', 'Cordón espermático', 'Incisión en la ingle'],
  },
  {
    slug: 'cirugia-de-varicocele',
    menuLabel: 'Cirugía de Varicocele',
    name: 'Cirugía de varicocele (varicocelectomía)',
    groupId: 'testicular',
    tagline: 'Corrige las venas dilatadas del escroto para aliviar molestias y cuidar la fertilidad.',
    plate: 'varicocele',
    key: ['Venas dilatadas (varicocele)', 'Cordón espermático', 'Testículo'],
  },
  {
    slug: 'cirugia-de-hidrocele',
    menuLabel: 'Cirugía de Hidrocele',
    name: 'Cirugía de hidrocele (hidrocelectomía)',
    groupId: 'testicular',
    tagline: 'Drena y cierra la bolsa de líquido que rodea al testículo.',
    plate: 'hidrocele',
    key: ['Líquido acumulado', 'Testículo', 'Incisión en el escroto'],
  },
  {
    slug: 'circuncision',
    menuLabel: 'Circuncisión',
    name: 'Circuncisión',
    groupId: 'otras',
    tagline: 'Retira el prepucio, el pliegue de piel que cubre el glande, por razones médicas o personales.',
    plate: 'circuncision',
    key: ['Prepucio (se retira)', 'Glande', 'Línea de corte'],
  },
]

export const procedurePath = (slug: string) => `/procedimientos/${slug}`

/** Estructura del menú: grupos con sus procedimientos y la sección «Otras cirugías». */
export const MENU = {
  procedures: GROUPS.filter((g) => g.id !== 'otras').map((g) => ({
    title: g.title,
    items: PROCEDURE_META.filter((p) => p.groupId === g.id).map((p) => ({
      slug: p.slug,
      label: p.menuLabel,
    })),
  })),
  others: PROCEDURE_META.filter((p) => p.groupId === 'otras').map((p) => ({
    slug: p.slug,
    label: p.menuLabel,
  })),
}

export const PROCEDURES_DISCLAIMER =
  'Esta información es general y educativa. No sustituye una valoración médica: cada paciente es distinto y el Dr. Cano definirá contigo la mejor opción para tu caso.'
