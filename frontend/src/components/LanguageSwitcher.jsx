// src/components/LanguageSwitcher.jsx
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGlobe, FiChevronDown } from 'react-icons/fi'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const currentLang = i18n.language
  const isRTL = currentLang === 'ar'

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧', dir: 'ltr', arabicLabel: 'الإنجليزية' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl', arabicLabel: 'العربية' },
  ]

  const changeLanguage = (langCode, dir) => {
    i18n.changeLanguage(langCode)
    document.documentElement.dir = dir
    document.documentElement.lang = langCode
    localStorage.setItem('preferred_language', langCode)
    localStorage.setItem('preferred_dir', dir)
    setIsOpen(false)
    // إعادة تحميل الصفحة لتطبيق RTL بالكامل
    setTimeout(() => {
      window.location.reload()
    }, 100)
  }

  // استعادة اللغة المحفوظة عند تحميل الصفحة
  useEffect(() => {
    const savedLang = localStorage.getItem('preferred_language')
    const savedDir = localStorage.getItem('preferred_dir')
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang)
    }
    if (savedDir) {
      document.documentElement.dir = savedDir
    }
  }, [i18n])

  const current = languages.find(l => l.code === currentLang) || languages[0]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 
                   transition-all duration-200 text-white text-sm font-medium"
      >
        <FiGlobe size={16} />
        <span>{current.flag}</span>
        <span className="hidden sm:inline">{current.label}</span>
        <FiChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute top-full mt-2 w-40 bg-white rounded-xl shadow-xl 
                        border border-navy-100 overflow-hidden z-50
                        ${isRTL ? 'right-0' : 'left-0'}`}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code, lang.dir)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors
                           ${currentLang === lang.code 
                              ? 'bg-amber-50 text-amber-600 font-medium' 
                              : 'text-navy-700 hover:bg-gray-50'}`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span>{isRTL ? lang.arabicLabel : lang.label}</span>
                {currentLang === lang.code && (
                  <span className="mr-auto text-amber-500">✓</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}