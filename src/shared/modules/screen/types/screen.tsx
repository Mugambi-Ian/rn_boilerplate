import type { BottomTabNavigationOptions, BottomTabNavigationEventMap } from '@react-navigation/bottom-tabs';
import type { TypedNavigator, StackNavigationState, ParamListBase, TabNavigationState } from '@react-navigation/native';
import type {
  NativeStackScreenProps,
  NativeStackNavigationOptions,
  NativeStackNavigationEventMap,
  NativeStackNavigatorProps,
} from '@react-navigation/native-stack';
import type { FunctionComponent, ReactNode } from 'react';
import type { NavigationRoute, NavigationStackParams } from '@/shared/modules/navigation/navigation.tsx';

export type NavigationStack = () => ReactNode;
export type NavigationScreen<T extends NavigationRoute = NavigationRoute> = FunctionComponent<
  NativeStackScreenProps<NavigationStackParams, T>
>;

// @ts-ignore
export type ApplicationStackType = TypedNavigator<
  any,
  StackNavigationState<ParamListBase> | TabNavigationState<ParamListBase>,
  NativeStackNavigationOptions | BottomTabNavigationOptions,
  NativeStackNavigationEventMap | BottomTabNavigationEventMap,
  FunctionComponent<NativeStackNavigatorProps>
>;
