// src/lib/utils.ts

import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatMatchTime(timestamp: number, timezone: string = 'UTC'): string {
  try {
    return new Date(timestamp * 1000).toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: timezone,
    })
  } catch {
    return '--:--'
  }
}

export function formatMatchDate(timestamp: number): string {
  const date = new Date(timestamp * 1000)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'

  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export function formatFullDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function getMatchStatusLabel(status: { short: string; long: string; timer?: number | null }): {
  label: string
  color: string
  isLive: boolean
} {
  switch (status.short) {
    case 'LIVE':
    case '1H':
    case '2H':
    case 'ET':
      return {
        label: status.timer ? `${status.timer}'` : 'LIVE',
        color: 'text-red-400',
        isLive: true,
      }
    case 'HT':
      return { label: 'HT', color: 'text-yellow-400', isLive: true }
    case 'FT':
    case 'AET':
      return { label: 'FT', color: 'text-gray-400', isLive: false }
    case 'NS':
      return { label: 'Upcoming', color: 'text-blue-400', isLive: false }
    case 'CANC':
      return { label: 'Cancelled', color: 'text-gray-500', isLive: false }
    case 'PST':
      return { label: 'Postponed', color: 'text-orange-400', isLive: false }
    default:
      return { label: status.short, color: 'text-gray-400', isLive: false }
  }
}

export function getLeagueShortName(leagueId: number): string {
  const map: Record<number, string> = {
    48: 'URC',
    20: 'TOP 14',
    31: 'Six Nations',
    25: 'Rugby Championship',
    1: 'World Cup',
    32: 'Autumn Nations',
  }
  return map[leagueId] || 'Rugby'
}

export function getLeagueColor(leagueId: number): string {
  const map: Record<number, string> = {
    48: '#1a6bf2',   // URC - blue
    20: '#e63946',   // TOP 14 - red
    31: '#ffffff',   // Six Nations - white
    25: '#f59e0b',   // Rugby Championship - gold
    1: '#10b981',    // World Cup - green
    32: '#8b5cf6',   // Autumn Nations - purple
  }
  return map[leagueId] || '#3b82f6'
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? `${count} ${singular}` : `${count} ${plural || singular + 's'}`
}

export function getFlagUrl(countryCode: string): string {
  return `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`
}
