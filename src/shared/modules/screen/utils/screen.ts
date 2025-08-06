import type { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animationDuration: 10,
  animation: 'slide_from_right',
};
const tabOptions: BottomTabNavigationOptions = {
  headerShown: false,
};

export function screen_options(props?: NativeStackNavigationOptions) {
  return props ? { ...screenOptions, ...props } : screenOptions;
}
export function tab_options(props?: BottomTabNavigationOptions) {
  return props ? { ...tabOptions, ...props } : tabOptions;
}
