// src/pages/admin/AdminDashboard.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { adminAPI } from '../../api/services'
import { useTranslation } from 'react-i18next'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar,
} from 'recharts'
import {
  FiCalendar, FiUsers, FiMap, FiDollarSign,
  FiAlertCircle, FiMail, FiArrowUpRight, FiRefreshCw,
} from 'react-icons/fi'

const MONTH_NAMES = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
}

const STATUS_STYLES = {
  pending:   'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-600',
  completed: 'bg-navy-100 text-navy-700',
}

export default function AdminDashboard() {
  const { t, i18n } = useTranslation()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const isRTL = i18n.language === 'ar'
  const monthNames = MONTH_NAMES[i18n.language] || MONTH_NAMES.en

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await adminAPI.getStats()
        setData(response.data)
      } catch (err) {
        console.error('Error fetching stats:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return (
    <div className="p-8 flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-navy-500">{t('common.loading')}</p>
      </div>
    </div>
  )

  if (error) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">⚠️</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-red-700 mb-2">{t('common.error')}</h2>
          <p className="text-navy-500 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary flex items-center gap-2 mx-auto">
            <FiRefreshCw size={16} /> {t('common.retry')}
          </button>
        </div>
      </div>
    )
  }

  const stats = data?.stats || {}
  const monthlyRevenue = (data?.monthly_revenue || []).map(m => ({
    name: monthNames[m.month - 1],
    revenue: parseFloat(m.revenue) || 0,
    bookings: m.bookings,
  }))

  const statCards = [
    { label: t('admin.totalRevenue'), value: `$${Number(stats.total_revenue || 0).toLocaleString()}`, icon: FiDollarSign, color: 'bg-emerald-500', change: '+12%' },
    { label: t('admin.totalBookings'), value: stats.total_bookings || 0, icon: FiCalendar, color: 'bg-blue-500', change: '+8%' },
    { label: t('admin.totalUsers'), value: stats.total_users || 0, icon: FiUsers, color: 'bg-purple-500', change: '+23%' },
    { label: t('admin.activeTrips'), value: stats.total_trips || 0, icon: FiMap, color: 'bg-amber-500', change: '+2' },
    { label: t('admin.pending'), value: stats.pending_bookings || 0, icon: FiAlertCircle, color: 'bg-orange-500', change: '' },
    { label: t('admin.unreadMessages'), value: stats.unread_contacts || 0, icon: FiMail, color: 'bg-red-500', change: '' },
  ]

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-3xl font-bold text-navy-900">{t('admin.dashboard')}</h1>
        <p className="text-navy-500 text-sm mt-1">
          {new Date().toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card, i) => (
          <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 ${card.color} rounded-xl flex items-center justify-center mb-3`}>
              <card.icon className="text-white" size={18} />
            </div>
            <p className="font-display text-2xl font-bold text-navy-900">{card.value}</p>
            <p className="text-navy-500 text-xs mt-1">{card.label}</p>
            {card.change && (<p className="text-emerald-600 text-xs font-medium mt-1 flex items-center gap-0.5"><FiArrowUpRight size={12} /> {card.change}</p>)}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <h2 className="font-display font-semibold text-navy-900 text-lg">{t('admin.monthlyRevenue')}</h2>
            <span className="text-xs text-navy-400 bg-navy-50 px-3 py-1 rounded-full">{t('admin.last6Months')}</span>
          </div>
          {monthlyRevenue.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyRevenue}>
                <defs><linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} /><stop offset="95%" stopColor="#F59E0B" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => [`$${Number(v).toLocaleString()}`, t('admin.monthlyRevenue')]} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2.5} fill="url(#colorRev)" dot={{ fill: '#F59E0B', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (<div className="h-52 flex items-center justify-center text-navy-400 text-sm">{t('admin.noData')}</div>)}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <h2 className="font-display font-semibold text-navy-900 text-lg">{t('admin.topTrips')}</h2>
            <Link to="/admin/trips" className="text-xs text-amber-600 hover:text-amber-700 font-medium">{t('admin.viewAll')} →</Link>
          </div>
          {(data?.top_trips || []).length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={data.top_trips} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="title" width={110} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => v.length > 16 ? v.slice(0, 14) + '…' : v} />
                <Tooltip formatter={(v) => [v, t('admin.bookings')]} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="bookings_count" fill="#0A1628" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (<div className="h-52 flex items-center justify-center text-navy-400 text-sm">{t('admin.noData')}</div>)}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className={`p-6 border-b border-gray-100 flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <h2 className="font-display font-semibold text-navy-900 text-lg">{t('admin.recentBookings')}</h2>
          <Link to="/admin/bookings" className="text-xs text-amber-600 hover:text-amber-700 font-medium">{t('admin.viewAll')} →</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-gray-100">{['reference', 'guest', 'trip', 'date', 'total', 'status'].map(h => (<th key={h} className="px-6 py-3 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">{t(`admin.${h}`)}</th>))}</tr></thead>
            <tbody className="divide-y divide-gray-50">
              {(data?.recent_bookings || []).slice(0, 8).map((b) => (
                <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-xs font-mono text-navy-500">{b.booking_reference}</td>
                  <td className="px-6 py-4 text-sm font-medium text-navy-900">{b.user?.name}</td>
                  <td className="px-6 py-4 text-sm text-navy-600 max-w-[160px] truncate">{b.trip?.title}</td>
                  <td className="px-6 py-4 text-sm text-navy-500">{new Date(b.booking_date).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'medium' })}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-navy-900">${Number(b.total_price).toLocaleString()}</td>
                  <td className="px-6 py-4"><span className={`badge text-xs ${STATUS_STYLES[b.status]}`}>{b.status.charAt(0).toUpperCase() + b.status.slice(1)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!data?.recent_bookings || data.recent_bookings.length === 0) && (<p className="text-center text-navy-400 text-sm py-8">{t('admin.noBookingsYet')}</p>)}
        </div>
      </motion.div>
    </div>
  )
}