// src/pages/admin/AdminContacts.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { contactsAPI } from '../../api/services';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { FiMail, FiFeather, FiX, FiRefreshCw } from "react-icons/fi";

export default function AdminContacts() {
  const { t, i18n } = useTranslation();
  const [contacts, setContacts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const isRTL = i18n.language === 'ar';

  const fetchContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await contactsAPI.adminGetAll({ page, per_page: 15 });
      setContacts(data.data || []);
      setMeta(data);
    } catch (err) {
      console.error('Error fetching contacts:', err);
      setError(err.message);
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [page]);

  const handleOpen = async (contact) => {
    setSelected(contact);
    if (!contact.is_read) {
      try {
        await contactsAPI.markRead(contact.id);
        setContacts(prev =>
          prev.map(c => c.id === contact.id ? { ...c, is_read: true } : c)
        );
      } catch (err) {
        console.error('Error marking as read:', err);
      }
    }
  };

  const unreadCount = contacts.filter(c => !c.is_read).length;

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-navy-500">{t('common.loading')}</p>
        </div>
      </div>
    );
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
          <button onClick={fetchContacts} className="btn-primary flex items-center gap-2 mx-auto">
            <FiRefreshCw size={16} /> {t('common.retry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-navy-900">{t('admin.messages')}</h1>
        <p className="text-navy-500 text-sm mt-1">
          {unreadCount > 0 
            ? <span className="text-amber-600 font-medium">{unreadCount} {t('admin.unreadMessages')}</span> 
            : t('admin.allMessagesRead')} · {meta?.total || 0} {t('admin.total')}
        </p>
      </div>

      {contacts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
          <FiMail className="text-navy-300 mx-auto mb-4" size={48} />
          <h3 className="font-display text-xl font-bold text-navy-900 mb-2">{t('admin.noMessages')}</h3>
          <p className="text-navy-500">{t('admin.noMessagesDesc')}</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {['', t('admin.from'), t('admin.subject'), t('admin.date'), t('admin.action')].map((h, idx) => (
                    <th key={idx} className="px-5 py-3.5 text-left text-xs font-semibold text-navy-500 uppercase tracking-wide">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {contacts.map((c) => (
                  <tr
                    key={c.id}
                    className={`hover:bg-gray-50 transition-colors cursor-pointer ${!c.is_read ? 'bg-amber-50/40' : ''}`}
                    onClick={() => handleOpen(c)}
                  >
                    <td className="px-5 py-4 w-10">
                      {c.is_read
                        ? <FiFeather size={16} className="text-navy-300" />
                        : <FiMail size={16} className="text-amber-500" />
                      }
                    </td>
                    <td className="px-5 py-4">
                      <div>
                        <p className={`text-sm ${!c.is_read ? 'font-semibold text-navy-900' : 'font-medium text-navy-700'}`}>
                          {c.name}
                        </p>
                        <p className="text-xs text-navy-400">{c.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className={`text-sm max-w-xs truncate ${!c.is_read ? 'font-medium text-navy-900' : 'text-navy-600'}`}>
                        {c.subject}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-navy-500">
                      {new Date(c.created_at).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'medium' })}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleOpen(c); }}
                        className="text-xs text-amber-600 hover:text-amber-700 font-medium px-3 py-1.5
                                   border border-amber-200 rounded-lg hover:border-amber-400 transition-colors"
                      >
                        {t('admin.read')}
                      </button>
                    </td>
                  </tr>
                ))}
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
      )}

      {/* Message detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`flex items-center justify-between px-6 py-4 border-b border-gray-100 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <h2 className="font-display font-bold text-navy-900 text-lg truncate">{selected.subject}</h2>
                <button onClick={() => setSelected(null)} className="text-navy-400 hover:text-navy-600 shrink-0">
                  <FiX size={20} />
                </button>
              </div>
              <div className="p-6">
                <div className={`flex items-center gap-3 mb-5 pb-5 border-b border-gray-100 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {selected.name?.[0]?.toUpperCase()}
                  </div>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <p className="font-semibold text-navy-900 text-sm">{selected.name}</p>
                    <p className="text-navy-400 text-xs">{selected.email}</p>
                  </div>
                  <p className={`text-xs text-navy-400 ${isRTL ? 'mr-auto' : 'ml-auto'}`}>
                    {new Date(selected.created_at).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'long' })}
                  </p>
                </div>
                <p className="text-navy-700 leading-relaxed text-sm whitespace-pre-wrap">{selected.message}</p>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                    className="btn-primary text-sm !rounded-xl !py-2.5 inline-flex items-center gap-2"
                  >
                    <FiMail size={14} /> {t('admin.replyViaEmail')}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}