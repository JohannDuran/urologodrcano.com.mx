import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Search, SearchX, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BLOG_PAGE, POSTS, TOPICS, normalize, type TopicId } from '@/data/blog'
import { CONTACT, whatsappLink } from '@/data/site'
import { BlogCard } from '@/components/blog/BlogCard'
import { WhatsAppButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

type Filter = 'all' | TopicId

export function BlogIndex() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState<Filter>('all')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.title = 'Blog - Urólogo en Mérida | Dr. Vicente E. Cano Pérez'
  }, [])

  // Atajo: "/" enfoca el buscador
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(el.tagName)) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: POSTS.length }
    for (const p of POSTS) c[p.topic] = (c[p.topic] ?? 0) + 1
    return c
  }, [])

  const results = useMemo(() => {
    const q = normalize(query.trim())
    return POSTS.filter(
      (p) =>
        (topic === 'all' || p.topic === topic) &&
        (!q || normalize(`${p.title} ${p.excerpt} ${TOPICS[p.topic].label}`).includes(q)),
    )
  }, [query, topic])

  const showFeatured = topic === 'all' && !query.trim() && results.length > 0
  const featured = showFeatured ? results[0] : null
  const rest = showFeatured ? results.slice(1) : results
  const filtering = topic !== 'all' || query.trim() !== ''

  const chips: [Filter, string][] = [
    ['all', 'Todos'],
    ...(Object.keys(TOPICS) as TopicId[]).map((id) => [id, TOPICS[id].label] as [Filter, string]),
  ]

  return (
    <main id="contenido">
      {/* Encabezado */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-surface pb-12 pt-28 sm:pb-16 sm:pt-32 lg:pt-40">
        <div aria-hidden className="absolute -right-24 top-10 -z-10 size-96 rounded-full bg-brand-200/60 blur-3xl" />
        <div aria-hidden className="absolute -left-32 bottom-0 -z-10 size-80 rounded-full bg-indigo-200/50 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="mb-3 inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.18em] text-brand-600">
              <span className="h-px w-6 bg-brand-400" aria-hidden />
              {BLOG_PAGE.eyebrow}
            </p>
            <h1 className="font-display text-[2.1rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Blog <span className="bg-gradient-to-r from-brand-600 to-indigo-500 bg-clip-text text-transparent">de urología</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{BLOG_PAGE.lead}</p>
          </motion.div>

          {/* Buscador */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-2xl"
          >
            <label htmlFor="buscar-blog" className="sr-only">
              Buscar en el blog
            </label>
            <div className="group relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-brand-400 transition group-focus-within:text-brand-600"
                aria-hidden
              />
              <input
                ref={inputRef}
                id="buscar-blog"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Busca un tema: fimosis, próstata, láser…"
                autoComplete="off"
                className="h-14 w-full rounded-2xl border-0 bg-white pl-12 pr-24 text-base text-ink shadow-soft ring-1 ring-brand-100 transition placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-brand-500 [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label="Borrar búsqueda"
                  className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                >
                  <X className="size-4" />
                </button>
              ) : (
                <kbd
                  aria-hidden
                  className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-md border border-brand-100 bg-brand-50 px-2 py-0.5 font-sans text-xs text-brand-600 sm:block"
                >
                  /
                </kbd>
              )}
            </div>
          </motion.div>

          {/* Temas */}
          <LayoutGroup>
            <div
              role="group"
              aria-label="Filtrar por tema"
              className="hide-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {chips.map(([id, label]) => {
                const active = topic === id
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTopic(id)}
                    aria-pressed={active}
                    className={cn(
                      'relative shrink-0 rounded-full px-4 py-2 font-display text-sm font-medium transition-colors',
                      active ? 'text-white' : 'bg-white text-ink-soft ring-1 ring-brand-100 hover:text-brand-700 hover:ring-brand-300',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="chip-activo"
                        className="absolute inset-0 rounded-full bg-brand-600 shadow-glow"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      {label}
                      <span
                        className={cn(
                          'rounded-full px-1.5 text-[11px] leading-5',
                          active ? 'bg-white/25 text-white' : 'bg-brand-50 text-brand-600',
                        )}
                      >
                        {counts[id] ?? 0}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </div>
      </section>

      {/* Artículos */}
      <section aria-label="Artículos" className="pb-16 sm:pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p role="status" aria-live="polite" className="mb-6 text-sm text-ink-soft">
            {filtering
              ? `${results.length} ${results.length === 1 ? 'artículo encontrado' : 'artículos encontrados'}`
              : `${POSTS.length} artículos`}
          </p>

          <div className="space-y-5 lg:space-y-6">
            {featured && <BlogCard key={featured.slug} post={featured} featured />}

            <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              <AnimatePresence mode="popLayout">
                {rest.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {results.length === 0 && (
            <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
                <SearchX className="size-8" aria-hidden />
              </div>
              <h2 className="mt-5 text-xl font-semibold">No encontramos ese tema</h2>
              <p className="mt-2 text-ink-soft">
                Prueba con otra palabra o pregúntale directamente al Dr. Cano por WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setTopic('all')
                  }}
                  className="rounded-2xl px-5 py-3 font-display text-[15px] font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
                >
                  Ver todos
                </button>
                <WhatsAppButton message={`Hola Dr. Cano, tengo una duda sobre: ${query || 'un tema urológico'}.`}>
                  Preguntar al doctor
                </WhatsAppButton>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Cierre */}
      <section className="bg-brand-950 py-14 text-brand-100 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">{BLOG_PAGE.tagline}</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton variant="light" size="lg">
                Agendar una cita
              </WhatsAppButton>
              <a
                href={BLOG_PAGE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-2xl px-6 py-4 font-display font-medium text-white ring-1 ring-white/30 transition hover:bg-white/10"
              >
                Síguenos en Facebook
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="font-display text-lg font-semibold text-white">{BLOG_PAGE.sidebarCta}</h3>
            <ul className="mt-4 divide-y divide-white/10 rounded-2xl ring-1 ring-white/15">
              {BLOG_PAGE.patientLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={whatsappLink(`Hola Dr. Cano, me gustaría recibir información sobre: ${l.label}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-5 py-3.5 text-[15px] transition hover:bg-white/5 hover:text-white"
                  >
                    {l.label}
                    <span aria-hidden className="text-brand-300">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-brand-300">
              <a href={CONTACT.blog} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                Ver el blog original
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
