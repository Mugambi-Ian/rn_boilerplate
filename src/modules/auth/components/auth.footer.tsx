import { useAppScreenContext } from '@/shared/modules/screen/context/screen.tsx';
import { TouchableOpacity, View } from 'react-native';
import clsx from 'clsx';
import { TextView } from '@/shared/components/typograhpy/typography.tsx';
import React from 'react';
import type { useAuthNav } from '@/modules/auth/hooks/navigation.ts';
import { ButtonAsync } from '@/shared/components/button/button.async.tsx';

export function AuthFooter({
  navigator,
}: Readonly<{
  navigator: ReturnType<typeof useAuthNav>;
}>) {
  const screen = useAppScreenContext();

  return (
    <>
      {screen.keyboardVisible && (
        <View className={clsx('w-full flex-row p-3')}>
          <ButtonAsync
            action={navigator.login}
            loading={navigator.loading}
            styleType={'primary'}
            testID="footer-primary-button-test-id"
            classname={{ parent: clsx('w-min flex-1') }}
            title={'Login'}
          />
        </View>
      )}
      {!screen.keyboardVisible && (
        <TouchableOpacity className="pb-2 pt-5" onPress={navigator.registerScreen}>
          <TextView
            fontFamily={'Poppins'}
            fontWeight={'400'}
            className={'text-base text-black dark:text-white'}
            align={'center'}>
            Don’t have an account?{' '}
            <TextView fontFamily={'Poppins'} fontWeight={'500'} className="text-slate-900">
              Sign up
            </TextView>
          </TextView>
        </TouchableOpacity>
      )}
    </>
  );
}
