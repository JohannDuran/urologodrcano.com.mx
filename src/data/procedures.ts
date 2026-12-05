/**
 * Páginas informativas de cada procedimiento del menú «Procedimientos» y «Otras cirugías».
 *
 * Los textos son información general para pacientes, adaptada de MedlinePlus (Biblioteca
 * Nacional de Medicina de EE. UU.) y redactada de forma conservadora: sin cifras de éxito ni
 * promesas. El Dr. Cano debe revisarlos y ajustarlos a su práctica antes de publicar.
 */
import { IMAGES } from '@/data/site'

export type PlateId =
  | 'litotricia'
  | 'percutanea'
  | 'prostatectomia'
  | 'rtup'
  | 'nefrectomia'
  | 'rtuv'
  | 'vasectomia'
  | 'orquiectomia'
  | 'varicocele'
  | 'hidrocele'
  | 'circuncision'

type ImageAsset = { src: string; fallback: string }

export type Procedure = {
  slug: string
  /** Texto del menú (igual que en el sitio original). */
  menuLabel: string
  /** Título de la página. */
  name: string
  groupId: GroupId
  tagline: string
  metaDescription: string
  plate: PlateId
  /** Leyenda de la ilustración: un texto por cada número marcado en la lámina. */
  key: [string, string, string]
  photo?: { image: ImageAsset; alt: string; caption: string }
  facts: { label: string; value: string }[]
  what: string[]
  when: string[]
  steps: { title: string; text: string }[]
  recovery: string[]
  alert: string[]
  risks: string[]
  faq: { q: string; a: string }[]
  sources: { label: string; url: string }[]
  related: string[]
}

export type GroupId = 'litiasis' | 'prostata' | 'renal' | 'vejiga' | 'testicular' | 'otras'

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

const MEDLINE = 'https://medlineplus.gov/spanish/ency/article'

