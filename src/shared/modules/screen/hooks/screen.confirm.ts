import { useState } from 'react';
import type { ScreenConfirm } from '../context/screen';

export function useAppScreenContextProviderSetupConfirm() {
  const [confirm, setConfirm] = useState<ScreenConfirm>();

  const confirmRequest =
    (callback: { title: string; msg: string; okay: () => void | Promise<void>; cancel?: () => void }) => () => {
      setConfirm(callback);
    };

  const cancel = () => {
    if (confirm?.cancel) confirm.cancel();
    dismiss();
  };

  const dismiss = () => {
    setConfirm(undefined);
  };

  const okay = () => {
    if (confirm?.okay) confirm?.okay();
    dismiss();
  };

  return {
    confirmRequest,
    payload: { ...confirm, dismiss, cancel, okay },
  };
}
