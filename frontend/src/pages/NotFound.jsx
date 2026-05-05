// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiCompass } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        {/* Animated compass */}
        <motion.div
          animate={{ rotate: [0, 20, -20, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="inline-flex items-center justify-center w-28 h-28 bg-navy-900 rounded-full mb-8 shadow-2xl"
        >
          <FiCompass className="text-amber-400" size={52} />
        </motion.div>

        <p className="font-display text-8xl font-bold text-navy-200 leading-none mb-2 select-none">
          404
        </p>
        <h1 className="font-display text-3xl font-bold text-navy-900 mb-4">
          Lost in the World
        </h1>
        <p className="text-navy-500 text-lg mb-10 leading-relaxed">
          The page you're looking for has wandered off the map. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary !rounded-2xl !px-8 !py-4 flex items-center gap-2 justify-center">
            <FiArrowLeft size={18} /> Back to Home
          </Link>
          <Link to="/trips" className="btn-secondary !rounded-2xl !px-8 !py-4">
            Explore Trips
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
