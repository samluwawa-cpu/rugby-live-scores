// src/app/api/rugby/search/route.ts
import { NextResponse } from 'next/server'
import { searchTeams, searchPlayers } from '@/lib/api'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('q')?.trim()

  if (!query || query.length < 2) {
    return NextResponse.json({ teams: [], players: [], error: 'Query too short' }, { status: 400 })
  }

  try {
    const [teams, players] = await Promise.allSettled([
      searchTeams(query),
      searchPlayers(query),
    ])

    return NextResponse.json({
      teams: teams.status === 'fulfilled' ? teams.value : [],
      players: players.status === 'fulfilled' ? players.value : [],
      query,
      timestamp: Date.now(),
    })
  } catch (error) {
    return NextResponse.json({ teams: [], players: [], error: 'Search failed' }, { status: 500 })
  }
}
