/**
 * Blog — contenido extraído de https://urologodrcano.com.mx/category/blog/
 *
 * El sitio original solo publica de cada entrada: título, imagen y extracto
 * (los enlaces "Leer más" apuntan a la portada y las URLs de cada artículo
 * devuelven 404). Aquí está TODO lo que existe públicamente, tal cual.
 *
 * Para agregar el texto completo de un artículo, rellena el campo `body`
 * de la entrada (ver tipo `Block`). Si `body` existe, la página del artículo
 * muestra el texto completo, índice lateral y tiempo de lectura.
 */

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }

export type TopicId = 'prostata' | 'rinon' | 'procedimientos' | 'andrologia' | 'consulta'

export const TOPICS: Record<TopicId, { label: string }> = {
  prostata: { label: 'Próstata' },
  rinon: { label: 'Riñón y vías urinarias' },
  procedimientos: { label: 'Procedimientos' },
  andrologia: { label: 'Salud masculina' },
  consulta: { label: 'Tu primera consulta' },
}

export type Post = {
  slug: string
  title: string
  /** Extracto tal como aparece en el blog original (termina cortado en el original). */
  excerpt: string
  topic: TopicId
  /** Nombre del archivo dentro de wp-content/uploads (si la entrada tiene imagen). */
  image?: { file: string; path: string; alt: string }
  /** Texto completo del artículo (opcional). */
  body?: Block[]
}

const UPLOADS = 'https://urologodrcano.com.mx/wp-content/uploads'

export function postImage(post: Post) {
  if (!post.image) return null
  return {
    src: `/images/blog/${post.image.file}`,
    fallback: `${UPLOADS}/${post.image.path}/${post.image.file}`,
    alt: post.image.alt,
  }
}

