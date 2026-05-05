// src/pages/MyBookings.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { bookingsAPI } from '../api/services'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { FiCalendar, FiUsers, FiMapPin, FiX } from 'react-icons/fi'

const STATUS_STYLES = {
  pending:   'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-600',
  completed: 'bg-navy-100 text-navy-700',
}

const STATUS_NAMES = {
  en: { pending: 'Pending', confirmed: 'Confirmed', cancelled: 'Cancelled', completed: 'Completed' },
  ar: { pending: 'قيد الانتظار', confirmed: 'مؤكد', cancelled: 'ملغي', completed: 'مكتمل' }
}

export default function MyBookings() {
  const { t, i18n } = useTranslation()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const isRTL = i18n.language === 'ar'
  const statusNames = STATUS_NAMES[i18n.language] || STATUS_NAMES.en

  const fetchBookings = () => {
    setLoading(true)
    bookingsAPI.getMyBookings()
      .then(({ data }) => setBookings(data))
      .catch(() => toast.error(t('common.error')))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchBookings() }, [])

  const handleCancel = async (id) => {
    if (!confirm(t('bookings.cancelConfirm'))) return
    try {
      await bookingsAPI.cancel(id)
      toast.success(t('bookings.cancelSuccess'))
      fetchBookings()
    } catch (err) {
      toast.error(err.response?.data?.message || t('common.error'))
    }
  }

  return (
    <div className="min-h-screen bg-cream pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="bg-navy-900 py-14 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl font-bold text-white mb-2">{t('bookings.title')}</h1>
          <p className="text-white/60">{t('bookings.subtitle')}</p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {loading ? (
          <div className="space-y-4">{[...Array(3)].map((_, i) => (<div key={i} className="bg-white rounded-2xl p-6 animate-pulse"><div className="flex gap-4"><div className="w-24 h-20 bg-navy-100 rounded-xl" /><div className="flex-1 space-y-3"><div className="h-5 bg-navy-100 rounded w-1/2" /><div className="h-4 bg-navy-100 rounded w-1/3" /><div className="h-4 bg-navy-100 rounded w-1/4" /></div></div></div>))}</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20"><p className="text-5xl mb-4">✈️</p><h3 className="font-display text-2xl font-bold text-navy-900 mb-2">{t('bookings.noBookings')}</h3><p className="text-navy-500 mb-6">{t('bookings.yourAdventures')}</p><Link to="/trips" className="btn-primary">{t('bookings.exploreTrips')}</Link></div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, i) => {
              const imgUrl = booking.trip?.image?.startsWith('http') ? booking.trip.image : `${import.meta.env.VITE_STORAGE_URL}/${booking.trip?.image}`
              return (<motion.div key={booking.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className={`flex flex-col sm:flex-row ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                  <div className="sm:w-36 h-36 sm:h-auto shrink-0"><img src={imgUrl} alt={booking.trip?.title} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400' }} /></div>
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div><div className={`flex items-start justify-between gap-3 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}><div><h3 className="font-display font-semibold text-navy-900 text-lg leading-tight">{booking.trip?.title}</h3><p className="text-xs text-navy-400 mt-0.5">{t('bookings.ref')}: {booking.booking_reference}</p></div><span className={`badge shrink-0 ${STATUS_STYLES[booking.status]}`}>{statusNames[booking.status]}</span></div>
                      <div className={`flex flex-wrap gap-4 text-sm text-navy-500 mt-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="flex items-center gap-1.5"><FiCalendar size={13} className="text-amber-500" />{new Date(booking.booking_date).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'medium' })}</span>
                        <span className="flex items-center gap-1.5"><FiUsers size={13} className="text-amber-500" />{booking.participants} {booking.participants === 1 ? (isRTL ? 'شخص' : 'person') : (isRTL ? 'أشخاص' : 'people')}</span>
                        <span className="flex items-center gap-1.5"><FiMapPin size={13} className="text-amber-500" />{booking.trip?.country}</span>
                      </div>
                    </div>
                    <div className={`flex items-center justify-between mt-4 pt-3 border-t border-navy-100 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div><p className="text-xs text-navy-400">{t('bookings.totalPaid')}</p><p className="font-display font-bold text-xl text-navy-900">${Number(booking.total_price).toLocaleString()}</p></div>
                      <div className="flex gap-2">
                        <Link to={`/trips/${booking.trip?.slug}`} className="text-xs font-medium text-amber-600 hover:text-amber-700 px-3 py-2 border border-amber-200 hover:border-amber-400 rounded-xl transition-colors">{t('bookings.viewTrip')}</Link>
                        {['pending', 'confirmed'].includes(booking.status) && (<button onClick={() => handleCancel(booking.id)} className="text-xs font-medium text-red-500 hover:text-red-600 px-3 py-2 border border-red-200 hover:border-red-300 rounded-xl transition-colors flex items-center gap-1"><FiX size={12} /> {t('bookings.cancel')}</button>)}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>)
            })}
          </div>
        )}
      </div>
    </div>
  )
}