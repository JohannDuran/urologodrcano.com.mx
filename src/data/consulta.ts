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

export function validateConsulta(f: ConsultaForm): ConsultaErrors {
  const e: ConsultaErrors = {}
  if (f.nombre.trim().length < 3) e.nombre = 'Escribe tu nombre completo.'
  const edad = Number(f.edad)
  if (!f.edad || !Number.isFinite(edad) || edad < 1 || edad > 120) e.edad = 'Escribe una edad entre 1 y 120.'
  if (!f.sexo) e.sexo = 'Elige una opción.'
  if (f.telefono.trim() && f.telefono.replace(/\D/g, '').length < 10) e.telefono = 'Escribe los 10 dígitos de tu teléfono.'
  if (!f.motivo) e.motivo = 'Elige el motivo de tu consulta.'
  if (!f.acepto) e.acepto = 'Necesitamos tu autorización para armar el mensaje.'
  return e
}

const line = (label: string, value: string) => (value.trim() ? `*${label}:* ${value.trim()}` : '')

/** Mensaje de WhatsApp con los datos del formulario (omite lo que se dejó en blanco). */
export function buildConsultaMessage(f: ConsultaForm): string {
  const antecedentes = f.antecedentes.length ? f.antecedentes.join(', ') : ''
  const rows = [
    line('Nombre', f.nombre),
    line('Edad', `${f.edad} años`),
    line('Sexo', f.sexo),
    line('Teléfono', f.telefono),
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
