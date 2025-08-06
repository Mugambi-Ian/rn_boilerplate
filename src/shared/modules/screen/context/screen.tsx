import { generic_default } from '@/shared/utils/object';
import type { ReactNode } from 'react';
import React, { createContext, useContext } from 'react';
import { Platform } from 'react-native';
import { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import clsx from 'clsx';
import { TextView } from '@/shared/components/typograhpy/typography.tsx';
import { useAppScreenContextProviderSetup } from '../hooks/screen.provider';
import { useAnimated } from '@/shared/components/animated/animated.tsx';

export const ScreenContext = createContext<ScreenContextProps>(generic_default());
export type ScreenContextProps = ReturnType<typeof useAppScreenContextProviderSetup>['context'];

interface ScreenContextProviderProps {
  children: ReactNode;
}
export function ScreenContextProvider(props: Readonly<ScreenContextProviderProps>) {
  const Animated = useAnimated();
  const config = useAppScreenContextProviderSetup();

  return (
    <ScreenContext.Provider value={config.context}>
      {config.notification && (
        <Animated.View
          entering={FadeInDown.duration(200)}
          exiting={FadeOutDown.duration(300)}
          testID="screen-notification-test-id"
          className={clsx(
            Platform.select({ ios: 'mb-28', default: 'mb-16' }),
            'absolute inset-x-12 bottom-0 z-50 rounded px-2 text-center',
            Platform.select({ ios: 'py-2', android: 'py-1.5' }),
            config.notification.type === 'error' && 'bg-red-600',
            config.notification.type === 'status' && 'bg-green-700',
            config.notification.type === 'warning' && 'bg-amber-500',
          )}>
          <TextView
            fontFamily="Poppins"
            fontWeight={'400'}
            className="w-full text-center text-base capitalize text-white">
            {config.notification.msg}
          </TextView>
        </Animated.View>
      )}
      {props.children}
    </ScreenContext.Provider>
  );
}
export function useAppScreenContext() {
  return useContext(ScreenContext);
}
export type ScreenNotificationType = 'error' | 'warning' | 'status';
export type ScreenConfirm = { title: string; msg: string; okay: () => void; cancel?: () => void };
export type ScreenNotification = {
  msg: string;
  type: ScreenNotificationType;
};
