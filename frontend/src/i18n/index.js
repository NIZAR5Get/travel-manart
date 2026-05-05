// src/i18n/index.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// استيراد ملفات الترجمة
import enTranslation from './locales/en.json';
import arTranslation from './locales/ar.json';

// تهيئة i18n قبل أي شيء
const initI18n = async () => {
  await i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: enTranslation },
        ar: { translation: arTranslation }
      },
      fallbackLng: 'en',
      debug: true, // للتأكد من التهيئة
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
      },
    });
  
  console.log('✅ i18n initialized, language:', i18n.language);
  return i18n;
};

initI18n();

export default i18n;