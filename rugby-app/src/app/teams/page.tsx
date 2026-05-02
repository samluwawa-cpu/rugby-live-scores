// src/app/teams/page.tsx
import { getTeamsByLeague, LEAGUE_IDS, CURRENT_SEASON } from '@/lib/api'
import Image from 'next/image'
import Link from 'next/link'
import { Shield } from 'lucide-react'

export const revalidate = 3600

interface TeamData {
  team: { id: number; name: string; logo: string; country?: string }
  venue?: { name: string; city: string }
}

function TeamCard({ team, venue }: { team: TeamData['team']; venue?: TeamData['venue'] }) {
  return (
    <Link href={`/teams/${team.id}`}>
      <div className="glass-card match-card rounded-xl p-4 flex flex-col items-center gap-3" style={{ background: 'var(--bg-card)' }}>
        {team.logo ? (
          <div style={{ width: 64, height: 64, position: 'relative' }}>
            <Image src={team.logo} alt={team.name} fill className="object-contain" unoptimized />
          </div>
        ) : (
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
            {team.name.slice(0, 3)}
          </div>
        )}
        <div className="text-center">
          <div className="font-bold text-sm leading-tight" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {team.name}
          </div>
          {team.country && (
            <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{team.country}</div>
          )}
          {venue?.city && (
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{venue.city}</div>
          )}
        </div>
      </div>
    </Link>
  )
}

function LeagueSection({ title, teams, color }: {
  title: string
  teams: TeamData[]
  color: string
}) {
  if (!teams || teams.length === 0) return null
  return (
    <section className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Shield size={18} style={{ color }} />
        <h2 className="text-xl font-bold uppercase tracking-wide" style={{ fontFamily: 'var(--font-display)', color }}>
          {title}
        </h2>
        <span className="text-sm ml-2" style={{ color: 'var(--text-muted)' }}>{teams.length} teams</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {teams.map(({ team, venue }) => (
          <TeamCard key={team.id} team={team} venue={venue} />
        ))}
      </div>
    </section>
  )
}

export default async function TeamsPage() {
  const [urcTeams, top14Teams] = await Promise.allSettled([
    getTeamsByLeague(LEAGUE_IDS.URC, CURRENT_SEASON),
    getTeamsByLeague(LEAGUE_IDS.TOP14, CURRENT_SEASON),
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Shield size={24} style={{ color: '#3b82f6' }} />
        <h1 className="text-3xl font-black uppercase tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>
          Teams
        </h1>
      </div>

      <LeagueSection
        title="United Rugby Championship"
        teams={(urcTeams.status === 'fulfilled' ? urcTeams.value : []) as TeamData[]}
        color="#1a6bf2"
      />

      <LeagueSection
        title="Top 14"
        teams={(top14Teams.status === 'fulfilled' ? top14Teams.value : []) as TeamData[]}
        color="#e63946"
      />

      {(urcTeams.status === 'rejected' || (urcTeams.status === 'fulfilled' && !urcTeams.value.length)) &&
       (top14Teams.status === 'rejected' || (top14Teams.status === 'fulfilled' && !top14Teams.value.length)) && (
        <div className="glass-card rounded-xl p-12 text-center" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
          <Shield size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg font-semibold mb-2">No team data available</p>
          <p className="text-sm">Add your RUGBY_API_KEY to see teams from all competitions.</p>
        </div>
      )}
    </div>
  )
}
