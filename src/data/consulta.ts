import { CONTACT } from '@/data/site'

/**
 * Formulario previo a la consulta: los datos se convierten en un mensaje de WhatsApp ya escrito.
 * No se guarda ni se envía nada a ningún servidor; la persona decide si manda el mensaje.
 */

export const MOTIVOS = [
  'Cálculos renales o en las vías urinarias',
  'Sangre en la orina',
  'Infección urinaria',
  'Dolor o ardor al orinar',
  'Problemas para orinar (chorro débil, levantarse de noche)',
  'Próstata (crecimiento, PSA elevado o sospecha de cáncer)',
  'Tumor o sospecha de cáncer (riñón, vejiga, testículo)',
  'Dolor o bulto en testículo (varicocele, hidrocele)',
  'Disfunción eréctil o salud sexual',
  'Incontinencia urinaria',
  'Vasectomía',
  'Circuncisión',
  'Chequeo urológico preventivo',
  'Segunda opinión',
  'Otro',
] as const

export const TIEMPOS = ['Menos de una semana', '1 a 4 semanas', '1 a 6 meses', 'Más de 6 meses', 'No aplica'] as const

export const ANTECEDENTES = [
  'Diabetes',
  'Hipertensión',
  'Enfermedad del corazón',
  'Enfermedad de los riñones',
  'Toma anticoagulantes',
  'Cáncer previo',
  'Ninguno',
] as const

export const CONSULTORIOS = [
  `${CONTACT.offices[0].name} (consultorio 217)`,
  `${CONTACT.offices[1].name} (consultorio 515)`,
  'Sin preferencia',
] as const

export const HORARIOS = ['Mañana', 'Tarde', 'Indistinto'] as const

export type ConsultaForm = {
  nombre: string
  edad: string
  sexo: '' | 'Masculino' | 'Femenino'
  telefono: string
  motivo: string
  sintomas: string
  tiempo: string
  antecedentes: string[]
  medicamentos: string
  alergias: string
  cirugias: string
  paciente: '' | 'Primera vez' | 'Ya soy paciente'
  consultorio: string
  horario: string
  urgente: boolean
  acepto: boolean
}

export const EMPTY_FORM: ConsultaForm = {
  nombre: '',
  edad: '',
  sexo: '',
  telefono: '',
  motivo: '',
  sintomas: '',
  tiempo: '',
  antecedentes: [],
  medicamentos: '',
  alergias: '',
  cirugias: '',
  paciente: '',
  consultorio: '',
  horario: '',
  urgente: false,
  acepto: false,
}

export type ConsultaErrors = Partial<Record<keyof ConsultaForm, string>>

/* ------------------------------------------------------------------ */
/* Limpieza mientras se escribe: lo inválido ni siquiera entra al campo */
/* ------------------------------------------------------------------ */

/** Nombre: solo letras (con acentos y ñ), espacios, apóstrofo, guion y punto. Sin espacios repetidos. */
export function cleanNombre(v: string) {
  return v
    .replace(/[^\p{L}\s'.-]/gu, '')
    .replace(/\s+/g, ' ')
    .replace(/^\s/, '')
    .slice(0, 80)
}

/** Edad: solo dígitos, máximo 3 y sin ceros a la izquierda. */
export function cleanEdad(v: string) {
  return v.replace(/\D/g, '').replace(/^0+/, '').slice(0, 3)
}

/**
 * Teléfono: solo dígitos, máximo 10.
 * Si se pega con lada internacional (+52 / 52) y sobran dígitos, se quita.
 */
export function cleanTelefono(v: string) {
  let d = v.replace(/\D/g, '')
  if (d.length > 10 && d.startsWith('52')) d = d.slice(2)
  return d.slice(0, 10)
}

/** Texto libre (síntomas, medicamentos…): sin caracteres de control ni símbolos de código, sin espacios repetidos. */
export function cleanTexto(v: string, max: number) {
  return v
    .replace(/[\p{Cc}<>{}[\]\\|^~`]/gu, (c) => (c === '\n' ? '\n' : ''))
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/^\s+/, '')
    .slice(0, max)
}

/* ------------------------------------------------------------------ */
/* Validación al enviar                                                */
/* ------------------------------------------------------------------ */

/** Al menos nombre y apellido: dos palabras con 2 letras o más. */
const NOMBRE_OK = /^\p{L}[\p{L}'.-]+(?: \p{L}[\p{L}'.-]*)+$/u
/** 10 dígitos; en México no empiezan con 0 ni 1. */
const TELEFONO_OK = /^[2-9]\d{9}$/

export function validateConsulta(f: ConsultaForm): ConsultaErrors {
  const e: ConsultaErrors = {}
  const nombre = f.nombre.trim()
  if (!nombre) e.nombre = 'Escribe tu nombre completo.'
  else if (!NOMBRE_OK.test(nombre)) e.nombre = 'Escribe tu nombre y apellido, solo con letras.'
  const edad = Number(f.edad)
  if (!/^\d{1,3}$/.test(f.edad) || edad < 1 || edad > 120) e.edad = 'Escribe una edad entre 1 y 120, solo números.'
  if (!f.sexo) e.sexo = 'Elige una opción.'
  if (f.telefono && !TELEFONO_OK.test(f.telefono)) e.telefono = 'Escribe un teléfono válido de 10 dígitos.'
  if (!f.motivo) e.motivo = 'Elige el motivo de tu consulta.'
  if (!f.acepto) e.acepto = 'Necesitamos tu autorización para armar el mensaje.'
  return e
}

const line = (label: string, value: string) => (value.trim() ? `*${label}:* ${value.trim()}` : '')

/** Mensaje de WhatsApp con los datos del formulario (omite lo que se dejó en blanco). `about`: tema de la página. */
export function buildConsultaMessage(f: ConsultaForm, about = ''): string {
  const antecedentes = f.antecedentes.length ? f.antecedentes.join(', ') : ''
  const rows = [
    line('Nombre', f.nombre),
    line('Edad', `${f.edad} años`),
    line('Sexo', f.sexo),
    line('Teléfono', f.telefono),
    line('Me interesa', about),
    line('Motivo de consulta', f.motivo),
    line('Síntomas', f.sintomas),
    line('Tiempo con la molestia', f.tiempo),
    line('Enfermedades', antecedentes),
    line('Medicamentos que toma', f.medicamentos),
    line('Alergias', f.alergias),
    line('Cirugías previas', f.cirugias),
    line('Paciente', f.paciente),
    line('Consultorio preferido', f.consultorio),
    line('Horario preferido', f.horario),
  ].filter(Boolean)

  return [
    f.urgente ? '*URGENTE*' : '',
    `Hola Dr. Cano, me gustaría agendar una consulta de urología. Estos son mis datos:`,
    '',
    ...rows,
    '',
    'Quedo atento(a) a su respuesta. ¡Gracias!',
  ]
    .filter((x, i, a) => !(x === '' && (i === 0 || a[i - 1] === '')))
    .join('\n')
}
