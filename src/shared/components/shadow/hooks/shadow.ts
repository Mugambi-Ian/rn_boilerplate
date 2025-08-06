// utils/useShadow.ts
import type { ViewStyle, StyleProp } from 'react-native';
import { useColorScheme } from 'react-native';
import { shadows } from '@/shared/components/shadow/utils/shadow.ts';
import { useMemo } from 'react';

export function useShadow() {
  const theme = useColorScheme(); // 'light' | 'dark'
  return useMemo(() => {
    const result: Record<keyof typeof shadows, StyleProp<ViewStyle>> = {
      'shadow-sm': undefined,
      'shadow-md': undefined,
      'shadow-lg': undefined,
      'shadow-xl': undefined,
    };
    // @ts-ignore
    Object.keys(shadows).forEach((sh: keyof typeof shadows) => {
      result[sh] = shadows[sh][theme ?? 'light'];
    });
    return result;
  }, [theme]);
}
