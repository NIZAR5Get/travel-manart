// src/components/SearchBar.jsx
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiX, FiMapPin, FiClock } from 'react-icons/fi'

const QUICK_SUGGESTIONS = [
  { label: 'Peru',      icon: '🏔️', category: 'country' },
  { label: 'Greece',   icon: '🏛️', category: 'country' },
  { label: 'Japan',    icon: '🗾', category: 'country' },
  { label: 'Tanzania', icon: '🦁', category: 'country' },
  { label: 'Iceland',  icon: '❄️', category: 'country' },
  { label: 'Bali',     icon: '🌴', category: 'city'    },
]

/**
 * Full-featured search bar with autocomplete suggestions and
 * recent searches. Used on the homepage hero.
 */
export default function SearchBar({ className = '', placeholder = 'Search destinations, countries...' }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [recent, setRecent] = useState(() => {
    try { return JSON.parse(localStorage.getItem('voyageur_recent_searches') || '[]') }
    catch { return [] }
  })
  const inputRef = useRef(null)
  const containerRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!containerRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSearch = (searchTerm = query) => {
    if (!searchTerm.trim()) return

    // Save to recent searches
    const updated = [searchTerm, ...recent.filter(s => s !== searchTerm)].slice(0, 5)
    setRecent(updated)
    localStorage.setItem('voyageur_recent_searches', JSON.stringify(updated))

    setOpen(false)
    navigate(`/trips?search=${encodeURIComponent(searchTerm.trim())}`)
  }

  const clearRecent = () => {
    setRecent([])
    localStorage.removeItem('voyageur_recent_searches')
  }

  const filtered = QUICK_SUGGESTIONS.filter(s =>
    query ? s.label.toLowerCase().includes(query.toLowerCase()) : true
  )

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Input */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none"
            size={20}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setOpen(true)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder={placeholder}
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 text-navy-900
                       placeholder-navy-400 font-sans focus:outline-none focus:ring-2
                       focus:ring-amber-400 text-base shadow-xl"
          />
          {query && (
            <button
              onClick={() => { setQuery(''); inputRef.current?.focus() }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600
                         w-6 h-6 flex items-center justify-center rounded-full hover:bg-navy-100 transition-colors"
            >
              <FiX size={14} />
            </button>
          )}
        </div>
        <button
          onClick={() => handleSearch()}
          className="btn-primary !rounded-2xl !px-8 !py-4 text-base shadow-xl shrink-0"
        >
          Search
        </button>
      </div>

      {/* Dropdown suggestions */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl
                       border border-navy-100 overflow-hidden z-50"
          >
            {/* Recent searches */}
            {recent.length > 0 && !query && (
              <div className="p-3 border-b border-navy-50">
                <div className="flex items-center justify-between px-2 mb-1">
                  <p className="text-xs font-semibold text-navy-400 uppercase tracking-wide">
                    Recent Searches
                  </p>
                  <button
                    onClick={clearRecent}
                    className="text-xs text-navy-400 hover:text-navy-600 transition-colors"
                  >
                    Clear
                  </button>
                </div>
                {recent.map(term => (
                  <button
                    key={term}
                    onClick={() => handleSearch(term)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left
                               hover:bg-amber-50 transition-colors group"
                  >
                    <FiClock size={14} className="text-navy-300 group-hover:text-amber-500 transition-colors" />
                    <span className="text-sm text-navy-700">{term}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Suggestions */}
            <div className="p-3">
              {!query && (
                <p className="text-xs font-semibold text-navy-400 uppercase tracking-wide px-2 mb-1">
                  Popular Destinations
                </p>
              )}
              {filtered.length > 0 ? (
                filtered.map(s => (
                  <button
                    key={s.label}
                    onClick={() => handleSearch(s.label)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left
                               hover:bg-amber-50 transition-colors group"
                  >
                    <span className="text-lg">{s.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-navy-800">{s.label}</p>
                      <p className="text-xs text-navy-400 capitalize">{s.category}</p>
                    </div>
                    <FiMapPin
                      size={12}
                      className="ml-auto text-navy-200 group-hover:text-amber-400 transition-colors"
                    />
                  </button>
                ))
              ) : (
                <div className="text-center py-4">
                  <p className="text-navy-400 text-sm">No suggestions for "{query}"</p>
                  <button
                    onClick={() => handleSearch()}
                    className="text-amber-600 text-sm font-medium mt-1 hover:text-amber-700"
                  >
                    Search anyway →
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
