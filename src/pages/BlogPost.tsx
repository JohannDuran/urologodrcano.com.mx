import { ArrowLeft, ArrowRight, Check, Link2, MessageCircle } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { POSTS, TOPICS, getPost, readingMinutes, type Block } from '@/data/blog'
import { DOCTOR } from '@/data/site'
import { BlogCardLite } from '@/components/blog/BlogCardLite'
import { BlogCover } from '@/components/blog/BlogCover'
import { WhatsAppButton } from '@/components/ui/Button'
import { ReadingProgress } from '@/components/ui/ReadingProgress'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import { NotFound } from '@/pages/NotFound'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-[17px] leading-[1.8] text-ink/90">
      {blocks.map((b, i) => {
        if (b.type === 'h2')
          return (
            <h2 key={i} id={slugify(b.text)} className="scroll-mt-28 pt-6 font-display text-2xl font-semibold sm:text-[1.7rem]">
              {b.text}
            </h2>
          )
        if (b.type === 'ul')
          return (
            <ul key={i} className="space-y-2 pl-1">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-brand-500" />
                  {it}
                </li>
              ))}
            </ul>
          )
        return <p key={i}>{b.text}</p>
      })}
    </div>
  )
}

function TableOfContents({ blocks }: { blocks: Block[] }) {
  const items = useMemo(() => blocks.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2'), [blocks])
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const els = items.map((h) => document.getElementById(slugify(h.text))).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-96px 0px -65% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  if (items.length < 2) return null
  return (
    <nav aria-label="Contenido del artículo" className="rounded-3xl bg-white p-5 ring-1 ring-brand-100">
      <p className="mb-3 font-display text-sm font-semibold text-brand-700">En este artículo</p>
      <ul className="space-y-1">
        {items.map((h) => {
          const id = slugify(h.text)
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cn(
                  'block rounded-lg border-l-2 py-1.5 pl-3 text-sm transition',
                  active === id ? 'border-brand-500 font-medium text-brand-700' : 'border-transparent text-ink-soft hover:text-brand-700',
                )}
              >
                {h.text}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (post) document.title = `${post.title} | Dr. Vicente E. Cano Pérez`
  }, [post])

  const index = post ? POSTS.findIndex((p) => p.slug === post.slug) : -1
  const related = useMemo(() => {
    if (!post) return []
    const others = POSTS.filter((p) => p.slug !== post.slug)
    return [...others.filter((p) => p.topic === post.topic), ...others.filter((p) => p.topic !== post.topic)].slice(0, 3)
  }, [post])

  if (!post) return <NotFound />

  const minutes = readingMinutes(post)
  const prev = index < POSTS.length - 1 ? POSTS[index + 1] : null
  const next = index > 0 ? POSTS[index - 1] : null
  const hasToc = !!post.body && post.body.filter((b) => b.type === 'h2').length >= 2

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* el navegador bloqueó el portapapeles */
    }
  }

  return (
    <main id="contenido">
      <ReadingProgress />

      <header className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-surface pb-10 pt-28 sm:pt-32 lg:pt-36">
        <div aria-hidden className="absolute -right-24 top-6 -z-10 size-96 rounded-full bg-brand-200/60 blur-3xl" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Ruta" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
              <Link to="/" className="hover:text-brand-700">Inicio</Link>
              <span aria-hidden>/</span>
              <Link to="/blog" className="hover:text-brand-700">Blog</Link>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-100 px-3 py-1 font-display text-xs font-medium text-brand-700">
                {TOPICS[post.topic].label}
              </span>
              {minutes && <span className="text-sm text-ink-soft">{minutes} min de lectura</span>}
            </div>

            <h1 className="mt-4 text-balance font-display text-[1.9rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-sm text-ink-soft">
              Por <span className="font-medium text-ink">{DOCTOR.name}</span> · {DOCTOR.title}
            </p>
          </motion.div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <Reveal y={16}>
          <div className="relative mx-auto -mt-2 aspect-[16/9] max-w-4xl overflow-hidden sm:aspect-[2/1] rounded-3xl bg-brand-100 shadow-soft ring-1 ring-brand-100">
            <BlogCover post={post} eager />
          </div>
        </Reveal>

        <div className={cn('mt-10 grid gap-10', hasToc && 'lg:grid-cols-[1fr_17rem]')}>
          <article className={cn('min-w-0', !hasToc && 'mx-auto max-w-3xl')}>
            {post.body ? (
              <ArticleBody blocks={post.body} />
            ) : (
              <>
                <p className="text-xl leading-[1.75] text-ink/90 sm:text-[1.4rem]">
                  {post.excerpt}…
                </p>

                <div className="relative mt-10 overflow-hidden rounded-3xl bg-brand-950 p-7 text-brand-100 sm:p-9">
                  <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-brand-500/40 blur-3xl" />
                  <div className="relative">
                    <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                      ¿Quieres saber más sobre este tema?
                    </h2>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-brand-200">
                      Cada caso es distinto. Escríbele al Dr. Cano y resuelve tus dudas con información clara y personalizada.
                    </p>
                    <WhatsAppButton
                      className="mt-6"
                      variant="light"
                      size="lg"
                      message={`Hola Dr. Cano, leí su artículo «${post.title}» y me gustaría agendar una cita.`}
                    >
                      Consultar con el Dr. Cano
                    </WhatsAppButton>
                  </div>
                </div>
              </>
            )}

            {/* Compartir */}
            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-brand-100 pt-6">
              <span className="font-display text-sm font-medium text-ink-soft">Compartir:</span>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
              >
                {copied ? <Check className="size-4 text-emerald-600" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
                {copied ? 'Enlace copiado' : 'Copiar enlace'}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${post.title} — ${window.location.href}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-medium text-brand-700 ring-1 ring-brand-200 transition hover:bg-brand-50"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
            </div>
          </article>

          {hasToc && post.body && (
            <aside className="hidden lg:block">
              <div className="sticky top-32 space-y-5">
                <TableOfContents blocks={post.body} />
              </div>
            </aside>
          )}
        </div>

        {/* Anterior / siguiente */}
        <nav aria-label="Más artículos" className="mt-14 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              to={`/blog/${prev.slug}`}
              className="group rounded-3xl bg-white p-5 ring-1 ring-brand-100 transition hover:shadow-soft hover:ring-brand-300"
            >
              <span className="flex items-center gap-2 font-display text-xs font-medium uppercase tracking-wider text-brand-600">
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden /> Anterior
              </span>
              <span className="mt-2 block font-display text-base font-semibold leading-snug">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/blog/${next.slug}`}
              className="group rounded-3xl bg-white p-5 text-right ring-1 ring-brand-100 transition hover:shadow-soft hover:ring-brand-300 sm:col-start-2"
            >
              <span className="flex items-center justify-end gap-2 font-display text-xs font-medium uppercase tracking-wider text-brand-600">
                Siguiente <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-2 block font-display text-base font-semibold leading-snug">{next.title}</span>
            </Link>
          )}
        </nav>

        {/* Relacionados */}
        <section aria-labelledby="relacionados" className="mt-16">
          <h2 id="relacionados" className="font-display text-2xl font-semibold sm:text-3xl">
            Sigue leyendo
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {related.map((p) => (
              <BlogCardLite key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
