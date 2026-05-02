'use client'
// src/app/fixtures/page.tsx

import { useState, useEffect } from 'react'
import { MatchCard, MatchCardSkeleton } from '@/components/ui/MatchCard'
import { Match } from '@/types/rugby'
import { Calendar, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tab = 'upcoming' | 'results'

export default function FixturesPage() {
  const [tab, setTab] = useState<Tab>('upcoming')
  const [upcoming, setUpcoming] = useState<Match[]>([])
  const [results, setResults] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/rugby/fixtures')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setUpcoming(data.upcoming || [])
        setResults(data.results || [])
      } catch (e) {
        setError('Unable to load fixtures. Please check your API configuration.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const current = tab === 'upcoming' ? upcoming : results

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-black uppercase tracking-wide mb-6" style={{ fontFamily: 'var(--font-display)' }}>
        Fixtures & Results
      </h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
        {([
          { id: 'upcoming', label: 'Upcoming', icon: Calendar },
          { id: 'results', label: 'Results', icon: CheckCircle },
        ] as const).map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-3 text-sm font-semibold uppercase tracking-wide transition-all border-b-2 -mb-px',
              tab === t.id
                ? 'border-blue-500 text-white'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            )}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <t.icon size={15} />
            {t.label}
            <span
              className="ml-1 text-xs px-1.5 py-0.5 rounded-full"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
            >
              {t.id === 'upcoming' ? upcoming.length : results.length}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      {error && (
        <div className="glass-card rounded-xl p-8 text-center" style={{ background: 'var(--bg-card)', color: '#f59e0b' }}>
          ⚠️ {error}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => <MatchCardSkeleton key={i} />)}
        </div>
      )}

      {!loading && !error && current.length === 0 && (
        <div className="glass-card rounded-xl p-12 text-center" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
          No {tab === 'upcoming' ? 'upcoming fixtures' : 'recent results'} found.
        </div>
      )}

      {!loading && !error && current.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {current.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  )
}
