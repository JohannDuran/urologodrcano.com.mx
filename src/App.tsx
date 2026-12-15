import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

// El blog se carga solo cuando se visita
const BlogIndex = lazy(() => import('@/pages/BlogIndex').then((m) => ({ default: m.BlogIndex })))
const BlogPost = lazy(() => import('@/pages/BlogPost').then((m) => ({ default: m.BlogPost })))
// Páginas informativas de procedimientos
const ProceduresIndex = lazy(() => import('@/pages/ProceduresIndex').then((m) => ({ default: m.ProceduresIndex })))
const ProcedurePage = lazy(() => import('@/pages/ProcedurePage').then((m) => ({ default: m.ProcedurePage })))

// Una página por sección (cada una carga su propio motor 3D solo cuando se visita)
const sec = (name: string) => lazy(() => import('@/pages/sections').then((m) => ({ default: m[name as keyof typeof m] as React.ComponentType })))
const EnfoquePage = sec('EnfoquePage')
const CirugiaPage = sec('CirugiaPage')
const PadecimientosPage = sec('PadecimientosPage')
const ProcedimientosPage = sec('ProcedimientosPage')
const DoctorPage = sec('DoctorPage')
const TestimoniosPage = sec('TestimoniosPage')
const ContactoPage = sec('ContactoPage')
const PreguntasPage = sec('PreguntasPage')

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-busy />}>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<BlogIndex />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="enfoque" element={<EnfoquePage />} />
        <Route path="cirugia" element={<CirugiaPage />} />
        <Route path="padecimientos" element={<PadecimientosPage />} />
        <Route path="procedimientos" element={<ProcedimientosPage />} />
        <Route path="procedimientos/lista" element={<ProceduresIndex />} />
        <Route path="doctor" element={<DoctorPage />} />
        <Route path="testimonios" element={<TestimoniosPage />} />
        <Route path="contacto" element={<ContactoPage />} />
        <Route path="preguntas" element={<PreguntasPage />} />
        <Route path="procedimientos/:slug" element={<ProcedurePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  )
}
