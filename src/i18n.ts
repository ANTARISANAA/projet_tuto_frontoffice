import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationFR from '../public/fr/translation.json';
import translationEN from '../public/en/translation.json';

i18n.use(initReactI18next).init({
  lng: 'fr', // default language
  preload: ['fr'],
  resources: {
    fr: translationFR,
    en: translationEN,
  },
  fallbackLng: 'fr',
  interpolation: {
    escapeValue: false, // React already escapes values
  },
});

export default i18n;