export const PROCEDURES: Procedure[] = [
  /* ------------------------------ LITIASIS ------------------------------ */
  {
    slug: 'litotricia-laser',
    menuLabel: 'Litotricia láser',
    name: 'Litotricia láser',
    groupId: 'litiasis',
    tagline: 'Rompe los cálculos del uréter o del riñón con láser, sin cortes en la piel.',
    metaDescription:
      'Litotricia láser en Mérida: cómo se realiza, cuándo se recomienda, recuperación y riesgos. Información del Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'litotricia',
    key: ['Cálculo en el uréter', 'Fibra láser en la punta', 'Ureteroscopio (por la uretra)'],
    photo: {
      image: IMAGES.laser,
      alt: 'Cirugía láser urológica en Mérida, Yucatán',
      caption: 'Cirugía láser urológica en Mérida, Yucatán.',
    },
    facts: [
      { label: 'Cómo se entra', value: 'Por las vías urinarias, sin cortes' },
      { label: 'Anestesia', value: 'General o regional, según tu caso' },
      { label: 'Hospital', value: 'Con frecuencia, el mismo día' },
    ],
    what: [
      'La litotricia láser es un procedimiento endoscópico. El urólogo introduce por la uretra un endoscopio muy delgado que sube por la vejiga y el uréter hasta llegar al cálculo.',
      'Con una fibra láser, la piedra se rompe en fragmentos pequeños que se retiran o que salen solos con la orina. Como no hay incisiones en la piel, el dolor y la recuperación suelen ser menores que con una cirugía abierta.',
      'Qué tan conveniente es esta técnica depende del tamaño, la ubicación y la dureza del cálculo. Lo definimos después de estudiarlo con imagen (ultrasonido o tomografía).',
    ],
    when: [
      'Cálculos en el uréter o en el riñón que no logran salir solos.',
      'Dolor tipo cólico que se repite o no se controla con medicamentos.',
      'Piedras que bloquean el paso de la orina o se acompañan de infección.',
      'Cálculos que causan sangrado frecuente en la orina.',
      'Casos en los que otros tratamientos no funcionaron.',
    ],
    steps: [
      {
        title: 'Valoración y estudios',
        text: 'Revisamos tus estudios de imagen y un análisis de orina para confirmar que no haya infección antes de operar.',
      },
      {
        title: 'Anestesia',
        text: 'Estarás dormido o con anestesia regional, sin dolor durante todo el procedimiento.',
      },
      {
        title: 'Camino hasta el cálculo',
        text: 'El endoscopio avanza por la uretra y la vejiga hasta el uréter, guiado por una cámara.',
      },
      {
        title: 'Fragmentación con láser',
        text: 'La fibra láser rompe el cálculo en trozos pequeños. Los fragmentos que se puedan se extraen en ese momento.',
      },
      {
        title: 'Catéter temporal si hace falta',
        text: 'Algunas veces se deja un catéter delgado (doble J) para que el uréter drene bien mientras se desinflama. Se retira en una consulta posterior.',
      },
    ],
    recovery: [
      'Es normal tener un poco de sangre en la orina y ardor leve durante los primeros días.',
      'Si te dejamos un catéter, puedes sentir urgencia o molestias al orinar hasta que se retire.',
      'Toma suficiente agua y los medicamentos que te indiquemos.',
      'Después revisamos el tipo de cálculo para orientarte sobre cómo prevenir que se formen otros.',
    ],
    alert: [
      'Fiebre o escalofríos.',
      'Dolor intenso que no cede con el medicamento indicado.',
      'No poder orinar.',
      'Sangrado abundante o con coágulos.',
    ],
    risks: [
      'Infección urinaria.',
      'Sangrado.',
      'Molestias por el catéter temporal.',
      'Lesión del uréter (poco frecuente).',
      'Que queden fragmentos y se necesite otro procedimiento.',
    ],
    faq: [
      {
        q: '¿Duele la litotricia láser?',
        a: 'Durante el procedimiento no sentirás dolor porque se hace con anestesia. Después puede haber ardor y molestias leves, que se controlan con medicamentos.',
      },
      {
        q: '¿Todos los cálculos se pueden tratar con láser?',
        a: 'No siempre. Los cálculos pequeños o medianos del uréter suelen ser candidatos. Los renales muy grandes pueden requerir otra técnica, como la nefrolitotomía percutánea. Lo decidimos al estudiar tu caso.',
      },
      {
        q: '¿Pueden volver a formarse cálculos?',
        a: 'Sí, es posible. Por eso, además de tratar la piedra, te orientamos sobre hidratación y alimentación según el tipo de cálculo.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Ureteroscopia', url: `${MEDLINE}/007593.htm` }],
    related: ['nefrolitotomia-percutanea-laser', 'nefrectomia-laparoscopica'],
  },
  {
    slug: 'nefrolitotomia-percutanea-laser',
    menuLabel: 'Nefrolitotomía Percutánea Láser',
    name: 'Nefrolitotomía percutánea con láser (MiniPERC)',
    groupId: 'litiasis',
    tagline: 'Resuelve cálculos renales grandes a través de una incisión pequeña en la espalda.',
    metaDescription:
      'Nefrolitotomía percutánea láser y MiniPERC en Mérida para cálculos renales grandes. Cómo se realiza, recuperación y riesgos, con el Dr. Vicente E. Cano Pérez.',
    plate: 'percutanea',
    key: ['Cálculo dentro del riñón', 'Túnel de acceso desde la espalda', 'Endoscopio y fibra láser'],
    photo: {
      image: IMAGES.percutanea,
      alt: 'Clínica de urología en Mérida: cirugía percutánea MiniPERC',
      caption: 'Cirugía percutánea MiniPERC en nuestra clínica de urología en Mérida.',
    },
    facts: [
      { label: 'Cómo se entra', value: 'Una incisión pequeña en la espalda' },
      { label: 'Anestesia', value: 'General' },
      { label: 'Hospital', value: 'Estancia corta' },
    ],
    what: [
      'Es una cirugía de mínima invasión para cálculos grandes o complejos del riñón. En lugar de abrir, se hace una incisión pequeña en la espalda y se crea un túnel hasta el riñón, guiado por rayos X.',
      'Por ese túnel se pasa un endoscopio con una fibra láser que rompe el cálculo. Los fragmentos se extraen directamente, por lo que no dependes de que salgan solos.',
      'La MiniPERC usa instrumentos de menor calibre para reducir el trauma sobre el riñón. Es una de las técnicas en las que el Dr. Cano tiene amplia experiencia.',
    ],
    when: [
      'Cálculos renales de gran tamaño.',
      'Piedras que ocupan buena parte del riñón.',
      'Cálculos que no se resolvieron con litotricia por vía natural.',
      'Piedras que causan infecciones repetidas o dañan la función del riñón.',
    ],
    steps: [
      {
        title: 'Estudios y plan',
        text: 'Con una tomografía vemos el tamaño y la posición exacta del cálculo y planeamos por dónde entrar al riñón.',
      },
      {
        title: 'Anestesia general',
        text: 'Duermes durante todo el procedimiento. El equipo te coloca en la posición que mejor permite el acceso.',
      },
      {
        title: 'Acceso al riñón',
        text: 'Se crea un túnel pequeño desde la espalda hasta el riñón, guiado por rayos X.',
      },
      {
        title: 'Láser y extracción',
        text: 'El láser fragmenta el cálculo y los pedazos se retiran por el mismo túnel.',
      },
      {
        title: 'Cierre y drenaje',
        text: 'Al terminar se revisa que el riñón quede limpio. Según el caso, se deja un tubo o un catéter temporal para drenar la orina.',
      },
    ],
    recovery: [
      'Puede haber dolor leve en la zona de la incisión y sangre en la orina los primeros días.',
      'Si se dejó un tubo o catéter, te explicamos cómo cuidarlo y cuándo se retira.',
      'Evita los esfuerzos físicos intensos hasta que te lo autoricemos.',
      'Nuestros pacientes suelen comentar que se recuperan rápido, pero cada caso es distinto.',
    ],
    alert: [
      'Fiebre o escalofríos.',
      'Sangrado en la orina que aumenta o forma coágulos.',
      'Dolor intenso o que va en aumento.',
      'Secreción, enrojecimiento o hinchazón en la herida.',
    ],
    risks: [
      'Sangrado, que en pocos casos puede ser importante.',
      'Infección.',
      'Fragmentos que quedan y requieren otro procedimiento.',
      'Lesión de estructuras cercanas al riñón (poco frecuente).',
    ],
    faq: [
      {
        q: '¿Qué diferencia hay con la litotricia láser?',
        a: 'La litotricia láser llega al cálculo por las vías urinarias sin cortes. La percutánea se reserva para cálculos grandes, y entra al riñón por una incisión pequeña en la espalda.',
      },
      {
        q: '¿Qué es la MiniPERC?',
        a: 'Es la nefrolitotomía percutánea con instrumentos más delgados. Busca menos trauma sobre el riñón sin perder la capacidad de tratar cálculos grandes.',
      },
      {
        q: '¿Cuánto tiempo estaré hospitalizado?',
        a: 'Suele ser una estancia corta. Te daremos una idea más precisa cuando valoremos tu caso.',
      },
    ],
    sources: [
      { label: 'MedlinePlus: Procedimientos percutáneos del riñón', url: `${MEDLINE}/007375.htm` },
    ],
    related: ['litotricia-laser', 'nefrectomia-laparoscopica'],
  },

  /* ------------------------------ PRÓSTATA ------------------------------ */
  {
    slug: 'prostatectomia-radical',
    menuLabel: 'Prostatectomía radical',
    name: 'Prostatectomía radical',
    groupId: 'prostata',
    tagline: 'Extirpa la próstata para tratar el cáncer de próstata localizado.',
    metaDescription:
      'Prostatectomía radical en Mérida para cáncer de próstata: qué es, cómo se realiza, recuperación, control de la orina y riesgos. Dr. Vicente E. Cano Pérez.',
    plate: 'prostatectomia',
    key: ['Próstata (se extirpa)', 'Vesículas seminales', 'Uretra, que se une de nuevo al cuello de la vejiga'],
    facts: [
      { label: 'Duración de la cirugía', value: 'De 2 a 4 horas aproximadamente' },
      { label: 'Hospital', value: 'De 1 a 4 días' },
      { label: 'Sonda urinaria', value: 'De 1 a 3 semanas' },
    ],
    what: [
      'La prostatectomía radical es la cirugía que extirpa toda la glándula prostática y algo del tejido que la rodea, incluidas las vesículas seminales. Se realiza para tratar el cáncer de próstata.',
      'Según el caso, también se pueden retirar ganglios linfáticos de la pelvis para revisar si hay cáncer en ellos. La cirugía puede hacerse abierta o por laparoscopía (con incisiones pequeñas y una cámara). La técnica la definimos contigo según tu situación.',
      'Es una cirugía para el cáncer de próstata, no para el crecimiento benigno de la próstata. Para ese caso existen otras opciones, como la resección transuretral.',
    ],
    when: [
      'Cáncer de próstata que sigue dentro de la glándula (localizado).',
      'Salud general que permita una cirugía mayor y una expectativa de vida de al menos 10 años.',
      'Cuando, tras revisar el tipo de cáncer y tus factores de riesgo, la cirugía es la mejor opción para ti.',
      'La cirugía no es la única alternativa: también hablamos de vigilancia y de radioterapia cuando son opciones válidas.',
    ],
    steps: [
      {
        title: 'Valoración y preparación',
        text: 'Revisamos que enfermedades como diabetes, hipertensión o del corazón estén controladas. Te indicamos qué medicamentos suspender antes de operar.',
      },
      {
        title: 'Anestesia',
        text: 'Puede ser anestesia general, o regional si tu caso lo permite.',
      },
      {
        title: 'Extirpación',
        text: 'Se retira la próstata y las vesículas seminales, cuidando al máximo los nervios y vasos cercanos. Si hace falta, también los ganglios de la pelvis.',
      },
      {
        title: 'Reconstrucción',
        text: 'Se vuelve a unir la uretra con el cuello de la vejiga para que la orina siga su camino normal.',
      },
      {
        title: 'Sonda y drenaje',
        text: 'Se deja una sonda en la vejiga para drenar la orina y, a veces, un drenaje en el abdomen por uno a tres días.',
      },
    ],
    recovery: [
      'Puede haber cansancio durante 3 a 4 semanas y molestias en el abdomen durante 2 a 3 semanas.',
      'Te vas a casa con una sonda urinaria, que se retira después de 1 a 3 semanas.',
      'No conduzcas durante las primeras 3 semanas ni cargues cosas pesadas durante las primeras 6.',
      'Al principio puede haber escapes de orina. Con el tiempo mejora, y el control suele ser casi normal entre los 3 y los 6 meses. Los ejercicios de Kegel ayudan.',
      'La erección y el orgasmo pueden verse afectados, y la cantidad de semen puede disminuir o ya no haber. Hay mejoría posible, pero puede tardar muchos meses o más de un año.',
      'Después de la cirugía te hacemos controles periódicos con análisis de PSA.',
    ],
    alert: [
      'Fiebre mayor de 38 °C.',
      'No poder orinar, o que el chorro sea cada vez más débil.',
      'Sonda bloqueada o que se salió.',
      'Herida roja, caliente o con secreción.',
      'Dolor, enrojecimiento o hinchazón en una pierna.',
    ],
    risks: [
      'Escape de orina (incontinencia).',
      'Problemas de erección.',
      'Lesión del recto (poco frecuente).',
      'Estrechez de la uretra por tejido cicatricial.',
      'Los riesgos propios de cualquier cirugía mayor: sangrado, infección y coágulos.',
    ],
    faq: [
      {
        q: '¿Cuánto tarda en volver el control de la orina?',
        a: 'Es frecuente tener algún escape al principio. Con el tiempo suele mejorar, y el control casi normal se espera entre los 3 y los 6 meses. Hay casos que tardan más.',
      },
      {
        q: '¿La cirugía afecta mi vida sexual?',
        a: 'Puede afectarla. La erección puede ser menos firme y el orgasmo menos intenso, y puede haber poco semen o nada. Es un tema que hablamos con franqueza antes de operar, y existen medicamentos y otras opciones para apoyarte.',
      },
      {
        q: '¿Es la única opción para el cáncer de próstata?',
        a: 'No. Según el tipo de cáncer, su extensión y tu salud general, puede haber otras opciones, como la vigilancia o la radioterapia. Te explicamos los pros y contras de cada una para decidir juntos.',
      },
    ],
    sources: [
      { label: 'MedlinePlus: Prostatectomía radical', url: `${MEDLINE}/007300.htm` },
      {
        label: 'MedlinePlus: Alta tras prostatectomía radical',
        url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000301.htm',
      },
    ],
    related: ['reseccion-transuretral-de-prostata', 'nefrectomia-laparoscopica'],
  },
  {
    slug: 'reseccion-transuretral-de-prostata',
    menuLabel: 'Resección transuretral de próstata',
    name: 'Resección transuretral de próstata (RTUP)',
    groupId: 'prostata',
    tagline: 'Retira el tejido que obstruye el paso de la orina, sin incisiones externas.',
    metaDescription:
      'Resección transuretral de próstata (RTUP) en Mérida para el crecimiento prostático obstructivo: cómo se hace, recuperación y riesgos. Dr. Vicente E. Cano Pérez.',
    plate: 'rtup',
    key: ['Próstata agrandada', 'Resectoscopio (por la uretra)', 'Canal ampliado para orinar'],
    facts: [
      { label: 'Cómo se entra', value: 'Por la uretra, sin cortes' },
      { label: 'Anestesia', value: 'Regional o general' },
      { label: 'Sonda urinaria', value: 'Algunos días' },
    ],
    what: [
      'Con la edad, la próstata puede crecer y apretar la uretra, el conducto por donde sale la orina. Esto dificulta orinar. La resección transuretral de próstata (RTUP) retira el tejido que estorba para que la orina vuelva a pasar con libertad.',
      'No hay incisiones en el abdomen: el urólogo introduce un instrumento delgado con cámara y un asa por la uretra, y va quitando el tejido sobrante en pequeños fragmentos.',
    ],
    when: [
      'Chorro débil, goteo al final o necesidad de esforzarte para orinar.',
      'Despertar varias veces en la noche a orinar o sentir urgencia.',
      'Imposibilidad de orinar (retención) o infecciones urinarias repetidas.',
      'Cálculos en la vejiga o sangrado causados por la próstata.',
      'Síntomas que no mejoran con medicamentos.',
    ],
    steps: [
      {
        title: 'Valoración y estudios',
        text: 'Revisamos tus síntomas, tu próstata y los estudios necesarios para confirmar que el problema es el crecimiento prostático.',
      },
      {
        title: 'Anestesia',
        text: 'Se hace con anestesia regional (te adormece de la cintura hacia abajo) o general.',
      },
      {
        title: 'Entrada por la uretra',
        text: 'El resectoscopio avanza por la uretra hasta la próstata. Se ve todo en una pantalla.',
      },
      {
        title: 'Resección del tejido',
        text: 'Se retira el tejido que obstruye y se controla el sangrado.',
      },
      {
        title: 'Sonda',
        text: 'Se deja una sonda en la vejiga unos días para drenar la orina y los restos de sangre.',
      },
    ],
    recovery: [
      'Es normal que la orina tenga un tono rosado o rojizo durante un tiempo.',
      'Puede haber ardor, urgencia o necesidad de orinar con frecuencia las primeras semanas.',
      'Evita los esfuerzos físicos intensos y el estreñimiento mientras te recuperas.',
      'La mejoría del chorro se nota de forma progresiva.',
    ],
    alert: [
      'Fiebre o escalofríos.',
      'No poder orinar.',
      'Sangrado con coágulos que no cede.',
      'Dolor intenso en la parte baja del abdomen.',
    ],
    risks: [
      'Eyaculación retrógrada: el semen pasa a la vejiga en lugar de salir por el pene. No es dañina, pero puede afectar la fertilidad.',
      'Problemas de erección.',
      'Que los síntomas no mejoren por completo.',
      'Sangrado, infección o estrechez de la uretra.',
    ],
    faq: [
      {
        q: '¿Es lo mismo que la prostatectomía radical?',
        a: 'No. La RTUP trata el crecimiento benigno de la próstata y retira solo el tejido que obstruye. La prostatectomía radical extirpa toda la próstata para tratar un cáncer.',
      },
      {
        q: '¿Cuándo es mejor operar que tomar medicamentos?',
        a: 'Cuando los medicamentos no controlan los síntomas, o cuando hay complicaciones como retención de orina, infecciones, cálculos o sangrado.',
      },
      {
        q: '¿Voy a poder tener relaciones sexuales?',
        a: 'Sí, pero puede haber cambios, sobre todo la eyaculación retrógrada. Lo hablamos antes de operar para que sepas qué esperar.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Resección transuretral de la próstata', url: `${MEDLINE}/002996.htm` }],
    related: ['prostatectomia-radical', 'reseccion-transuretral-de-vejiga'],
  },

  /* ------------------------------- RENAL -------------------------------- */
  {
    slug: 'nefrectomia-laparoscopica',
    menuLabel: 'Nefrectomía Laparoscópica',
    name: 'Nefrectomía laparoscópica',
    groupId: 'renal',
    tagline: 'Retira el tumor o el riñón enfermo con incisiones pequeñas y una cámara.',
    metaDescription:
      'Nefrectomía laparoscópica parcial o total en Mérida para tumores renales: cómo se realiza, recuperación y riesgos. Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'nefrectomia',
    key: ['Tumor renal', 'Instrumentos por incisiones pequeñas', 'Tejido sano que se conserva'],
    photo: {
      image: IMAGES.laparoscopica,
      alt: 'Cirugía urológica laparoscópica en Mérida',
      caption: 'Cirugía urológica laparoscópica en Mérida.',
    },
    facts: [
      { label: 'Cómo se entra', value: 'Varias incisiones pequeñas' },
      { label: 'Anestesia', value: 'General' },
      { label: 'Tipos', value: 'Parcial (solo el tumor) o total' },
    ],
    what: [
      'La nefrectomía es la cirugía para retirar un riñón o una parte de él. Se usa sobre todo para tratar tumores del riñón.',
      'Por laparoscopía, en vez de una incisión grande se hacen varias pequeñas. Por una de ellas entra una cámara y por las demás los instrumentos. Las ventajas habituales son menos dolor y una recuperación más rápida.',
      'Cuando es posible, hacemos nefrectomía parcial: se retira el tumor y se conserva la mayor parte del tejido renal sano y funcional. Si hace falta quitar todo el riñón, el otro puede compensar la función.',
    ],
    when: [
      'Tumores del riñón.',
      'Riñón dañado o sin función que causa dolor, infecciones u otros problemas.',
      'Otras enfermedades del riñón en las que la cirugía es la mejor alternativa.',
      'La elección entre cirugía parcial o total depende del tamaño y la posición del tumor, y de la salud de ambos riñones.',
    ],
    steps: [
      {
        title: 'Estudios de imagen y función renal',
        text: 'Con tomografía o resonancia planeamos la cirugía y revisamos que ambos riñones funcionen bien.',
      },
      {
        title: 'Anestesia general',
        text: 'Duermes durante toda la cirugía.',
      },
      {
        title: 'Pequeñas incisiones',
        text: 'Se infla el abdomen con gas para crear espacio de trabajo y se introducen la cámara y los instrumentos.',
      },
      {
        title: 'Retiro del tumor o del riñón',
        text: 'Se controlan los vasos del riñón y se retira solo el tumor, o el riñón completo cuando es necesario.',
      },
      {
        title: 'Extracción y estudio',
        text: 'La pieza se extrae por una de las incisiones y se envía a patología para confirmar el diagnóstico.',
      },
    ],
    recovery: [
      'La estancia en el hospital suele ser corta, de pocos días.',
      'Puedes tener dolor leve en las incisiones y sensación de hinchazón abdominal por el gas.',
      'Te levantamos a caminar pronto, porque ayuda a la recuperación.',
      'El resultado de patología nos dice si necesitas algún tratamiento adicional y cómo será tu seguimiento.',
    ],
    alert: [
      'Fiebre o escalofríos.',
      'Dolor que aumenta o no cede con el medicamento indicado.',
      'Heridas rojas, calientes o con secreción.',
      'Disminución importante de la orina.',
    ],
    risks: [
      'Sangrado.',
      'Infección.',
      'Lesión de órganos o vasos cercanos (poco frecuente).',
      'Pérdida de parte de la función renal.',
      'En algunos casos, pasar a una cirugía abierta por seguridad.',
    ],
    faq: [
      {
        q: '¿Puedo vivir con un solo riñón?',
        a: 'Sí. Un riñón sano suele compensar la función. Por eso, antes de operar revisamos que el otro riñón funcione bien.',
      },
      {
        q: '¿Qué ventaja tiene la nefrectomía parcial?',
        a: 'Conserva la mayor parte del tejido renal sano, lo que protege la función del riñón a largo plazo. No siempre es posible: depende del tumor.',
      },
      {
        q: '¿Qué diferencia hay con la cirugía abierta?',
        a: 'La laparoscopía usa incisiones pequeñas, por lo que normalmente hay menos dolor y la recuperación es más rápida. En algunos casos, la cirugía abierta sigue siendo la mejor opción.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Nefrectomía', url: `${MEDLINE}/003001.htm` }],
    related: ['nefrolitotomia-percutanea-laser', 'prostatectomia-radical'],
  },

  /* ------------------------------- VEJIGA ------------------------------- */
  {
    slug: 'reseccion-transuretral-de-vejiga',
    menuLabel: 'Especialista en RTUV en Mérida',
    name: 'Resección transuretral de vejiga (RTUV)',
    groupId: 'vejiga',
    tagline: 'Retira tumores de la vejiga y los envía a estudio, entrando por la uretra.',
    metaDescription:
      'RTUV en Mérida: resección transuretral de tumores de vejiga. Qué es, cómo se hace, recuperación y seguimiento con el Dr. Vicente E. Cano Pérez.',
    plate: 'rtuv',
    key: ['Tumor en la pared de la vejiga', 'Resectoscopio (por la uretra)', 'Muestra para patología'],
    facts: [
      { label: 'Cómo se entra', value: 'Por la uretra, sin cortes' },
      { label: 'Anestesia', value: 'General o regional' },
      { label: 'Seguimiento', value: 'Revisiones periódicas de la vejiga' },
    ],
    what: [
      'La resección transuretral de vejiga (RTUV) retira el tejido canceroso de la vejiga a través de la uretra, sin hacer cortes en la piel. Es una de las cirugías de primera línea para los tumores de vejiga que no han invadido el músculo.',
      'Además de tratar, ayuda a diagnosticar: el tejido que se retira se estudia en el laboratorio para saber qué tipo de tumor es y qué tan profundo llegó. Con ese resultado se decide el siguiente paso.',
    ],
    when: [
      'Sangre en la orina y una lesión en la vejiga detectada por cistoscopia o por imagen.',
      'Sospecha de tumor de vejiga.',
      'Tumores en etapas tempranas, para retirarlos sin quitar la vejiga.',
    ],
    steps: [
      {
        title: 'Diagnóstico',
        text: 'Se revisa el interior de la vejiga con una cámara (cistoscopia) y con estudios de imagen para ubicar el tumor.',
      },
      {
        title: 'Anestesia',
        text: 'Estarás dormido o con anestesia regional.',
      },
      {
        title: 'Entrada por la uretra',
        text: 'El resectoscopio se introduce por la uretra hasta la vejiga y se identifica el tumor en pantalla.',
      },
      {
        title: 'Resección',
        text: 'Se retira el tumor y se controla el sangrado de la zona.',
      },
      {
        title: 'Estudio y sonda',
        text: 'El tejido se envía a patología. Se coloca una sonda para drenar la orina mientras se calma la vejiga.',
      },
    ],
    recovery: [
      'Es normal tener orina con tono rosado y ardor leve al orinar los primeros días.',
      'La sonda se retira cuando la orina está clara; el equipo te dirá cuándo.',
      'El resultado de patología define si necesitas tratamiento adicional, como medicamentos que se aplican dentro de la vejiga.',
      'Después hay revisiones periódicas de la vejiga, porque este tipo de tumores puede reaparecer. Cuando regresa, muchas veces se puede volver a retirar.',
    ],
    alert: [
      'Fiebre o escalofríos.',
      'Sangrado con coágulos o que aumenta.',
      'No poder orinar.',
      'Dolor intenso en el abdomen bajo.',
    ],
    risks: [
      'Sangrado.',
      'Infección urinaria.',
      'Perforación de la pared de la vejiga (poco frecuente).',
      'Estrechez de la uretra.',
      'Reaparición del tumor, por lo que el seguimiento es importante.',
    ],
    faq: [
      {
        q: '¿Tener sangre en la orina significa que tengo cáncer?',
        a: 'No necesariamente. Puede deberse a infecciones, cálculos u otras causas. Pero siempre debe estudiarse, porque es la señal más frecuente del cáncer de vejiga.',
      },
      {
        q: '¿Es lo mismo la RTUV que la RTUP?',
        a: 'No. La RTUV se hace en la vejiga, por un tumor. La RTUP se hace en la próstata, por un crecimiento que obstruye la orina.',
      },
      {
        q: '¿Por qué necesito revisiones después?',
        a: 'Porque los tumores de vejiga pueden reaparecer. Con revisiones periódicas los detectamos a tiempo, cuando suelen poder retirarse de nuevo.',
      },
      {
        q: '¿Puedo hacer algo para disminuir el riesgo?',
        a: 'Sí. Dejar de fumar es lo más importante, porque el tabaquismo aumenta mucho el riesgo de cáncer de vejiga. También conviene evitar la exposición a químicos relacionados.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Cáncer vesical', url: `${MEDLINE}/000486.htm` }],
    related: ['reseccion-transuretral-de-prostata', 'nefrectomia-laparoscopica'],
  },

  /* ------------------------------ TESTICULAR ---------------------------- */
  {
    slug: 'vasectomia',
    menuLabel: 'Vasectomía',
    name: 'Vasectomía',
    groupId: 'testicular',
    tagline: 'Método anticonceptivo masculino permanente: breve y con anestesia local.',
    metaDescription:
      'Vasectomía en Mérida: cómo se realiza, recuperación, cuándo es efectiva y preguntas frecuentes. Atención del Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'vasectomia',
    key: ['Conducto deferente', 'Sección y sellado del conducto', 'Testículo'],
    facts: [
      { label: 'Anestesia', value: 'Local' },
      { label: 'Tipo de cirugía', value: 'Ambulatoria: te vas a casa el mismo día' },
      { label: 'Efecto', value: 'Permanente' },
    ],
    what: [
      'La vasectomía es una cirugía breve que corta y sella los conductos deferentes, los tubos por los que viajan los espermatozoides desde los testículos. Después, el semen ya no los lleva y no puede haber embarazo.',
      'No cambia la erección, el deseo ni el orgasmo, y sigues eyaculando. Tampoco protege contra infecciones de transmisión sexual.',
      'Está pensada como un método definitivo. Aunque en algunos casos se puede intentar revertir, no hay garantía de que se recupere la fertilidad.',
    ],
    when: [
      'Cuando tú y, si la tienes, tu pareja tienen la decisión firme de no tener más hijos.',
      'Cuando buscas un método anticonceptivo definitivo y sin cirugía mayor.',
      'Antes del procedimiento conversamos para asegurarnos de que la decisión es informada y está bien pensada.',
    ],
    steps: [
      {
        title: 'Consulta previa',
        text: 'Resolvemos tus dudas y confirmamos que es el método adecuado para ti.',
      },
      {
        title: 'Anestesia local',
        text: 'Se adormece la piel del escroto. Estás despierto, sin dolor.',
      },
      {
        title: 'Acceso a los conductos',
        text: 'Por una o dos aperturas pequeñas se llega a cada conducto deferente.',
      },
      {
        title: 'Sección y sellado',
        text: 'Cada conducto se corta y se sella para que los espermatozoides ya no pasen.',
      },
      {
        title: 'Cierre e indicaciones',
        text: 'Se cierran las aperturas y te explicamos los cuidados. Te vas a casa el mismo día.',
      },
    ],
    recovery: [
      'Descansa uno o dos días y aplica hielo en la zona envuelto en una tela, para bajar la inflamación.',
      'Usa ropa interior ajustada o suspensorio que dé soporte al escroto.',
      'Evita los esfuerzos físicos intensos y las relaciones sexuales hasta que te indiquemos.',
      'Es normal tener algo de molestia, inflamación o un moretón leve.',
      'Importante: la vasectomía no funciona de inmediato. Debes seguir usando otro método anticonceptivo hasta que un análisis de semen confirme que ya no hay espermatozoides.',
    ],
    alert: [
      'Fiebre.',
      'Inflamación o dolor que aumentan en lugar de disminuir.',
      'Sangrado o secreción por la herida.',
      'Un bulto que crece rápido en el escroto.',
    ],
    risks: [
      'Hematoma (moretón) o sangrado.',
      'Infección.',
      'Dolor persistente (poco frecuente).',
      'Pequeños bultos por acumulación de espermatozoides (granuloma).',
      'Que el conducto se vuelva a abrir (poco frecuente).',
      'Arrepentimiento: por eso la decisión debe ser firme.',
    ],
    faq: [
      {
        q: '¿Afecta mi desempeño sexual o mis hormonas?',
        a: 'No. La erección, el deseo y el orgasmo siguen igual. El semen se produce casi en la misma cantidad; solo ya no contiene espermatozoides.',
      },
      {
        q: '¿Cuándo empieza a funcionar?',
        a: 'No de inmediato. Tardan en limpiarse los espermatozoides que ya estaban en los conductos. Un análisis de semen nos dice cuándo ya puedes dejar de usar otro método.',
      },
      {
        q: '¿Se puede revertir?',
        a: 'En algunos casos existe una cirugía para intentarlo, pero no está garantizado. Por eso conviene verla como un método permanente.',
      },
      {
        q: '¿Aumenta el riesgo de cáncer de testículo?',
        a: 'No. No hay relación entre la vasectomía y el cáncer testicular.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Vasectomía', url: `${MEDLINE}/002995.htm` }],
    related: ['cirugia-de-varicocele', 'circuncision'],
  },
  {
    slug: 'orquiectomia',
    menuLabel: 'Orquiectomía',
    name: 'Orquiectomía',
    groupId: 'testicular',
    tagline: 'Extirpa uno o ambos testículos, con mayor frecuencia por sospecha de cáncer.',
    metaDescription:
      'Orquiectomía en Mérida: cuándo se indica, cómo se realiza, cáncer testicular, fertilidad y recuperación. Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'orquiectomia',
    key: ['Testículo que se extirpa', 'Cordón espermático', 'Incisión en la ingle'],
    facts: [
      { label: 'Anestesia', value: 'General o regional' },
      { label: 'Motivo más común', value: 'Tumor testicular' },
      { label: 'Pronóstico', value: 'Uno de los cánceres más tratables' },
    ],
    what: [
      'La orquiectomía es la cirugía para extirpar un testículo, o los dos. Cuando hay un tumor testicular es el primer paso del tratamiento, porque permite retirar la masa y estudiarla.',
      'El cáncer testicular es el más frecuente en hombres jóvenes y de mediana edad, y es uno de los cánceres más tratables y curables. Con la pieza que se retira se confirma el tipo de tumor y se define si se necesita algún tratamiento más.',
      'También puede indicarse en otras situaciones: una torsión testicular en la que el testículo ya no se recupera, una infección grave, o como parte del tratamiento hormonal de algunos casos de cáncer de próstata.',
    ],
    when: [
      'Un bulto firme en el testículo con estudios sospechosos de cáncer.',
      'Un testículo dañado de forma irreversible por torsión, trauma o infección.',
      'Tratamiento hormonal de algunos casos de cáncer de próstata.',
      'Siempre conviene revisarte ante cualquier bulto, aumento de tamaño, dolor o pesadez en el testículo.',
    ],
    steps: [
      {
        title: 'Valoración con estudios',
        text: 'Exploración física, ultrasonido del escroto y análisis de sangre para marcadores de tumor.',
      },
      {
        title: 'Hablar de fertilidad y prótesis',
        text: 'Si quieres tener hijos en el futuro, hay opciones para guardar semen antes de la cirugía. También puedes decidir si quieres una prótesis testicular.',
      },
      {
        title: 'Anestesia',
        text: 'Se hace con anestesia general o regional.',
      },
      {
        title: 'Extirpación',
        text: 'Cuando se sospecha cáncer, el testículo suele retirarse por una incisión en la ingle, junto con el cordón espermático.',
      },
      {
        title: 'Estudio de la pieza',
        text: 'El testículo se envía a patología para confirmar el diagnóstico y planear los pasos siguientes.',
      },
    ],
    recovery: [
      'Puede haber molestia e inflamación en la ingle y el escroto durante unos días.',
      'Usa ropa interior que dé soporte y evita esfuerzos intensos hasta que te lo indiquemos.',
      'Con un testículo sano, normalmente se conserva la producción de hormonas y la fertilidad.',
      'Si la patología confirma cáncer, te explicamos si se necesita vigilancia, radioterapia o quimioterapia.',
    ],
    alert: [
      'Fiebre.',
      'Sangrado o secreción por la herida.',
      'Inflamación o dolor que aumentan.',
      'Un nuevo bulto en el testículo que quedó.',
    ],
    risks: [
      'Sangrado e infección después de la cirugía.',
      'Esterilidad, si se retiran ambos testículos.',
      'Cambios en la imagen corporal, para lo que existe la opción de prótesis.',
      'Los riesgos de la anestesia.',
    ],
    faq: [
      {
        q: '¿Voy a poder tener hijos?',
        a: 'Con un testículo sano, generalmente sí. Si te preocupa la fertilidad, conviene hablarlo antes de operar, porque se puede guardar semen para usarlo después.',
      },
      {
        q: '¿Afectará mi vida sexual?',
        a: 'Con un solo testículo, el deseo, la erección y la eyaculación normalmente continúan. Si tienes dudas, las resolvemos en consulta.',
      },
      {
        q: '¿Cómo detecto un problema a tiempo?',
        a: 'Revisa tus testículos una vez al mes. Si notas un bulto, aumento de tamaño o pesadez, acude a consulta pronto, aunque no duela.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Cáncer testicular', url: `${MEDLINE}/001288.htm` }],
    related: ['cirugia-de-hidrocele', 'cirugia-de-varicocele'],
  },
  {
    slug: 'cirugia-de-varicocele',
    menuLabel: 'Cirugía de Varicocele',
    name: 'Cirugía de varicocele (varicocelectomía)',
    groupId: 'testicular',
    tagline: 'Corrige las venas dilatadas del escroto para aliviar molestias y cuidar la fertilidad.',
    metaDescription:
      'Cirugía de varicocele (varicocelectomía) en Mérida: cuándo operar, cómo se hace, fertilidad y recuperación. Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'varicocele',
    key: ['Venas dilatadas (varicocele)', 'Cordón espermático', 'Testículo'],
    facts: [
      { label: 'Tipo de cirugía', value: 'Ambulatoria, el mismo día' },
      { label: 'Anestesia', value: 'La define el equipo según tu caso' },
      { label: 'Enfoque', value: 'Abierta o laparoscópica' },
    ],
    what: [
      'El varicocele es la dilatación de las venas dentro del escroto, a lo largo del cordón que sostiene el testículo. Es parecido a las várices de las piernas: las válvulas de las venas se dañan y la sangre se acumula.',
      'Suele aparecer entre los 15 y 25 años y es más común del lado izquierdo. Muchas veces es inofensivo y no necesita cirugía.',
      'La cirugía, llamada varicocelectomía, amarra las venas anormales para desviar la sangre hacia venas sanas.',
    ],
    when: [
      'Dolor o molestia que no mejora con soporte escrotal.',
      'Diferencia en el tamaño del testículo.',
      'Problemas de fertilidad o disminución en el conteo de espermatozoides.',
      'Si el varicocele aparece de repente en un hombre mayor, se debe estudiar para descartar un tumor del riñón que bloquee el flujo de sangre.',
    ],
    steps: [
      {
        title: 'Valoración',
        text: 'Exploración física y ultrasonido del escroto. En algunos casos, también de los riñones.',
      },
      {
        title: 'Anestesia',
        text: 'Se aplica la anestesia que mejor se adapte a ti.',
      },
      {
        title: 'Acceso a las venas',
        text: 'Se hace una incisión pequeña, generalmente en la parte baja del abdomen. También puede hacerse por laparoscopía.',
      },
      {
        title: 'Ligadura',
        text: 'Se amarran las venas anormales y la sangre pasa por las venas normales.',
      },
      {
        title: 'Alta el mismo día',
        text: 'Te vas a casa ese mismo día con indicaciones de cuidado.',
      },
    ],
    recovery: [
      'Aplica hielo sobre la zona durante las primeras 24 horas para reducir la inflamación.',
      'Usa soporte escrotal y evita esfuerzos intensos hasta que te autoricemos.',
      'Si operamos por fertilidad, el conteo de espermatozoides puede mejorar con el tiempo.',
      'Si el testículo ya se había encogido, por lo general no se recupera, salvo cuando se opera al inicio de la adolescencia.',
    ],
    alert: [
      'Fiebre.',
      'Inflamación o dolor que aumentan.',
      'Sangrado o secreción por la herida.',
      'Hinchazón fuerte del escroto.',
    ],
    risks: [
      'Hematoma o sangrado.',
      'Infección.',
      'Acumulación de líquido alrededor del testículo (hidrocele).',
      'Que el varicocele regrese.',
      'Lesión de vasos cercanos o, en casos raros, atrofia del testículo.',
    ],
    faq: [
      {
        q: '¿Todos los varicoceles se operan?',
        a: 'No. Muchos no necesitan tratamiento. Se opera cuando hay dolor, diferencia de tamaño del testículo o problemas de fertilidad.',
      },
      {
        q: '¿Operarme garantiza que podré tener hijos?',
        a: 'No hay garantía. La cirugía puede mejorar el conteo de espermatozoides y la fertilidad, pero depende de cada caso.',
      },
      {
        q: '¿Hay alternativas a la cirugía?',
        a: 'Sí, existe la embolización, que se hace con un catéter por una vena. Te explicamos qué opción conviene en tu caso.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Varicocele', url: `${MEDLINE}/001284.htm` }],
    related: ['cirugia-de-hidrocele', 'vasectomia'],
  },
  {
    slug: 'cirugia-de-hidrocele',
    menuLabel: 'Cirugía de Hidrocele',
    name: 'Cirugía de hidrocele (hidrocelectomía)',
    groupId: 'testicular',
    tagline: 'Drena y cierra la bolsa de líquido que rodea al testículo.',
    metaDescription:
      'Cirugía de hidrocele en Mérida: cuándo operar, cómo se realiza, recuperación y riesgos. Información del Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'hidrocele',
    key: ['Líquido acumulado', 'Testículo', 'Incisión en el escroto'],
    facts: [
      { label: 'Tipo de cirugía', value: 'Ambulatoria, el mismo día' },
      { label: 'Anestesia', value: 'La define el equipo según tu caso' },
      { label: 'Cuándo operar', value: 'Cuando molesta o crece' },
    ],
    what: [
      'El hidrocele es una acumulación de líquido alrededor de un testículo que hace que el escroto se vea inflamado. No suele doler, pero puede resultar incómodo por el peso y el tamaño.',
      'Muchas veces no necesita tratamiento. Cuando crece, molesta o interfiere con tu vida diaria, la cirugía drena el líquido y cierra o retira la bolsa que lo produce, para que no se vuelva a llenar.',
      'Aunque el hidrocele sea benigno, cualquier hinchazón nueva del escroto debe revisarse, porque otras causas, como un tumor, una hernia o una infección, pueden verse parecidas.',
    ],
    when: [
      'Hidrocele grande o que sigue creciendo.',
      'Molestia, pesadez o dolor.',
      'Dificultad para tus actividades diarias.',
      'Cuando necesitamos descartar otras causas de la inflamación.',
    ],
    steps: [
      {
        title: 'Valoración',
        text: 'Exploración y ultrasonido para confirmar que es un hidrocele y descartar otras causas.',
      },
      {
        title: 'Anestesia',
        text: 'Se aplica la anestesia que mejor se adapte a ti.',
      },
      {
        title: 'Incisión',
        text: 'Se hace una apertura pequeña en el escroto (o en la parte baja del abdomen).',
      },
      {
        title: 'Drenaje y cierre de la bolsa',
        text: 'Se extrae el líquido y se retira o se cierra la bolsa para evitar que se acumule otra vez.',
      },
      {
        title: 'Alta el mismo día',
        text: 'Te vas a casa con vendaje e indicaciones de cuidado.',
      },
    ],
    recovery: [
      'El escroto puede seguir inflamado varias semanas antes de bajar por completo.',
      'Usa soporte escrotal y aplica hielo las primeras horas, como te indiquemos.',
      'Evita los esfuerzos intensos hasta que te lo autoricemos.',
      'Mantén la herida limpia y seca.',
    ],
    alert: [
      'Fiebre.',
      'Dolor que aumenta o inflamación que crece rápido.',
      'Sangrado o secreción en la herida.',
      'Enrojecimiento y calor en el escroto.',
    ],
    risks: [
      'Sangrado o hematoma.',
      'Infección.',
      'Que el hidrocele regrese.',
      'Inflamación prolongada.',
    ],
    faq: [
      {
        q: '¿El hidrocele es peligroso?',
        a: 'Por sí solo, no. Pero conviene que lo revise un urólogo para confirmar que se trata de un hidrocele y no de otra causa de inflamación.',
      },
      {
        q: '¿Se puede quitar sin operar?',
        a: 'Se puede drenar el líquido con una aguja, pero tiende a volver a acumularse. La cirugía busca una solución más duradera.',
      },
      {
        q: '¿Cuándo vuelvo a mis actividades?',
        a: 'Depende de tu trabajo y de cómo evolucione la inflamación. Te damos indicaciones personalizadas al darte el alta.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Reparación de hidrocele', url: `${MEDLINE}/002999.htm` }],
    related: ['cirugia-de-varicocele', 'orquiectomia'],
  },

  /* -------------------------------- OTRAS ------------------------------- */
  {
    slug: 'circuncision',
    menuLabel: 'Circuncisión',
    name: 'Circuncisión',
    groupId: 'otras',
    tagline: 'Retira el prepucio, el pliegue de piel que cubre el glande, por razones médicas o personales.',
    metaDescription:
      'Circuncisión en Mérida: cuándo se indica (fimosis, infecciones), cómo se realiza y recuperación. Dr. Vicente E. Cano Pérez, urólogo certificado.',
    plate: 'circuncision',
    key: ['Prepucio (se retira)', 'Glande', 'Línea de corte'],
    facts: [
      { label: 'Tipo de cirugía', value: 'Ambulatoria, el mismo día' },
      { label: 'Anestesia', value: 'Local o general, según la edad y el caso' },
      { label: 'Cicatrización', value: 'Unas semanas' },
    ],
    what: [
      'La circuncisión es la cirugía que retira el prepucio, la piel que cubre la punta del pene (el glande).',
      'Puede hacerse por motivos médicos, culturales, religiosos o de higiene. En adultos, el motivo médico más frecuente es la fimosis, cuando el prepucio no se puede retraer.',
    ],
    when: [
      'Fimosis: el prepucio es demasiado estrecho y no se retrae.',
      'Infecciones o inflamaciones repetidas del glande y el prepucio (balanitis).',
      'Parafimosis: el prepucio queda atrapado detrás del glande. Es una urgencia.',
      'Dolor o dificultad durante las relaciones sexuales por la tirantez de la piel.',
      'Decisión personal, cultural o religiosa.',
    ],
    steps: [
      {
        title: 'Valoración',
        text: 'Revisamos el motivo, exploramos y te explicamos lo que se va a hacer.',
      },
      {
        title: 'Anestesia',
        text: 'Local, con sedación o general, según la edad y el caso.',
      },
      {
        title: 'Retiro del prepucio',
        text: 'Se marca y se retira el exceso de piel, cuidando de no lesionar el glande.',
      },
      {
        title: 'Control del sangrado y cierre',
        text: 'Se controla el sangrado y se cierra con puntos que normalmente se absorben solos.',
      },
      {
        title: 'Vendaje e indicaciones',
        text: 'Te vas a casa ese mismo día con cuidados detallados.',
      },
    ],
    recovery: [
      'Puede haber inflamación, moretones y molestias durante varios días.',
      'Mantén la zona limpia y sigue las indicaciones de curación.',
      'Evita las relaciones sexuales y la masturbación hasta que te autoricemos, para que cicatrice bien.',
      'Es normal que el glande se sienta sensible al inicio.',
    ],
    alert: [
      'Sangrado que no cede con presión suave.',
      'Fiebre.',
      'Enrojecimiento, calor o secreción con mal olor.',
      'Dificultad para orinar.',
    ],
    risks: [
      'Sangrado.',
      'Infección.',
      'Lesión del glande (poco frecuente).',
      'Un resultado estético que no sea el esperado.',
    ],
    faq: [
      {
        q: '¿Duele?',
        a: 'Durante la cirugía no, por la anestesia. Después puede haber dolor, que se controla con los medicamentos indicados.',
      },
      {
        q: '¿Es necesaria en todos los hombres?',
        a: 'No. Se recomienda cuando hay un motivo médico, como fimosis o infecciones repetidas, o por decisión personal, cultural o religiosa.',
      },
      {
        q: '¿Cuándo puedo volver al trabajo?',
        a: 'Depende de tu actividad. Muchos pacientes vuelven a labores de escritorio en pocos días. Te damos una recomendación personalizada.',
      },
    ],
    sources: [{ label: 'MedlinePlus: Circuncisión', url: `${MEDLINE}/002998.htm` }],
    related: ['vasectomia', 'cirugia-de-hidrocele'],
  },
]

/* ------------------------------------------------------------------ */

export function getProcedure(slug: string | undefined) {
  return PROCEDURES.find((p) => p.slug === slug)
}

export const procedurePath = (slug: string) => `/procedimientos/${slug}`

/** Estructura del menú: grupos con sus procedimientos y la sección «Otras cirugías». */
export const MENU = {
  procedures: GROUPS.filter((g) => g.id !== 'otras').map((g) => ({
    title: g.title,
    items: PROCEDURES.filter((p) => p.groupId === g.id).map((p) => ({
      slug: p.slug,
      label: p.menuLabel,
    })),
  })),
  others: PROCEDURES.filter((p) => p.groupId === 'otras').map((p) => ({
    slug: p.slug,
    label: p.menuLabel,
  })),
}

export const PROCEDURES_DISCLAIMER =
  'Esta información es general y educativa. No sustituye una valoración médica: cada paciente es distinto y el Dr. Cano definirá contigo la mejor opción para tu caso.'
