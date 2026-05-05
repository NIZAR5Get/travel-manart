// src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from "../LanguageSwitcher";
import toast from 'react-hot-toast'
import {
  FiMenu, FiX, FiHeart, FiCalendar, FiUser,
  FiLogOut, FiSettings, FiChevronDown,
} from 'react-icons/fi'

export default function Navbar() {
  const { isAuthenticated, user, isAdmin, logout } = useAuth()
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isHome = location.pathname === '/'
  const isRTL = i18n.language === 'ar'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  const handleLogout = async () => {
    await logout()
    toast.success(t('nav.logoutSuccess') || 'Logged out successfully')
    navigate('/')
  }

  const navLinks = [
    { label: t('nav.destinations'), href: '/trips' },
    { label: t('nav.contact'), href: '/contact' },
  ]

  const isTransparent = isHome && !scrolled

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-[9999] transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-navy-900/95 backdrop-blur-md shadow-lg'
      }`}
      style={{ width: '100%', minWidth: '100%' }}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 w-full">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 flex items-center justify-center
                  group-hover:scale-110 transition-transform duration-300">
              <img  
                src="/manarat2.png"  
                alt="Manarat Logo"  
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-display text-xl font-bold text-white tracking-wide whitespace-nowrap">
              {t('nav.manarat')}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-amber-400 ${
                  location.pathname === link.href
                    ? 'text-amber-400'
                    : 'text-white/80'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <LanguageSwitcher />

            {isAuthenticated ? (
              <>
                <Link to="/favorites"
                  className="p-2 text-white/70 hover:text-amber-400 transition-colors"
                  title={t('nav.favorites')}>
                  <FiHeart size={20} />
                </Link>
                <Link to="/my-bookings"
                  className="p-2 text-white/70 hover:text-amber-400 transition-colors"
                  title={t('nav.bookings')}>
                  <FiCalendar size={20} />
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20
                               rounded-full px-3 py-2 transition-all duration-200"
                  >
                    <div className="w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {user?.name?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-white text-sm font-medium max-w-24 truncate">
                      {user?.name?.split(' ')[0]}
                    </span>
                    <FiChevronDown className={`text-white/60 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className={`absolute top-full mt-2 w-52 bg-white rounded-2xl
                                   shadow-2xl border border-navy-100 overflow-hidden z-[10000]
                                   ${isRTL ? 'left-0' : 'right-0'}`}
                        onMouseLeave={() => setUserMenuOpen(false)}
                      >
                        <div className="px-4 py-3 border-b border-navy-100">
                          <p className="font-medium text-navy-900 text-sm">{user?.name}</p>
                          <p className="text-navy-500 text-xs truncate">{user?.email}</p>
                        </div>
                        <div className="py-1">
                          {isAdmin && (
                            <Link to="/admin"
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-700
                                         hover:bg-amber-50 hover:text-amber-600 transition-colors">
                              <FiSettings size={16} />
                              {t('nav.adminDashboard')}
                            </Link>
                          )}
                          <Link to="/profile"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-700
                                       hover:bg-amber-50 hover:text-amber-600 transition-colors">
                            <FiUser size={16} />
                            {t('nav.profile')}
                          </Link>
                          <Link to="/my-bookings"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-700
                                       hover:bg-amber-50 hover:text-amber-600 transition-colors">
                            <FiCalendar size={16} />
                            {t('nav.bookings')}
                          </Link>
                          <Link to="/favorites"
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-700
                                       hover:bg-amber-50 hover:text-amber-600 transition-colors">
                            <FiHeart size={16} />
                            {t('nav.favorites')}
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600
                                       hover:bg-red-50 transition-colors">
                            <FiLogOut size={16} />
                            {t('nav.logout')}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link to="/login"
                  className="text-sm font-medium text-white/80 hover:text-white transition-colors">
                  {t('nav.signIn')}
                </Link>
                <Link to="/register" className="btn-primary text-sm !py-2.5">
                  {t('nav.getStarted')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile button */}
          <button
            className="md:hidden text-white p-2 shrink-0"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-navy-900 border-t border-white/10 overflow-hidden w-full"
          >
            <div className="px-4 py-4 space-y-1">
              <div className="px-3 py-2">
                <LanguageSwitcher />
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block px-3 py-3 text-white/80 hover:text-amber-400
                             hover:bg-white/5 rounded-xl transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link to="/my-bookings"
                    className="block px-3 py-3 text-white/80 hover:text-amber-400 hover:bg-white/5 rounded-xl transition-colors font-medium">
                    {t('nav.bookings')}
                  </Link>
                  <Link to="/favorites"
                    className="block px-3 py-3 text-white/80 hover:text-amber-400 hover:bg-white/5 rounded-xl transition-colors font-medium">
                    {t('nav.favorites')}
                  </Link>
                  {isAdmin && (
                    <Link to="/admin"
                      className="block px-3 py-3 text-amber-400 hover:bg-white/5 rounded-xl transition-colors font-medium">
                      {t('nav.adminDashboard')}
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-3 text-red-400 hover:bg-white/5 rounded-xl transition-colors font-medium">
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <div className="flex gap-3 pt-2">
                  <Link to="/login" className="flex-1 btn-ghost text-center text-sm !py-2.5">
                    {t('nav.signIn')}
                  </Link>
                  <Link to="/register" className="flex-1 btn-primary text-center text-sm !py-2.5">
                    {t('nav.getStarted')}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}