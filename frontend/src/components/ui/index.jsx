// src/components/ui/LoadingSpinner.jsx
export function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-5 h-5 border-2', md: 'w-10 h-10 border-4', lg: 'w-16 h-16 border-4' }
  return (
    <div className={`${sizes[size]} border-amber-500 border-t-transparent rounded-full animate-spin ${className}`} />
  )
}

// src/components/ui/PageLoader.jsx
export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <p className="text-navy-400 text-sm">Loading...</p>
      </div>
    </div>
  )
}

// src/components/ui/EmptyState.jsx
export function EmptyState({ emoji = '🗺️', title, description, action }) {
  return (
    <div className="text-center py-20 px-4">
      <p className="text-6xl mb-4">{emoji}</p>
      <h3 className="font-display text-2xl font-bold text-navy-900 mb-2">{title}</h3>
      {description && <p className="text-navy-500 mb-6 max-w-sm mx-auto">{description}</p>}
      {action}
    </div>
  )
}

// src/components/ui/Pagination.jsx
export function Pagination({ meta, onPageChange }) {
  if (!meta || meta.last_page <= 1) return null

  return (
    <div className="flex justify-center items-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(meta.current_page - 1)}
        disabled={meta.current_page === 1}
        className="w-10 h-10 rounded-xl border border-navy-200 text-navy-600 hover:border-amber-400
                   disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        ‹
      </button>

      {[...Array(meta.last_page)].map((_, i) => {
        const page = i + 1
        const isActive = page === meta.current_page
        const showPage = page === 1 || page === meta.last_page ||
          Math.abs(page - meta.current_page) <= 1

        if (!showPage) {
          if (page === 2 || page === meta.last_page - 1) {
            return <span key={page} className="text-navy-400 text-sm">…</span>
          }
          return null
        }

        return (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-white border border-navy-200 text-navy-700 hover:border-amber-400'
            }`}
          >
            {page}
          </button>
        )
      })}

      <button
        onClick={() => onPageChange(meta.current_page + 1)}
        disabled={meta.current_page === meta.last_page}
        className="w-10 h-10 rounded-xl border border-navy-200 text-navy-600 hover:border-amber-400
                   disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        ›
      </button>
    </div>
  )
}

// src/components/ui/StatusBadge.jsx
import { getStatusColor } from '../../utils/helpers'

export function StatusBadge({ status }) {
  return (
    <span className={`badge capitalize ${getStatusColor(status)}`}>
      {status}
    </span>
  )
}

// src/components/ui/ConfirmDialog.jsx
import { motion, AnimatePresence } from 'framer-motion'

export function ConfirmDialog({ open, title, description, onConfirm, onCancel, confirmLabel = 'Confirm', danger = false }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onCancel}
        >
          <motion.div
            initial={{ scale: 0.9, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9 }}
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-bold text-navy-900 mb-2">{title}</h3>
            {description && <p className="text-navy-500 text-sm mb-6 leading-relaxed">{description}</p>}
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-navy-700
                           text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium text-white transition-colors ${
                  danger ? 'bg-red-500 hover:bg-red-600' : 'bg-amber-500 hover:bg-amber-600'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
