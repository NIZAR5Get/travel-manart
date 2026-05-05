// src/pages/admin/AdminBookings.jsx
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { bookingsAPI } from '../../api/services'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { FiFilter, FiChevronDown, FiRefreshCw } from 'react-icons/fi'

const STATUSES = ['all', 'pending', 'confirmed', 'cancelled', 'completed']
const STATUS_STYLES = {
  pending:   'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-600',
  completed: 'bg-navy-100 text-navy-700',
}

export default function AdminBookings() {
  const { t, i18n } = useTranslation()
  const [bookings, setBookings] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [page, setPage] = useState(1)
  const isRTL = i18n.language === 'ar'

  const fetchBookings = async () => {
    setLoading(true)
    setError(null)
    try {
      const params = { page, per_page: 15 }
      if (filterStatus !== 'all') params.status = filterStatus
      const { data } = await bookingsAPI.adminGetAll(params)
      setBookings(data.data || [])
      setMeta(data)
    } catch (err) {
      console.error('Error fetching bookings:', err)
      setError(err.message)
      toast.error(t('common.error'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBookings() }, [filterStatus, page])

  const handleStatusChange = async (id, status) => {
    try {
      await bookingsAPI.updateStatus(id, status)
      toast.success(t('admin.statusUpdated'))
      fetchBookings()
    } catch { 
      toast.error(t('common.error'))
    }
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-navy-500">{t('common.loading')}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="font-display text-xl font-bold text-red-700 mb-2">{t('common.error')}</h2>
          <p className="text-navy-500 mb-4">{error}</p>
          <button onClick={fetchBookings} className="btn-primary flex items-center gap-2 mx-auto">
            <FiRefreshCw size={16} /> {t('common.retry')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
        <div>
          <h1 className="font-display text-3xl font-bold text-navy-900">{t('admin.bookings')}</h1>
          <p className="text-navy-500 text-sm mt-1">{meta?.total || 0} {t('admin.totalBookings')}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => { setFilterStatus(s); setPage(1) }}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                filterStatus === s
                  ? 'bg-navy-900 text-white'
                  : 'bg-white border border-gray-200 text-navy-600 hover:border-navy-400'
              }`}
            >
              {s === 'all' ? t('common.all') : t(`common.${s}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {['reference', 'guest', 'trip', 'date', 'participants', 'total', 'status', 'update'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">
                    {t(`admin.${h}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-navy-400">
                    {t('admin.noBookingsYet')}
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 text-xs font-mono text-navy-400">{b.booking_reference}</td>
                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-medium text-navy-900">{b.user?.name}</p>
                        <p className="text-xs text-navy-400">{b.user?.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-navy-600 max-w-[150px] truncate">{b.trip?.title}</td>
                    <td className="px-5 py-4 text-sm text-navy-600">
                      {new Date(b.booking_date).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'medium' })}
                    </td>
                    <td className="px-5 py-4 text-sm text-navy-600 text-center">{b.participants}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-navy-900">${Number(b.total_price).toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <span className={`badge text-xs ${STATUS_STYLES[b.status]}`}>
                        {t(`common.${b.status}`)}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="relative">
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 pr-6 bg-white
                                     text-navy-700 cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-400
                                     appearance-none"
                        >
                          {['pending','confirmed','cancelled','completed'].map((s) => (
                            <option key={s} value={s}>{t(`common.${s}`)}</option>
                          ))}
                        </select>
                        <FiChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 text-navy-400 pointer-events-none" size={12} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {meta && meta.last_page > 1 && (
          <div className="p-4 border-t border-gray-100 flex justify-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={meta.current_page === 1}
              className="w-9 h-9 rounded-xl text-sm font-medium transition-all bg-gray-100 text-navy-600 hover:bg-gray-200 disabled:opacity-50"
            >
              &laquo;
            </button>
            {[...Array(meta.last_page)].map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                  meta.current_page === i + 1 ? 'bg-navy-900 text-white' : 'bg-gray-100 text-navy-600 hover:bg-gray-200'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(meta.last_page, p + 1))}
              disabled={meta.current_page === meta.last_page}
              className="w-9 h-9 rounded-xl text-sm font-medium transition-all bg-gray-100 text-navy-600 hover:bg-gray-200 disabled:opacity-50"
            >
              &raquo;
            </button>
          </div>
        )}
      </div>
    </div>
  )
}