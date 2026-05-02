// src/app/api/rugby/fixtures/route.ts
import { NextResponse } from 'next/server'
import { getUpcomingFixtures, getRecentResults } from '@/lib/api'

export async function GET() {
  try {
    const [upcoming, results] = await Promise.allSettled([
      getUpcomingFixtures(),
      getRecentResults(),
    ])

    return NextResponse.json({
      upcoming: upcoming.status === 'fulfilled' ? upcoming.value : [],
      results: results.status === 'fulfilled' ? results.value : [],
      timestamp: Date.now(),
    })
  } catch (error) {
    console.error('Fixtures error:', error)
    return NextResponse.json({ upcoming: [], results: [], error: 'Failed to fetch fixtures' }, { status: 500 })
  }
}

export const revalidate = 300
