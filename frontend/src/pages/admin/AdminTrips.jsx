// src/pages/admin/AdminTrips.jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { tripsAPI } from '../../api/services'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiX, FiCheck, FiLoader } from 'react-icons/fi'
import { getAllCountries, getCitiesByCountryCode } from '../../api/locationAPI'

// Catégories avec valeurs en anglais seulement (pour l'API)
const CATEGORY_VALUES = [
  'Adventure', 'Beach', 'Cultural', 'Wildlife', 'Wellness', 
  'City', 'Mountain', 'Cruise', 'HajjOmra'
]

// Difficultés avec valeurs en anglais seulement
const DIFFICULTY_VALUES = ['Easy', 'Moderate', 'Hard']

const emptyForm = {
  title: '', description: '', country: '', city: '',
  price: '', duration_days: '', max_participants: '',
  category: 'Adventure', difficulty: 'Easy',
  highlights: '', is_featured: false, is_active: true,
  included: '', excluded: '', image: null,
}

export default function AdminTrips() {
  const { t, i18n } = useTranslation()
  const [trips, setTrips] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)
  const [editTrip, setEditTrip] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const isRTL = i18n.language === 'ar'

  // États pour les pays et villes depuis API
  const [countriesList, setCountriesList] = useState([])
  const [citiesList, setCitiesList] = useState([])
  const [loadingCountries, setLoadingCountries] = useState(true)
  const [loadingCities, setLoadingCities] = useState(false)

  // Charger les pays depuis API au chargement de la page
  useEffect(() => {
    const loadCountries = async () => {
      setLoadingCountries(true)
      const countries = await getAllCountries()
      setCountriesList(countries)
      setLoadingCountries(false)
    }
    loadCountries()
  }, [])

  // Charger les villes quand le pays change
  useEffect(() => {
    const loadCities = async () => {
      if (form.country) {
        setLoadingCities(true)
        const cities = await getCitiesByCountryCode(form.country)
        setCitiesList(cities)
        setLoadingCities(false)
      } else {
        setCitiesList([])
      }
    }
    loadCities()
  }, [form.country])

  // Fonction pour obtenir le libellé du pays selon la langue
  const getCountryLabel = (countryCode) => {
    const country = countriesList.find(c => c.value === countryCode)
    if (!country) return countryCode
    return isRTL ? country.labelAr : country.labelEn
  }

  // Fonction pour obtenir le libellé traduit d'une catégorie
  const getCategoryLabel = (value) => {
    const categoryMap = {
      'Adventure': t('categories.adventure'),
      'Beach': t('categories.beach'),
      'Cultural': t('categories.cultural'),
      'Wildlife': t('categories.wildlife'),
      'Wellness': t('categories.wellness'),
      'City': t('categories.city'),
      'Mountain': t('categories.mountain'),
      'Cruise': t('categories.cruise'),
      'HajjOmra': t('categories.hajjOmra')
    }
    return categoryMap[value] || value
  }

  // Fonction pour obtenir le libellé traduit d'une difficulté
  const getDifficultyLabel = (value) => {
    const difficultyMap = {
      'Easy': t('difficulties.easy'),
      'Moderate': t('difficulties.moderate'),
      'Hard': t('difficulties.hard')
    }
    return difficultyMap[value] || value
  }

  const fetchTrips = async () => {
    setLoading(true)
    try {
      const { data } = await tripsAPI.adminGetAll({ search, page, per_page: 10 })
      setTrips(data.data || [])
      setMeta(data)
    } catch (err) {
      console.error('Error fetching trips:', err)
      toast.error(t('common.error'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTrips() }, [search, page])

  const openModal = (trip = null) => {
    if (trip) {
      setEditTrip(trip)
      setForm({
        ...emptyForm,
        title: trip.title || '',
        description: trip.description || '',
        country: trip.country || '',
        city: trip.city || '',
        price: trip.price || '',
        duration_days: trip.duration_days || '',
        max_participants: trip.max_participants || '',
        category: trip.category || 'Adventure',
        difficulty: trip.difficulty || 'Easy',
        highlights: trip.highlights || '',
        is_featured: trip.is_featured || false,
        is_active: trip.is_active !== undefined ? trip.is_active : true,
        included: (trip.included || []).join('\n'),
        excluded: (trip.excluded || []).join('\n'),
        image: null,
      })
    } else {
      setEditTrip(null)
      setForm(emptyForm)
    }
    setModalOpen(true)
  }

  const closeModal = () => { 
    setModalOpen(false)
    setEditTrip(null)
    setForm(emptyForm)
    setErrors({})
  }

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target
    
    if (type === 'checkbox') {
      setForm(f => ({ ...f, [name]: checked }))
    } else if (type === 'file') {
      if (files[0]) {
        setForm(f => ({ ...f, [name]: files[0] }))
      }
    } else {
      if (name === 'country') {
        setForm(f => ({ ...f, country: value, city: '' }))
      } else {
        setForm(f => ({ ...f, [name]: value }))
      }
    }
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrors({})
    
    try {
      const fd = new FormData()
      
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'image' && v instanceof File) {
          fd.append('image', v)
        } else if (k === 'included' || k === 'excluded') {
          if (v && typeof v === 'string') {
            const arr = v.split('\n').map(s => s.trim()).filter(Boolean)
            arr.forEach((item, i) => fd.append(`${k}[${i}]`, item))
          }
        } else if (k === 'is_featured' || k === 'is_active') {
          fd.append(k, v ? '1' : '0')
        } else if (v !== null && v !== undefined && v !== '') {
          fd.append(k, v)
        }
      })

      if (editTrip) {
        await tripsAPI.update(editTrip.id, fd)
        toast.success(t('admin.updateTrip'))
      } else {
        await tripsAPI.create(fd)
        toast.success(t('admin.createTrip'))
      }
      closeModal()
      fetchTrips()
    } catch (err) { 
      console.error('Submit error:', err)
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      }
      toast.error(err.response?.data?.message || t('common.error'))
    } finally { 
      setSubmitting(false) 
    }
  }

  const handleDelete = async (id) => {
    try {
      await tripsAPI.delete(id)
      toast.success(t('common.delete'))
      setDeleteConfirm(null)
      fetchTrips()
    } catch { 
      toast.error(t('common.error')) 
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
        <div>
          <h1 className="font-display text-3xl font-bold text-navy-900">{t('admin.trips')}</h1>
          <p className="text-navy-500 text-sm mt-1">{meta?.total || 0} {t('admin.trips')}</p>
        </div>
        <button onClick={() => openModal()} className="btn-primary flex items-center gap-2 !rounded-xl">
          <FiPlus size={18} /> {t('admin.addNewTrip')}
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="relative max-w-sm">
          <FiSearch className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3' : 'left-3'}`} size={17} />
          <input 
            type="text" 
            value={search} 
            onChange={(e) => { setSearch(e.target.value); setPage(1) }} 
            placeholder={t('admin.searchTrips')} 
            className={`input-field ${isRTL ? 'pr-9' : 'pl-9'}`} 
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
  <thead>
    <tr className="border-b border-gray-100 bg-gray-50">
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.trip')}</th>
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.country')}</th>
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.price')}</th>
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.duration')}</th>
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.category')}</th>
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.status')}</th>
      <th className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t('admin.actions')}</th>
    </tr>
  </thead>
  <tbody className="divide-y divide-gray-50">
    {loading ? (
      [...Array(5)].map((_, i) => (
        <tr key={i}>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
          <td className="px-5 py-4"><div className="h-4 bg-gray-100 rounded animate-pulse" /></td>
        </tr>
      ))
    ) : trips.length === 0 ? (
      <tr>
        <td colSpan={7} className="text-center py-12 text-navy-400">
          {t('common.noTripsFound')}
        </td>
      </tr>
    ) : (
      trips.map((trip) => (
        <tr key={trip.id} className="hover:bg-gray-50 transition-colors">
          <td className="px-5 py-4">
            <div className="flex items-center gap-3">
              <img 
                src={trip.image?.startsWith('http') ? trip.image : `${import.meta.env.VITE_STORAGE_URL}/${trip.image}`} 
                alt={trip.title} 
                className="w-12 h-10 rounded-lg object-cover shrink-0" 
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200' }} 
              />
              <p className="font-medium text-navy-900 text-sm max-w-[180px] truncate">{trip.title}</p>
            </div>
          </td>
          <td className="px-5 py-4 text-sm text-navy-600">{getCountryLabel(trip.country)}</td>
          <td className="px-5 py-4 text-sm font-semibold text-navy-900">${Number(trip.price).toLocaleString()}</td>
          <td className="px-5 py-4 text-sm text-navy-600">{trip.duration_days}{t('common.days')}</td>
          <td className="px-5 py-4">
            <span className="badge bg-navy-100 text-navy-700 text-xs">
              {getCategoryLabel(trip.category)}
            </span>
          </td>
          <td className="px-5 py-4">
            <div className="flex flex-col gap-1">
              <span className={`badge text-xs w-fit ${trip.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {trip.is_active ? t('admin.active') : t('admin.inactive')}
              </span>
              {trip.is_featured && (
                <span className="badge text-xs bg-amber-100 text-amber-700 w-fit">
                  {t('admin.featured')}
                </span>
              )}
            </div>
          </td>
          <td className="px-5 py-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => openModal(trip)} 
                className="w-8 h-8 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center transition-colors"
                title={t('admin.edit')}
              >
                <FiEdit2 size={14} />
              </button>
              <button 
                onClick={() => setDeleteConfirm(trip.id)} 
                className="w-8 h-8 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg flex items-center justify-center transition-colors"
                title={t('admin.delete')}
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>
        </div>

        {/* Pagination */}
        {meta && meta.last_page > 1 && (
          <div className="p-4 border-t border-gray-100 flex justify-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={meta.current_page === 1}
              className="w-9 h-9 rounded-xl text-sm font-medium transition-all bg-gray-100 text-navy-600 hover:bg-gray-200 disabled:opacity-50"
            >
              &laquo;
            </button>
            {[...Array(meta.last_page)].map((_, i) => (
              <button 
                key={i} 
                onClick={() => setPage(i + 1)} 
                className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                  meta.current_page === i + 1 
                    ? 'bg-navy-900 text-white' 
                    : 'bg-gray-100 text-navy-600 hover:bg-gray-200'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(meta.last_page, p + 1))}
              disabled={meta.current_page === meta.last_page}
              className="w-9 h-9 rounded-xl text-sm font-medium transition-all bg-gray-100 text-navy-600 hover:bg-gray-200 disabled:opacity-50"
            >
              &raquo;
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-xl font-bold text-navy-900 mb-2">{t('admin.deleteTrip')}</h3>
              <p className="text-navy-500 text-sm mb-6">{t('admin.deleteWarning')}</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setDeleteConfirm(null)} 
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-navy-700 text-sm font-medium hover:bg-gray-50"
                >
                  {t('common.cancel')}
                </button>
                <button 
                  onClick={() => handleDelete(deleteConfirm)} 
                  className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  {t('common.delete')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trip Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-navy-900">
                <h2 className="font-display text-xl font-bold text-white">
                  {editTrip ? t('admin.updateTrip') : t('admin.createTrip')}
                </h2>
                <button onClick={closeModal} className="text-white/60 hover:text-white p-1">
                  <FiX size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Titre */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.title')} *</label>
                    <input name="title" value={form.title} onChange={handleChange} className="input-field" placeholder={t('admin.title')} required />
                  </div>

                  {/* Pays */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.country')} *</label>
                    <select name="country" value={form.country} onChange={handleChange} className="input-field" required>
                      <option value="">{isRTL ? '-- اختر الدولة --' : '-- Select Country --'}</option>
                      {loadingCountries ? (
                        <option disabled>Loading...</option>
                      ) : (
                        countriesList.map((country) => (
                          <option key={country.value} value={country.value}>
                            {isRTL ? country.labelAr : country.labelEn}
                          </option>
                        ))
                      )}
                    </select>
                    {loadingCountries && (
                      <div className="flex items-center gap-2 mt-1 text-xs text-navy-400">
                        <FiLoader className="animate-spin" size={12} />
                        {isRTL ? 'جاري تحميل الدول...' : 'Loading countries...'}
                      </div>
                    )}
                  </div>

                  {/* Ville */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.city')} *</label>
                    <select name="city" value={form.city} onChange={handleChange} className="input-field" required disabled={!form.country || loadingCities}>
                      <option value="">{isRTL ? '-- اختر المدينة --' : '-- Select City --'}</option>
                      {citiesList.map((city) => (
                        <option key={city.value} value={city.value}>
                          {isRTL ? city.labelAr : city.labelEn}
                        </option>
                      ))}
                    </select>
                    {loadingCities && (
                      <div className="flex items-center gap-2 mt-1 text-xs text-navy-400">
                        <FiLoader className="animate-spin" size={12} />
                        {isRTL ? 'جاري تحميل المدن...' : 'Loading cities...'}
                      </div>
                    )}
                  </div>

                  {/* Prix */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.price')} (DT) *</label>
                    <input name="price" type="number" min="0" step="0.001" value={form.price} onChange={handleChange} className="input-field" placeholder="1299" required />
                  </div>

                  {/* Durée */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.duration')} ({t('common.days')}) *</label>
                    <input name="duration_days" type="number" min="1" value={form.duration_days} onChange={handleChange} className="input-field" placeholder="7" required />
                  </div>

                  {/* Max Participants */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.maxParticipants')} *</label>
                    <input name="max_participants" type="number" min="1" value={form.max_participants} onChange={handleChange} className="input-field" placeholder="16" required />
                  </div>

                  {/* Catégorie */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.category')} *</label>
                    <select name="category" value={form.category} onChange={handleChange} className="input-field">
                      {CATEGORY_VALUES.map((cat) => (
                        <option key={cat} value={cat}>{getCategoryLabel(cat)}</option>
                      ))}
                    </select>
                  </div>

                  {/* Difficulté */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.difficulty')}</label>
                    <select name="difficulty" value={form.difficulty} onChange={handleChange} className="input-field">
                      {DIFFICULTY_VALUES.map((diff) => (
                        <option key={diff} value={diff}>{getDifficultyLabel(diff)}</option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.description')} *</label>
                    <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field resize-none" placeholder={t('admin.description')} required />
                  </div>

                  {/* Highlights */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.highlights')} <span className="text-navy-400 font-normal">(separate with |)</span></label>
                    <input name="highlights" value={form.highlights} onChange={handleChange} className="input-field" placeholder="Inca Trail|Sunrise view|Local cuisine" />
                  </div>

                  {/* Included */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.included')} <span className="text-navy-400 font-normal">(one per line)</span></label>
                    <textarea name="included" value={form.included} onChange={handleChange} rows={3} className="input-field resize-none text-sm" placeholder={isRTL ? 'إقامة فندقية\nإفطار يومي\nجولات سياحية' : 'Hotel accommodation\nDaily breakfast\nGuided tours'} />
                  </div>

                  {/* Excluded */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.excluded')} <span className="text-navy-400 font-normal">(one per line)</span></label>
                    <textarea name="excluded" value={form.excluded} onChange={handleChange} rows={3} className="input-field resize-none text-sm" placeholder={isRTL ? 'رحلات دولية\nتأمين سفر\nمصروفات شخصية' : 'International flights\nTravel insurance\nPersonal expenses'} />
                  </div>

                  {/* Image */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('admin.image')}</label>
                    <input name="image" type="file" accept="image/*" onChange={handleChange} className="input-field text-sm" />
                  </div>

                  {/* Active / Featured */}
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} className="sr-only" />
                      <div className={`w-10 h-6 rounded-full transition-colors ${form.is_active ? 'bg-green-500' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full shadow mt-1 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-1'}`} />
                      </div>
                      <span className="text-sm font-medium text-navy-700">{t('admin.active')}</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange} className="sr-only" />
                      <div className={`w-10 h-6 rounded-full transition-colors ${form.is_featured ? 'bg-amber-500' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full shadow mt-1 transition-transform ${form.is_featured ? 'translate-x-5' : 'translate-x-1'}`} />
                      </div>
                      <span className="text-sm font-medium text-navy-700">{t('admin.featured')}</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-2 border-t border-gray-100">
                  <button type="button" onClick={closeModal} className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-navy-700 font-medium hover:bg-gray-50 transition-colors">
                    {t('common.cancel')}
                  </button>
                  <button type="submit" disabled={submitting} className="flex-1 btn-primary !rounded-xl py-3 flex items-center justify-center gap-2 disabled:opacity-60">
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('admin.saving')}
                      </>
                    ) : (
                      <>
                        <FiCheck size={16} />
                        {editTrip ? t('admin.updateTrip') : t('admin.createTrip')}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}