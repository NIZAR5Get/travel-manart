// src/components/PaymentModal.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiCreditCard, FiSmartphone, FiDollarSign } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function PaymentModal({ open, onClose, bookingData, onSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [loading, setLoading] = useState(false)
  const [paymentStep, setPaymentStep] = useState('form')
  const isRTL = document.documentElement.dir === 'rtl'

  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  })

  const [flouciData, setFlouciData] = useState({
    phone: '',
    amount: bookingData?.totalPrice || 0
  })

  const handleCardChange = (e) => {
    const { name, value } = e.target
    let formattedValue = value

    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
      if (formattedValue.length > 19) formattedValue = formattedValue.slice(0, 19)
    }
    if (name === 'expiry') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d{1,2})/, '$1/$2').slice(0, 5)
    }
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3)
    }

    setCardData(prev => ({ ...prev, [name]: formattedValue }))
  }

  const handleFlouciChange = (e) => {
    const { name, value } = e.target
    setFlouciData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setPaymentStep('processing')

    // Simulation de paiement
    setTimeout(() => {
      setLoading(false)
      setPaymentStep('success')
      toast.success(isRTL ? 'تم الدفع بنجاح!' : 'Payment successful!')
      
      setTimeout(() => {
        onSuccess?.()
        onClose()
        setPaymentStep('form')
      }, 2000)
    }, 2000)
  }

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-navy-900">
            <h2 className="font-display text-lg font-semibold text-white">
              {isRTL ? 'إتمام الدفع' : 'Complete Payment'}
            </h2>
            <button onClick={onClose} className="text-white/60 hover:text-white">
              <FiX size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {paymentStep === 'form' && (
              <>
                {/* Booking Summary */}
                <div className="bg-amber-50 rounded-xl p-4 mb-6">
                  <h3 className="font-semibold text-navy-900 mb-2">
                    {isRTL ? 'ملخص الحجز' : 'Booking Summary'}
                  </h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-navy-500">{isRTL ? 'الرحلة' : 'Trip'}:</span>
                      <span className="font-medium text-navy-900">{bookingData?.tripTitle}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-500">{isRTL ? 'المشاركون' : 'Participants'}:</span>
                      <span className="font-medium text-navy-900">{bookingData?.participants}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-amber-200">
                      <span className="font-bold text-navy-900">{isRTL ? 'المجموع' : 'Total'}:</span>
                      <span className="font-bold text-amber-600">{bookingData?.totalPrice} DT</span>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-navy-700 mb-3">
                    {isRTL ? 'طريقة الدفع' : 'Payment Method'}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        paymentMethod === 'card'
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      <FiCreditCard className={`mx-auto mb-1 ${paymentMethod === 'card' ? 'text-amber-500' : 'text-navy-400'}`} size={24} />
                      <span className="text-xs">{isRTL ? 'بطاقة بنكية' : 'Credit Card'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('flouci')}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        paymentMethod === 'flouci'
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      <FiSmartphone className={`mx-auto mb-1 ${paymentMethod === 'flouci' ? 'text-amber-500' : 'text-navy-400'}`} size={24} />
                      <span className="text-xs">Flouci</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cash')}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        paymentMethod === 'cash'
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      <FiDollarSign className={`mx-auto mb-1 ${paymentMethod === 'cash' ? 'text-amber-500' : 'text-navy-400'}`} size={24} />
                      <span className="text-xs">{isRTL ? 'دفع نقدي' : 'Cash'}</span>
                    </button>
                  </div>
                </div>

                {/* Payment Form */}
                <form onSubmit={handleSubmit}>
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {isRTL ? 'رقم البطاقة' : 'Card Number'}
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={cardData.cardNumber}
                          onChange={handleCardChange}
                          placeholder="1234 5678 9012 3456"
                          className="input-field"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {isRTL ? 'الاسم على البطاقة' : 'Name on Card'}
                        </label>
                        <input
                          type="text"
                          name="cardName"
                          value={cardData.cardName}
                          onChange={handleCardChange}
                          placeholder="John Doe"
                          className="input-field"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-navy-700 mb-1.5">
                            {isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}
                          </label>
                          <input
                            type="text"
                            name="expiry"
                            value={cardData.expiry}
                            onChange={handleCardChange}
                            placeholder="MM/YY"
                            className="input-field"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-700 mb-1.5">CVV</label>
                          <input
                            type="text"
                            name="cvv"
                            value={cardData.cvv}
                            onChange={handleCardChange}
                            placeholder="123"
                            className="input-field"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'flouci' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          {isRTL ? 'رقم الهاتف' : 'Phone Number'}
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={flouciData.phone}
                          onChange={handleFlouciChange}
                          placeholder="56 123 456"
                          className="input-field"
                          required
                        />
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4 text-center">
                        <FiSmartphone className="mx-auto text-blue-500 mb-2" size={32} />
                        <p className="text-sm text-blue-700">
                          {isRTL 
                            ? 'سيتم إرسال رابط الدفع عبر Flouci إلى رقم هاتفك'
                            : 'A Flouci payment link will be sent to your phone number'}
                        </p>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'cash' && (
                    <div className="bg-green-50 rounded-xl p-4 text-center">
                      <FiDollarSign className="mx-auto text-green-500 mb-2" size={32} />
                      <p className="text-sm text-green-700">
                        {isRTL
                          ? 'سوف تدفع نقداً عند الوصول إلى وجهتك'
                          : 'You will pay in cash upon arrival at your destination'}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary !rounded-xl py-3 mt-6 flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> {isRTL ? 'جاري المعالجة...' : 'Processing...'}</>
                    ) : (
                      <>{isRTL ? 'تأكيد الدفع' : 'Confirm Payment'}</>
                    )}
                  </button>
                </form>
              </>
            )}

            {paymentStep === 'processing' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-navy-600">{isRTL ? 'جاري معالجة الدفع...' : 'Processing payment...'}</p>
              </div>
            )}

            {paymentStep === 'success' && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-2">
                  {isRTL ? 'تم الدفع بنجاح !' : 'Payment Successful!'}
                </h3>
                <p className="text-navy-500">
                  {isRTL ? 'سيتم تأكيد حجزك عبر البريد الإلكتروني' : 'Your booking will be confirmed via email'}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}