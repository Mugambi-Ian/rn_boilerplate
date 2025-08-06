import { createNativeStackNavigator } from '@react-navigation/native-stack';

export type Navigation = {
  home: undefined;
  auth: undefined;
};

export type AuthRoutes = {
  'auth/login': undefined;
};
export const AuthStack = createNativeStackNavigator<AuthRoutes>();
export const ApplicationStack = createNativeStackNavigator<ApplicationNavigationStackParams>();

export type ApplicationNavigationStackParams = {
  [key in keyof Navigation | keyof AuthRoutes]: undefined;
};
