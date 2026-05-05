// src/hooks/useTrips.js
import { useState, useEffect, useCallback, useRef } from 'react'
import { tripsAPI } from '../api/services'

/**
 * Custom hook for fetching and filtering trips with debounced search.
 *
 * @param {object} initialFilters - Initial filter values
 * @param {number} debounceMs     - Search debounce delay (default 400ms)
 */
export function useTrips(initialFilters = {}, debounceMs = 400) {
  const [trips, setTrips]       = useState([])
  const [meta, setMeta]         = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [filters, setFilters]   = useState({
    search:   '',
    country:  '',
    category: '',
    min_price: '',
    max_price: '',
    duration: '',
    sort_by:  'created_at',
    sort_dir: 'desc',
    page:     1,
    per_page: 12,
    ...initialFilters,
  })

  const debounceRef = useRef(null)

  const fetchTrips = useCallback(async (params) => {
    setLoading(true)
    setError(null)
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
      )
      const { data } = await tripsAPI.getAll(cleanParams)
      setTrips(data.data || [])
      setMeta(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load trips')
      setTrips([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      fetchTrips(filters)
    }, filters.search ? debounceMs : 0)

    return () => clearTimeout(debounceRef.current)
  }, [filters, fetchTrips, debounceMs])

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }))
  }, [])

  const updateFilters = useCallback((updates) => {
    setFilters(prev => ({ ...prev, ...updates, page: 1 }))
  }, [])

  const setPage = useCallback((page) => {
    setFilters(prev => ({ ...prev, page }))
  }, [])

  const reset = useCallback(() => {
    setFilters({
      search: '', country: '', category: '',
      min_price: '', max_price: '', duration: '',
      sort_by: 'created_at', sort_dir: 'desc',
      page: 1, per_page: 12,
      ...initialFilters,
    })
  }, [initialFilters])

  const refresh = useCallback(() => fetchTrips(filters), [filters, fetchTrips])

  return {
    trips, meta, loading, error,
    filters, updateFilter, updateFilters,
    setPage, reset, refresh,
  }
}

export default useTrips
