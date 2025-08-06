import { useTranslation } from 'react-i18next';
import { type I18NResourceAttr } from './resources';
import i18n from './i18n';

export function useTranslator() {
  const { t } = useTranslation();

  const translate = (key: I18NResourceAttr, params?: any) => {
    const result = t(key, params);
    if (typeof result === 'string' && result !== key) return result;
    return `[${i18n.language}]:${key}`;
  };

  return {
    translate,
  };
}

export type I18NTranslateFunction = ReturnType<typeof useTranslator>['translate'];
