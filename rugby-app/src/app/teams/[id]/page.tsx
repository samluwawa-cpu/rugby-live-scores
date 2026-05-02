// src/app/teams/[id]/page.tsx
import { getTeamById, getFixturesByLeague, CURRENT_SEASON } from '@/lib/api'
import { MatchCard } from '@/components/ui/MatchCard'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin, Users } from 'lucide-react'
import { notFound } from 'next/navigation'

export const revalidate = 3600

export default async function TeamPage({ params }: { params: { id: string } }) {
  const teamId = parseInt(params.id, 10)
  if (isNaN(teamId)) notFound()

  const teamData = await getTeamById(teamId) as Record<string, unknown> | null
  if (!teamData) notFound()

  const team = (teamData.team || teamData) as { id: number; name: string; logo: string; country?: string; founded?: number; national?: boolean }
  const venue = (teamData.venue || {}) as { name?: string; city?: string; capacity?: number; surface?: string; image?: string }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/teams" className="flex items-center gap-2 text-sm mb-6 hover:text-white transition-colors" style={{ color: 'var(--text-muted)' }}>
        <ArrowLeft size={16} /> All Teams
      </Link>

      {/* Team header */}
      <div className="glass-card rounded-2xl p-6 mb-6" style={{ background: 'var(--bg-card)' }}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {team.logo ? (
            <div style={{ width: 96, height: 96, position: 'relative', flexShrink: 0 }}>
              <Image src={team.logo} alt={team.name} fill className="object-contain" unoptimized />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-black"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', fontFamily: 'var(--font-display)' }}>
              {team.name?.slice(0, 3)}
            </div>
          )}

          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-3xl font-black uppercase tracking-wide mb-1" style={{ fontFamily: 'var(--font-display)' }}>
              {team.name}
            </h1>
            {team.country && (
              <p className="text-base" style={{ color: 'var(--text-secondary)' }}>{team.country}</p>
            )}
            {team.founded && (
              <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Founded {team.founded}</p>
            )}
          </div>
        </div>

        {/* Venue info */}
        {venue?.name && (
          <div className="mt-4 pt-4 border-t flex flex-wrap gap-4" style={{ borderColor: 'var(--border-color)' }}>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <MapPin size={14} />
              <span>{venue.name}{venue.city ? `, ${venue.city}` : ''}</span>
            </div>
            {venue.capacity && (
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <Users size={14} />
                <span>Capacity: {venue.capacity.toLocaleString()}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Venue image */}
      {venue?.image && (
        <div className="glass-card rounded-xl overflow-hidden mb-6" style={{ background: 'var(--bg-card)' }}>
          <div style={{ position: 'relative', height: 200 }}>
            <Image src={venue.image} alt={venue.name || 'Stadium'} fill className="object-cover" unoptimized />
          </div>
        </div>
      )}

      {/* Placeholder for fixtures/stats */}
      <div className="glass-card rounded-xl p-8 text-center" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
        <p>Team fixtures and stats available with full API access.</p>
        <p className="text-sm mt-2">Configure your RUGBY_API_KEY for complete data.</p>
      </div>
    </div>
  )
}
