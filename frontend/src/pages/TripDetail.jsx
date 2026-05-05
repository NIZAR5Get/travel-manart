// src/pages/TripDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { tripsAPI, bookingsAPI, favoritesAPI } from '../api/services'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import PaymentModal from '../components/PaymentModal'
import {
  FiMapPin, FiClock, FiUsers, FiStar, FiHeart,
  FiCheck, FiX, FiCalendar, FiMinus, FiPlus,
  FiChevronLeft, FiChevronRight, FiArrowLeft,
} from 'react-icons/fi'

const DIFFICULTY_COLORS = {
  Easy:     'bg-green-100 text-green-700',
  Moderate: 'bg-yellow-100 text-yellow-700',
  Hard:     'bg-red-100 text-red-700',
}

export default function TripDetail() {
  const { t, i18n } = useTranslation()
  const { slug } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const isRTL = i18n.language === 'ar'

  const [trip, setTrip] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFavorited, setIsFavorited] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [bookingOpen, setBookingOpen] = useState(false)

  // Booking form state
  const [bookDate, setBookDate] = useState('')
  const [participants, setParticipants] = useState(1)
  const [notes, setNotes] = useState('')
  const [booking, setBooking] = useState(false)

  // Payment modal state
  const [showPayment, setShowPayment] = useState(false)
  const [paymentData, setPaymentData] = useState(null)

  useEffect(() => {
    setLoading(true)
    tripsAPI.getBySlug(slug)
      .then(({ data }) => {
        setTrip(data)
        if (isAuthenticated) {
          favoritesAPI.check(data.id).then(({ data: fav }) => setIsFavorited(fav.is_favorited))
        }
      })
      .catch(() => navigate('/trips'))
      .finally(() => setLoading(false))
  }, [slug, isAuthenticated, navigate])

  const allImages = trip ? [trip.image, ...(trip.gallery || [])].filter(Boolean) : []

  const getImageUrl = (img) =>
    img?.startsWith('http') ? img : `${import.meta.env.VITE_STORAGE_URL}/${img}`

  const handleFavorite = async () => {
    if (!isAuthenticated) { 
      toast.error(isRTL ? 'الرجاء تسجيل الدخول لحفظ المفضلة' : 'Please log in to save favorites')
      return 
    }
    const { data } = await favoritesAPI.toggle(trip.id)
    setIsFavorited(data.is_favorited)
    toast.success(data.message)
  }

  // Nouvelle fonction handleBook avec paiement
  const handleBook = (e) => {
    e.preventDefault()
    if (!isAuthenticated) { 
      toast.error(isRTL ? 'الرجاء تسجيل الدخول لحجز رحلة' : 'Please log in to book a trip')
      return 
    }
    if (!bookDate) { 
      toast.error(isRTL ? 'الرجاء تحديد تاريخ السفر' : 'Please select a travel date')
      return 
    }

    // Ouvrir la modale de paiement
    setPaymentData({
      tripId: trip.id,
      tripTitle: trip.title,
      participants: participants,
      totalPrice: totalPrice,
      bookingDate: bookDate,
      notes: notes
    })
    setShowPayment(true)
  }

  // Fonction appelée après paiement réussi
  const handlePaymentSuccess = async () => {
    setBooking(true)
    try {
      await bookingsAPI.create({
        trip_id: paymentData.tripId,
        booking_date: paymentData.bookingDate,
        participants: paymentData.participants,
        notes: paymentData.notes
      })
      toast.success(isRTL ? '🎉 تم تأكيد الحجز! تحقق من حجوزاتي للتفاصيل.' : '🎉 Booking confirmed! Check My Bookings for details.')
      navigate('/my-bookings')
    } catch (err) {
      toast.error(err.response?.data?.message || (isRTL ? 'فشل الحجز. يرجى المحاولة مرة أخرى.' : 'Booking failed. Please try again.'))
    } finally {
      setBooking(false)
    }
  }

  const totalPrice = trip ? (trip.price * participants) : 0

  if (loading) return (
    <div className="min-h-screen bg-cream pt-20 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!trip) return null

  return (
    <div className="min-h-screen bg-cream pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero image gallery */}
      <div className="relative h-[55vh] md:h-[70vh] overflow-hidden bg-navy-900">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={getImageUrl(allImages[activeImage])}
            alt={trip.title}
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200' }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-900/20" />

        {/* Nav arrows */}
        {allImages.length > 1 && (
          <>
            <button
              onClick={() => setActiveImage(i => (i - 1 + allImages.length) % allImages.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40
                         backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
            >
              <FiChevronLeft size={20} />
            </button>
            <button
              onClick={() => setActiveImage(i => (i + 1) % allImages.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40
                         backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
            >
              <FiChevronRight size={20} />
            </button>
            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {allImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeImage ? 'w-6 h-2 bg-amber-400' : 'w-2 h-2 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Back button */}
        <Link to="/trips"
          className="absolute top-6 left-6 flex items-center gap-2 bg-white/20 hover:bg-white/30
                     backdrop-blur-sm text-white text-sm px-4 py-2 rounded-full transition-all">
          <FiArrowLeft size={16} /> {isRTL ? 'العودة إلى الرحلات' : 'Back to Trips'}
        </Link>

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className={`absolute top-6 right-6 w-11 h-11 rounded-full flex items-center justify-center
                     backdrop-blur-sm transition-all duration-300 ${
                       isFavorited
                         ? 'bg-red-500 text-white scale-110'
                         : 'bg-white/20 text-white hover:bg-red-500'
                     }`}
        >
          <FiHeart size={20} className={isFavorited ? 'fill-current' : ''} />
        </button>

        {/* Hero title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="badge bg-amber-500 text-white">{trip.category}</span>
              {trip.difficulty && (
                <span className={`badge ${DIFFICULTY_COLORS[trip.difficulty] || 'bg-navy-100 text-navy-700'}`}>
                  {trip.difficulty}
                </span>
              )}
              {trip.is_featured && <span className="badge bg-white/20 text-white backdrop-blur-sm">✦ {isRTL ? 'مميز' : 'Featured'}</span>}
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-2 leading-tight">
              {trip.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <span className="flex items-center gap-1.5">
                <FiMapPin size={14} className="text-amber-400" />
                {trip.city}, {trip.country}
              </span>
              <span className="flex items-center gap-1.5">
                <FiClock size={14} className="text-amber-400" />
                {trip.duration_days} {isRTL ? 'أيام' : 'days'}
              </span>
              <span className="flex items-center gap-1.5">
                <FiUsers size={14} className="text-amber-400" />
                {isRTL ? `الحد الأقصى ${trip.max_participants} شخص` : `Max ${trip.max_participants} people`}
              </span>
              {trip.rating > 0 && (
                <span className="flex items-center gap-1.5">
                  <FiStar size={14} className="text-amber-400 fill-current" />
                  {Number(trip.rating).toFixed(1)} ({trip.reviews_count} {isRTL ? 'تقييمات' : 'reviews'})
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">
            {/* Description */}
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">
                {isRTL ? 'عن هذه الرحلة' : 'About This Trip'}
              </h2>
              <p className="text-navy-600 leading-relaxed text-base">{trip.description}</p>
            </motion.section>

            {/* Highlights */}
            {trip.highlights && (
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="font-display text-2xl font-bold text-navy-900 mb-5">
                  {isRTL ? 'أبرز معالم الرحلة' : 'Trip Highlights'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trip.highlights.split('|').map((h, i) => (
                    <div key={i} className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-xl p-3">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center shrink-0">
                        <FiCheck size={13} className="text-white" />
                      </div>
                      <span className="text-navy-700 text-sm font-medium">{h.trim()}</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Included / Excluded */}
            {(trip.included?.length > 0 || trip.excluded?.length > 0) && (
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="font-display text-2xl font-bold text-navy-900 mb-5">
                  {isRTL ? 'ماذا تشمل الرحلة' : "What's Included"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {trip.included?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
                        <FiCheck className="text-green-500" /> {isRTL ? 'مشمل' : 'Included'}
                      </h4>
                      <ul className="space-y-2">
                        {trip.included.map((item, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-navy-600 text-sm">
                            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                              <FiCheck size={11} className="text-green-600" />
                            </div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {trip.excluded?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
                        <FiX className="text-red-400" /> {isRTL ? 'غير مشمل' : 'Not Included'}
                      </h4>
                      <ul className="space-y-2">
                        {trip.excluded.map((item, i) => (
                          <li key={i} className="flex items-center gap-2.5 text-navy-600 text-sm">
                            <div className="w-5 h-5 bg-red-50 rounded-full flex items-center justify-center shrink-0">
                              <FiX size={11} className="text-red-400" />
                            </div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.section>
            )}

            {/* Gallery thumbnails */}
            {allImages.length > 1 && (
              <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h2 className="font-display text-2xl font-bold text-navy-900 mb-5">
                  {isRTL ? 'معرض الصور' : 'Photo Gallery'}
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => { setActiveImage(i); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      className={`aspect-video rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                        activeImage === i ? 'border-amber-500 scale-95' : 'border-transparent hover:border-amber-300'
                      }`}
                    >
                      <img
                        src={getImageUrl(img)}
                        alt={`Gallery ${i + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400' }}
                      />
                    </button>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* Right: Booking card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-xl border border-navy-100 overflow-hidden"
              >
                {/* Price header */}
                <div className="bg-navy-900 p-6 text-white">
                  <div className="flex items-end gap-2 mb-1">
                    <span className="font-display text-4xl font-bold text-amber-400">
                      {Number(trip.price).toLocaleString()} DT
                    </span>
                    <span className="text-white/60 text-sm mb-1">{isRTL ? 'للفرد' : 'per person'}</span>
                  </div>
                  <p className="text-white/60 text-sm">{trip.duration_days} {isRTL ? 'أيام' : 'days'} · {trip.country}</p>
                </div>

                {/* Booking form */}
                <div className="p-6">
                  <form onSubmit={handleBook} className="space-y-5">
                    {/* Date */}
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        <FiCalendar className="inline mr-1.5 text-amber-500" size={14} />
                        {isRTL ? 'تاريخ السفر' : 'Travel Date'}
                      </label>
                      <input
                        type="date"
                        value={bookDate}
                        min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                        onChange={(e) => setBookDate(e.target.value)}
                        className="input-field"
                      />
                    </div>

                    {/* Participants */}
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        <FiUsers className="inline mr-1.5 text-amber-500" size={14} />
                        {isRTL ? 'عدد المشاركين' : 'Participants'}
                      </label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setParticipants(p => Math.max(1, p - 1))}
                          className="w-10 h-10 bg-navy-100 hover:bg-navy-200 rounded-xl flex items-center
                                     justify-center text-navy-700 transition-colors font-bold"
                        >
                          <FiMinus size={16} />
                        </button>
                        <span className="flex-1 text-center text-navy-900 font-semibold text-lg">
                          {participants}
                        </span>
                        <button
                          type="button"
                          onClick={() => setParticipants(p => Math.min(trip.max_participants, p + 1))}
                          className="w-10 h-10 bg-navy-100 hover:bg-navy-200 rounded-xl flex items-center
                                     justify-center text-navy-700 transition-colors font-bold"
                        >
                          <FiPlus size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        {isRTL ? 'طلبات خاصة' : 'Special Requests'} <span className="text-navy-400 font-normal">({isRTL ? 'اختياري' : 'optional'})</span>
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={3}
                        placeholder={isRTL ? 'متطلبات غذائية، احتياجات خاصة...' : 'Dietary requirements, accessibility needs...'}
                        className="input-field resize-none"
                      />
                    </div>

                    {/* Price summary */}
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between text-sm text-navy-600">
                        <span>{Number(trip.price).toLocaleString()} DT × {participants} {participants === 1 ? (isRTL ? 'شخص' : 'person') : (isRTL ? 'أشخاص' : 'people')}</span>
                        <span>{totalPrice.toLocaleString()} DT</span>
                      </div>
                      <div className="flex justify-between font-bold text-navy-900 pt-2 border-t border-amber-200">
                        <span>{isRTL ? 'المجموع' : 'Total'}</span>
                        <span className="text-amber-600">{totalPrice.toLocaleString()} DT</span>
                      </div>
                    </div>

                    {isAuthenticated ? (
                      <button
                        type="submit"
                        disabled={booking}
                        className="w-full btn-primary !rounded-xl py-4 text-base disabled:opacity-60
                                   disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {booking ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            {isRTL ? 'جاري المعالجة...' : 'Processing...'}
                          </>
                        ) : (
                          isRTL ? 'احجز هذه الرحلة' : 'Book This Trip'
                        )}
                      </button>
                    ) : (
                      <Link to="/login" className="w-full btn-primary !rounded-xl py-4 text-base text-center block">
                        {isRTL ? 'سجل الدخول للحجز' : 'Log In to Book'}
                      </Link>
                    )}
                  </form>

                  <p className="text-center text-navy-400 text-xs mt-4">
                    {isRTL ? 'إلغاء مجاني حتى 7 أيام قبل المغادرة' : 'Free cancellation up to 7 days before departure'}
                  </p>
                </div>
              </motion.div>

              {/* Quick info */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { icon: FiClock, label: isRTL ? 'المدة' : 'Duration', value: `${trip.duration_days} ${isRTL ? 'أيام' : 'days'}` },
                  { icon: FiUsers, label: isRTL ? 'حجم المجموعة' : 'Group size', value: `${isRTL ? 'الحد الأقصى' : 'Max'} ${trip.max_participants}` },
                  { icon: FiMapPin, label: isRTL ? 'الموقع' : 'Location', value: trip.country },
                  { icon: FiStar, label: isRTL ? 'التقييم' : 'Rating', value: trip.rating > 0 ? `${Number(trip.rating).toFixed(1)}/5` : (isRTL ? 'جديد' : 'New') },
                ].map((info) => (
                  <div key={info.label} className="bg-white rounded-xl p-3 border border-navy-100 text-center">
                    <info.icon className="text-amber-500 mx-auto mb-1" size={18} />
                    <p className="text-xs text-navy-400">{info.label}</p>
                    <p className="text-sm font-semibold text-navy-900">{info.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={showPayment}
        onClose={() => setShowPayment(false)}
        bookingData={paymentData}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  )
}