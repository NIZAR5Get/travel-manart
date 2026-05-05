// src/utils/helpers.js

/**
 * Format a price number as USD currency string.
 * @param {number} amount
 * @param {string} currency
 */
export const formatPrice = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)

/**
 * Format a date string to a readable format.
 * @param {string|Date} date
 * @param {Intl.DateTimeFormatOptions} options
 */
export const formatDate = (date, options = { dateStyle: 'medium' }) =>
  new Intl.DateTimeFormat('en-US', options).format(new Date(date))

/**
 * Truncate text to a given max length, appending "…".
 */
export const truncate = (text, maxLength = 120) =>
  text?.length > maxLength ? text.slice(0, maxLength).trimEnd() + '…' : text

/**
 * Build a full URL for a stored file (image, etc.)
 */
export const storageUrl = (path) => {
  if (!path) return null
  if (path.startsWith('http')) return path
  return `${import.meta.env.VITE_STORAGE_URL}/${path}`
}

/**
 * Get initials from a name string.
 * @param {string} name
 */
export const getInitials = (name = '') =>
  name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

/**
 * Pluralize a word based on count.
 * @param {number} count
 * @param {string} singular
 * @param {string} plural
 */
export const pluralize = (count, singular, plural = singular + 's') =>
  `${count} ${count === 1 ? singular : plural}`

/**
 * Convert snake_case or kebab-case to Title Case.
 */
export const toTitleCase = (str = '') =>
  str.replace(/[-_]/g, ' ').replace(/\w\S*/g, t => t[0].toUpperCase() + t.slice(1).toLowerCase())

/**
 * Get color class for booking status badges.
 */
export const getStatusColor = (status) => {
  const map = {
    pending:   'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-600',
    completed: 'bg-navy-100 text-navy-700',
  }
  return map[status] || 'bg-gray-100 text-gray-600'
}

/**
 * Debounce a function call.
 */
export const debounce = (fn, delay = 300) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

/**
 * Generate a random integer between min and max (inclusive).
 */
export const randomBetween = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min

/**
 * Deep clone an object safely.
 */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj))

/**
 * Build query string from an object, skipping empty values.
 */
export const buildQueryString = (params = {}) => {
  const qs = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([_, v]) => v !== '' && v != null))
  )
  return qs.toString() ? `?${qs.toString()}` : ''
}

// ─── Constants ────────────────────────────────────────────────

export const TRIP_CATEGORIES = [
  'Adventure', 'Beach', 'Cultural', 'Wildlife',
  'Wellness', 'City', 'Mountain', 'Cruise',
]

export const TRIP_DIFFICULTIES = ['Easy', 'Moderate', 'Hard']

export const BOOKING_STATUSES = ['pending', 'confirmed', 'cancelled', 'completed']

export const SORT_OPTIONS = [
  { label: 'Newest First',        value: 'created_at:desc' },
  { label: 'Price: Low → High',   value: 'price:asc' },
  { label: 'Price: High → Low',   value: 'price:desc' },
  { label: 'Highest Rated',       value: 'rating:desc' },
  { label: 'Shortest Duration',   value: 'duration_days:asc' },
  { label: 'Longest Duration',    value: 'duration_days:desc' },
]

export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800'
