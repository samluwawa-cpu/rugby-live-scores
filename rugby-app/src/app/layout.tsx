// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'RugbyLive | Live Scores, Fixtures & Results',
  description: 'Real-time rugby scores, fixtures, standings and stats for URC, Top 14, and international rugby.',
  keywords: 'rugby, live scores, URC, Top 14, Six Nations, fixtures, standings',
  themeColor: '#050f20',
  openGraph: {
    title: 'RugbyLive',
    description: 'Real-time rugby scores & stats',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
