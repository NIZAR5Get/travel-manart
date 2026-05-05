// src/components/TripCard.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiMapPin, FiClock, FiStar, FiUsers } from 'react-icons/fi'
import { favoritesAPI } from '../api/services'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const CATEGORY_COLORS = {
  Adventure: 'bg-orange-100 text-orange-700',
  Beach:     'bg-cyan-100 text-cyan-700',
  Cultural:  'bg-purple-100 text-purple-700',
  Wildlife:  'bg-green-100 text-green-700',
  Wellness:  'bg-pink-100 text-pink-700',
  Default:   'bg-navy-100 text-navy-700',
}

export default function TripCard({ trip, isFav = false, onFavChange }) {
  const { isAuthenticated } = useAuth()
  const [favorited, setFavorited] = useState(isFav)
  const [toggling, setToggling] = useState(false)

  const categoryColor = CATEGORY_COLORS[trip.category] || CATEGORY_COLORS.Default

  const handleFavorite = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please log in to save favorites')
      return
    }
    if (toggling) return
    setToggling(true)
    try {
      const { data } = await favoritesAPI.toggle(trip.id)
      setFavorited(data.is_favorited)
      toast.success(data.message)
      onFavChange?.()
    } catch {
      toast.error('Something went wrong')
    } finally {
      setToggling(false)
    }
  }

  const imageUrl = trip.image?.startsWith('http')
    ? trip.image
    : `${import.meta.env.VITE_STORAGE_URL}/${trip.image}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Link to={`/trips/${trip.slug}`} className="group block">
        <div className="card group-hover:-translate-y-2 transition-all duration-400">
          {/* Image */}
          <div className="relative overflow-hidden h-52">
            <img
              src={imageUrl}
              alt={trip.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600'
              }}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />

            {/* Top badges */}
            <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
              <span className={`badge ${categoryColor} font-medium shadow-sm`}>
                {trip.category}
              </span>
              {trip.is_featured && (
                <span className="badge bg-amber-500 text-white shadow-sm">
                  ✦ Featured
                </span>
              )}
            </div>

            {/* Favorite button */}
            <button
              onClick={handleFavorite}
              disabled={toggling}
              className={`absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center
                         shadow-lg transition-all duration-300 ${
                           favorited
                             ? 'bg-red-500 text-white scale-110'
                             : 'bg-white/90 text-navy-500 hover:bg-red-500 hover:text-white hover:scale-110'
                         }`}
            >
              <FiHeart size={16} className={favorited ? 'fill-current' : ''} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5">
            <div className="flex items-center gap-1 text-xs text-navy-500 mb-2">
              <FiMapPin size={12} className="text-amber-500" />
              <span>{trip.city}, {trip.country}</span>
            </div>

            <h3 className="font-display font-semibold text-navy-900 text-lg leading-tight
                           mb-3 group-hover:text-amber-600 transition-colors line-clamp-2">
              {trip.title}
            </h3>

            {/* Stats row */}
            <div className="flex items-center gap-4 text-xs text-navy-500 mb-4">
              <span className="flex items-center gap-1">
                <FiClock size={12} className="text-amber-500" />
                {trip.duration_days} days
              </span>
              <span className="flex items-center gap-1">
                <FiUsers size={12} className="text-amber-500" />
                Max {trip.max_participants}
              </span>
              {trip.rating > 0 && (
                <span className="flex items-center gap-1">
                  <FiStar size={12} className="text-amber-500 fill-current" />
                  {Number(trip.rating).toFixed(1)}
                  {trip.reviews_count > 0 && (
                    <span className="text-navy-400">({trip.reviews_count})</span>
                  )}
                </span>
              )}
            </div>

            {/* Price + CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-navy-100">
              <div>
                <span className="text-xs text-navy-400">From</span>
                <p className="font-display font-bold text-2xl text-navy-900">
                  ${Number(trip.price).toLocaleString()}
                </p>
                <span className="text-xs text-navy-400">per person</span>
              </div>
              <div className="bg-amber-500 group-hover:bg-amber-600 text-white text-sm font-medium
                              px-4 py-2 rounded-full transition-colors duration-300">
                View Trip →
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
