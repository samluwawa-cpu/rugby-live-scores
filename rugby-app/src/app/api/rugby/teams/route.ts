// src/app/api/rugby/teams/route.ts
import { NextResponse } from 'next/server'
import { getTeamsByLeague, getTeamById, searchTeams, LEAGUE_IDS, CURRENT_SEASON } from '@/lib/api'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const teamId = searchParams.get('id')
  const leagueId = searchParams.get('league')
  const search = searchParams.get('search')

  try {
    if (teamId) {
      const team = await getTeamById(parseInt(teamId, 10))
      return NextResponse.json({ team, timestamp: Date.now() })
    }

    if (search) {
      const teams = await searchTeams(search)
      return NextResponse.json({ teams, timestamp: Date.now() })
    }

    if (leagueId) {
      const teams = await getTeamsByLeague(parseInt(leagueId, 10), CURRENT_SEASON)
      return NextResponse.json({ teams, timestamp: Date.now() })
    }

    // Return all teams from supported leagues
    const [urcTeams, top14Teams] = await Promise.allSettled([
      getTeamsByLeague(LEAGUE_IDS.URC, CURRENT_SEASON),
      getTeamsByLeague(LEAGUE_IDS.TOP14, CURRENT_SEASON),
    ])

    return NextResponse.json({
      urc: urcTeams.status === 'fulfilled' ? urcTeams.value : [],
      top14: top14Teams.status === 'fulfilled' ? top14Teams.value : [],
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Teams error:', error)
    return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 })
  }
}

export const revalidate = 3600
