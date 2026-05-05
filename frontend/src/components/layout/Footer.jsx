// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MdExplore } from 'react-icons/md'
import { FiInstagram, FiTwitter, FiFacebook, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const year = new Date().getFullYear()
  const isRTL = i18n.language === 'ar'

  // قائمة الوجهات مع الترجمة
  const destinations = [
    { key: 'Saud Arabi', en: 'Maca, Madina', ar: 'مكة , مدينة المنورة' },
    { key: 'France', en: 'Paris, Italy', ar: 'فرنسا  , باريس' },
    { key: 'tokyo', en: 'Tokyo, Japan', ar: 'طوكيو، اليابان' },
    { key: 'Tunis', en: 'Baja, Douz , Ien Drahm', ar: 'دوز  , باجة' },
    { key: 'Algyri', en: 'Patagonia, Chile', ar: 'باتاغونيا، تشيلي' },
  ]

  // قائمة روابط الشركة مع الترجمة
  const companyLinks = [
    { key: 'aboutUs', href: '/about', en: 'About Us', ar: 'من نحن' },
    { key: 'ourTrips', href: '/trips', en: 'Our Trips', ar: 'رحلاتنا' },
    { key: 'contact', href: '/contact', en: 'Contact', ar: 'اتصل بنا' },
    { key: 'blog', href: '/', en: 'Blog', ar: 'المدونة' },
    { key: 'privacy', href: '/', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
  ]

  return (
    <footer className="bg-navy-900 text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
                <MdExplore className="text-white text-xl" />
              </div>
              <span className="font-display text-xl font-bold">
                {isRTL ? 'منارات' : 'Manarat'}
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              {t('footer.description')}
            </p>
            <div className="flex gap-3">
              {[
                { icon: FiInstagram, url: 'https://www.instagram.com/' },
                { icon: FiTwitter, url: 'https://twitter.com/' },
                { icon: FiFacebook, url: 'https://www.facebook.com/Elmalaa.sfax' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 hover:bg-amber-500 rounded-lg flex items-center
                             justify-center transition-all duration-300 hover:scale-110"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5">
              {t('footer.destinations')}
            </h4>
            <ul className="space-y-3">
              {destinations.map((dest) => (
                <li key={dest.key}>
                  <Link
                    to="/trips"
                    className="text-white/60 hover:text-amber-400 text-sm transition-colors duration-200 block"
                  >
                    {isRTL ? dest.ar : dest.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5">
              {t('footer.company')}
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.href}
                    className="text-white/60 hover:text-amber-400 text-sm transition-colors duration-200 block"
                  >
                    {isRTL ? item.ar : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5">
              {t('footer.contactUs')}
            </h4>
            <ul className="space-y-4">
              <li className={`flex gap-3 text-sm text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <FiMapPin className="text-amber-400 mt-0.5 shrink-0" size={16} />
                <span>{t('footer.address')}</span>
              </li>
              <li className={`flex items-center gap-3 text-sm text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <FiPhone className="text-amber-400 shrink-0" size={16} />
                <span dir="ltr">+216 90 391 003</span>
              </li>
              <li className={`flex items-center gap-3 text-sm text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <FiMail className="text-amber-400 shrink-0" size={16} />
                <span>ManaratTraval1447@gmail.com</span>
              </li>
              <li className={`flex items-center gap-3 text-sm text-white/60 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <FiFacebook className="text-amber-400 shrink-0" size={16} />
                <span>{t('footer.agencyName')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row
                        items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} {isRTL ? 'منارات' : 'Manarat'}. {t('footer.allRightsReserved')}
          </p>
          <p className="text-white/40 text-sm">
            {t('footer.madeWith')}
          </p>
        </div>
      </div>
    </footer>
  )
}