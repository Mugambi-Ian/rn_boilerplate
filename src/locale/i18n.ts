import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { i18n_resources } from './resources';

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources: i18n_resources,
  lng: 'en', // Default language
  interpolation: {
    escapeValue: false, //React Default
  },
});

export default i18n;
