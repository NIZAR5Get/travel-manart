// src/api/axios.js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: false,
})

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('voyageur_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('voyageur_token')
      localStorage.removeItem('voyageur_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api