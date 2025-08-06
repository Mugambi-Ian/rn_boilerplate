import { useRef } from 'react';
import type { ScrollView } from 'react-native';
import { useAppScreenContextProviderSetupConfirm } from './screen.confirm';
import { useAppScreenContextProviderSetupKeyboard } from '@/shared/modules/screen/hooks/screen.keyboard.ts';
import { useAppScreenContextProviderSetupLocale } from '@/shared/modules/screen/hooks/screen.locale.ts';
import { useAppScreenContextProviderSetupNotification } from '@/shared/modules/screen/hooks/screen.notification.ts';

export function useAppScreenContextProviderSetup() {
  const isBiometricActiveRef = useRef(false);
  const scrollRef = useRef<ScrollView>(null);

  const confirm = useAppScreenContextProviderSetupConfirm();
  const keyboard = useAppScreenContextProviderSetupKeyboard();
  const localization = useAppScreenContextProviderSetupLocale();
  const notification = useAppScreenContextProviderSetupNotification();

  const context = {
    scrollRef,
    isBiometricActiveRef,
    confirm: confirm.confirmRequest,
    keyboardShow: keyboard.keyboardShow,
    keyboardHide: keyboard.keyboardHide,
    keyboardVisible: keyboard.isKeyboardVisible,
    locale: localization.locale,
    language: localization.language,
    setLocale: localization.setLocale,
    resetLocale: localization.resetLocale,
    success: notification.success,
    error: notification.error,
  };

  return {
    context,
    scrollRef,
    confirm: confirm.payload,
    notification: notification.body,
  };
}
