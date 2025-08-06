import { ApplicationStack } from '@/app/routes';
import { screen_options } from '../utils/screen';
import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import React from 'react';
import type { NavigationRoute } from '@/shared/modules/navigation/navigation';
import type { NavigationStack, ApplicationStackType } from '../types/screen';

export const asAppStack = <T extends NavigationRoute = NavigationRoute>(Route: T, Component: NavigationStack) => {
  return function (Options?: NativeStackNavigationOptions) {
    return (
      <ApplicationStack.Screen name={Route} options={screen_options(Options)}>
        {
          // @ts-ignore
          _ => <Component />
        }
      </ApplicationStack.Screen>
    );
  };
};
export const asCustomAppStack = <T extends NavigationRoute = NavigationRoute>(Route: T, Component: NavigationStack) => {
  return function (_Stack: any, Options?: NativeStackNavigationOptions | BottomTabNavigationOptions) {
    const Stack: ApplicationStackType = _Stack;
    return (
      //@ts-expect-error
      <Stack.Screen name={Route} options={screen_options(Options)}>
        {(_: any) => {
          // @ts-ignore
          return <Component />;
        }}
      </Stack.Screen>
    );
  };
};

export const asReusableAppStack = <T extends NavigationRoute = NavigationRoute>(
  render: (Stack: ApplicationStackType, route: T) => NavigationStack,
) => {
  return function (ParentStack: any, ChildStack: any, Route: T, Options?: NativeStackNavigationOptions) {
    const Stack: ApplicationStackType = ParentStack;

    return (
      <Stack.Screen name={Route} options={screen_options(Options)}>
        {(_: any) => render(ChildStack, Route)()}
      </Stack.Screen>
    );
  };
};
