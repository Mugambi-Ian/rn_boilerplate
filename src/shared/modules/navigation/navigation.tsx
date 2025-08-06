import React from 'react';
import type { ApplicationNavigationStackParams } from '@/app/routes';

import type { RouteProp } from '@react-navigation/native';

import { useNavigationConfig } from './hooks/navigation.config';
import type { NavigationScreen } from '../screen/types/screen';

export function NavigationRender(
  props: Readonly<{
    navigation: any;
    component: NavigationScreen<any>;
    route: RouteProp<ApplicationNavigationStackParams, any>;
  }>,
) {
  const { component: Component, ...prop } = props;
  useNavigationConfig(props.navigation);
  return <Component {...prop} />;
}

export type NavigationStackParams = ApplicationNavigationStackParams;
export type NavigationRoute = keyof NavigationStackParams;
