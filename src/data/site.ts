/**
 * Todo el contenido del sitio vive aquí (extraído de https://urologodrcano.com.mx/).
 * Se corrigieron únicamente erratas de ortografía del original.
 */

export const DOCTOR = {
  name: 'Dr. Vicente E. Cano Pérez',
  title: 'Urólogo Certificado en Mérida, Yucatán.',
  eyebrow: 'Clínica de urología avanzada en Mérida',
} as const

/** Ruta en Google Maps (abre la app en el celular) desde la ubicación del usuario hasta el destino. */
function mapsRoute(destination: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
}

/**
 * Números de WhatsApp: se cambian SOLO aquí y se aplican a todo el sitio.
 * Formato: 52 (México) + 10 dígitos, sin espacios ni signos.
 */
export const WHATSAPP = {
  /** Recibe los mensajes del formulario de consulta (botones "Agendar" que abren el formulario). */
  consultas: '529993570999',
  /** Recibe los mensajes directos: botón flotante, enlaces de WhatsApp y botones con mensaje propio. */
  pacientes: '529991293522',
} as const

export type WhatsAppLine = keyof typeof WHATSAPP

export const CONTACT = {
  phoneDisplay: '+52 999 357 0999',
  phoneHref: 'tel:+529993570999',
  /** Enlace directo (sin formulario) al número de pacientes. */
  whatsapp: `https://wa.me/${WHATSAPP.pacientes}`,
  mapsCid: 'https://maps.google.com/?cid=8999450128725892208',
  mapsEmbed:
    'https://maps.google.com/maps?q=Dr.%20Vicente%20E.%20Cano%20P%C3%A9rez%2C%20Ur%C3%B3logo%20Certificado&t=m&z=14&output=embed&iwloc=near',
  officesMap: 'https://www.google.com/maps/d/edit?mid=1jyNcwYXvQ6vrF_lbKlCn1ymqNatCqiPq&usp=sharing',
  blog: 'https://urologodrcano.com.mx/category/blog/',
  offices: [
    {
      name: 'Torre Médica Pensiones',
      detail: 'Consultorio 217 · Centro Médico, Pensiones, 97070 Mérida, Yuc.',
      directions: mapsRoute('Torre Médica Pensiones, Mérida, Yucatán'),
    },
    {
      name: 'Hospital Star Médica',
      detail: 'Consultorio 515',
      directions: mapsRoute('Hospital Star Médica Mérida, Yucatán'),
    },
  ],
} as const

/**
 * Enlace de WhatsApp con mensaje prellenado.
 * Por defecto va al número de pacientes; el formulario de consulta pasa `'consultas'`.
 */
