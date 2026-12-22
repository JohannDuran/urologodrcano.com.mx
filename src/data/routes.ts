/** Dominio oficial del sitio, sin diagonal final. Lo usan el canonical, el sitemap y llms.txt. */
export const SITE_URL = 'https://urologodrcano.com'

/**
 * Páginas fijas del sitio (las de procedimientos y blog salen de sus datos).
 * Al crear una ruta nueva en `App.tsx`, agrégala aquí para que aparezca en sitemap.xml y llms.txt.
 */
export const PAGES = [
  { path: '/', title: 'Inicio' },
  { path: '/doctor', title: 'Formación y certificaciones del Dr. Vicente E. Cano Pérez' },
  { path: '/enfoque', title: 'Nuestro enfoque' },
  { path: '/cirugia', title: 'Cirugía de mínima invasión' },
  { path: '/padecimientos', title: 'Padecimientos' },
  { path: '/procedimientos', title: 'Procedimientos' },
  { path: '/procedimientos/lista', title: 'Lista de procedimientos' },
  { path: '/testimonios', title: 'Testimonios' },
  { path: '/contacto', title: 'Urgencias y ubicación' },
  { path: '/preguntas', title: 'Preguntas frecuentes' },
  { path: '/blog', title: 'Blog' },
] as const
