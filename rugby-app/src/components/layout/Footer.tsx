// src/components/layout/Footer.tsx
import Link from 'next/link'
import { Activity } from 'lucide-react'

export function Footer() {
  return (
    <footer
      className="border-t mt-auto py-8"
      style={{ borderColor: 'var(--border-color)', background: 'var(--bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: 'var(--accent-blue)' }}>
              <Activity size={12} className="text-white" />
            </div>
            <span className="font-black text-sm uppercase" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              Rugby<span style={{ color: 'var(--accent-blue)' }}>Live</span>
            </span>
          </div>

          <div className="flex gap-6 text-sm" style={{ color: 'var(--text-muted)' }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/standings" className="hover:text-white transition-colors">Standings</Link>
            <Link href="/teams" className="hover:text-white transition-colors">Teams</Link>
            <Link href="/fixtures" className="hover:text-white transition-colors">Fixtures</Link>
          </div>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Powered by API-Sports · Data updated in real-time
          </p>
        </div>
      </div>
    </footer>
  )
}
