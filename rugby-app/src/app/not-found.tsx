// src/app/not-found.tsx
import Link from 'next/link'
import { Activity } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-96 flex flex-col items-center justify-center px-4 text-center">
      <Activity size={48} className="mb-4 opacity-30" style={{ color: '#3b82f6' }} />
      <h1 className="text-6xl font-black mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
        404
      </h1>
      <p className="text-lg mb-6" style={{ color: 'var(--text-secondary)' }}>
        Page not found
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg font-semibold text-white transition-opacity hover:opacity-80"
        style={{ background: '#3b82f6', fontFamily: 'var(--font-display)' }}
      >
        Back to Home
      </Link>
    </div>
  )
}
