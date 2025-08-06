import { screen_options } from '../utils/screen';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import React from 'react';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import type { NavigationScreen, ApplicationStackType } from '../types/screen';
import type { NavigationRoute } from '@/shared/modules/navigation/navigation.tsx';
import { NavigationRender } from '@/shared/modules/navigation/navigation.tsx';

export const asCustomAppScreen = <T extends NavigationRoute = NavigationRoute>(
  Route: T,
  Component: NavigationScreen<T>,
) => {
  return function (_Stack: any, Options?: NativeStackNavigationOptions | BottomTabNavigationOptions) {
    const Stack: ApplicationStackType = _Stack;

    return (
      // @ts-ignore
      <Stack.Screen name={Route} options={screen_options(Options)}>
        {
          // @ts-ignore
          props => <NavigationRender component={Component} {...props} />
        }
      </Stack.Screen>
    );
  };
};

export const asReusableScreen = <T extends NavigationRoute = NavigationRoute>(Component: NavigationScreen<T>) => {
  return function (
    _Stack: any,
    Route: NavigationRoute,
    Options?: NativeStackNavigationOptions | BottomTabNavigationOptions,
  ) {
    const Stack: ApplicationStackType = _Stack;
    return (
      //@ts-expect-error
      <Stack.Screen name={Route} options={screen_options(Options)}>
        {
          // @ts-ignore
          props => <NavigationRender component={Component} {...props} />
        }
      </Stack.Screen>
    );
  };
};
