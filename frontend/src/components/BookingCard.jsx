// src/components/BookingCard.jsx
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCalendar, FiUsers, FiMapPin, FiHash, FiX, FiExternalLink } from 'react-icons/fi'
import { StatusBadge } from './ui/index.jsx'
import { formatDate, formatPrice, storageUrl } from '../utils/helpers'

export default function BookingCard({ booking, index = 0, onCancel }) {
  const { trip, status, booking_date, participants, total_price, booking_reference, notes } = booking
  const imgUrl = storageUrl(trip?.image)

  const canCancel = ['pending', 'confirmed'].includes(status)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden
                 hover:shadow-md transition-all duration-300 group"
    >
      <div className="flex flex-col sm:flex-row">
        {/* Trip thumbnail */}
        <div className="sm:w-40 h-36 sm:h-auto overflow-hidden shrink-0 relative">
          <img
            src={imgUrl}
            alt={trip?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400' }}
          />
          {/* Category pill over image */}
          {trip?.category && (
            <span className="absolute bottom-2 left-2 badge bg-white/90 text-navy-700 text-xs shadow-sm">
              {trip.category}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col gap-3">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                to={`/trips/${trip?.slug}`}
                className="font-display font-semibold text-navy-900 text-lg leading-tight
                           hover:text-amber-600 transition-colors line-clamp-2 block"
              >
                {trip?.title}
              </Link>
              <div className="flex items-center gap-1.5 mt-1 text-xs text-navy-400">
                <FiHash size={11} />
                <span className="font-mono">{booking_reference}</span>
              </div>
            </div>
            <StatusBadge status={status} />
          </div>

          {/* Meta grid */}
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-navy-500">
            <span className="flex items-center gap-1.5">
              <FiCalendar size={13} className="text-amber-500 shrink-0" />
              {formatDate(booking_date)}
            </span>
            <span className="flex items-center gap-1.5">
              <FiUsers size={13} className="text-amber-500 shrink-0" />
              {participants} {participants === 1 ? 'traveller' : 'travellers'}
            </span>
            <span className="flex items-center gap-1.5">
              <FiMapPin size={13} className="text-amber-500 shrink-0" />
              {trip?.city}, {trip?.country}
            </span>
          </div>

          {/* Notes if present */}
          {notes && (
            <p className="text-xs text-navy-400 bg-navy-50 rounded-xl px-3 py-2 italic line-clamp-2">
              "{notes}"
            </p>
          )}

          {/* Footer: price + actions */}
          <div className="flex items-center justify-between pt-3 border-t border-navy-100 mt-auto">
            <div>
              <p className="text-xs text-navy-400">Total paid</p>
              <p className="font-display font-bold text-xl text-navy-900">
                {formatPrice(total_price)}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                to={`/trips/${trip?.slug}`}
                className="flex items-center gap-1.5 text-xs font-medium text-amber-600 hover:text-amber-700
                           px-3 py-2 border border-amber-200 hover:border-amber-400 rounded-xl transition-colors"
              >
                <FiExternalLink size={12} /> View Trip
              </Link>
              {canCancel && (
                <button
                  onClick={() => onCancel?.(booking.id)}
                  className="flex items-center gap-1.5 text-xs font-medium text-red-500 hover:text-red-600
                             px-3 py-2 border border-red-200 hover:border-red-300 rounded-xl transition-colors"
                >
                  <FiX size={12} /> Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
