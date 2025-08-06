import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import React from 'react';

import { useColorScheme } from 'react-native';
import { ApplicationStack } from './routes';
import i18n from '@/locale/i18n.ts';
import { screen_options } from '@/shared/modules/screen/utils/screen.ts';
import { useFormContext } from '@/shared/components/form/context/form.tsx';
import { useAppScreenContext } from '@/shared/modules/screen/context/screen.tsx';
import { AuthNavigator } from '@/app/auth/__navigator.tsx';

export function AppNavigator() {
  const screen = useAppScreenContext();
  const form = useFormContext();
  const colorScheme = useColorScheme();

  const onReady = () => {
    form.initialize();
    if (i18n.language !== screen.language) i18n.changeLanguage(screen.language);
  };

  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme} onReady={onReady}>
      <ApplicationStack.Navigator screenOptions={screen_options()}>{AuthNavigator()}</ApplicationStack.Navigator>
    </NavigationContainer>
  );
}
