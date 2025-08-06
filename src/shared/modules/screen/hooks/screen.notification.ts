import { useState } from 'react';
import type { ScreenNotification, ScreenNotificationType } from '../context/screen';
import { useFormContext } from '@/shared/components/form/context/form.tsx';

export function useAppScreenContextProviderSetupNotification() {
  const [timer, setTimer] = useState<NodeJS.Timeout>();
  const form = useFormContext();
  const [notification, setNotification] = useState<ScreenNotification>();

  const notify = (msg: string, type: ScreenNotificationType) => {
    if (timer) {
      clearTimeout(timer);
      resetNotification();
    }
    setNotification({ msg, type });
    setTimer(setTimeout(resetNotification, 3000));
    if (type === 'error') return undefined;
  };

  const error = (msg?: string, field?: string) => {
    if (msg) {
      notify(msg, 'error');
      form.showError(field + '');
    }
    return undefined;
  };
  const success = (msg: string) => notify(msg, 'status');
  const resetNotification = () => setNotification(undefined);

  return {
    error,
    notify,
    success,
    resetNotification,
    body: notification,
  };
}
