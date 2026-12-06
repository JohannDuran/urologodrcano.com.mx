import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { CONTACT, IMAGES } from '@/data/site'
import { MENU, procedurePath } from '@/data/procedures'
import { Img } from '@/components/ui/Img'
import { WhatsAppButton } from '@/components/ui/Button'

type MenuKey = 'procedures' | 'others' | null

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [open, setOpen] = useState<MenuKey>(null)
  const [mobileGroup, setMobileGroup] = useState<MenuKey>(null)
  const navRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const inBlog = pathname.startsWith('/blog')
  const inProcedures = pathname.startsWith('/procedimientos')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Bloquea el scroll del fondo con el menú móvil abierto
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Cierra menús con Escape o al hacer clic fuera
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [])

  const closeAll = () => {
    setMobileOpen(false)
    setOpen(null)
  }

  const triggerClass =
    'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-display text-[15px] font-medium text-ink-soft transition hover:bg-brand-50 hover:text-brand-700'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || mobileOpen
          ? 'border-b border-brand-100/70 bg-white/85 shadow-[0_8px_30px_-18px_rgb(58_12_94/0.35)] backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <a
        href="#contenido"
        className="sr-only z-[60] rounded-lg bg-brand-700 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Ir al contenido
      </a>

      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:h-24 lg:px-8">
        <Link to={{ pathname: '/', hash: '#inicio' }} className="shrink-0" aria-label="Dr. Vicente E. Cano Pérez — Inicio" onClick={closeAll}>
          <Img
            src={IMAGES.logo.src}
            fallback={IMAGES.logo.fallback}
            alt="Dr. Vicente E. Cano Pérez, urólogo en Mérida"
            loading="eager"
            fetchPriority="high"
            className="h-14 w-auto sm:h-16 lg:h-[4.75rem]"
          />
        </Link>

        {/* Navegación de escritorio */}
        <nav ref={navRef} aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {/* Procedimientos (mega menú) */}
          <div
            className="relative"
            onMouseEnter={() => setOpen('procedures')}
            onMouseLeave={() => setOpen((v) => (v === 'procedures' ? null : v))}
          >
            <button
              type="button"
              className={cn(triggerClass, inProcedures && 'bg-brand-50 text-brand-700')}
              aria-expanded={open === 'procedures'}
              aria-haspopup="true"
              onClick={() => setOpen(open === 'procedures' ? null : 'procedures')}
            >
              Procedimientos
              <ChevronDown className={cn('size-4 transition-transform', open === 'procedures' && 'rotate-180')} aria-hidden />
            </button>
            <AnimatePresence>
              {open === 'procedures' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[44rem] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-3 gap-x-8 gap-y-6 rounded-3xl border border-brand-100 bg-white p-7 shadow-soft">
                    {MENU.procedures.map((group) => (
                      <div key={group.title}>
                        <p className="mb-2 font-display text-sm font-semibold text-brand-700">{group.title}</p>
                        <ul className="space-y-1">
                          {group.items.map((item) => (
                            <li key={item.slug}>
                              <Link
                                to={procedurePath(item.slug)}
                                onClick={closeAll}
                                className="-mx-2 block rounded-lg px-2 py-1.5 text-sm text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="col-span-3 border-t border-brand-100 pt-4">
                      <Link
                        to="/procedimientos"
                        onClick={closeAll}
                        className="group inline-flex items-center gap-1.5 font-display text-sm font-medium text-brand-700 hover:text-brand-800"
                      >
                        Ver todos los procedimientos
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Otras cirugías */}
          <div
            className="relative"
            onMouseEnter={() => setOpen('others')}
            onMouseLeave={() => setOpen((v) => (v === 'others' ? null : v))}
          >
            <button
              type="button"
              className={triggerClass}
              aria-expanded={open === 'others'}
              aria-haspopup="true"
              onClick={() => setOpen(open === 'others' ? null : 'others')}
            >
              Otras cirugías
              <ChevronDown className={cn('size-4 transition-transform', open === 'others' && 'rotate-180')} aria-hidden />
            </button>
            <AnimatePresence>
              {open === 'others' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full w-56 pt-3"
                >
                  <ul className="rounded-2xl border border-brand-100 bg-white p-2 shadow-soft">
                    {MENU.others.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={procedurePath(item.slug)}
                          onClick={closeAll}
                          className="block rounded-xl px-3 py-2 text-sm text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to={{ pathname: '/', hash: '#padecimientos' }} className={triggerClass}>
            Urología oncológica
          </Link>
          <Link
            to="/blog"
            aria-current={inBlog ? 'page' : undefined}
            className={cn(triggerClass, inBlog && 'bg-brand-50 text-brand-700')}
          >
            Blog
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton className="hidden sm:inline-flex" variant="primary">
            Agendar una cita
          </WhatsAppButton>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl text-brand-800 ring-1 ring-brand-200 transition hover:bg-brand-50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4.5rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-brand-100 bg-white lg:hidden"
          >
            <div className="mx-auto flex min-h-full max-w-xl flex-col gap-1 px-4 pb-10 pt-4">
              {(
                [
                  ['procedures', 'Procedimientos'],
                  ['others', 'Otras cirugías'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="border-b border-brand-100/70">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 font-display text-lg font-medium"
                    aria-expanded={mobileGroup === key}
                    onClick={() => setMobileGroup(mobileGroup === key ? null : key)}
                  >
                    {label}
                    <ChevronDown
                      className={cn('size-5 text-brand-500 transition-transform', mobileGroup === key && 'rotate-180')}
                      aria-hidden
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileGroup === key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 pb-5 pl-1">
                          {key === 'procedures' ? (
                            MENU.procedures.map((group) => (
                              <div key={group.title}>
                                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
                                  {group.title}
                                </p>
                                <ul className="space-y-0.5">
                                  {group.items.map((item) => (
                                    <li key={item.slug}>
                                      <Link
                                        to={procedurePath(item.slug)}
                                        onClick={closeAll}
                                        className="block rounded-lg py-2 text-[15px] text-ink-soft active:bg-brand-50"
                                      >
                                        {item.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))
                          ) : (
                            <ul className="space-y-0.5">
                              {MENU.others.map((item) => (
                                <li key={item.slug}>
                                  <Link
                                    to={procedurePath(item.slug)}
                                    onClick={closeAll}
                                    className="block rounded-lg py-2 text-[15px] text-ink-soft active:bg-brand-50"
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <Link
                to="/procedimientos"
                onClick={closeAll}
                aria-current={pathname === '/procedimientos' ? 'page' : undefined}
                className="border-b border-brand-100/70 py-4 font-display text-lg font-medium"
              >
                Todos los procedimientos
              </Link>
              <Link
                to={{ pathname: '/', hash: '#padecimientos' }}
                onClick={closeAll}
                className="border-b border-brand-100/70 py-4 font-display text-lg font-medium"
              >
                Urología oncológica
              </Link>
              <Link
                to="/blog"
                onClick={closeAll}
                aria-current={inBlog ? 'page' : undefined}
                className={cn(
                  'border-b border-brand-100/70 py-4 font-display text-lg font-medium',
                  inBlog && 'text-brand-600',
                )}
              >
                Blog
              </Link>

              <div className="mt-6 space-y-3">
                <WhatsAppButton size="lg" className="w-full" variant="primary">
                  Agendar una cita
                </WhatsAppButton>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-2xl py-3.5 font-display font-medium text-brand-700 ring-1 ring-brand-200"
                >
                  <Phone className="size-4" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
