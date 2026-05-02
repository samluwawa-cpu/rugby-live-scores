'use client'
// src/components/layout/Navigation.tsx

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Menu, X, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SearchModal } from '@/components/ui/SearchModal'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/standings', label: 'Standings' },
  { href: '/teams', label: 'Teams' },
  { href: '/fixtures', label: 'Fixtures' },
]

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <nav
        className="sticky top-0 z-50 border-b"
        style={{
          background: 'rgba(5, 15, 32, 0.95)',
          backdropFilter: 'blur(20px)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--accent-blue)' }}
              >
                <Activity size={16} className="text-white" />
              </div>
              <span
                className="text-xl font-black tracking-tight uppercase"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
              >
                Rugby<span style={{ color: 'var(--accent-blue)' }}>Live</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                    pathname === link.href
                      ? 'text-white bg-blue-600/20 border border-blue-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  )}
                  style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em', fontSize: '0.9rem' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg transition-colors text-slate-400 hover:text-white hover:bg-white/5"
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="md:hidden pb-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <div className="pt-3 flex flex-col gap-1">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'px-4 py-3 rounded-lg text-sm font-medium transition-all',
                      pathname === link.href
                        ? 'text-white bg-blue-600/20'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    )}
                    style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
