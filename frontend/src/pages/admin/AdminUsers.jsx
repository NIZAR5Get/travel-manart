// src/pages/admin/AdminUsers.jsx
import { useState, useEffect } from 'react'
import { adminAPI } from '../../api/services'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { FiTrash2, FiRefreshCw } from 'react-icons/fi'

export default function AdminUsers() {
  const { t, i18n } = useTranslation()
  const [users, setUsers] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const isRTL = i18n.language === 'ar'

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await adminAPI.getUsers({ page, per_page: 15 })
      setUsers(data.data || [])
      setMeta(data)
    } catch (err) {
      console.error('Error fetching users:', err)
      setError(err.message)
      toast.error(t('common.error'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [page])

  const handleDelete = async (id) => {
    if (!confirm(t('admin.deleteUserConfirm'))) return
    try {
      await adminAPI.deleteUser(id)
      toast.success(t('admin.userDeleted'))
      fetchUsers()
    } catch (err) {
      toast.error(err.response?.data?.message || t('common.error'))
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
          <button onClick={fetchUsers} className="btn-primary flex items-center gap-2 mx-auto">
            <FiRefreshCw size={16} /> {t('common.retry')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-navy-900">{t('admin.users')}</h1>
        <p className="text-navy-500 text-sm mt-1">{meta?.total || 0} {t('admin.registeredUsers')}</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {[t('admin.user'), t('admin.email'), t('admin.phone'), t('admin.bookings'), t('admin.joined'), t('admin.actions')].map(h => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-navy-400">
                    {t('admin.noUsersFound')}
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-navy-900 rounded-full flex items-center justify-center
                                        text-white font-bold text-sm shrink-0">
                          {u.name?.[0]?.toUpperCase()}
                        </div>
                        <p className="font-medium text-navy-900 text-sm">{u.name}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-navy-600">{u.email}</td>
                    <td className="px-5 py-4 text-sm text-navy-500">{u.phone || '—'}</td>
                    <td className="px-5 py-4 text-sm text-center font-semibold text-navy-900">{u.bookings_count || 0}</td>
                    <td className="px-5 py-4 text-sm text-navy-500">
                      {new Date(u.created_at).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'medium' })}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="w-8 h-8 bg-red-50 hover:bg-red-100 text-red-500 rounded-lg
                                   flex items-center justify-center transition-colors"
                        title={t('common.delete')}
                      >
                        <FiTrash2 size={14} />
                      </button>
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
              onClick={() => setPage(p => Math.max(1, p - 1))}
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
              onClick={() => setPage(p => Math.min(meta.last_page, p + 1))}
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