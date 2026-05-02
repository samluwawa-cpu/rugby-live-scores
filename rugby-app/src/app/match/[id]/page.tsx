// src/app/match/[id]/page.tsx
import { getMatchDetail, getMatchEvents, getMatchStatistics, getMatchLineups } from '@/lib/api'
import { formatFullDate, formatMatchTime, getMatchStatusLabel, getLeagueShortName, getLeagueColor } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Clock, MapPin } from 'lucide-react'
import { notFound } from 'next/navigation'

export const revalidate = 60

function TeamLogo({ logo, name, size = 56 }: { logo: string; name: string; size?: number }) {
  if (!logo) return (
    <div className="rounded-full flex items-center justify-center text-sm font-bold"
      style={{ width: size, height: size, background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
      {name.slice(0, 3)}
    </div>
  )
  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      <Image src={logo} alt={name} fill className="object-contain" unoptimized />
    </div>
  )
}

function EventIcon({ type }: { type: string }) {
  const icons: Record<string, string> = {
    TRY: '🏉',
    CONVERSION: '⚽',
    PENALTY: 'P',
    DROP_GOAL: 'DG',
    YELLOW_CARD: '🟨',
    RED_CARD: '🟥',
    SUBSTITUTION: '🔄',
  }
  return <span className="text-sm">{icons[type] || '•'}</span>
}

export default async function MatchPage({ params }: { params: { id: string } }) {
  const matchId = parseInt(params.id, 10)
  if (isNaN(matchId)) notFound()

  const [match, events, statistics, lineups] = await Promise.all([
    getMatchDetail(matchId),
    getMatchEvents(matchId),
    getMatchStatistics(matchId),
    getMatchLineups(matchId),
  ])

  if (!match) notFound()

  const status = getMatchStatusLabel(match.status)
  const leagueName = getLeagueShortName(match.league.id)
  const leagueColor = getLeagueColor(match.league.id)
  const homeScore = match.scores?.home ?? 0
  const awayScore = match.scores?.away ?? 0

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <Link href="/" className="flex items-center gap-2 text-sm mb-6 hover:text-white transition-colors" style={{ color: 'var(--text-muted)' }}>
        <ArrowLeft size={16} /> Back to fixtures
      </Link>

      {/* Match header */}
      <div className="glass-card rounded-2xl p-6 mb-6" style={{ background: 'var(--bg-card)' }}>
        {/* League */}
        <div className="flex items-center justify-center gap-2 mb-4">
          {match.league.logo && (
            <div style={{ width: 20, height: 20, position: 'relative' }}>
              <Image src={match.league.logo} alt={match.league.name} fill className="object-contain" unoptimized />
            </div>
          )}
          <span className="text-sm font-bold uppercase tracking-wider" style={{ color: leagueColor, fontFamily: 'var(--font-display)' }}>
            {leagueName}
          </span>
          {match.league.round && <span className="text-sm" style={{ color: 'var(--text-muted)' }}>· {match.league.round}</span>}
        </div>

        {/* Date/Time */}
        <div className="flex items-center justify-center gap-4 text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
          <span className="flex items-center gap-1">
            <Clock size={13} />
            {formatFullDate(match.timestamp)} · {formatMatchTime(match.timestamp)}
          </span>
        </div>

        {/* Teams & Score */}
        <div className="flex items-center justify-center gap-8">
          {/* Home */}
          <div className="flex flex-col items-center gap-3 flex-1">
            <TeamLogo logo={match.teams.home.logo} name={match.teams.home.name} size={72} />
            <span className="text-lg font-bold text-center" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              {match.teams.home.name}
            </span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-2 px-6">
            {match.status.short !== 'NS' ? (
              <div className="flex items-center gap-3">
                <span className="score-display text-5xl sm:text-6xl font-black" style={{ color: homeScore >= awayScore ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {homeScore}
                </span>
                <span className="text-2xl" style={{ color: 'var(--text-muted)' }}>-</span>
                <span className="score-display text-5xl sm:text-6xl font-black" style={{ color: awayScore >= homeScore ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {awayScore}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}>VS</span>
            )}

            {/* Status badge */}
            {status.isLive ? (
              <div className="flex items-center gap-1.5 live-badge bg-red-500/10 px-3 py-1 rounded-full">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-sm font-bold text-red-400">{status.label}</span>
              </div>
            ) : (
              <span className="text-sm font-semibold px-3 py-1 rounded-full bg-white/5" style={{ color: 'var(--text-secondary)' }}>
                {status.label}
              </span>
            )}
          </div>

          {/* Away */}
          <div className="flex flex-col items-center gap-3 flex-1">
            <TeamLogo logo={match.teams.away.logo} name={match.teams.away.name} size={72} />
            <span className="text-lg font-bold text-center" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              {match.teams.away.name}
            </span>
          </div>
        </div>

        {/* Half time scores */}
        {match.scores?.periods && (
          <div className="mt-4 pt-4 border-t flex justify-center gap-8 text-sm" style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}>
            <span>HT: {match.scores.periods.first?.home ?? '-'} - {match.scores.periods.first?.away ?? '-'}</span>
          </div>
        )}
      </div>

      {/* Events Timeline */}
      {events && events.length > 0 && (
        <div className="glass-card rounded-2xl p-6 mb-6" style={{ background: 'var(--bg-card)' }}>
          <h2 className="text-lg font-bold uppercase tracking-wide mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Match Events
          </h2>
          <div className="space-y-2">
            {(events as Array<Record<string, unknown>>).map((event, i) => {
              const isHome = (event.team as Record<string, unknown>)?.id === match.teams.home.id
              return (
                <div key={i} className={`flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-white/3 ${isHome ? '' : 'flex-row-reverse'}`}>
                  <span className="text-xs font-mono font-bold w-8 text-center" style={{ color: 'var(--accent-blue)' }}>
                    {String(event.time || '')}'
                  </span>
                  <EventIcon type={String(event.type || '')} />
                  <div className={`flex-1 ${isHome ? '' : 'text-right'}`}>
                    <span className="text-sm font-medium text-white">{String((event.player as Record<string, unknown>)?.name || '')}</span>
                    {event.detail && (
                      <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{String(event.detail)}</span>
                    )}
                  </div>
                  <div style={{ width: 20, height: 20, position: 'relative', flexShrink: 0 }}>
                    {(event.team as Record<string, unknown>)?.logo && (
                      <Image src={String((event.team as Record<string, unknown>).logo)} alt="" fill className="object-contain" unoptimized />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Statistics */}
      {statistics && (statistics as unknown[]).length > 0 && (
        <div className="glass-card rounded-2xl p-6 mb-6" style={{ background: 'var(--bg-card)' }}>
          <h2 className="text-lg font-bold uppercase tracking-wide mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Match Statistics
          </h2>
          <div className="space-y-3">
            {(statistics as Array<Record<string, unknown>>).map((statGroup, i) => {
              const stats = (statGroup.statistics as Array<Record<string, unknown>>) || []
              return stats.map((stat, j) => {
                const homeVal = parseFloat(String(stat.home || '0').replace('%', '')) || 0
                const awayVal = parseFloat(String(stat.away || '0').replace('%', '')) || 0
                const total = homeVal + awayVal || 1
                return (
                  <div key={`${i}-${j}`} className="space-y-1">
                    <div className="flex justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span>{String(stat.home || '-')}</span>
                      <span className="font-medium uppercase" style={{ color: 'var(--text-muted)' }}>{String(stat.type || '')}</span>
                      <span>{String(stat.away || '-')}</span>
                    </div>
                    <div className="flex gap-1 h-1.5">
                      <div className="flex-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="stats-bar h-full rounded-full" style={{ width: `${(homeVal / total) * 100}%`, background: '#3b82f6', marginLeft: 'auto' }} />
                      </div>
                      <div className="flex-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="stats-bar h-full rounded-full" style={{ width: `${(awayVal / total) * 100}%`, background: '#ef4444' }} />
                      </div>
                    </div>
                  </div>
                )
              })
            })}
          </div>
        </div>
      )}

      {/* Lineups */}
      {lineups && (lineups as unknown[]).length > 0 && (
        <div className="glass-card rounded-2xl p-6 mb-6" style={{ background: 'var(--bg-card)' }}>
          <h2 className="text-lg font-bold uppercase tracking-wide mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Lineups
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {(lineups as Array<Record<string, unknown>>).map((lineup, i) => (
              <div key={i}>
                <div className="flex items-center gap-2 mb-3">
                  {(lineup.team as Record<string, unknown>)?.logo && (
                    <div style={{ width: 20, height: 20, position: 'relative' }}>
                      <Image src={String((lineup.team as Record<string, unknown>).logo)} alt="" fill className="object-contain" unoptimized />
                    </div>
                  )}
                  <span className="text-sm font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                    {String((lineup.team as Record<string, unknown>)?.name || '')}
                  </span>
                </div>
                <div className="space-y-1">
                  {((lineup.startXV || lineup.startingXI || []) as Array<Record<string, unknown>>).map((player, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm py-1">
                      <span className="w-5 text-xs font-mono text-center" style={{ color: 'var(--text-muted)' }}>
                        {String((player as Record<string, unknown>).number || j + 1)}
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>{String((player as Record<string, unknown>).name || '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No detail available */}
      {(!events || events.length === 0) && (!statistics || (statistics as unknown[]).length === 0) && (
        <div className="glass-card rounded-2xl p-8 text-center" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
          Detailed match data will appear here once available.
        </div>
      )}
    </div>
  )
}
