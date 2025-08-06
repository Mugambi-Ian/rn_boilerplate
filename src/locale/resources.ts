import auth_en from './auth/en.json';
import auth_fr from './auth/fr.json';

export const i18n_resources = {
  en: {
    translation: {
      ...auth_en,
    },
  },
  fr: {
    translation: {
      ...auth_fr,
    },
  },
};

export const i18n_resources_locale = ['en', 'fr'];

export type I18NResourceAttr = keyof (typeof i18n_resources)['en']['translation'];
