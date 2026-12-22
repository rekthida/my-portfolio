import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-shell grid min-h-[70vh] place-items-center text-center">
      <div><p className="text-7xl font-bold" style={{ color: 'var(--primary)' }}>404</p><h1 className="mt-4 text-3xl font-bold">Page Not Found</h1><p className="mt-3 text-muted">The page you're looking for doesn't exist.</p><Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-white" style={{ background: 'var(--primary)' }}><ArrowLeft size={18} /> Back to Home</Link></div>
    </section>
  )
}
