// src/app/api/rugby/match/[id]/route.ts
import { NextResponse } from 'next/server'
import { getMatchDetail, getMatchEvents, getMatchStatistics, getMatchLineups } from '@/lib/api'

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const matchId = parseInt(params.id, 10)
  if (isNaN(matchId)) {
    return NextResponse.json({ error: 'Invalid match ID' }, { status: 400 })
  }

  try {
    const [match, events, statistics, lineups] = await Promise.allSettled([
      getMatchDetail(matchId),
      getMatchEvents(matchId),
      getMatchStatistics(matchId),
      getMatchLineups(matchId),
    ])

    return NextResponse.json({
      match: match.status === 'fulfilled' ? match.value : null,
      events: events.status === 'fulfilled' ? events.value : [],
      statistics: statistics.status === 'fulfilled' ? statistics.value : [],
      lineups: lineups.status === 'fulfilled' ? lineups.value : [],
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Match detail error:', error)
    return NextResponse.json({ error: 'Failed to fetch match detail' }, { status: 500 })
  }
}

export const revalidate = 60
