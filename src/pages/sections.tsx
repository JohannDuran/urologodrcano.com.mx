import { Credentials } from '@/components/Credentials'
import { Doctor } from '@/components/Doctor'
import { Faq } from '@/components/Faq'
import { Location } from '@/components/Location'
import { Testimonials } from '@/components/Testimonials'
import { Urgent } from '@/components/Urgent'
import { SECTIONS } from '@/film/data'
import { FilmPage } from './FilmPage'
import { InfoPage } from './InfoPage'

const info = (path: string) => SECTIONS.find((s) => s.path === path)!

export const EnfoquePage = () => <FilmPage chapter="enfoque" title="Nuestro enfoque" />
export const CirugiaPage = () => <FilmPage chapter="cirugia" title="Cirugía de mínima invasión" />
export const PadecimientosPage = () => (
  <FilmPage chapter="padecimientos" title="Padecimientos">
    {/* Video al cierre de la sección (sin pista de audio: se quitó del archivo) */}
    {/* 
    <section className="page-video" aria-label="Video">
      <video
        className="page-video-el"
        src="/videos/video1.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
      />
    </section> 
    */}
  </FilmPage>
)
export const ProcedimientosPage = () => <FilmPage chapter="selector" title="Procedimientos" />

export function DoctorPage() {
  const s = info('/doctor')
  return (
    <InfoPage title={s.title} lead={s.blurb}>
      <Credentials />
      <Doctor />
    </InfoPage>
  )
}
export function TestimoniosPage() {
  const s = info('/testimonios')
  return (
    <InfoPage title={s.title} lead={s.blurb}>
      <Testimonials />
    </InfoPage>
  )
}
export function ContactoPage() {
  const s = info('/contacto')
  return (
    <InfoPage title={s.title} lead={s.blurb}>
      <Urgent />
      <Location />
    </InfoPage>
  )
}
export function PreguntasPage() {
  const s = info('/preguntas')
  return (
    <InfoPage title={s.title} lead={s.blurb}>
      <Faq />
    </InfoPage>
  )
}
