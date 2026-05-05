// src/components/admin/TripFormModal.jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { tripsAPI } from '../../api/services'
import toast from 'react-hot-toast'
import { FiX, FiCheck, FiUpload, FiInfo } from 'react-icons/fi'

const CATEGORIES = ['Adventure', 'Beach', 'Cultural', 'Wildlife', 'Wellness', 'City', 'Mountain', 'Cruise']
const DIFFICULTIES = ['Easy', 'Moderate', 'Hard']

const EMPTY = {
  title: '', description: '', country: '', city: '',
  price: '', duration_days: '', max_participants: '',
  category: 'Adventure', difficulty: 'Easy',
  highlights: '', is_featured: false, is_active: true,
  included: '', excluded: '', image: null,
}

export default function TripFormModal({ open, trip, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY)
  const [preview, setPreview] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [activeTab, setTab] = useState('basic')

  useEffect(() => {
    if (open) {
      setErrors({})
      setTab('basic')
      if (trip) {
        setForm({
          ...EMPTY,
          title: trip.title,
          description: trip.description,
          country: trip.country,
          city: trip.city,
          price: trip.price,
          duration_days: trip.duration_days,
          max_participants: trip.max_participants,
          category: trip.category,
          difficulty: trip.difficulty || 'Easy',
          highlights: trip.highlights || '',
          is_featured: trip.is_featured,
          is_active: trip.is_active,
          included: (trip.included || []).join('\n'),
          excluded: (trip.excluded || []).join('\n'),
          image: null,
        })
        setPreview(trip.image?.startsWith('http')
          ? trip.image
          : trip.image ? `${import.meta.env.VITE_STORAGE_URL}/${trip.image}` : null)
      } else {
        setForm(EMPTY)
        setPreview(null)
      }
    }
  }, [open, trip])

  const handleChange = (e) => {
    const { name, type, checked, files, value } = e.target
    if (type === 'checkbox') {
      setForm(f => ({ ...f, [name]: checked }))
    } else if (type === 'file') {
      const file = files[0]
      if (file) {
        setForm(f => ({ ...f, image: file }))
        setPreview(URL.createObjectURL(file))
      }
    } else {
      setForm(f => ({ ...f, [name]: value }))
    }
    setErrors(err => ({ ...err, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrors({})
    
    try {
      const fd = new FormData()
      
      Object.entries(form).forEach(([k, v]) => {
        // Handle image file
        if (k === 'image' && v instanceof File) {
          fd.append('image', v)
          return
        }
        // Handle included/excluded as arrays
        if (k === 'included' || k === 'excluded') {
          const arr = String(v).split('\n').map(s => s.trim()).filter(Boolean)
          arr.forEach((item, i) => fd.append(`${k}[${i}]`, item))
          return
        }
        // Handle boolean values - send as 1/0
        if (k === 'is_featured' || k === 'is_active') {
          fd.append(k, v ? '1' : '0')
          return
        }
        // Handle other fields
        if (v !== null && v !== undefined && v !== '') {
          fd.append(k, v)
        }
      })

      // Debug: log FormData contents
      for (let pair of fd.entries()) {
        console.log(pair[0] + ': ' + pair[1])
      }

      if (trip) {
        await tripsAPI.update(trip.id, fd)
        toast.success('Trip updated successfully!')
      } else {
        await tripsAPI.create(fd)
        toast.success('New trip created!')
      }
      onSaved?.()
      onClose()
    } catch (err) {
      console.error('API Error:', err.response?.data)
      const errs = err.response?.data?.errors || {}
      setErrors(errs)
      if (!Object.keys(errs).length) {
        toast.error(err.response?.data?.message || 'Failed to save trip')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'details', label: 'Details' },
    { id: 'media', label: 'Media' },
  ]

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50 flex items-start justify-center
                   p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-2xl overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-navy-900">
            <h2 className="font-display text-lg font-semibold text-white">
              {trip ? `Edit: ${trip.title}` : 'Add New Trip'}
            </h2>
            <button onClick={onClose} className="text-white/60 hover:text-white p-1 transition-colors">
              <FiX size={20} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 px-6 pt-4 border-b border-gray-100">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 text-sm font-medium rounded-t-xl transition-all -mb-px ${
                  activeTab === t.id
                    ? 'bg-white border border-b-white border-gray-200 text-navy-900'
                    : 'text-navy-500 hover:text-navy-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">

              {/* Tab: Basic Info */}
              {activeTab === 'basic' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Title *</label>
                    <input 
                      name="title" 
                      value={form.title} 
                      onChange={handleChange}
                      className={`input-field ${errors.title ? 'border-red-400' : ''}`}
                      placeholder="Amazing Journey to..." 
                      required 
                    />
                    {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title[0]}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Country *</label>
                      <input 
                        name="country" 
                        value={form.country} 
                        onChange={handleChange}
                        className={`input-field ${errors.country ? 'border-red-400' : ''}`}
                        placeholder="Peru" 
                        required 
                      />
                      {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country[0]}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">City *</label>
                      <input 
                        name="city" 
                        value={form.city} 
                        onChange={handleChange}
                        className={`input-field ${errors.city ? 'border-red-400' : ''}`}
                        placeholder="Cusco" 
                        required 
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city[0]}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Price (USD) *</label>
                      <input 
                        name="price" 
                        type="number" 
                        min="0" 
                        step="0.01"
                        value={form.price} 
                        onChange={handleChange}
                        className={`input-field ${errors.price ? 'border-red-400' : ''}`}
                        placeholder="1299" 
                        required 
                      />
                      {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price[0]}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Duration (days) *</label>
                      <input 
                        name="duration_days" 
                        type="number" 
                        min="1"
                        value={form.duration_days} 
                        onChange={handleChange}
                        className={`input-field ${errors.duration_days ? 'border-red-400' : ''}`}
                        placeholder="7" 
                        required 
                      />
                      {errors.duration_days && <p className="text-red-500 text-xs mt-1">{errors.duration_days[0]}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Max Participants *</label>
                      <input 
                        name="max_participants" 
                        type="number" 
                        min="1"
                        value={form.max_participants} 
                        onChange={handleChange}
                        className={`input-field ${errors.max_participants ? 'border-red-400' : ''}`}
                        placeholder="16" 
                        required 
                      />
                      {errors.max_participants && <p className="text-red-500 text-xs mt-1">{errors.max_participants[0]}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">Category *</label>
                      <select 
                        name="category" 
                        value={form.category} 
                        onChange={handleChange} 
                        className="input-field"
                      >
                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                      </select>
                      {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category[0]}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Difficulty</label>
                    <div className="flex gap-3">
                      {DIFFICULTIES.map(d => (
                        <label key={d} className={`flex-1 flex items-center justify-center gap-2 py-2.5
                          rounded-xl border cursor-pointer text-sm font-medium transition-all ${
                            form.difficulty === d
                              ? 'bg-navy-900 text-white border-navy-900'
                              : 'border-navy-200 text-navy-600 hover:border-navy-400'
                          }`}>
                          <input 
                            type="radio" 
                            name="difficulty" 
                            value={d}
                            checked={form.difficulty === d} 
                            onChange={handleChange} 
                            className="sr-only" 
                          />
                          {d}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-6 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        name="is_active" 
                        checked={form.is_active} 
                        onChange={handleChange} 
                        className="sr-only" 
                      />
                      <div className={`w-10 h-6 rounded-full transition-colors ${form.is_active ? 'bg-green-500' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full shadow mt-1 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-1'}`} />
                      </div>
                      <span className="text-sm font-medium text-navy-700">Active</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        name="is_featured" 
                        checked={form.is_featured} 
                        onChange={handleChange} 
                        className="sr-only" 
                      />
                      <div className={`w-10 h-6 rounded-full transition-colors ${form.is_featured ? 'bg-amber-500' : 'bg-gray-300'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full shadow mt-1 transition-transform ${form.is_featured ? 'translate-x-5' : 'translate-x-1'}`} />
                      </div>
                      <span className="text-sm font-medium text-navy-700">Featured</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Tab: Details */}
              {activeTab === 'details' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Description *</label>
                    <textarea 
                      name="description" 
                      value={form.description} 
                      onChange={handleChange}
                      rows={5} 
                      required
                      className={`input-field resize-none ${errors.description ? 'border-red-400' : ''}`}
                      placeholder="Describe this trip in detail..." 
                    />
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description[0]}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      Highlights <span className="text-navy-400 font-normal">(separate with |)</span>
                    </label>
                    <input 
                      name="highlights" 
                      value={form.highlights} 
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Inca Trail|Sunrise view|Local cuisine" 
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        What's Included <span className="text-navy-400 font-normal">(one per line)</span>
                      </label>
                      <textarea 
                        name="included" 
                        value={form.included} 
                        onChange={handleChange}
                        rows={4} 
                        className="input-field resize-none text-sm"
                        placeholder="Hotel accommodation\nDaily breakfast\nGuided tours" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        Not Included <span className="text-navy-400 font-normal">(one per line)</span>
                      </label>
                      <textarea 
                        name="excluded" 
                        value={form.excluded} 
                        onChange={handleChange}
                        rows={4} 
                        className="input-field resize-none text-sm"
                        placeholder="International flights\nTravel insurance\nPersonal expenses" 
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Media */}
              {activeTab === 'media' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">Main Trip Image</label>
                    <label
                      htmlFor="trip-image"
                      className={`relative flex flex-col items-center justify-center w-full
                        rounded-2xl border-2 border-dashed cursor-pointer transition-all
                        overflow-hidden ${preview ? 'border-transparent' : 'border-navy-200 hover:border-amber-400 bg-navy-50'}`}
                      style={{ minHeight: '200px' }}
                    >
                      {preview ? (
                        <>
                          <img src={preview} alt="Preview" className="w-full h-52 object-cover rounded-2xl" />
                          <div className="absolute inset-0 bg-navy-900/40 opacity-0 hover:opacity-100
                                          transition-opacity flex items-center justify-center rounded-2xl">
                            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2
                                            flex items-center gap-2 text-white text-sm font-medium">
                              <FiUpload size={15} /> Change Image
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="py-12 text-center">
                          <FiUpload className="mx-auto text-navy-300 mb-3" size={32} />
                          <p className="text-navy-600 font-medium text-sm">Click to upload image</p>
                          <p className="text-navy-400 text-xs mt-1">PNG, JPG, WebP · Max 5MB</p>
                        </div>
                      )}
                      <input
                        id="trip-image"
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
                    <FiInfo className="text-amber-600 shrink-0 mt-0.5" size={16} />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium mb-1">Image Tips</p>
                      <ul className="space-y-0.5 text-amber-700 list-disc list-inside">
                        <li>Landscape orientation works best (16:9 ratio)</li>
                        <li>Minimum 800×450px recommended</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50">
              <div className="flex gap-2">
                {tabs.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeTab === t.id ? 'bg-navy-900 w-5' : 'bg-navy-200 hover:bg-navy-400'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-5 py-2.5 border border-gray-200 rounded-xl text-navy-700 text-sm
                             font-medium hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="btn-primary !rounded-xl !py-2.5 !px-6 flex items-center gap-2
                             disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving…</>
                  ) : (
                    <><FiCheck size={16} /> {trip ? 'Update Trip' : 'Create Trip'}</>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}