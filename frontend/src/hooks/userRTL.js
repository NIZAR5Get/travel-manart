// src/hooks/useRTL.js
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

export const useRTL = () => {
  const { i18n } = useTranslation()
  const [isRTL, setIsRTL] = useState(false)

  useEffect(() => {
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    setIsRTL(dir === 'rtl')
    document.documentElement.dir = dir
  }, [i18n.language])

  return { isRTL }
}