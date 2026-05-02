'use client'
// src/components/ui/SearchModal.tsx

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, Users, Shield } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface SearchResult {
  teams: Array<{ id: number; name: string; logo: string; country?: string }>
  players: Array<{ id: number; name: string; photo?: string; position?: string }>
}

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult>({ teams: [], players: [] })
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setQuery('')
      setResults({ teams: [], players: [] })
    }
  }, [open])

  const doSearch = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults({ teams: [], players: [] })
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/rugby/search?q=${encodeURIComponent(q)}`)
      const data = await res.json()
      setResults(data)
    } catch {
      setResults({ teams: [], players: [] })
    } finally {
      setLoading(false)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setQuery(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => doSearch(val), 400)
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!open) return null

  const hasResults = results.teams.length > 0 || results.players.length > 0

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-full max-w-xl rounded-2xl overflow-hidden"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search teams or players..."
            className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500"
            style={{ fontFamily: 'var(--font-body)' }}
          />
          {loading && (
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          )}
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {!hasResults && query.length >= 2 && !loading && (
            <div className="p-8 text-center" style={{ color: 'var(--text-muted)' }}>
              No results found for "{query}"
            </div>
          )}

          {!hasResults && query.length < 2 && (
            <div className="p-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              Type to search for teams or players
            </div>
          )}

          {results.teams.length > 0 && (
            <div className="p-2">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <Shield size={12} /> Teams
              </div>
              {results.teams.map((team: { id: number; name: string; logo: string; country?: string }) => (
                <Link
                  key={team.id}
                  href={`/teams/${team.id}`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {team.logo ? (
                    <div style={{ width: 28, height: 28, position: 'relative', flexShrink: 0 }}>
                      <Image src={team.logo} alt={team.name} fill className="object-contain" unoptimized />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                      {team.name.slice(0, 2)}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-medium text-white">{team.name}</div>
                    {team.country && <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{team.country}</div>}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {results.players.length > 0 && (
            <div className="p-2">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                <Users size={12} /> Players
              </div>
              {results.players.map((player: { id: number; name: string; photo?: string; position?: string }) => (
                <div
                  key={player.id}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {player.photo ? (
                    <div style={{ width: 28, height: 28, position: 'relative', flexShrink: 0, borderRadius: '50%', overflow: 'hidden' }}>
                      <Image src={player.photo} alt={player.name} fill className="object-cover" unoptimized />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                      {player.name.slice(0, 2)}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-medium text-white">{player.name}</div>
                    {player.position && <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{player.position}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
