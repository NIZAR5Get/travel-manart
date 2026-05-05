// src/pages/Favorites.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { favoritesAPI } from '../api/services'
import TripCard from '../components/TripCard'
import { FiHeart } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

export default function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
   const { t, i18n } = useTranslation()
   const isRTL = i18n.language === 'ar'

  const fetchFavorites = () => {
    setLoading(true)
    favoritesAPI.getAll()
      .then(({ data }) => setFavorites(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchFavorites() }, [])

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="bg-navy-900 py-14 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <FiHeart className="text-red-400 fill-current" size={28} />
            <h1 className="font-display text-4xl font-bold text-white">{t('nav.MyFavorites')}</h1>
          </div>
          <p className="text-white/60">Your saved trips, ready to book whenever you are.</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                <div className="h-52 bg-navy-100" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-navy-100 rounded w-1/3" />
                  <div className="h-6 bg-navy-100 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-20">
            <FiHeart className="text-navy-200 mx-auto mb-4" size={60} />
            <h3 className="font-display text-2xl font-bold text-navy-900 mb-2">No saved trips yet</h3>
            <p className="text-navy-500 mb-6">
              Browse destinations and tap the ❤️ to save your favourites.
            </p>
            <Link to="/trips" className="btn-primary">Explore Trips</Link>
          </div>
        ) : (
          <>
            <p className="text-navy-500 text-sm mb-6">{favorites.length} saved {favorites.length === 1 ? 'trip' : 'trips'}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  isFav={true}
                  onFavChange={fetchFavorites}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
