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

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-busy />}>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<BlogIndex />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="procedimientos" element={<ProceduresIndex />} />
        <Route path="procedimientos/:slug" element={<ProcedurePage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
  )
}