export function whatsappLink(message?: string, line: WhatsAppLine = 'pacientes') {
  const base = `https://wa.me/${WHATSAPP[line]}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/* ------------------------------------------------------------------ */
/* Imágenes: ruta local (public/images) con respaldo al sitio original */
/* ------------------------------------------------------------------ */
const REMOTE = 'https://urologodrcano.com.mx/wp-content/uploads/2022/01'

function asset(file: string) {
  return { src: `/images/${file}`, fallback: `${REMOTE}/${file}` }
}

export const IMAGES = {
  /** Retrato del doctor (solo local): primera imagen de la portada. */
  doctor: {
    src: '/images/doctor/dr-vicente-cano.webp',
    srcSm: '/images/doctor/dr-vicente-cano-sm.webp',
    srcLg: '/images/doctor/dr-vicente-cano-lg.webp',
    width: 960,
    height: 1286,
    alt: 'Dr. Vicente E. Cano Pérez, urólogo certificado en Mérida, con bata blanca',
  },
  logo: asset('descarga__1_-removebg-preview.png'),
  hero: asset('urologo-en-merida.jpg'),
  laser: asset('urologos-en-merida-yucatan.jpg'),
  /** Foto del doctor en la consola de cirugía robótica (solo local, sin respaldo remoto). */
  consolaRobotica: { src: '/images/doctor/dr-cano-consola-robotica.webp', fallback: '/images/doctor/dr-cano-consola-robotica.webp' },
  percutanea: asset('clinica-de-urologia-en-merida.jpg'),
  laparoscopica: asset('cirugia-urologica-en-merida.jpg'),
  certs: [
    { ...asset('1.png'), alt: 'Certificación por el Colegio Mexicano de Urología' },
    { ...asset('4.png'), alt: 'Certificación por la Asociación Europea de Urología' },
    { ...asset('2.png'), alt: 'Certificación por la Sociedad Mexicana de Urología' },
    { ...asset('3.png'), alt: 'Certificación en urología' },
  ],
} as const

/* ------------------------------------------------------------------ */

export const HERO = {
  title: 'Dr. Vicente E. Cano Pérez',
  intro:
    'Somos un equipo de Urólogos en Mérida especializado en ofrecerte un tratamiento urológico integral. Para lograrlo, nos aseguramos de brindarte 3 cosas:',
  pillars: [
    'Una atención humana, honesta y empática.',
    'Alternativas de tratamiento actualizados y accesibles.',
    'Tecnología de vanguardia para la resolución de padecimientos urológicos.',
  ],
  cta: 'Agendar una Cita',
  recognizedBy: 'Urólogo reconocido por:',
}

export const SURGERIES = {
  title: 'Cirugía Urológica de Mínima Invasión en Mérida',
  lead: [
    '**Si requieres de una cirugía urológica**, es muy probable que te estés preguntando: **¿Se puede hacer por cirugía láser, laparoscopía o un procedimiento de mínima invasión?** La respuesta rápida es: probablemente sí.',
    'No obstante, cada persona es diferente y **necesitamos estudiar con mucho detalle tu caso en particular,** así podremos determinar cuál es **el mejor tratamiento para ti**. Estas son **algunas de las cirugías de mínima invasión que realizamos con mayor frecuencia** en nuestra clínica de urología en Mérida.',
  ],
  items: [
    {
      title: 'Litotricia Láser',
      slug: 'litotricia-laser',
      text: 'Realizamos litotricia láser para diferentes padecimientos, el más común es la urolitiasis o cálculos en la vía urinaria.',
      image: IMAGES.laser,
      alt: 'Litotricia láser urológica en Mérida, Yucatán',
    },
    {
      title: 'Cirugía Percutánea',
      slug: 'nefrolitotomia-percutanea-laser',
      text: 'Somos la única clínica de urología con amplia experiencia en «**MiniPERC**», para la resolución de cálculos renales de gran tamaño.',
      image: IMAGES.percutanea,
      alt: 'Clínica de urología en Mérida: cirugía percutánea MiniPERC',
    },
    {
      title: 'Cirugía Laparoscópica',
      slug: 'nefrectomia-laparoscopica',
      text: 'La cirugía urológica por laparoscopía es una alternativa de tratamiento que ofrece menores riesgos y una recuperación más rápida.',
      image: IMAGES.laparoscopica,
      alt: 'Cirugía urológica laparoscópica en Mérida',
    },
  ],
}

export const CONDITIONS = {
  title: 'Tratamos cualquier padecimiento urológico',
  lead: 'Queremos acompañarte durante todo el proceso de diagnóstico, tratamiento y seguimiento del padecimiento urológico que tengas, hasta que logremos recuperar tu salud.',
  items: [
    {
      icon: 'gem',
      title: 'Cálculos urinarios',
      text: 'Tratamiento para litos en el riñón, uréteres, vejiga y uretra, utilizando **equipo avanzado de mínima invasión y endourología.**',
    },
    {
      icon: 'shield',
      title: 'Cáncer de próstata',
      text: 'Diferentes alternativas de tratamiento para pacientes con **cáncer de próstata y crecimiento prostático obstructivo.**',
    },
    {
      icon: 'microscope',
      title: 'Tumores renales',
      text: 'Realizamos nefrectomías parciales por laparoscopía, con la finalidad de **preservar la mayor parte del tejido renal sano y funcional.**',
    },
    {
      icon: 'stethoscope',
      title: 'Enfermedades testiculares',
      text: 'Tumores testiculares, epididimitis, trauma testicular, hidrocele y cualquier otro padecimiento de los testículos.',
    },
  ],
  otherTitle: '¿Tienes algún otro padecimiento urológico?',
  otherCta: 'Solicita más información aquí',
} as const

export const ABOUT = {
  title: 'Clínica de Urología integral en Mérida',
  credentials: [
    'Postgraduado en urología en Centro Médico Nacional «Ignacio García Téllez», del Instituto Mexicano del Seguro Social en la ciudad de Mérida.',
    'Certificado por el Consejo Nacional de Urología A. C. No. 2971-R',
  ],
  quote:
    'Mi objetivo es brindarle a mis pacientes una atención urológica integral y humana, que realmente los ayude a recuperar su salud en su totalidad.',
}

export const TESTIMONIALS = {
  eyebrow: 'Testimonios de nuestros pacientes',
  title: 'Uno de los urólogos más recomendados en Mérida',
  lead: 'Como urólogos en Mérida, es un orgullo saber que nuestros pacientes reciben la mejor atención médica y las últimas alternativas de tratamiento.',
  items: [
    {
      quote:
        'Gran urólogo y ser humano. El Dr. Vicente fue muy amable desde la primera consulta. Sin duda uno de los urólogos en Mérida mejor preparados.',
      who: 'Paciente operado de «próstata»',
    },
    {
      quote:
        'La cirugía percutánea Mini Perc fue la mejor alternativa de tratamiento, no la conocía y la recuperación fue rapidísima y no tuve nada de dolor después de la cirugía.',
      who: 'Paciente operado de «mini perc»',
    },
    {
      quote:
        'El Doctor Vicente Cano siempre fue muy claro y me explicó cada detalle de mi enfermedad y el procedimiento, así decidimos juntos optar por una nefrectomía parcial y los resultados fueron excelentes.',
      who: 'Paciente operado de nefrectomía parcial',
    },
  ],
}

export const URGENT = {
  title: '¿Buscas un urólogo en Mérida?',
  text: 'Somos un equipo de urólogos en Mérida con más de 10 años de experiencia en brindarle la mejor atención a nuestros pacientes. **Estamos para servirte, en cualquier momento. Atendemos urgencias 24/7.**',
  cta: 'Agendar una Cita',
}

/** Aseguradoras con las que trabaja el doctor (gastos médicos mayores). */
export const INSURERS = {
  eyebrow: 'Seguros de gastos médicos',
  title: 'Trabajamos con',
  titleAccent: 'tu aseguradora',
  lead: 'Te atendemos con tu póliza de gastos médicos mayores y te ayudamos con los trámites de tu cirugía.',
  perks: [
    { title: 'Consulta y cirugía', text: 'Atención con tu póliza de gastos médicos mayores.' },
    { title: 'Te orientamos', text: 'Te acompañamos con los trámites ante tu aseguradora.' },
    { title: 'Urgencias 24/7', text: 'Estamos para servirte, en cualquier momento.' },
  ],
  /** Logo en public/images/insurers y colores de marca [principal, acento]. */
  items: [
    { name: 'GNP Seguros', logo: '/images/insurers/gnp.svg', colors: ['#FC6C25', '#002E71'] },
    { name: 'AXA Seguros', logo: '/images/insurers/axa.svg', colors: ['#00008F', '#FF1721'] },
    { name: 'MetLife', logo: '/images/insurers/metlife.svg', colors: ['#1563A9', '#99D538'] },
    { name: 'Seguros Monterrey New York Life', short: 'Seguros Monterrey', logo: '/images/insurers/seguros-monterrey.png', colors: ['#00447C', '#7FB2DE'] },
    { name: 'Allianz', logo: '/images/insurers/allianz.svg', colors: ['#002F87', '#5AA0DC'] },
    { name: 'Mapfre', logo: '/images/insurers/mapfre.svg', colors: ['#BE002F', '#F0647D'] },
    { name: 'Bx+ Ve por Más', short: 'Bx+', logo: '/images/insurers/bx-mas.svg', colors: ['#949699', '#BFCD26'] },
  ],
  note: '¿Tu aseguradora no aparece? Escríbenos y lo revisamos contigo.',
}

export const LOCATION = {
  title: 'Dónde encontrarnos',
  ratingName: 'Dr. Vicente E. Cano Pérez, Urólogo Certificado',
  rating: '5.0',
  reviews: 21,
  address: 'Centro Médico, Torre Médica, Consultorio 217, Pensiones, 97070 Mérida, Yuc., México',
}

export type FaqBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

export const FAQ = {
  title: 'Preguntas frecuentes',
  lead: 'Esta sección está dedicada a intentar resolver tus dudas principales. En caso de que tengas alguna pregunta en particular no dudes en contactarnos, estamos para servirte.',
  items: [
    {
      q: '¿Qué es un urólogo?',
      a: [
        {
          type: 'p',
          text: 'Un urólogo es el médico especializado en el diagnóstico, tratamiento y seguimiento de cualquier enfermedad del tracto genitourinario.',
        },
      ],
    },
    {
      q: '¿Qué enfermedades puede atender un urólogo?',
      a: [
        {
          type: 'p',
          text: 'Atendemos cualquier tipo de enfermedad relacionada con el sistema genitourinario, las más comunes en nuestro medio son:',
        },
        {
          type: 'ul',
          items: [
            'Urolitiasis (piedras en cualquier parte de la vía urinaria).',
            'Enfermedades de la próstata: cáncer de próstata, crecimiento prostático obstructivo (hiperplasia prostática), prostatitis, entre otras.',
            'Enfermedades de la vejiga: cistitis, cáncer de vejiga, entre otros padecimientos.',
            'Enfermedades de los testículos: epididimitis, torsión testicular, hidroceles, tumores testiculares, etc.',
            'Otros procedimientos: vasectomías, circuncisiones, varicocelectomías, etc.',
            'Infecciones urinarias.',
          ],
        },
      ],
    },
    {
      q: '¿Qué cirugías urológicas realizan en su clínica?',
      a: [
        {
          type: 'p',
          text: 'Nos especializamos en cirugía urológica de mínima invasión, laparoscopía urológica y endourología. Algunos de los procedimientos urológicos que realizamos con más frecuencia son:',
        },
        {
          type: 'ul',
          items: [
            'Cirugía láser para cálculos renales y ureterales.',
            'Nefrectomías laparoscópicas.',
            'Nefrolitotomía percutánea en su modalidad **«Mini Perc»**.',
            'Prostatectomías radicales.',
            'Resección transuretral de próstata.',
            'Vasectomías.',
            'Circuncisiones.',
            'Varicocelectomías.',
          ],
        },
      ],
    },
    {
      q: '¿Qué esperar de una valoración urológica de primera vez?',
      a: [
        {
          type: 'p',
          text: 'Durante la valoración inicial nos encargaremos de escucharte, conocer tus antecedentes médicos en general y el motivo de tu consulta.',
        },
        {
          type: 'p',
          text: 'Posteriormente, realizaremos un interrogatorio urológico dirigido y una exploración física que nos permite integrar un diagnóstico y brindarte el tratamiento más adecuado para ti.',
        },
      ],
    },
    {
      q: '¿Cómo debo prepararme para mi primera valoración por un urólogo?',
      a: [
        {
          type: 'p',
          text: 'La consulta de urología es muy similar a cualquier otra consulta médica, no necesitas tener una preparación previa.',
        },
        {
          type: 'p',
          text: 'Si esta es tu primera valoración por un urólogo, no te preocupes, no es necesario que brindes ningún estudio previo, a menos que ya cuentes con uno; en ese caso podrías traerlo para evaluarlo.',
        },
      ],
    },
    {
      q: '¿A qué edad debo acudir con el urólogo por primera vez?',
      a: [
        {
          type: 'p',
          text: 'No hay una edad específica, todo depende de si tienes síntomas de alguna enfermedad urológica. En caso de que no tengas ninguna molestia, es recomendable acudir con un urólogo **una vez iniciada la vida sexual.**',
        },
        {
          type: 'p',
          text: '**Todos los hombres deben contar con una valoración urológica a partir de los 45 años de edad.**',
        },
      ],
    },
    {
      q: '¿Cuándo debo considerar acudir con un urólogo?',
      a: [
        {
          type: 'p',
          text: 'Ante cualquier síntoma, signo o molestia relacionada con el sistema genitourinario. Algunos de los más frecuentes son:',
        },
        {
          type: 'ul',
          items: [
            'Dolor o ardor al orinar.',
            'Sangrado en la orina.',
            'Aparición de lesiones en los genitales.',
            'Dolor por piedras urinarias.',
            'Incapacidad para orinar o sensación de no poder orinar por completo.',
          ],
        },
      ],
    },
    {
      q: '¿Tengo que llevar algún estudio antes de visitar a un urólogo?',
      a: [
        {
          type: 'p',
          text: 'No es necesario, en la valoración inicial nos encargaremos de solicitarte los estudios pertinentes.',
        },
        {
          type: 'p',
          text: 'Sin embargo, si ya cuentas con algún estudio o análisis de sangre puedes traerlo a tu consulta para que los evaluemos ese mismo día.',
        },
      ],
    },
  ] satisfies { q: string; a: FaqBlock[] }[],
}

export const FOOTER = {
  copyright: `Copyright © 2021 ${DOCTOR.name}`,
  fab: 'Si necesitas algo, aquí estaré...',
}
