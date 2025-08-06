import type { ReactNode } from 'react';
import React, { createContext, useContext } from 'react';
import type { NavigationRoute, NavigationStackParams } from '@/shared/modules/navigation/navigation';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { generic_default } from '@/shared/utils/object';
import { useNavigationSetup } from '../hooks/navigation.setup';

export type AppRouterProps = Omit<ReturnType<typeof useNavigationSetup>, 'setCurrent'>;
export const NavigationRouterContext = createContext<AppRouterProps>(generic_default());
export type AppNavigation = NativeStackNavigationProp<NavigationStackParams, NavigationRoute, string | undefined>;

interface RouterWrapperProps {
  children: ReactNode;
}
export function RouterWrapper(props: Readonly<RouterWrapperProps>) {
  const router = useNavigationSetup();
  return <NavigationRouterContext.Provider value={router}>{props.children}</NavigationRouterContext.Provider>;
}

export function useAppRouter() {
  return useContext(NavigationRouterContext);
}
