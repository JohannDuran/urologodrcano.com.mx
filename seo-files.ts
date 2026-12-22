import type { Plugin } from 'vite'
import { POSTS } from './src/data/blog.ts'
import { PROCEDURE_META, PROCEDURES_DISCLAIMER, procedurePath } from './src/data/procedures-meta.ts'
import { PAGES, SITE_URL } from './src/data/routes.ts'
import { ABOUT, CONDITIONS, CONTACT, DOCTOR, INSURERS } from './src/data/site.ts'

const url = (path: string) => `${SITE_URL}${path}`
const plain = (text: string) => text.replaceAll('**', '')

function sitemap() {
  const paths = [
    ...PAGES.map((p) => p.path),
    ...PROCEDURE_META.map((p) => procedurePath(p.slug)),
    ...POSTS.map((p) => `/blog/${p.slug}`),
  ]
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => `  <url><loc>${url(path)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
}

function llms() {
  return [
    `# ${DOCTOR.name}`,
    '',
    `> ${DOCTOR.title} Cirugía urológica de mínima invasión, laparoscopía y endourología. Urgencias 24/7.`,
    '',
    `- Formación: ${ABOUT.credentials[0]}`,
    ...CONTACT.offices.map((o) => `- Consultorio en ${o.name}: ${o.detail}`),
    `- Teléfono: ${CONTACT.phoneDisplay}`,
    `- WhatsApp: ${CONTACT.whatsapp}`,
    `- Aseguradoras: ${INSURERS.items.map((i) => i.name).join(', ')}`,
    '',
    PROCEDURES_DISCLAIMER,
    '',
    '## Padecimientos que atiende',
    '',
    ...CONDITIONS.items.map((c) => `- ${c.title}: ${plain(c.text)}`),
    '',
    '## Procedimientos',
    '',
    ...PROCEDURE_META.map((p) => `- [${p.name}](${url(procedurePath(p.slug))}): ${p.tagline}`),
    '',
    '## Páginas principales',
    '',
    ...PAGES.map((p) => `- [${p.title}](${url(p.path)})`),
    '',
    '## Blog',
    '',
    ...POSTS.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)})`),
    '',
  ].join('\n')
}

/** Genera sitemap.xml y llms.txt en cada build a partir del contenido del sitio. */
export function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms() })
    },
  }
}
