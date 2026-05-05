import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiAward, FiHeart, FiGlobe, FiShield, FiArrowRight, FiStar } from 'react-icons/fi'

export default function About() {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const TEAM = [
    { name: isRTL ? 'إلينا روسو' : 'Elena Rousseau', role: t('about.team.elena.role'), bio: t('about.team.elena.bio'), avatar: 'E', color: 'bg-purple-600' },
    { name: isRTL ? 'ماركوس تشين' : 'Marcus Chen', role: t('about.team.marcus.role'), bio: t('about.team.marcus.bio'), avatar: 'M', color: 'bg-teal-600' },
    { name: isRTL ? 'أمارا أوسي' : 'Amara Osei', role: t('about.team.amara.role'), bio: t('about.team.amara.bio'), avatar: 'A', color: 'bg-amber-600' },
    { name: isRTL ? 'لوكا فيريتي' : 'Luca Ferretti', role: t('about.team.luca.role'), bio: t('about.team.luca.bio'), avatar: 'L', color: 'bg-blue-600' },
  ]

  const VALUES = [
    { icon: FiGlobe, title: t('about.values.authentic.title'), desc: t('about.values.authentic.desc') },
    { icon: FiHeart, title: t('about.values.responsible.title'), desc: t('about.values.responsible.desc') },
    { icon: FiShield, title: t('about.values.safety.title'), desc: t('about.values.safety.desc') },
    { icon: FiAward, title: t('about.values.expert.title'), desc: t('about.values.expert.desc') },
  ]

  const MILESTONES = [
    { year: '2009', event: t('about.milestones.2009') },
    { year: '2012', event: t('about.milestones.2012') },
    { year: '2016', event: t('about.milestones.2016') },
    { year: '2019', event: t('about.milestones.2019') },
    { year: '2022', event: t('about.milestones.2022') },
    { year: '2024', event: t('about.milestones.2024') },
  ]

  return (
    <div className="min-h-screen bg-cream overflow-hidden pt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1400&q=80')" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/85 via-navy-900/75 to-navy-800/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-block bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm font-medium px-4 py-2 rounded-full mb-6">{t('about.ourStory')}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">{t('about.title')}</h1>
            <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed">{t('about.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-navy-900 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '15+', label: t('about.yearsExperience') },
              { value: '500+', label: t('about.destinations') },
              { value: '15K+', label: t('about.happyTravellers') },
              { value: '98%', label: t('about.satisfactionRate') },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <p className="font-display text-4xl font-bold text-amber-400 mb-1">{stat.value}</p>
                <p className="text-white/50 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-display text-4xl font-bold text-navy-900 mb-6">{t('about.moreThanAgency')}</h2>
              <p className="text-navy-600 leading-relaxed mb-4">{t('about.mission1')}</p>
              <p className="text-navy-600 leading-relaxed mb-4">{t('about.mission2')}</p>
              <p className="text-navy-600 leading-relaxed mb-8">{t('about.mission3')}</p>
              <Link to="/trips" className="btn-primary flex items-center gap-2 w-fit">{t('about.exploreTrips')} <FiArrowRight className={isRTL ? 'rotate-180' : ''} /></Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500&q=80" className="rounded-2xl object-cover w-full h-52 shadow-lg" alt="Travel" />
                <img src="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=500&q=80" className="rounded-2xl object-cover w-full h-52 shadow-lg mt-8" alt="Travel" />
                <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&q=80" className="rounded-2xl object-cover w-full h-52 shadow-lg" alt="Travel" />
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80" className="rounded-2xl object-cover w-full h-52 shadow-lg mt-8" alt="Travel" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-amber-500 text-white rounded-2xl px-5 py-3 shadow-xl">
                <div className="flex items-center gap-2"><FiStar className="fill-current" size={18} /><span className="font-display font-bold text-lg">4.9 / 5</span></div>
                <p className="text-white/80 text-xs mt-0.5">from 15,000+ reviews</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-navy-900 mb-4">{t('about.whatWeStandFor')}</h2>
            <p className="text-navy-500 max-w-xl mx-auto">{t('about.valuesSubtitle')}</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-7 border border-navy-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-navy-900 group-hover:bg-amber-500 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <v.icon className="text-amber-400 group-hover:text-white transition-colors" size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-3">{v.title}</h3>
                <p className="text-navy-500 leading-relaxed text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-navy-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">{t('about.ourJourney')}</h2>
            <p className="text-white/50">{t('about.journeySubtitle')}</p>
          </motion.div>
          <div className="relative"><div className="absolute left-8 top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-8">
              {MILESTONES.map((m, i) => (
                <motion.div key={m.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-6 pl-4">
                  <div className="relative shrink-0"><div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30 z-10 relative"><div className="w-3 h-3 bg-white rounded-full" /></div></div>
                  <div className="pb-2"><p className="text-amber-400 font-bold text-sm mb-1">{m.year}</p><p className="text-white/80 leading-relaxed">{m.event}</p></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-navy-900 mb-4">{t('about.meetTeam')}</h2>
            <p className="text-navy-500 max-w-xl mx-auto">{t('about.teamSubtitle')}</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center group">
                <div className={`w-20 h-20 ${member.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="font-display text-3xl font-bold text-white">{member.avatar}</span>
                </div>
                <h3 className="font-display font-bold text-navy-900 text-lg">{member.name}</h3>
                <p className="text-amber-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-navy-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-amber-500">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">{t('about.readyToStart')}</h2>
          <p className="text-white/80 text-lg mb-10">{t('about.joinUs')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/trips" className="bg-white text-amber-600 font-semibold px-8 py-4 rounded-full hover:bg-cream transition-colors duration-300 shadow-lg">{t('about.browseTrips')}</Link>
            <Link to="/contact" className="bg-white/20 hover:bg-white/30 text-white font-semibold px-8 py-4 rounded-full border border-white/30 transition-colors duration-300">{t('about.talkExpert')}</Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}