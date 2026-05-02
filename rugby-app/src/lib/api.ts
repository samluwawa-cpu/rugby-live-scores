// src/lib/api.ts
// Rugby API via api-sports.io

import { ApiResponse, Match, Standing, Player, MatchDetail } from '@/types/rugby'

const API_KEY = process.env.RUGBY_API_KEY || ''
const API_BASE = process.env.RUGBY_API_BASE || 'https://v1.rugby.api-sports.io'

// League IDs from api-sports.io Rugby API
export const LEAGUE_IDS = {
  URC: 48,           // United Rugby Championship
  TOP14: 20,         // French Top 14
  SIX_NATIONS: 31,   // Six Nations
  RUGBY_CHAMPIONSHIP: 25, // The Rugby Championship (ARG, AUS, NZL, RSA)
  WORLD_CUP: 1,      // Rugby World Cup
  AUTUMN_NATIONS: 32, // Autumn Nations Series
} as const

export const CURRENT_SEASON = 2024

const cache = new Map<string, { data: unknown; timestamp: number }>()

function getCacheDuration(type: 'live' | 'fixtures' | 'standings' | 'teams'): number {
  switch (type) {
    case 'live': return 60 * 1000          // 1 minute
    case 'fixtures': return 5 * 60 * 1000  // 5 minutes
    case 'standings': return 10 * 60 * 1000 // 10 minutes
    case 'teams': return 60 * 60 * 1000    // 1 hour
    default: return 5 * 60 * 1000
  }
}

async function fetchRugbyAPI<T>(
  endpoint: string,
  params: Record<string, string | number> = {},
  cacheType: 'live' | 'fixtures' | 'standings' | 'teams' = 'fixtures'
): Promise<T[]> {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => searchParams.set(k, String(v)))
  const cacheKey = `${endpoint}?${searchParams.toString()}`
  
  const cached = cache.get(cacheKey)
  if (cached && Date.now() - cached.timestamp < getCacheDuration(cacheType)) {
    return cached.data as T[]
  }

  if (!API_KEY) {
    console.warn('No RUGBY_API_KEY set — returning empty data')
    return []
  }

  try {
    const url = `${API_BASE}/${endpoint}?${searchParams.toString()}`
    const res = await fetch(url, {
      headers: {
        'x-apisports-key': API_KEY,
        'x-rapidapi-key': API_KEY,
      },
      next: { revalidate: Math.floor(getCacheDuration(cacheType) / 1000) },
    })

    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`)
    }

    const json: ApiResponse<T> = await res.json()

    if (json.errors && Object.keys(json.errors).length > 0) {
      console.error('Rugby API errors:', json.errors)
      return []
    }

    const result = json.response || []
    cache.set(cacheKey, { data: result, timestamp: Date.now() })
    return result
  } catch (err) {
    console.error(`Failed to fetch ${endpoint}:`, err)
    return []
  }
}

// ─── Live Matches ────────────────────────────────────────────────
export async function getLiveMatches(): Promise<Match[]> {
  return fetchRugbyAPI<Match>('games', { live: 'all' }, 'live')
}

// ─── Fixtures by League ──────────────────────────────────────────
export async function getFixturesByLeague(
  leagueId: number,
  season: number = CURRENT_SEASON,
  options: { next?: number; last?: number; date?: string } = {}
): Promise<Match[]> {
  const params: Record<string, string | number> = { league: leagueId, season }
  if (options.next) params.next = options.next
  if (options.last) params.last = options.last
  if (options.date) params.date = options.date
  return fetchRugbyAPI<Match>('games', params)
}

// ─── All Upcoming Fixtures ───────────────────────────────────────
export async function getUpcomingFixtures(): Promise<Match[]> {
  const today = new Date().toISOString().split('T')[0]
  const leagueIds = [LEAGUE_IDS.URC, LEAGUE_IDS.TOP14, LEAGUE_IDS.RUGBY_CHAMPIONSHIP, LEAGUE_IDS.SIX_NATIONS]
  
  const results = await Promise.allSettled(
    leagueIds.map(id => getFixturesByLeague(id, CURRENT_SEASON, { next: 10 }))
  )

  return results
    .filter((r): r is PromiseFulfilledResult<Match[]> => r.status === 'fulfilled')
    .flatMap(r => r.value)
    .filter(m => m.status.short === 'NS')
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(0, 30)
}

// ─── Recent Results ──────────────────────────────────────────────
export async function getRecentResults(): Promise<Match[]> {
  const leagueIds = [LEAGUE_IDS.URC, LEAGUE_IDS.TOP14, LEAGUE_IDS.RUGBY_CHAMPIONSHIP, LEAGUE_IDS.SIX_NATIONS]
  
  const results = await Promise.allSettled(
    leagueIds.map(id => getFixturesByLeague(id, CURRENT_SEASON, { last: 5 }))
  )

  return results
    .filter((r): r is PromiseFulfilledResult<Match[]> => r.status === 'fulfilled')
    .flatMap(r => r.value)
    .filter(m => m.status.short === 'FT' || m.status.short === 'AET')
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 20)
}

// ─── Match Detail ────────────────────────────────────────────────
export async function getMatchDetail(matchId: number): Promise<Match | null> {
  const matches = await fetchRugbyAPI<Match>('games', { id: matchId })
  return matches[0] || null
}

export async function getMatchEvents(matchId: number) {
  return fetchRugbyAPI('games/events', { game: matchId }, 'live')
}

export async function getMatchStatistics(matchId: number) {
  return fetchRugbyAPI('games/statistics', { game: matchId }, 'live')
}

export async function getMatchLineups(matchId: number) {
  return fetchRugbyAPI('games/lineups', { game: matchId })
}

// ─── Standings ───────────────────────────────────────────────────
export async function getStandings(
  leagueId: number,
  season: number = CURRENT_SEASON
): Promise<Standing[]> {
  const data = await fetchRugbyAPI<{ league: { standings: Standing[][] } }>(
    'standings',
    { league: leagueId, season },
    'standings'
  )
  return data[0]?.league?.standings?.[0] || []
}

// ─── Teams ───────────────────────────────────────────────────────
export async function getTeamsByLeague(
  leagueId: number,
  season: number = CURRENT_SEASON
) {
  return fetchRugbyAPI('teams', { league: leagueId, season }, 'teams')
}

export async function getTeamById(teamId: number) {
  const teams = await fetchRugbyAPI('teams', { id: teamId }, 'teams')
  return teams[0] || null
}

// ─── Players ─────────────────────────────────────────────────────
export async function getPlayersByTeam(
  teamId: number,
  season: number = CURRENT_SEASON
): Promise<Player[]> {
  const data = await fetchRugbyAPI<{ player: Player }>('players', { team: teamId, season }, 'teams')
  return data.map((d: Record<string, unknown>) => (d as { player: Player }).player || d)
}

// ─── Search ──────────────────────────────────────────────────────
export async function searchTeams(query: string) {
  return fetchRugbyAPI('teams', { search: query }, 'teams')
}

export async function searchPlayers(query: string) {
  return fetchRugbyAPI('players', { search: query }, 'teams')
}
