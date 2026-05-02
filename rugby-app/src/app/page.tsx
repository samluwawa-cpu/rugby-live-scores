// src/app/page.tsx
import { Suspense } from 'react'
import { getLiveMatches, getUpcomingFixtures, getRecentResults, LEAGUE_IDS } from '@/lib/api'
import { MatchCard, MatchCardSkeleton } from '@/components/ui/MatchCard'
import { Activity, Clock, CheckCircle, ChevronRight } from 'lucide-react'
import Link from 'next/link'

function SectionHeader({ title, icon: Icon, href, color = '#3b82f6' }: {
  title: string
  icon: React.ElementType
  href?: string
  color?: string
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Icon size={18} style={{ color }} />
        <h2
          className="text-xl font-bold uppercase tracking-wide"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
        >
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="flex items-center gap-1 text-sm transition-colors hover:text-white"
          style={{ color: 'var(--text-muted)' }}
        >
          View all <ChevronRight size={14} />
        </Link>
      )}
    </div>
  )
}

async function LiveSection() {
  const liveMatches = await getLiveMatches()

  if (liveMatches.length === 0) return null

  return (
    <section className="mb-10">
      <SectionHeader title="Live Now" icon={Activity} color="#ef4444" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {liveMatches.map(match => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </section>
  )
}

async function UpcomingSection() {
  const upcoming = await getUpcomingFixtures()

  return (
    <section className="mb-10">
      <SectionHeader title="Upcoming Fixtures" icon={Clock} href="/fixtures" color="#3b82f6" />
      {upcoming.length === 0 ? (
        <div
          className="glass-card p-8 rounded-xl text-center"
          style={{ color: 'var(--text-muted)' }}
        >
          No upcoming fixtures found. Check back soon.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcoming.slice(0, 9).map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </section>
  )
}

async function ResultsSection() {
  const results = await getRecentResults()

  return (
    <section className="mb-10">
      <SectionHeader title="Recent Results" icon={CheckCircle} href="/fixtures" color="#10b981" />
      {results.length === 0 ? (
        <div
          className="glass-card p-8 rounded-xl text-center"
          style={{ color: 'var(--text-muted)' }}
        >
          No recent results available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.slice(0, 6).map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </section>
  )
}

function LoadingGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MatchCardSkeleton key={i} />
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1
          className="text-4xl sm:text-6xl font-black uppercase tracking-tight mb-2"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
        >
          Rugby <span style={{ color: '#3b82f6' }}>Live</span> Scores
        </h1>
        <p className="text-base sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
          Real-time scores · URC · Top 14 · International Rugby
        </p>
      </div>

      {/* Competition badges */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {[
          { name: 'United Rugby Championship', color: '#1a6bf2', id: LEAGUE_IDS.URC },
          { name: 'Top 14', color: '#e63946', id: LEAGUE_IDS.TOP14 },
          { name: 'Six Nations', color: '#ffffff', id: LEAGUE_IDS.SIX_NATIONS },
          { name: 'Rugby Championship', color: '#f59e0b', id: LEAGUE_IDS.RUGBY_CHAMPIONSHIP },
        ].map(comp => (
          <Link
            key={comp.id}
            href={`/fixtures?league=${comp.id}`}
            className="px-3 py-1.5 rounded-full text-sm font-semibold transition-all hover:opacity-80"
            style={{
              background: `${comp.color}15`,
              border: `1px solid ${comp.color}40`,
              color: comp.color,
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.05em',
            }}
          >
            {comp.name}
          </Link>
        ))}
      </div>

      {/* Live matches */}
      <Suspense fallback={null}>
        <LiveSection />
      </Suspense>

      {/* Upcoming */}
      <Suspense
        fallback={
          <section className="mb-10">
            <SectionHeader title="Upcoming Fixtures" icon={Clock} color="#3b82f6" />
            <LoadingGrid count={6} />
          </section>
        }
      >
        <UpcomingSection />
      </Suspense>

      {/* Results */}
      <Suspense
        fallback={
          <section className="mb-10">
            <SectionHeader title="Recent Results" icon={CheckCircle} color="#10b981" />
            <LoadingGrid count={6} />
          </section>
        }
      >
        <ResultsSection />
      </Suspense>
    </div>
  )
}
