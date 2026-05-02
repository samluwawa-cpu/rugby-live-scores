'use client'
// src/components/ui/MatchCard.tsx

import Image from 'next/image'
import Link from 'next/link'
import { Match } from '@/types/rugby'
import { formatMatchTime, formatMatchDate, getMatchStatusLabel, getLeagueShortName, getLeagueColor } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface MatchCardProps {
  match: Match
  compact?: boolean
}

function TeamLogo({ logo, name, size = 40 }: { logo: string; name: string; size?: number }) {
  if (!logo) {
    return (
      <div
        className="team-logo-fallback rounded-full flex items-center justify-center text-xs font-bold"
        style={{ width: size, height: size, flexShrink: 0 }}
      >
        {name.slice(0, 3).toUpperCase()}
      </div>
    )
  }
  return (
    <div style={{ width: size, height: size, flexShrink: 0, position: 'relative' }}>
      <Image
        src={logo}
        alt={name}
        fill
        className="object-contain"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        unoptimized
      />
    </div>
  )
}

export function MatchCard({ match, compact = false }: MatchCardProps) {
  const status = getMatchStatusLabel(match.status)
  const leagueName = getLeagueShortName(match.league.id)
  const leagueColor = getLeagueColor(match.league.id)

  const homeScore = match.scores?.home ?? null
  const awayScore = match.scores?.away ?? null
  const hasScore = homeScore !== null && awayScore !== null
  const matchStarted = match.status.short !== 'NS'

  return (
    <Link href={`/match/${match.id}`} className="block">
      <div
        className="match-card glass-card p-4 rounded-xl"
        style={{ background: 'var(--bg-card)' }}
      >
        {/* League + Status header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {match.league.logo && (
              <div style={{ width: 16, height: 16, position: 'relative', flexShrink: 0 }}>
                <Image src={match.league.logo} alt={match.league.name} fill className="object-contain" unoptimized />
              </div>
            )}
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: leagueColor, fontFamily: 'var(--font-display)' }}
            >
              {leagueName}
            </span>
            {match.league.round && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                · {match.league.round}
              </span>
            )}
          </div>

          {status.isLive ? (
            <div className="flex items-center gap-1.5 live-badge bg-red-500/10 px-2 py-0.5 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 live-badge" />
              <span className="text-xs font-bold text-red-400">{status.label}</span>
            </div>
          ) : match.status.short === 'NS' ? (
            <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              <span>{formatMatchDate(match.timestamp)}</span>
              <span className="ml-1 font-medium">{formatMatchTime(match.timestamp)}</span>
            </div>
          ) : (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/5" style={{ color: 'var(--text-secondary)' }}>
              {status.label}
            </span>
          )}
        </div>

        {/* Teams + Score */}
        <div className="flex items-center gap-3">
          {/* Home team */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <TeamLogo logo={match.teams.home.logo} name={match.teams.home.name} size={compact ? 36 : 48} />
            <span
              className="text-sm font-semibold text-center leading-tight"
              style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: compact ? '0.8rem' : '0.9rem' }}
            >
              {match.teams.home.name}
            </span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-1 px-3">
            {matchStarted && hasScore ? (
              <div className="flex items-center gap-2">
                <span
                  className="score-display text-3xl"
                  style={{
                    color: homeScore > awayScore ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontSize: compact ? '1.6rem' : '2rem',
                  }}
                >
                  {homeScore}
                </span>
                <span className="text-lg" style={{ color: 'var(--text-muted)' }}>-</span>
                <span
                  className="score-display text-3xl"
                  style={{
                    color: awayScore > homeScore ? 'var(--text-primary)' : 'var(--text-muted)',
                    fontSize: compact ? '1.6rem' : '2rem',
                  }}
                >
                  {awayScore}
                </span>
              </div>
            ) : (
              <div className="text-center">
                {match.status.short === 'NS' ? (
                  <span className="text-lg font-medium" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-display)' }}>
                    VS
                  </span>
                ) : (
                  <span className="text-lg" style={{ color: 'var(--text-muted)' }}>- -</span>
                )}
              </div>
            )}
          </div>

          {/* Away team */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <TeamLogo logo={match.teams.away.logo} name={match.teams.away.name} size={compact ? 36 : 48} />
            <span
              className="text-sm font-semibold text-center leading-tight"
              style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: compact ? '0.8rem' : '0.9rem' }}
            >
              {match.teams.away.name}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

// Skeleton loader
export function MatchCardSkeleton() {
  return (
    <div className="glass-card p-4 rounded-xl" style={{ background: 'var(--bg-card)' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="skeleton h-3 w-20 rounded" />
        <div className="skeleton h-3 w-16 rounded" />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="skeleton w-12 h-12 rounded-full" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
        <div className="px-3">
          <div className="skeleton h-8 w-16 rounded" />
        </div>
        <div className="flex-1 flex flex-col items-center gap-2">
          <div className="skeleton w-12 h-12 rounded-full" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
      </div>
    </div>
  )
}
