import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { AuthStartView } from '@/modules/auth/start';
import type { ApplicationNavigationStackParams } from '@/app/routes.ts';
import { asCustomAppScreen } from '@/shared/modules/screen/hoc/screen.tsx';

export const AuthLoginScreen = asCustomAppScreen(
  'auth/login',
  (_: NativeStackScreenProps<ApplicationNavigationStackParams, 'auth/login'>) => {
    return <AuthStartView />;
  },
);
