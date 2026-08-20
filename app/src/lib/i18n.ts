import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { skip: 'Skip to content', language: 'Language', english: 'English', chinese: '中文' } },
    zh: { translation: { skip: '跳到主要内容', language: '语言', english: 'English', chinese: '中文' } },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
