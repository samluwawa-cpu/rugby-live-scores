// src/app/standings/page.tsx
import { getStandings, LEAGUE_IDS, CURRENT_SEASON } from '@/lib/api'
import { Standing } from '@/types/rugby'
import Image from 'next/image'
import Link from 'next/link'
import { Trophy } from 'lucide-react'

export const revalidate = 600

function StandingsTable({ standings, leagueName, leagueColor }: {
  standings: Standing[]
  leagueName: string
  leagueColor: string
}) {
  if (!standings || standings.length === 0) {
    return (
      <div className="glass-card rounded-xl p-8 text-center mb-8" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
        Standings for {leagueName} not available. Add your API key to see live data.
      </div>
    )
  }

  return (
    <div className="glass-card rounded-xl overflow-hidden mb-8" style={{ background: 'var(--bg-card)' }}>
      <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: 'var(--border-color)', background: `${leagueColor}15` }}>
        <Trophy size={16} style={{ color: leagueColor }} />
        <h2 className="font-bold text-base uppercase tracking-wide" style={{ fontFamily: 'var(--font-display)', color: leagueColor }}>
          {leagueName}
        </h2>
        <span className="text-xs ml-auto" style={{ color: 'var(--text-muted)' }}>Season {CURRENT_SEASON}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
              {['#', 'Team', 'P', 'W', 'L', 'D', 'PF', 'PA', '+/-', 'Pts'].map((h, i) => (
                <th key={h} className={`py-2 px-3 text-xs font-semibold uppercase tracking-wider ${i > 1 ? 'text-center hidden sm:table-cell' : i === 1 ? 'text-left' : 'text-center'}`}
                  style={{ color: 'var(--text-muted)' }}>
                  {h}
                </th>
              ))}
              <th className="py-2 px-3 text-center text-xs font-semibold uppercase tracking-wider sm:hidden" style={{ color: 'var(--text-muted)' }}>Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((row, i) => {
              const pos = row.position || i + 1
              return (
                <tr
                  key={row.team?.id || i}
                  className="hover:bg-white/3 transition-colors"
                  style={{ borderBottom: i < standings.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
                >
                  <td className="py-3 px-3 text-center">
                    <span
                      className="text-xs font-bold w-6 h-6 inline-flex items-center justify-center rounded"
                      style={{
                        color: pos <= 4 ? leagueColor : 'var(--text-muted)',
                        background: pos <= 4 ? `${leagueColor}20` : 'transparent',
                      }}
                    >
                      {pos}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <Link href={`/teams/${row.team?.id}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                      {row.team?.logo ? (
                        <div style={{ width: 24, height: 24, position: 'relative', flexShrink: 0 }}>
                          <Image src={row.team.logo} alt={row.team.name} fill className="object-contain" unoptimized />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs" style={{ background: 'var(--bg-secondary)' }}>
                          {row.team?.name?.slice(0, 2)}
                        </div>
                      )}
                      <span className="font-medium text-white truncate max-w-32 sm:max-w-none">{row.team?.name}</span>
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{row.played ?? row.games ?? '-'}</td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell" style={{ color: '#10b981' }}>{row.won ?? '-'}</td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell" style={{ color: '#ef4444' }}>{row.lost ?? '-'}</td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell" style={{ color: 'var(--text-muted)' }}>{row.drawn ?? '-'}</td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{row.pointsFor ?? '-'}</td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell" style={{ color: 'var(--text-secondary)' }}>{row.pointsAgainst ?? '-'}</td>
                  <td className="py-3 px-3 text-center hidden sm:table-cell">
                    <span style={{ color: (row.pointsDiff ?? 0) >= 0 ? '#10b981' : '#ef4444' }}>
                      {(row.pointsDiff ?? 0) >= 0 ? '+' : ''}{row.pointsDiff ?? '-'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="font-bold text-white">{row.points ?? '-'}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default async function StandingsPage() {
  const [urc, top14] = await Promise.allSettled([
    getStandings(LEAGUE_IDS.URC, CURRENT_SEASON),
    getStandings(LEAGUE_IDS.TOP14, CURRENT_SEASON),
  ])

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Trophy size={24} style={{ color: '#3b82f6' }} />
        <h1 className="text-3xl font-black uppercase tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>
          League Standings
        </h1>
      </div>

      <StandingsTable
        standings={urc.status === 'fulfilled' ? urc.value : []}
        leagueName="United Rugby Championship"
        leagueColor="#1a6bf2"
      />

      <StandingsTable
        standings={top14.status === 'fulfilled' ? top14.value : []}
        leagueName="Top 14"
        leagueColor="#e63946"
      />

      <div className="text-xs text-center mt-4" style={{ color: 'var(--text-muted)' }}>
        Standings update every 10 minutes · Season {CURRENT_SEASON}
      </div>
    </div>
  )
}
