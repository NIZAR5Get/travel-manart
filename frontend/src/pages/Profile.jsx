// src/pages/Profile.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from 'react-i18next'
import { authAPI } from '../api/services'
import toast from 'react-hot-toast'
import {
  FiUser, FiMail, FiPhone, FiCamera,
  FiSave, FiCalendar, FiHeart, FiFileText,
  FiGlobe, FiPhoneCall, FiClock,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function Profile() {
  const { t, i18n } = useTranslation()
  const { user, updateUser } = useAuth()
  const isRTL = i18n.language === 'ar'
  
  const [form, setForm] = useState({ 
    name: user?.name || '', 
    phone: user?.phone || '',
    identity_number: user?.identity_number || '',
    passport_number: user?.passport_number || '',
    age: user?.age || '',
    gender: user?.gender || '',
    nationality: user?.nationality || ''
  })
  const [avatar, setAvatar] = useState(null)
  const [preview, setPreview] = useState(null)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})

  const genderOptions = [
    { value: 'male', label: isRTL ? 'ذكر' : 'Male' },
    { value: 'female', label: isRTL ? 'أنثى' : 'Female' }
  ]

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(err => ({ ...err, [e.target.name]: '' }))
  }

  const handleAvatar = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { 
      toast.error(isRTL ? 'يجب أن تكون الصورة أقل من 2 ميجابايت' : 'Image must be under 2MB')
      return 
    }
    setAvatar(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrors({})
    try {
      const fd = new FormData()
      fd.append('name', form.name)
      fd.append('phone', form.phone || '')
      fd.append('identity_number', form.identity_number || '')
      fd.append('passport_number', form.passport_number || '')
      fd.append('age', form.age || '')
      fd.append('gender', form.gender || '')
      fd.append('nationality', form.nationality || '')
      if (avatar) fd.append('avatar', avatar)

      const { data } = await authAPI.updateProfile(fd)
      updateUser(data)
      toast.success(isRTL ? 'تم تحديث الملف الشخصي بنجاح!' : 'Profile updated successfully!')
    } catch (err) {
      const errs = err.response?.data?.errors || {}
      setErrors(errs)
      if (!Object.keys(errs).length) toast.error(isRTL ? 'فشل تحديث الملف الشخصي' : 'Failed to update profile')
    } finally {
      setSaving(false) 
    }
  }

  const avatarUrl = preview
    || (user?.avatar
        ? (user.avatar.startsWith('http') ? user.avatar : `${import.meta.env.VITE_STORAGE_URL}/${user.avatar}`)
        : null)

  return (
    <div className="min-h-screen bg-cream pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="bg-navy-900 py-14 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="font-display text-4xl font-bold text-white mb-2">{t('profile.title')}</h1>
          <p className="text-white/60">{t('profile.subtitle')}</p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left – Avatar + quick links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-4"
          >
            {/* Avatar card */}
            <div className="bg-white rounded-2xl border border-navy-100 shadow-sm p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="w-28 h-28 rounded-full overflow-hidden bg-navy-100 border-4 border-white shadow-lg">
                  {avatarUrl
                    ? <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                    : (
                      <div className="w-full h-full bg-navy-900 flex items-center justify-center">
                        <span className="font-display text-4xl font-bold text-amber-400">
                          {user?.name?.[0]?.toUpperCase()}
                        </span>
                      </div>
                    )
                  }
                </div>
                <label
                  htmlFor="avatar-input"
                  className="absolute bottom-0 right-0 w-9 h-9 bg-amber-500 hover:bg-amber-600
                             rounded-full flex items-center justify-center cursor-pointer
                             shadow-lg transition-colors"
                  title={t('profile.changeAvatar')}
                >
                  <FiCamera size={15} className="text-white" />
                </label>
                <input
                  id="avatar-input"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatar}
                  className="hidden"
                />
              </div>
              <h2 className="font-display font-bold text-navy-900 text-xl">{user?.name}</h2>
              <p className="text-navy-500 text-sm mt-1">{user?.email}</p>
              <span className={`badge mt-3 capitalize ${
                user?.role === 'admin'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-navy-100 text-navy-600'
              }`}>
                {user?.role === 'admin' ? (isRTL ? 'مدير' : 'Admin') : (isRTL ? 'مستخدم' : 'User')}
              </span>
            </div>

            {/* Quick navigation */}
            <div className="bg-white rounded-2xl border border-navy-100 shadow-sm p-4 space-y-1">
              <p className="text-xs font-semibold text-navy-400 uppercase tracking-wide px-3 mb-2">
                {t('profile.quickLinks')}
              </p>
              {[
                { label: t('profile.myBookings'), icon: FiCalendar, href: '/my-bookings' },
                { label: t('profile.savedTrips'), icon: FiHeart, href: '/favorites' },
                { label: t('profile.exploreTrips'), icon: FiUser, href: '/trips' },
              ].map(item => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-navy-700
                             hover:bg-amber-50 hover:text-amber-600 transition-colors group ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <item.icon size={16} className="text-navy-400 group-hover:text-amber-500 transition-colors" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Right – Edit form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl border border-navy-100 shadow-sm p-8">
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-6">
                {t('profile.personalInfo')}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {t('profile.fullName')} *
                    </label>
                    <div className="relative">
                      <FiUser className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} ${errors.name ? 'border-red-400' : ''}`}
                        required
                      />
                    </div>
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
                  </div>

                  {/* Email – read-only */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {t('profile.emailAddress')}
                      <span className="text-navy-400 font-normal ml-2">({t('profile.cannotChange')})</span>
                    </label>
                    <div className="relative">
                      <FiMail className={`absolute top-1/2 -translate-y-1/2 text-navy-300 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="email"
                        value={user?.email || ''}
                        readOnly
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} bg-navy-50 text-navy-400 cursor-not-allowed`}
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {t('profile.phoneNumber')}
                      <span className="text-navy-400 font-normal ml-2">({t('profile.optional')})</span>
                    </label>
                    <div className="relative">
                      <FiPhone className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+216 55 555 555"
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'}`}
                      />
                    </div>
                  </div>

                  {/* Identity Number */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {isRTL ? 'رقم الهوية الوطنية' : 'Identity Number'}
                    </label>
                    <div className="relative">
                      <FiFileText className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="text"
                        name="identity_number"
                        value={form.identity_number}
                        onChange={handleChange}
                        placeholder={isRTL ? 'مثال: 12345678' : 'e.g., 12345678'}
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'}`}
                      />
                    </div>
                  </div>

                  {/* Passport Number */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {isRTL ? 'رقم جواز السفر' : 'Passport Number'}
                    </label>
                    <div className="relative">
                      <FiFileText className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="text"
                        name="passport_number"
                        value={form.passport_number}
                        onChange={handleChange}
                        placeholder={isRTL ? 'مثال: P12345678' : 'e.g., P12345678'}
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'}`}
                      />
                    </div>
                  </div>

                  {/* Age */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {isRTL ? 'العمر' : 'Age'}
                    </label>
                    <div className="relative">
                      <FiClock className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        min="0"
                        max="120"
                        placeholder={isRTL ? 'مثال: 25' : 'e.g., 25'}
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'}`}
                      />
                    </div>
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {isRTL ? 'الجنس' : 'Gender'}
                    </label>
                    <div className="relative">
                      <FiUser className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} appearance-none`}
                      >
                        <option value="">{isRTL ? '-- اختر الجنس --' : '-- Select Gender --'}</option>
                        {genderOptions.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Nationality */}
                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-1.5">
                      {isRTL ? 'الجنسية' : 'Nationality'}
                    </label>
                    <div className="relative">
                      <FiGlobe className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={16} />
                      <input
                        type="text"
                        name="nationality"
                        value={form.nationality}
                        onChange={handleChange}
                        placeholder={isRTL ? 'مثال: تونسي' : 'e.g., Tunisian'}
                        className={`input-field ${isRTL ? 'pr-10' : 'pl-10'}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Member since */}
                <div className="bg-navy-50 rounded-xl p-4 border border-navy-100">
                  <div className={`flex items-center gap-3 text-sm text-navy-600 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <FiCalendar className="text-amber-500" size={16} />
                    <span>
                      {t('profile.memberSince')}{' '}
                      <strong>
                        {user?.created_at
                          ? new Date(user.created_at).toLocaleDateString(isRTL ? 'ar-TN' : 'en-US', { dateStyle: 'long' })
                          : t('profile.recently')
                        }
                      </strong>
                    </span>
                  </div>
                </div>

                <div className={`flex ${isRTL ? 'justify-start' : 'justify-end'} pt-2`}>
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-primary !rounded-xl px-8 py-3 flex items-center gap-2
                               disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {saving ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('profile.saving')}
                      </>
                    ) : (
                      <>
                        <FiSave size={16} />
                        {t('profile.saveChanges')}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}