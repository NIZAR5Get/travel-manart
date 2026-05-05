// src/context/AppContext.jsx
// Tracks global counters: favorites count, notification badge, theme preference
import { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import { favoritesAPI, adminAPI } from '../api/services'
import { useAuth } from './AuthContext'

const AppContext = createContext(null)

const initialState = {
  favoritesCount: 0,
  unreadMessages: 0,
  pendingBookings: 0,
  theme: 'light',
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_FAVORITES_COUNT':  return { ...state, favoritesCount: action.payload }
    case 'SET_UNREAD':           return { ...state, unreadMessages: action.payload }
    case 'SET_PENDING_BOOKINGS': return { ...state, pendingBookings: action.payload }
    case 'INCREMENT_FAVORITES':  return { ...state, favoritesCount: state.favoritesCount + 1 }
    case 'DECREMENT_FAVORITES':  return { ...state, favoritesCount: Math.max(0, state.favoritesCount - 1) }
    case 'RESET':                return initialState
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const { isAuthenticated, isAdmin } = useAuth()

  // Load favorites count when user logs in
  useEffect(() => {
    if (!isAuthenticated) {
      dispatch({ type: 'RESET' })
      return
    }
    favoritesAPI.getAll()
      .then(({ data }) => dispatch({ type: 'SET_FAVORITES_COUNT', payload: data.length }))
      .catch(() => {})
  }, [isAuthenticated])

  // Load admin counters if admin
  useEffect(() => {
    if (!isAdmin) return
    adminAPI.getStats()
      .then(({ data }) => {
        dispatch({ type: 'SET_UNREAD',           payload: data.stats?.unread_contacts  || 0 })
        dispatch({ type: 'SET_PENDING_BOOKINGS', payload: data.stats?.pending_bookings || 0 })
      })
      .catch(() => {})
  }, [isAdmin])

  const incrementFavorites = useCallback(() => dispatch({ type: 'INCREMENT_FAVORITES' }), [])
  const decrementFavorites = useCallback(() => dispatch({ type: 'DECREMENT_FAVORITES' }), [])

  return (
    <AppContext.Provider value={{
      ...state,
      incrementFavorites,
      decrementFavorites,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
