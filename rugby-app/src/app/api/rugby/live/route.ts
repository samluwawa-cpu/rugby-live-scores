// src/app/api/rugby/live/route.ts
import { NextResponse } from 'next/server'
import { getLiveMatches } from '@/lib/api'

export async function GET() {
  try {
    const matches = await getLiveMatches()
    return NextResponse.json({ matches, timestamp: Date.now() })
  } catch (error) {
    console.error('Live matches error:', error)
    return NextResponse.json({ matches: [], error: 'Failed to fetch live matches' }, { status: 500 })
  }
}

export const revalidate = 60
