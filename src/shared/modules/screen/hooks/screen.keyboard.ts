import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

export function useAppScreenContextProviderSetupKeyboard() {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const keyboardShow = () => setIsKeyboardVisible(true);

  const keyboardHide = () => {
    Keyboard.dismiss();
    setIsKeyboardVisible(false);
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', keyboardShow);
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', keyboardHide);
    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return {
    keyboardShow,
    keyboardHide,
    isKeyboardVisible,
  };
}
