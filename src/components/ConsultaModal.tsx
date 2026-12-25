import { AlertTriangle, MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import {
  ANTECEDENTES,
  buildConsultaMessage,
  cleanEdad,
  cleanNombre,
  cleanTelefono,
  cleanTexto,
  CONSULTORIOS,
  EMPTY_FORM,
  HORARIOS,
  MOTIVOS,
  TIEMPOS,
  validateConsulta,
  type ConsultaErrors,
  type ConsultaForm,
} from '@/data/consulta'
import { CONTACT, whatsappLink } from '@/data/site'

const input =
  'w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/60 transition focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15'
const chip =
  'relative inline-flex cursor-pointer select-none items-center rounded-full border border-brand-200 bg-white px-4 py-2 text-sm text-ink transition hover:border-brand-400 has-checked:border-brand-500 has-checked:bg-brand-500 has-checked:text-white has-focus-visible:ring-4 has-focus-visible:ring-brand-500/25'

function Field({ label, error, hint, children, id }: { label: string; error?: string; hint?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

function Group({ legend, error, children }: { legend: string; error?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      {children}
    </section>
  )
}

export default function ConsultaModal({ about, onClose }: { about?: string; onClose: () => void }) {
  const uid = useId().replace(/:/g, '')
  const id = (n: string) => `${uid}-${n}`
  const [f, setF] = useState<ConsultaForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<ConsultaErrors>({})
  const panel = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLInputElement>(null)

  const set = <K extends keyof ConsultaForm>(k: K, v: ConsultaForm[K]) => {
    setF((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }))
  }

  const toggleAntecedente = (a: string) =>
    setF((p) => {
      const has = p.antecedentes.includes(a)
      let next = has ? p.antecedentes.filter((x) => x !== a) : [...p.antecedentes, a]
      if (!has && a === 'Ninguno') next = ['Ninguno']
      if (!has && a !== 'Ninguno') next = next.filter((x) => x !== 'Ninguno')
      return { ...p, antecedentes: next }
    })

  /* Foco, Esc, bloqueo de scroll y retorno del foco al cerrar */
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const overflow = html.style.overflow
    html.style.overflow = 'hidden'
    first.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const nodes = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!nodes.length) return
      const a = nodes[0]
      const z = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault()
        z.focus()
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault()
        a.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      html.style.overflow = overflow
      prev?.focus?.()
    }
  }, [onClose])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validateConsulta(f)
    setErrors(found)
    const firstKey = Object.keys(found)[0]
    if (firstKey) {
      const el = panel.current?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`)
      el?.focus()
      el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      return
    }
    // Se abre WhatsApp con el mensaje ya escrito (un enlace real evita que el navegador lo bloquee)
    const a = document.createElement('a')
    a.href = whatsappLink(buildConsultaMessage(f, about), 'consultas')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()
    onClose()
  }

  const titleId = id('title')

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" data-lenis-prevent>
      <div aria-hidden className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[94svh] w-full flex-col overflow-clip rounded-t-3xl bg-white shadow-soft ring-1 ring-brand-100 sm:max-h-[90svh] sm:max-w-2xl sm:rounded-3xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-brand-100 px-5 py-4 sm:px-7">
          <div>
            <h2 id={titleId} className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Agenda tu consulta
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Cuéntanos lo básico y armamos tu mensaje de WhatsApp. Los campos con * son necesarios.
            </p>
            {about && (
              <p className="mt-2 text-sm font-medium text-brand-700">Tu consulta es sobre: {about}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar formulario"
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-50 hover:text-ink"
          >
            <X className="size-5" aria-hidden />
          </button>
        </header>

        <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-7 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7" data-lenis-prevent>
            <Section title="Tus datos">
              <Field id={id('nombre')} label="Nombre completo *" error={errors.nombre}>
                <input
                  ref={first}
                  id={id('nombre')}
                  data-field="nombre"
                  className={input}
                  autoComplete="name"
                  autoCapitalize="words"
                  value={f.nombre}
                  onChange={(e) => set('nombre', cleanNombre(e.target.value))}
                  onBlur={() => set('nombre', f.nombre.trim())}
                  aria-invalid={!!errors.nombre}
                  aria-describedby={errors.nombre ? `${id('nombre')}-err` : undefined}
                  maxLength={80}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={id('edad')} label="Edad *" error={errors.edad}>
                  <input
                    id={id('edad')}
                    data-field="edad"
                    className={input}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="off"
                    maxLength={3}
                    placeholder="Ej. 45"
                    value={f.edad}
                    onChange={(e) => set('edad', cleanEdad(e.target.value))}
                    aria-invalid={!!errors.edad}
                    aria-describedby={errors.edad ? `${id('edad')}-err` : undefined}
                  />
                </Field>
                <Field id={id('telefono')} label="Teléfono de contacto" error={errors.telefono} hint="Opcional, a 10 dígitos.">
                  <input
                    id={id('telefono')}
                    data-field="telefono"
                    className={input}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="10 dígitos"
                    value={f.telefono}
                    onChange={(e) => set('telefono', cleanTelefono(e.target.value))}
                    aria-invalid={!!errors.telefono}
                    aria-describedby={errors.telefono ? `${id('telefono')}-err` : undefined}
                  />
                </Field>
              </div>
              <Group legend="Sexo *" error={errors.sexo}>
                {(['Masculino', 'Femenino'] as const).map((s, i) => (
                  <label key={s} className={chip}>
                    <input
                      type="radio"
                      name={id('sexo')}
                      data-field={i === 0 ? 'sexo' : undefined}
                      className="sr-only"
                      checked={f.sexo === s}
                      onChange={() => set('sexo', s)}
                    />
                    {s}
                  </label>
                ))}
              </Group>
            </Section>

            <Section title="Motivo de consulta">
              <Field id={id('motivo')} label="¿Por qué quieres consulta? *" error={errors.motivo}>
                <select
                  id={id('motivo')}
                  data-field="motivo"
                  className={input}
                  value={f.motivo}
                  onChange={(e) => set('motivo', e.target.value)}
                  aria-invalid={!!errors.motivo}
                  aria-describedby={errors.motivo ? `${id('motivo')}-err` : undefined}
                >
                  <option value="">Elige una opción</option>
                  {MOTIVOS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </Field>
              <Field id={id('sintomas')} label="Cuéntanos qué sientes" hint="Dolor, ardor, sangre en la orina, fiebre, etc.">
                <textarea
                  id={id('sintomas')}
                  className={`${input} min-h-24 resize-y`}
                  value={f.sintomas}
                  onChange={(e) => set('sintomas', cleanTexto(e.target.value, 400))}
                  maxLength={400}
                />
              </Field>
              <Field id={id('tiempo')} label="¿Desde cuándo tienes la molestia?">
                <select id={id('tiempo')} className={input} value={f.tiempo} onChange={(e) => set('tiempo', e.target.value)}>
                  <option value="">Elige una opción</option>
                  {TIEMPOS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </Field>
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-red-50 p-4 ring-1 ring-red-200">
                <input
                  type="checkbox"
                  className="mt-0.5 size-5 shrink-0 accent-red-600"
                  checked={f.urgente}
                  onChange={(e) => set('urgente', e.target.checked)}
                />
                <span className="text-sm text-ink">
                  <strong className="font-semibold">Es una urgencia</strong> (dolor muy fuerte, fiebre alta, no puedo orinar o hay mucha sangre).
                </span>
              </label>
              {f.urgente && (
                <div role="status" className="flex items-start gap-3 rounded-2xl bg-red-600 p-4 text-sm text-white">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
                  <p>
                    Si no puedes esperar, llama ahora al{' '}
                    <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1 font-semibold underline">
                      <Phone className="size-4" aria-hidden />
                      {CONTACT.phoneDisplay}
                    </a>
                    . Atendemos urgencias 24/7. Para una emergencia que ponga en riesgo tu vida, acude al hospital más cercano.
                  </p>
                </div>
              )}
            </Section>

            <Section title="Tu historial">
              <Group legend="¿Tienes alguna de estas condiciones?">
                {ANTECEDENTES.map((a) => (
                  <label key={a} className={chip}>
                    <input type="checkbox" className="sr-only" checked={f.antecedentes.includes(a)} onChange={() => toggleAntecedente(a)} />
                    {a}
                  </label>
                ))}
              </Group>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id={id('medicamentos')} label="Medicamentos que tomas">
                  <input id={id('medicamentos')} className={input} value={f.medicamentos} onChange={(e) => set('medicamentos', cleanTexto(e.target.value, 200))} maxLength={200} />
                </Field>
                <Field id={id('alergias')} label="Alergias a medicamentos">
                  <input id={id('alergias')} className={input} value={f.alergias} onChange={(e) => set('alergias', cleanTexto(e.target.value, 200))} maxLength={200} />
                </Field>
              </div>
              <Field id={id('cirugias')} label="Cirugías previas" hint="Sobre todo las urológicas o del abdomen.">
                <input id={id('cirugias')} className={input} value={f.cirugias} onChange={(e) => set('cirugias', cleanTexto(e.target.value, 200))} maxLength={200} />
              </Field>
            </Section>

            <Section title="Tu cita">
              <Group legend="¿Ya eres paciente del doctor?">
                {(['Primera vez', 'Ya soy paciente'] as const).map((s) => (
                  <label key={s} className={chip}>
                    <input type="radio" name={id('paciente')} className="sr-only" checked={f.paciente === s} onChange={() => set('paciente', s)} />
                    {s}
                  </label>
                ))}
              </Group>
              <Field id={id('consultorio')} label="Consultorio preferido">
                <select id={id('consultorio')} className={input} value={f.consultorio} onChange={(e) => set('consultorio', e.target.value)}>
                  <option value="">Elige una opción</option>
                  {CONSULTORIOS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </Field>
              <Group legend="Horario preferido">
                {HORARIOS.map((h) => (
                  <label key={h} className={chip}>
                    <input type="radio" name={id('horario')} className="sr-only" checked={f.horario === h} onChange={() => set('horario', h)} />
                    {h}
                  </label>
                ))}
              </Group>
            </Section>

            <div>
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-100">
                <input
                  type="checkbox"
                  data-field="acepto"
                  className="mt-0.5 size-5 shrink-0 accent-brand-500"
                  checked={f.acepto}
                  onChange={(e) => set('acepto', e.target.checked)}
                  aria-invalid={!!errors.acepto}
                />
                <span className="text-sm text-ink">
                  Autorizo que mis datos se escriban en un mensaje de WhatsApp para el consultorio del Dr. Cano. Esta página no guarda esta información; el
                  mensaje solo se envía si tú lo mandas.
                </span>
              </label>
              {errors.acepto && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                  {errors.acepto}
                </p>
              )}
            </div>
          </div>

          <footer className="flex flex-col-reverse gap-3 border-t border-brand-100 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <button type="button" onClick={onClose} className="rounded-2xl px-5 py-3 text-[15px] font-medium text-ink-soft transition hover:bg-brand-50">
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-brand-500 px-7 py-3.5 font-display text-base font-medium text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-600 active:translate-y-0"
            >
              <MessageCircle className="size-5" aria-hidden />
              Continuar
            </button>
          </footer>
        </form>
      </div>
    </div>
  )
}
