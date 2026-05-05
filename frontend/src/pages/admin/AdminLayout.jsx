// src/pages/admin/AdminLayout.jsx
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import {
  FiGrid, FiMap, FiCalendar, FiUsers, FiMail,
  FiLogOut, FiMenu, FiX, FiChevronRight,
} from 'react-icons/fi'
import { MdExplore } from 'react-icons/md'

export default function AdminLayout() {
  const { t, i18n } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isRTL = i18n.language === 'ar'

  const NAV_ITEMS = [
    { label: t('admin.dashboard'), href: '/admin', icon: FiGrid, end: true },
    { label: t('admin.trips'), href: '/admin/trips', icon: FiMap },
    { label: t('admin.bookings'), href: '/admin/bookings', icon: FiCalendar },
    { label: t('admin.users'), href: '/admin/users', icon: FiUsers },
    { label: t('admin.messages'), href: '/admin/contacts', icon: FiMail },
  ]

  const handleLogout = async () => {
    await logout()
    toast.success(t('nav.logoutSuccess'))
    navigate('/')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`p-6 border-b border-white/10 ${isRTL ? 'text-right' : 'text-left'}`}>
        <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shrink-0">
            <MdExplore className="text-white text-lg" />
          </div>
          <div>
            <span className="font-display text-lg font-bold text-white">{t('footer.manarat')}</span>
            <p className="text-white/40 text-xs -mt-0.5">{t('admin.adminPanel')}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group ${
                isActive
                  ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              } ${isRTL ? 'flex-row-reverse' : ''}`
            }
          >
            <item.icon size={18} />
            <span className="flex-1">{item.label}</span>
            <FiChevronRight 
              size={14} 
              className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                isRTL ? 'rotate-180' : ''
              }`} 
            />
          </NavLink>
        ))}
      </nav>

      {/* User Footer */}
      <div className="p-4 border-t border-white/10">
        <div className={`flex items-center gap-3 px-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className="w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className={`flex-1 min-w-0 ${isRTL ? 'text-right' : 'text-left'}`}>
            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
            <p className="text-white/40 text-xs truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm text-white/60
                     hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all duration-200
                     ${isRTL ? 'flex-row-reverse justify-between' : ''}`}
        >
          <FiLogOut size={16} />
          <span>{t('nav.logout')}</span>
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 flex" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-navy-900 flex-col fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: isRTL ? 280 : -280 }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? 280 : -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={`fixed inset-y-0 ${isRTL ? 'right-0' : 'left-0'} w-72 bg-navy-900 z-50 lg:hidden`}
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} text-white/60 hover:text-white`}
              >
                <FiX size={22} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`lg:${isRTL ? 'mr-64' : 'ml-64'} flex-1 flex flex-col min-w-0`}>
        {/* Mobile Topbar */}
        <div className="lg:hidden bg-navy-900 px-4 py-3 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="text-white">
            <FiMenu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
              <MdExplore className="text-white text-base" />
            </div>
            <span className="font-display font-bold text-white">{t('admin.adminPanel')}</span>
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}