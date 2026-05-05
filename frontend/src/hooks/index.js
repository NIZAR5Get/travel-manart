// src/hooks/useLocalStorage.js
import { useState, useEffect } from 'react'

/**
 * Like useState but persists value to localStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (err) {
      console.error('useLocalStorage error:', err)
    }
  }

  return [storedValue, setValue]
}

// ─────────────────────────────────────────────────────────────

// src/hooks/useDebounce.js
import { useCallback, useRef } from 'react'

/**
 * Returns a debounced version of the provided callback.
 */
export function useDebounce(callback, delay = 300) {
  const timerRef = useRef(null)

  return useCallback((...args) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      callback(...args)
    }, delay)
  }, [callback, delay])
}

// ─────────────────────────────────────────────────────────────

// src/hooks/useFavorites.js
import { useState, useEffect } from 'react'
import { favoritesAPI } from '../api/services'
import { useAuth } from '../context/AuthContext'

/**
 * Manages the user's favorite trips list.
 */
export function useFavorites() {
  const { isAuthenticated } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [favoriteIds, setFavoriteIds] = useState(new Set())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      setFavorites([])
      setFavoriteIds(new Set())
      return
    }
    setLoading(true)
    favoritesAPI.getAll()
      .then(({ data }) => {
        setFavorites(data)
        setFavoriteIds(new Set(data.map(t => t.id)))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  const isFavorited = (tripId) => favoriteIds.has(tripId)

  const toggle = async (tripId) => {
    const { data } = await favoritesAPI.toggle(tripId)
    if (data.is_favorited) {
      setFavoriteIds(prev => new Set([...prev, tripId]))
    } else {
      setFavoriteIds(prev => { const n = new Set(prev); n.delete(tripId); return n })
      setFavorites(prev => prev.filter(t => t.id !== tripId))
    }
    return data
  }

  return { favorites, favoriteIds, isFavorited, toggle, loading }
}