/** Orden idéntico al del blog original (más reciente primero). */
export const POSTS: Post[] = [
  {
    slug: 'hiperplasia-prostatica-estos-son-los-signos-y-sintomas-mas-frecuentes',
    title: 'Hiperplasia Prostática: Estos son los Signos y Síntomas Más Frecuentes',
    excerpt:
      'El Crecimiento Prostático Obstructivo (CPO), también conocido hiperplasia prostática benigna, consiste en un agrandamiento de la glándula prostática hasta que se produce una obstrucción de la salida normal de la orina a través de la uretra. Aunque sabemos que la incidencia y prevalencia de la hiperplasia prostática en México es muy alta e incrementa con',
    topic: 'prostata',
    image: {
      file: 'Fulgora-Fotos-destacadas-4.jpg',
      path: '2023/02',
      alt: 'Síntomas de hiperplasia prostática',
    },
  },
  {
    slug: 'a-que-edad-debo-acudir-con-el-urologo',
    title: '¿A qué edad debo acudir con el Urólogo?',
    excerpt:
      'El momento adecuado para acudir con un urólogo por primera vez no debe ser determinado por la edad, si no por la presencia de algún padecimiento, síntomas o signos cuyo origen puede encontrarse en la vía genitourinaria. Muchas personas creen que la primera vez que deben acudir con un urólogo es para un tamizaje de',
    topic: 'consulta',
  },
  {
    slug: 'laser-en-urologia-cuales-existen-y-para-que-se-utilizan',
    title: 'Láser en Urología: ¿Cuáles existen y para qué se utilizan?',
    excerpt:
      'En urología, existen varios tipos de láser que se utilizan para distintos padecimientos médicos. Aquí hay una lista de los más utilizados y sus usos principales: Láser Holmio: Este es uno de los láseres más utilizados en urología y se utiliza para el tratamiento de las piedras en los riñones, vejiga y uréteres, hiperplasia prostática',
    topic: 'procedimientos',
    image: { file: 'laser-en-urologia.jpg', path: '2023/02', alt: 'Láser en urología' },
  },
  {
    slug: 'cancer-renal-lo-que-debes-saber-como-paciente',
    title: 'Cáncer Renal: Lo que Todo Paciente Debe Saber',
    excerpt:
      'El cáncer renal es un tipo de cáncer que se origina en los riñones o en los tejidos circundantes. Es importante mencionar que, los tumores renales pueden ser benignos o malignos, sin embargo, cuando hablamos de cáncer hacemos referencia a un tumor maligno. Síntomas de un cáncer renal El cáncer renal se puede presentar con',
    topic: 'rinon',
    image: { file: 'cancer-renal.jpg', path: '2023/02', alt: 'Cáncer renal' },
  },
  {
    slug: 'antigeno-prostatico',
    title: 'Prueba Antígeno Prostático para el Cáncer de Próstata ¿Qué es? ¿Cuándo es anormal y qué hacer?',
    excerpt:
      'Muchos de nuestros pacientes acuden con un resultado de antígeno prostático, pero no saben por qué se realiza el estudio y cuál es su significado. En este artículo, nos enfocaremos en resolver las dudas más frecuentes en relación con el antígeno prostático. ¿Qué es antígeno prostático específico o APE? El APE (antígeno prostático específico), es',
    topic: 'prostata',
  },
  {
    slug: 'ureteroscopia',
    title: 'Ureteroscopia: ¿Qué es y por qué se realiza?',
    excerpt:
      '¿Qué es la ureteroscopia? La ureteroscopia es un procedimiento endourológico de mínima invasión que se utiliza para visualizar el interior de la vía urinaria. No obstante, se puede observar toda la vía urinaria desde la uretra hasta la pelvis renal. El instrumento utilizado para realizar este procedimiento se denomina ureteroscopio. ¿Por qué se realiza una',
    topic: 'procedimientos',
    image: { file: 'ureteroscopia.jpeg', path: '2022/11', alt: 'Ureteroscopia' },
  },
  {
    slug: 'fimosis',
    title: 'Fimosis ¿Qué es y cómo se puede tratar?',
    excerpt:
      'La fimosis es un padecimiento que cada vez es más frecuente. A pesar de que en la mayoría de los casos, no afecta la salud de los hombres, es importante realizar un diagnóstico y tratamiento definitivo, ya que muchas veces afecta la calidad de vida y sexual de la persona que la padece. ¿Qué es',
    topic: 'andrologia',
    image: { file: 'fimosis.png', path: '2022/09', alt: 'Fimosis' },
  },
  {
    slug: 'hematuria-que-es-causas-y-tratamiento',
    title: 'Hematuria ¿Qué es, causas y tratamiento?',
    excerpt:
      '¿Qué es la hematuria? Cuando hablamos de hematuria, nos referimos a la presencia de sangre en la orina. Por lo general, la hematuria es un signo que nos habla sobre una enfermedad urológica subyacente, la cual, en la mayoría de los casos, suele ser tratable. No obstante, en algunos casos puede ser el primer dato',
    topic: 'rinon',
    image: { file: 'hematuria-que-es.jpeg', path: '2022/09', alt: 'Hematuria: qué es' },
  },
  {
    slug: 'cistoscopia-que-es-cuando-se-realiza',
    title: 'Cistoscopia ¿Qué es y cuándo se realiza?',
    excerpt:
      '¿Qué es la cistoscopia? La cistoscopia es un procedimiento endourológico que le permite al especialista examinar todo el interior de la vejiga y la uretra. ¿Cómo se realiza una cistoscopia? La cistoscopia consiste en la introducción de un cistoscopio (endoscopio) a través de la uretra (el conducto por donde sale la orina). Se trata de',
    topic: 'procedimientos',
    image: { file: 'cistoscopia.jpg', path: '2022/08', alt: 'Cistoscopia' },
  },
  {
    slug: 'cirugia-endourologica',
    title: 'Cirugía endourológica ¿Qué es y cuándo se utiliza?',
    excerpt:
      'La cirugía endourológica son todos aquellos procedimientos urológicos que se realizan de forma mínimamente invasiva, a través de un endoscopio especialmente fabricado para vías urinarias. ¿En qué consiste la cirugía endourológica? La cirugía endourológica consiste en introducir un endoscopio a través de la uretra, con el objetivo de poder visualizar el interior de las vía',
    topic: 'procedimientos',
  },
]

export const BLOG_PAGE = {
  eyebrow: 'Blog',
  title: 'Información urológica clara, de la mano de tu especialista',
  lead: 'Artículos para entender tus síntomas, los estudios y los procedimientos más comunes en urología.',
  sidebarCta: 'Información para pacientes:',
  patientLinks: [
    { label: 'Nefrolitotomía percutánea en Mérida' },
    { label: 'Cirugía Láser para Cálculos Renales En Mérida' },
    { label: 'Vasectomía en Mérida' },
    { label: 'Contacto' },
  ],
  facebook: 'https://www.facebook.com/urologovicente/',
  tagline: 'Urólogo Certificado, especialista en cirugía urólogica de mínima invasión y endourología.',
}

export function getPost(slug: string | undefined) {
  return POSTS.find((p) => p.slug === slug)
}

/** Texto sin acentos y en minúsculas, para búsquedas tolerantes. */
export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

/** Tiempo de lectura (200 palabras/min) calculado solo si existe `body`. */
export function readingMinutes(post: Post) {
  if (!post.body) return null
  const words = post.body
    .map((b) => (b.type === 'ul' ? b.items.join(' ') : b.text))
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}
