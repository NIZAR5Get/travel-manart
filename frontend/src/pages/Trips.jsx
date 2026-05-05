// src/pages/Trips.jsx
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { tripsAPI } from '../api/services'
import { useTranslation } from 'react-i18next'
import TripCard from '../components/TripCard'
import { FiSearch, FiFilter, FiX, FiChevronDown } from 'react-icons/fi'

export default function Trips() {
  const { t, i18n } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [trips, setTrips] = useState([])
  const [meta, setMeta] = useState(null)
  const [countries, setCountries] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const isRTL = i18n.language === 'ar'

  const [filters, setFilters] = useState({
    search:   searchParams.get('search') || '',
    country:  searchParams.get('country') || '',
    category: searchParams.get('category') || '',
    min_price: '',
    max_price: '',
    duration: '',
    sort_by:  'created_at',
    sort_dir: 'desc',
    page: 1,
  })

  useEffect(() => {
    tripsAPI.getCountries().then(({ data }) => setCountries(data))
    tripsAPI.getCategories().then(({ data }) => setCategories(data))
  }, [])

  const fetchTrips = useCallback(async () => {
    setLoading(true)
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([_, v]) => v !== '' && v !== null))
      const { data } = await tripsAPI.getAll(params)
      setTrips(data.data)
      setMeta(data)
    } catch { setTrips([]) }
    finally { setLoading(false) }
  }, [filters])

  useEffect(() => { fetchTrips() }, [fetchTrips])

  const handleFilterChange = (key, value) => { setFilters(prev => ({ ...prev, [key]: value, page: 1 })) }

  const clearFilters = () => {
    setFilters({ search: '', country: '', category: '', min_price: '', max_price: '', duration: '', sort_by: 'created_at', sort_dir: 'desc', page: 1 })
    setSearchParams({})
  }

  const hasActiveFilters = filters.search || filters.country || filters.category || filters.min_price || filters.max_price || filters.duration

  const sortOptions = [
    { value: 'created_at:desc', label: t('trips.newestFirst') },
    { value: 'price:asc', label: t('trips.priceLowToHigh') },
    { value: 'price:desc', label: t('trips.priceHighToLow') },
    { value: 'rating:desc', label: t('trips.highestRated') },
    { value: 'duration_days:asc', label: t('trips.shortestDuration') },
    { value: 'duration_days:desc', label: t('trips.longestDuration') },
  ]

  return (
    <div className="min-h-screen bg-cream pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="bg-navy-900 py-16 px-4"><div className="max-w-7xl mx-auto"><motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center"><h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">{t('trips.title')}</h1><p className="text-white/60 text-lg max-w-xl mx-auto">{meta?.total || '...'} {t('trips.of')} {t('trips.title')}</p></motion.div></div></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-navy-100 p-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative"><FiSearch className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3' : 'left-3'}`} size={18} /><input type="text" placeholder={t('trips.searchPlaceholder')} value={filters.search} onChange={(e) => handleFilterChange('search', e.target.value)} className={`input-field ${isRTL ? 'pr-10' : 'pl-10'}`} /></div>
            <div className="relative"><select value={`${filters.sort_by}:${filters.sort_dir}`} onChange={(e) => { const [sort_by, sort_dir] = e.target.value.split(':'); setFilters(p => ({ ...p, sort_by, sort_dir })) }} className="input-field pr-8 appearance-none cursor-pointer">{sortOptions.map(opt => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}</select><FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none" size={16} /></div>
            <button onClick={() => setFiltersOpen(!filtersOpen)} className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all duration-200 ${filtersOpen || hasActiveFilters ? 'bg-amber-500 text-white border-amber-500' : 'border-navy-200 text-navy-700 hover:border-amber-400'}`}><FiFilter size={16} />{t('trips.filters')}{hasActiveFilters && (<span className="bg-white text-amber-600 text-xs font-bold px-1.5 py-0.5 rounded-full">{[filters.country, filters.category, filters.min_price, filters.max_price, filters.duration].filter(Boolean).length}</span>)}</button>
            {hasActiveFilters && (<button onClick={clearFilters} className="flex items-center gap-1.5 px-4 py-3 text-red-500 hover:text-red-600 border border-red-200 hover:border-red-300 rounded-xl text-sm font-medium transition-colors duration-200"><FiX size={16} /> {t('trips.clear')}</button>)}
          </div>

          <AnimatePresence>{filtersOpen && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><div className="pt-4 mt-4 border-t border-navy-100 grid grid-cols-2 md:grid-cols-4 gap-3">
            <div><label className="block text-xs font-medium text-navy-600 mb-1.5">{t('admin.country')}</label><select value={filters.country} onChange={(e) => handleFilterChange('country', e.target.value)} className="input-field"><option value="">{t('trips.allCountries')}</option>{countries.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-navy-600 mb-1.5">{t('admin.category')}</label><select value={filters.category} onChange={(e) => handleFilterChange('category', e.target.value)} className="input-field"><option value="">{t('trips.allCategories')}</option>{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
            <div><label className="block text-xs font-medium text-navy-600 mb-1.5">{t('trips.maxPrice')}: {filters.max_price ? `$${Number(filters.max_price).toLocaleString()}` : t('trips.any')}</label><input type="range" min="0" max="10000" step="100" value={filters.max_price || 10000} onChange={(e) => handleFilterChange('max_price', e.target.value === '10000' ? '' : e.target.value)} className="w-full accent-amber-500" /></div>
            <div><label className="block text-xs font-medium text-navy-600 mb-1.5">{t('trips.maxDuration')}: {filters.duration ? `${filters.duration} ${t('trips.days')}` : t('trips.any')}</label><input type="range" min="1" max="30" step="1" value={filters.duration || 30} onChange={(e) => handleFilterChange('duration', e.target.value === '30' ? '' : e.target.value)} className="w-full accent-amber-500" /></div>
          </div></motion.div>)}</AnimatePresence>
        </div>

        {loading ? (<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{[...Array(9)].map((_, i) => (<div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse"><div className="h-52 bg-navy-100" /><div className="p-5 space-y-3"><div className="h-4 bg-navy-100 rounded w-1/3" /><div className="h-6 bg-navy-100 rounded w-3/4" /></div></div>))}</div>
        ) : trips.length === 0 ? (<div className="text-center py-24"><p className="text-6xl mb-4">🗺️</p><h3 className="font-display text-2xl font-bold text-navy-900 mb-2">{t('trips.noTripsFound')}</h3><p className="text-navy-500 mb-6">{t('trips.adjustFilters')}</p><button onClick={clearFilters} className="btn-primary">{t('trips.clearAllFilters')}</button></div>
        ) : (<><p className="text-navy-500 text-sm mb-4">{t('trips.showing')} {trips.length} {t('trips.of')} {meta?.total} {t('trips.title')}</p><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{trips.map((trip) => (<TripCard key={trip.id} trip={trip} />))}</div>
        {meta && meta.last_page > 1 && (<div className="flex justify-center gap-2 mt-12">{[...Array(meta.last_page)].map((_, i) => (<button key={i} onClick={() => setFilters(p => ({ ...p, page: i + 1 }))} className={`w-10 h-10 rounded-xl font-medium text-sm transition-all ${meta.current_page === i + 1 ? 'bg-amber-500 text-white' : 'bg-white text-navy-700 border border-navy-200 hover:border-amber-400'}`}>{i + 1}</button>))}</div>)}</>)}
      </div>
    </div>
  )
}