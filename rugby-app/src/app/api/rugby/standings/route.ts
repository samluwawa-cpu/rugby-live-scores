// src/app/api/rugby/standings/route.ts
import { NextResponse } from 'next/server'
import { getStandings, LEAGUE_IDS, CURRENT_SEASON } from '@/lib/api'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const leagueId = parseInt(searchParams.get('league') || '0', 10)

  if (!leagueId) {
    // Return all major leagues
    try {
      const [urc, top14] = await Promise.allSettled([
        getStandings(LEAGUE_IDS.URC, CURRENT_SEASON),
        getStandings(LEAGUE_IDS.TOP14, CURRENT_SEASON),
      ])
      return NextResponse.json({
        urc: urc.status === 'fulfilled' ? urc.value : [],
        top14: top14.status === 'fulfilled' ? top14.value : [],
        timestamp: Date.now(),
      })
    } catch (error) {
      return NextResponse.json({ error: 'Failed to fetch standings' }, { status: 500 })
    }
  }

  try {
    const standings = await getStandings(leagueId, CURRENT_SEASON)
    return NextResponse.json({ standings, timestamp: Date.now() })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch standings' }, { status: 500 })
  }
}

export const revalidate = 600
