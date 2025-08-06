import { useMemo } from 'react';
import type { Undefined } from '@/shared/utils/object';
import i18n from '@/locale/i18n';
import { getLocales } from 'react-native-localize';
import { i18n_resources_locale } from '@/locale/resources';

const language = (locale?: string) => {
  if (!locale) return 'en';
  if (locale.includes('_')) return locale.split('_')[0];
  if (locale.includes('-')) return locale.split('-')[0];
  return locale;
};

export function useAppScreenContextProviderSetupLocale() {
  const localeDefault = useMemo((): Undefined<string> => {
    const locales = getLocales();
    return locales[0]?.languageTag ?? 'en-US';
  }, []);

  const locale = useMemo(() => {
    if (i18n_resources_locale.includes(language(localeDefault)) && localeDefault) {
      return localeDefault;
    }
    return 'en_US';
  }, [localeDefault]);

  const resetLocale = () => {
    i18n.changeLanguage(localeDefault);
  };

  const setLocale = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return useMemo(
    () => ({
      locale,
      setLocale,
      resetLocale,
      language: language(locale),
    }),
    [locale],
  );
}
