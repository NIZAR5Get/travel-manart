// src/context/AuthContext.jsx
import { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import { authAPI } from '../api/services'

const AuthContext = createContext(null)

const initialState = {
  user: null,
  token: null,
  isLoading: true,
  isAuthenticated: false,
}

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      }
    case 'LOGOUT':
      return { ...initialState, isLoading: false }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('voyageur_token')
    const user  = localStorage.getItem('voyageur_user')
    if (token && user) {
      dispatch({ type: 'SET_USER', payload: { user: JSON.parse(user), token } })
    } else {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

 const login = useCallback(async (credentials) => {
  try {
    console.log('Attempting login with:', credentials.email)
    
    const response = await authAPI.login(credentials)
    console.log('Response status:', response.status)
    console.log('Response data:', response.data)
    
    const { data } = response
    
    if (!data || !data.access_token) {
      throw new Error('No access token received from server')
    }
    
    localStorage.setItem('voyageur_token', data.access_token)
    localStorage.setItem('voyageur_user', JSON.stringify(data.user))
    dispatch({ type: 'SET_USER', payload: { user: data.user, token: data.access_token } })
    
    return data.user
  } catch (error) {
    console.error('Login error details:', error)
    // Throw a meaningful error
    if (error.response) {
      throw new Error(error.response.data?.message || 'Login failed')
    }
    throw error
  }
}, [])

  const register = useCallback(async (userData) => {
    const { data } = await authAPI.register(userData)
    localStorage.setItem('voyageur_token', data.access_token)
    localStorage.setItem('voyageur_user', JSON.stringify(data.user))
    dispatch({ type: 'SET_USER', payload: { user: data.user, token: data.access_token } })
    return data.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await authAPI.logout()
    } catch (_) { /* ignore */ }
    localStorage.removeItem('voyageur_token')
    localStorage.removeItem('voyageur_user')
    dispatch({ type: 'LOGOUT' })
  }, [])

  const updateUser = useCallback((userData) => {
    const updated = { ...state.user, ...userData }
    localStorage.setItem('voyageur_user', JSON.stringify(updated))
    dispatch({ type: 'UPDATE_USER', payload: userData })
  }, [state.user])

  const isAdmin = state.user?.role === 'admin'

  return (
    <AuthContext.Provider value={{ ...state, isAdmin, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
