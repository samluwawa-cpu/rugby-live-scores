// src/types/rugby.ts

export interface Team {
  id: number
  name: string
  logo: string
  country?: string
}

export interface League {
  id: number
  name: string
  logo: string
  country?: string
  season?: number
  round?: string
}

export interface Score {
  home: number | null
  away: number | null
}

export interface Periods {
  first: Score
  second: Score
  overtime?: Score | null
}

export interface Match {
  id: number
  date: string
  time?: string
  timestamp: number
  timezone: string
  week?: string | null
  status: {
    short: string
    long: string
    timer?: number | null
  }
  league: League
  teams: {
    home: Team
    away: Team
  }
  scores: {
    home: number | null
    away: number | null
    periods?: Periods
  }
}

export interface Standing {
  position: number
  team: Team
  points: number
  played: number
  won: number
  lost: number
  drawn: number
  pointsFor: number
  pointsAgainst: number
  pointsDiff: number
  bonusPoints?: number
  form?: string
}

export interface Player {
  id: number
  name: string
  firstname?: string
  lastname?: string
  age?: number
  height?: string
  weight?: string
  photo?: string
  nationality?: string
  position?: string
  number?: number
}

export interface MatchEvent {
  time: number
  type: string // TRY, CONVERSION, PENALTY, DROP_GOAL, YELLOW_CARD, RED_CARD, SUBSTITUTION
  team: Team
  player?: Player
  assist?: Player
  detail?: string
}

export interface MatchStats {
  team: Team
  stats: {
    possession?: string
    territory?: string
    tackles?: string
    tacklesMissed?: string
    penalties?: string
    lineouts?: string
    scrums?: string
    tries?: string
    conversions?: string
    kicks?: string
    passes?: string
    carries?: string
    metres?: string
  }
}

export interface MatchLineup {
  team: Team
  formation?: string
  startXV: Player[]
  substitutes: Player[]
}

export interface MatchDetail extends Match {
  events: MatchEvent[]
  statistics: MatchStats[]
  lineups: MatchLineup[]
}

export type CompetitionId = 'URC' | 'TOP14' | 'INTERNATIONAL'

export interface Competition {
  id: number
  name: string
  shortName: CompetitionId | string
  logo: string
  country: string
  season: number
}

// API-Sports response wrapper
export interface ApiResponse<T> {
  get: string
  parameters: Record<string, string>
  errors: string[] | Record<string, string>
  results: number
  paging: {
    current: number
    total: number
  }
  response: T[]
}

export interface FavouriteTeam {
  id: number
  name: string
  logo: string
  leagueId: number
}
