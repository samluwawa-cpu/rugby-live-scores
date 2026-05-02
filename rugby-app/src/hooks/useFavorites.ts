'use client'
// src/hooks/useFavorites.ts

import { useState, useEffect, useCallback } from 'react'
import { FavouriteTeam } from '@/types/rugby'

const STORAGE_KEY = 'rugby_favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavouriteTeam[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setFavorites(JSON.parse(stored))
    } catch {}
    setLoaded(true)
  }, [])

  const saveFavorites = useCallback((updated: FavouriteTeam[]) => {
    setFavorites(updated)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch {}
  }, [])

  const addFavorite = useCallback((team: FavouriteTeam) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === team.id)) return prev
      const updated = [...prev, team]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const removeFavorite = useCallback((teamId: number) => {
    setFavorites(prev => {
      const updated = prev.filter(f => f.id !== teamId)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const isFavorite = useCallback((teamId: number) => {
    return favorites.some(f => f.id === teamId)
  }, [favorites])

  const toggleFavorite = useCallback((team: FavouriteTeam) => {
    if (isFavorite(team.id)) {
      removeFavorite(team.id)
    } else {
      addFavorite(team)
    }
  }, [isFavorite, addFavorite, removeFavorite])

  return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite, loaded }
}
