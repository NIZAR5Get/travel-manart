import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { MdExplore } from 'react-icons/md'

export default function Login() {
  const { t, i18n } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  const isRTL = i18n.language === 'ar'

  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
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
      const user = await login(form)
      toast.success(isRTL ? `مرحباً بعودتك, ${user.name.split(' ')[0]}! ✈️` : `Welcome back, ${user.name.split(' ')[0]}! ✈️`)
      navigate(user.role === 'admin' ? '/admin' : from, { replace: true })
    } catch (err) {
      const errs = err.response?.data?.errors || {}
      setErrors(errs)
      if (!Object.keys(errs).length) {
        toast.error(err.response?.data?.message || (isRTL ? 'فشل تسجيل الدخول. يرجى المحاولة مرة أخرى.' : 'Login failed. Please try again.'))
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80" alt="Travel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/70 to-navy-800/50" />
        <div className="absolute inset-0 flex flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2"><div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center"><MdExplore className="text-white text-xl" /></div><span className="font-display text-xl font-bold text-white">{isRTL ? 'منارات' : 'Manarat'}</span></Link>
          <div><h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">{isRTL ? 'العالم ينتظرك لتستكشفه' : 'The world is waiting for you to explore it.'}</h2>
          <p className="text-white/60 text-lg">{isRTL ? 'سجل الدخول لإدارة حجوزاتك، وحفظ المفضلة، والتخطيط لمغامرتك القادمة.' : 'Sign in to manage your bookings, save favourites, and plan your next adventure.'}</p></div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-24 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8 justify-center"><div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center"><MdExplore className="text-white text-xl" /></div><span className="font-display text-xl font-bold text-navy-900">{isRTL ? 'منارات' : 'Manarat'}</span></Link>
          <h1 className="font-display text-3xl font-bold text-navy-900 mb-2">{t('login.title')}</h1>
          <p className="text-navy-500 mb-8">{t('login.noAccount')} <Link to="/register" className="text-amber-600 hover:text-amber-700 font-medium">{t('login.signUp')}</Link></p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div><label className="block text-sm font-medium text-navy-700 mb-1.5">{t('login.email')}</label>
              <div className="relative"><FiMail className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={`input-field ${isRTL ? 'pr-10' : 'pl-10'} ${errors.email ? 'border-red-400' : ''}`} required /></div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
            </div>
            <div><label className="block text-sm font-medium text-navy-700 mb-1.5">{t('login.password')}</label>
              <div className="relative"><FiLock className={`absolute top-1/2 -translate-y-1/2 text-navy-400 ${isRTL ? 'right-3.5' : 'left-3.5'}`} size={17} />
              <input type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} placeholder={t('login.password')} className={`input-field ${isRTL ? 'pr-10 pl-12' : 'pl-10 pr-12'} ${errors.password ? 'border-red-400' : ''}`} required />
              <button type="button" onClick={() => setShowPass(!showPass)} className={`absolute top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-600 ${isRTL ? 'left-3.5' : 'right-3.5'}`}>{showPass ? <FiEyeOff size={17} /> : <FiEye size={17} />}</button></div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
            </div>
            <button type="submit" disabled={loading} className="w-full btn-primary !rounded-xl py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (<><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> {t('login.signingIn')}</>) : t('login.signIn')}
            </button>
          </form>
          <div className="mt-8 p-4 bg-navy-50 rounded-xl border border-navy-100">
            <p className="text-xs font-semibold text-navy-600 mb-2">🧪 {t('login.demoCredentials')}</p>
            <div className="space-y-1 text-xs text-navy-500"><p><strong>{t('login.admin')}:</strong> admin@manarat.com / password</p><p><strong>{t('login.user')}:</strong> user@manarat.com / password</p></div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}