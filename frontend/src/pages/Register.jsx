// src/pages/Register.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { 
  FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, 
  FiFileText, FiGlobe, FiClock, FiLoader
} from 'react-icons/fi'
import { MdExplore } from 'react-icons/md'
import { getAllCountries } from '../api/locationAPI'

export default function Register() {
  const { t, i18n } = useTranslation()
  const { register } = useAuth()
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'

  // États pour les pays
  const [countriesList, setCountriesList] = useState([])
  const [loadingCountries, setLoadingCountries] = useState(true)

  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    phone: '', 
    password: '', 
    password_confirmation: '',
    identity_number: '',
    passport_number: '',
    age: '',
    gender: '',
    nationality: ''
  })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  // Charger les pays depuis l'API
  useEffect(() => {
    const loadCountries = async () => {
      setLoadingCountries(true)
      const countries = await getAllCountries()
      setCountriesList(countries)
      setLoadingCountries(false)
    }
    loadCountries()
  }, [])

  const genderOptions = [
    { value: 'male', label: isRTL ? 'ذكر' : 'Male' },
    { value: 'female', label: isRTL ? 'أنثى' : 'Female' }
  ]

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(err => ({ ...err, [e.target.name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation supplémentaire
    if (form.password !== form.password_confirmation) {
      setErrors({ password_confirmation: [t('register.passwordMismatch')] })
      return
    }
    
    if (form.age && (form.age < 0 || form.age > 150)) {
      setErrors({ age: [isRTL ? 'العمر يجب أن يكون بين 0 و 150' : 'Age must be between 0 and 150'] })
      return
    }
    
    setLoading(true)
    setErrors({})
    
    try {
      const user = await register(form)
      toast.success(isRTL 
        ? `مرحباً بك في منارات, ${user.name.split(' ')[0]}! ✈️` 
        : `Welcome to Manarat, ${user.name.split(' ')[0]}! ✈️`
      )
      navigate('/')
    } catch (err) {
      const errs = err.response?.data?.errors || {}
      setErrors(errs)
      if (!Object.keys(errs).length) {
        toast.error(err.response?.data?.message || (isRTL ? 'فشل التسجيل.' : 'Registration failed.'))
      }
    } finally { 
      setLoading(false) 
    }
  }

  // Obtenir le nom du pays selon la langue
  const getCountryLabel = (country) => {
    if (!country) return ''
    return isRTL ? country.labelAr : country.labelEn
  }

  return (
    <div className="min-h-screen bg-cream flex" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Left image panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1200&q=80" 
          alt="Travel" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/70 to-amber-900/40" />
        <div className="absolute inset-0 flex flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
              <MdExplore className="text-white text-xl" />
            </div>
            <span className="font-display text-xl font-bold text-white">
              {isRTL ? 'منارات' : 'Manarat'}
            </span>
          </Link>
          <div>
            <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
              {isRTL ? 'ابدأ رحلة العمر اليوم' : 'Begin your journey of a lifetime today.'}
            </h2>
            <ul className="space-y-3">
              {[
                isRTL ? 'الوصول إلى أكثر من 500 وجهة منسقة' : 'Access 500+ curated destinations',
                isRTL ? 'حفظ رحلاتك المفضلة' : 'Save your favourite trips',
                isRTL ? 'إدارة جميع حجوزاتك في مكان واحد' : 'Manage all your bookings in one place',
                isRTL ? 'دعم سفر مخصص على مدار الساعة' : '24/7 dedicated travel support',
              ].map((item) => (
                <li key={item} className={`flex items-center gap-2.5 text-white/70 text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 lg:px-12 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
              <MdExplore className="text-white text-xl" />
            </div>
            <span className="font-display text-xl font-bold text-navy-900">
              {isRTL ? 'منارات' : 'Manarat'}
            </span>
          </Link>

          <h1 className="font-display text-3xl font-bold text-navy-900 mb-2">{t('register.title')}</h1>
          <p className="text-navy-500 mb-6">
            {t('register.haveAccount')} <Link to="/login" className="text-amber-600 hover:text-amber-700 font-medium">{t('register.signIn')}</Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Ligne 1: Nom complet et Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('register.fullName')} *</label>
                <div className="relative">
                  <FiUser className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
                  <input 
                    type="text" 
                    name="name" 
                    value={form.name} 
                    onChange={handleChange} 
                    placeholder={isRTL ? 'أحمد بن علي' : 'Jane Doe'} 
                    className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} ${errors.name ? 'border-red-400' : ''}`} 
                    required 
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('register.email')} *</label>
                <div className="relative">
                  <FiMail className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
                  <input 
                    type="email" 
                    name="email" 
                    value={form.email} 
                    onChange={handleChange} 
                    placeholder="you@example.com" 
                    className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} ${errors.email ? 'border-red-400' : ''}`} 
                    required 
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
              </div>
            </div>

            {/* Ligne 2: Téléphone et Âge */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('register.phone')}</label>
                <div className="relative">
                  <FiPhone className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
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

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{isRTL ? 'العمر' : 'Age'}</label>
                <div className="relative">
                  <FiClock className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
                  <input 
                    type="number" 
                    name="age" 
                    value={form.age} 
                    onChange={handleChange} 
                    min="0" 
                    max="120" 
                    placeholder={isRTL ? 'مثال: 25' : 'e.g., 25'} 
                    className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} ${errors.age ? 'border-red-400' : ''}`} 
                  />
                </div>
                {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age[0]}</p>}
              </div>
            </div>

            {/* Ligne 3: Numéro d'identité et Numéro de passeport */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{isRTL ? 'رقم الهوية الوطنية' : 'Identity Number'}</label>
                <div className="relative">
                  <FiFileText className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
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

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{isRTL ? 'رقم جواز السفر' : 'Passport Number'}</label>
                <div className="relative">
                  <FiFileText className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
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
            </div>

            {/* Ligne 4: Sexe et Nationalité (avec API) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{isRTL ? 'الجنس' : 'Gender'}</label>
                <div className="relative">
                  <FiUser className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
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

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{isRTL ? 'الجنسية' : 'Nationality'}</label>
                <div className="relative">
                  <FiGlobe className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
                  <select
                    name="nationality"
                    value={form.nationality}
                    onChange={handleChange}
                    className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} appearance-none`}
                    disabled={loadingCountries}
                  >
                    <option value="">{isRTL ? '-- اختر الجنسية --' : '-- Select Nationality --'}</option>
                    {loadingCountries ? (
                      <option disabled>{isRTL ? 'جاري التحميل...' : 'Loading...'}</option>
                    ) : (
                      countriesList.map((country) => (
                        <option key={country.value} value={country.labelEn}>
                          {getCountryLabel(country)}
                        </option>
                      ))
                    )}
                  </select>
                  {loadingCountries && (
                    <div className="flex items-center gap-2 mt-1 text-xs text-navy-400">
                      <FiLoader className="animate-spin" size={12} />
                      {isRTL ? 'جاري تحميل الدول...' : 'Loading countries...'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Ligne 5: Mot de passe */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('register.password')} *</label>
                <div className="relative">
                  <FiLock className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
                  <input 
                    type={showPass ? 'text' : 'password'} 
                    name="password" 
                    value={form.password} 
                    onChange={handleChange} 
                    placeholder={t('register.passwordHint')} 
                    className={`input-field ${isRTL ? 'pr-10 pl-12' : 'pl-10 pr-12'} ${errors.password ? 'border-red-400' : ''}`} 
                    required 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPass(!showPass)} 
                    className={`absolute top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600 ${isRTL ? 'left-3.5' : 'right-3.5'}`}
                  >
                    {showPass ? <FiEyeOff size={17} /> : <FiEye size={17} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 mb-1.5">{t('register.confirmPassword')} *</label>
                <div className="relative">
                  <FiLock className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
                  <input 
                    type={showPass ? 'text' : 'password'} 
                    name="password_confirmation" 
                    value={form.password_confirmation} 
                    onChange={handleChange} 
                    placeholder={t('register.repeatPassword')} 
                    className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} ${errors.password_confirmation ? 'border-red-400' : ''}`} 
                    required 
                  />
                </div>
                {errors.password_confirmation && <p className="text-red-500 text-xs mt-1">{errors.password_confirmation[0]}</p>}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full btn-primary !rounded-xl py-4 text-base mt-4 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> {t('register.creating')}</>
              ) : t('register.createAccount')}
            </button>
          </form>

          <p className="text-navy-400 text-xs text-center mt-6 leading-relaxed">
            {t('register.termsAgree')} <a href="#" className="text-amber-600 hover:underline">{t('register.termsOfService')}</a> {t('register.and')} <a href="#" className="text-amber-600 hover:underline">{t('register.privacyPolicy')}</a>.
          </p>
        </motion.div>
      </div>
    </div>
  )
}