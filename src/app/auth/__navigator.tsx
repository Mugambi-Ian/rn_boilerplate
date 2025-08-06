import { asAppStack } from '@/shared/modules/screen/hoc/stack';
import React from 'react';
import { AuthStack } from '../routes';
import { AuthLoginScreen } from '@/app/auth/start.tsx';
export const AuthNavigator = asAppStack('auth', () => {
  return <AuthStack.Navigator initialRouteName={'auth/login'}>{AuthLoginScreen(AuthStack)}</AuthStack.Navigator>;
});
