import { useState } from 'react'
import { motion } from 'framer-motion'
import { contactsAPI } from '../api/services'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'

export default function Contact() {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'
  
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(err => ({ ...err, [e.target.name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    try {
      await contactsAPI.send(form)
      toast.success(t('contact.success') || 'Message sent! We\'ll get back to you within 24 hours.')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      const errs = err.response?.data?.errors || {}
      setErrors(errs)
      if (!Object.keys(errs).length) toast.error(t('contact.error') || 'Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    { icon: FiMapPin, label: t('contact.address'), value: t('footer.address') },
    { icon: FiPhone, label: t('contact.phone'), value: '+216 90 391 003' },
    { icon: FiMail, label: t('contact.email'), value: 'ManaratTravel1447@gmail.com' },
  ]

  return (
    <div className="min-h-screen bg-cream pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="bg-navy-900 py-16 px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">{t('contact.title')}</h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">{t('contact.subtitle')}</p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info) => (
              <motion.div key={info.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shrink-0">
                  <info.icon className="text-white" size={20} />
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className="font-medium text-navy-900 text-sm">{info.label}</p>
                  <p className="text-navy-500 text-sm mt-0.5">{info.value}</p>
                </div>
              </motion.div>
            ))}
            <div className="mt-8 bg-navy-900 rounded-2xl p-6 text-white">
              <h3 className="font-display font-semibold text-lg mb-3">{t('contact.officeHours')}</h3>
              <div className="space-y-2 text-white/60 text-sm">
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}><span>{t('contact.mondayFriday')}</span><span>9:00 AM – 6:00 PM</span></div>
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}><span>{t('contact.saturday')}</span><span>10:00 AM – 4:00 PM</span></div>
                <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}><span>{t('contact.sunday')}</span><span>{t('contact.closed')}</span></div>
              </div>
              <p className="text-amber-400 text-xs mt-4">📞 {t('contact.emergency')}</p>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-navy-100 p-8">
            <h2 className="font-display text-2xl font-bold text-navy-900 mb-6">{t('contact.sendMessage')}</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('contact.name')}</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder={t('contact.fullName')} className={`input-field ${errors.name ? 'border-red-400' : ''}`} required />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('contact.email')}</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={`input-field ${errors.email ? 'border-red-400' : ''}`} required />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('contact.subject')}</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder={t('contact.subject')} className={`input-field ${errors.subject ? 'border-red-400' : ''}`} required />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject[0]}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('contact.message')}</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder={t('contact.message')} className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`} required />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message[0]}</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full !rounded-xl py-4 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? (<><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> {t('contact.sending')}</>) : (<><FiSend size={16} /> {t('contact.send')}</>)}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}