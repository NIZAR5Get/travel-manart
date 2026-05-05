// src/components/admin/StatCard.jsx
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiArrowDownRight, FiMinus } from 'react-icons/fi'

/**
 * Reusable stat card for the admin dashboard.
 */
export default function StatCard({
  label,
  value,
  icon: Icon,
  color = 'bg-navy-900',
  change,
  changeType = 'positive',  // 'positive' | 'negative' | 'neutral'
  index = 0,
  onClick,
}) {
  const ChangeIcon = changeType === 'positive'
    ? FiArrowUpRight
    : changeType === 'negative'
    ? FiArrowDownRight
    : FiMinus

  const changeColor = changeType === 'positive'
    ? 'text-emerald-600'
    : changeType === 'negative'
    ? 'text-red-500'
    : 'text-navy-400'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 border border-gray-100 shadow-sm
                  transition-all duration-300 hover:shadow-md
                  ${onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 ${color} rounded-xl flex items-center justify-center shadow-sm`}>
          <Icon className="text-white" size={20} />
        </div>
        {change && (
          <div className={`flex items-center gap-0.5 text-xs font-semibold ${changeColor}`}>
            <ChangeIcon size={13} />
            {change}
          </div>
        )}
      </div>
      <p className="font-display text-3xl font-bold text-navy-900 leading-none mb-1">
        {value}
      </p>
      <p className="text-navy-500 text-sm">{label}</p>
    </motion.div>
  )
}
