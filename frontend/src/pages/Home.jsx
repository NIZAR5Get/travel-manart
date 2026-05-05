// src/pages/Home.jsx
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { tripsAPI } from '../api/services'
import TripCard from '../components/TripCard'
import {
  FiSearch, FiMapPin, FiShield, FiAward,
  FiHeadphones, FiArrowRight, FiStar,
} from 'react-icons/fi'
import { MdExplore, MdBeachAccess, MdPark } from 'react-icons/md'
import { GiMountainRoad } from 'react-icons/gi'
import { FaMosque } from 'react-icons/fa'

// 📸 Liste des images de fond
const BACKGROUND_IMAGES = [
  '/images/maka.jpg',
  '/images/mazarat.jpg',
  '/images/mos.jpg',
  '/images/jady.jpg',
  
]

export default function Home() {
  const { t, i18n } = useTranslation()
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'

  // 🔄 Changer l'image de fond toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Category labels with translations
  const getCategoryLabel = (category) => {
    const labels = {
      'Adventure': t('categories.adventure'),
      'Beach': t('categories.beach'),
      'Cultural': t('categories.cultural'),
      'Wildlife': t('categories.wildlife'),
      'Omra & Hajj': t('categories.hajjOmra')
    }
    return labels[category] || category
  }

  // Hero stats with translations
  const HERO_STATS = [
    { value: '500+', label: t('home.stats.destinations') },
    { value: '12K+', label: t('home.stats.happyTravelers') },
    { value: '98%', label: t('home.stats.satisfactionRate') },
    { value: '15+', label: t('home.stats.yearsExperience') },
  ]

  const CATEGORIES = [
    { label: t('categories.adventure'), icon: GiMountainRoad, color: 'from-orange-500 to-red-500', key: 'Adventure' },
    { label: t('categories.beach'), icon: MdBeachAccess, color: 'from-cyan-500 to-blue-500', key: 'Beach' },
    { label: t('categories.cultural'), icon: MdExplore, color: 'from-purple-500 to-indigo-500', key: 'Cultural' },
    { label: t('categories.wildlife'), icon: MdPark, color: 'from-green-500 to-emerald-500', key: 'Wildlife' },
    { label: t('categories.hajjOmra'), icon: FaMosque, color: 'from-amber-500 to-yellow-600', key: 'Omra & Hajj' },
  ]

  const FEATURES = [
    { icon: FiShield, title: t('home.features.safe.title'), desc: t('home.features.safe.desc') },
    { icon: FiAward, title: t('home.features.award.title'), desc: t('home.features.award.desc') },
    { icon: FiHeadphones, title: t('home.features.support.title'), desc: t('home.features.support.desc') },
    { icon: FiStar, title: t('home.features.guides.title'), desc: t('home.features.guides.desc') },
  ]

  const TESTIMONIALS = [
    { name: 'Mamer guidour.', location: 'Sfax, Tunisia', text: t('home.testimonials.sarah'), rating: 5, avatar: 'S' },
    { name: 'Amer K.', location: 'London, UK', text: t('home.testimonials.thomas'), rating: 5, avatar: 'T' },
    { name: 'Med T.', location: 'Tokyos, Japan', text: t('home.testimonials.yuki'), rating: 5, avatar: 'Y' },
  ]

  const quickDestinations = [
    { en: 'Sfax', ar: 'صفاقس' },
    { en: 'Tunis', ar: 'تونس' },
    { en: 'Mourouj', ar: 'المروج' },
    { en: 'Benzarte', ar: 'بنزرت' },
    { en: 'Gabes', ar: 'قابس' },
  ]

  useEffect(() => {
    tripsAPI.getFeatured()
      .then((response) => {
        const featuredData = response.data
        if (Array.isArray(featuredData)) {
          setFeatured(featuredData)
        } else if (featuredData && typeof featuredData === 'object') {
          if (Array.isArray(featuredData.data)) {
            setFeatured(featuredData.data)
          } else {
            setFeatured([])
          }
        } else {
          setFeatured([])
        }
      })
      .catch((error) => {
        console.error('Error fetching featured trips:', error)
        setFeatured([])
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/trips?search=${encodeURIComponent(searchQuery)}`)
  }

  return (
    <div className="overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section avec images qui défilent */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        
        {/* Images de fond qui défilent */}
        {BACKGROUND_IMAGES.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              currentImageIndex === index ? 'opacity-100 z-0' : 'opacity-0 z-0'
            }`}
            style={{ backgroundImage: `url('${img}')` }}
          />
        ))}
        
        {/* Overlay gradient sombre pour la lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/80 via-navy-900/70 to-navy-800/60 z-10" />

        {/* Indicateurs de slide (petits points) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {BACKGROUND_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentImageIndex === index 
                  ? 'w-8 bg-amber-400' 
                  : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Contenu du hero (animé à chaque changement d'image) */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 text-center pt-24 pb-16">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-amber-500/20 border border-amber-500/30 text-amber-400
                             text-sm font-medium px-4 py-2 rounded-full mb-6 tracking-wide">
              ✦ {t('home.awardBadge')}
            </span>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white
                           leading-tight mb-6">
              {t('home.heroTitle')}{' '}
              <span className="text-gradient">{t('home.heroTitleHighlight')}</span>
            </h1>

            <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('home.heroSubtitle')}
            </p>

            {/* Search bar */}
            <form onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-12">
              <div className="flex-1 relative">
                <FiSearch className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-4' : 'left-4'}`} size={20} />
                <input
                  type="text"
                  placeholder={t('home.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full py-4 rounded-2xl bg-white/95 text-navy-900
                             placeholder-navy-400 font-sans focus:outline-none focus:ring-2
                             focus:ring-amber-400 text-base shadow-xl ${isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4'}`}
                />
              </div>
              <button type="submit" className="btn-primary !rounded-2xl !px-8 !py-4 text-base shadow-xl">
                {t('home.explore')}
              </button>
            </form>

            {/* Quick filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-16">
              {quickDestinations.map((dest) => (
                <Link
                  key={dest.en}
                  to={`/trips?search=${dest.en}`}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border
                             border-white/20 text-white/80 hover:text-white text-sm px-4 py-2
                             rounded-full transition-all duration-300"
                >
                  <FiMapPin size={12} className="text-amber-400" />
                  {isRTL ? dest.ar : dest.en}
                </Link>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {HERO_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-3xl font-bold text-amber-400">{stat.value}</p>
                  <p className="text-white/60 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title mb-4">{t('home.categoriesTitle')}</h2>
            <p className="text-navy-500 max-w-xl mx-auto">
              {t('home.categoriesSubtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/trips?category=${cat.key}`}
                  className="group relative overflow-hidden rounded-2xl aspect-square flex flex-col
                             items-center justify-center cursor-pointer"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90
                                   group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="relative z-10 text-center">
                    <cat.icon className="text-white text-4xl mx-auto mb-3 group-hover:scale-125
                                        transition-transform duration-300" />
                    <p className="text-white font-display font-semibold text-lg">{cat.label}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Trips Section (reste identique) */}
      <section className="py-20 bg-cream">
        {/* ... le reste de votre code reste identique ... */}
      </section>

      {/* Features Section (reste identique) */}
      <section className="py-20 bg-navy-900">
        {/* ... le reste de votre code reste identique ... */}
      </section>

      {/* Testimonials Section (reste identique) */}
      <section className="py-20 bg-white">
        {/* ... le reste de votre code reste identique ... */}
      </section>

      {/* CTA Section (reste identique) */}
      <section className="py-24 relative overflow-hidden">
        {/* ... le reste de votre code reste identique ... */}
      </section>
    </div>
  )
}