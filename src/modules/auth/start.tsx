import React from 'react';
import { AppScreen } from '@/shared/modules/screen/screen';
import { TouchableOpacity, View } from 'react-native';
import clsx from 'clsx';
import { TextView } from '@/shared/components/typograhpy/typography.tsx';
import { useAppScreenContext } from '@/shared/modules/screen/context/screen.tsx';
import { FadeInDown } from 'react-native-reanimated';
import { AuthTitle } from '@/modules/auth/components/auth.title.tsx';
import { AuthFooter } from '@/modules/auth/components/auth.footer.tsx';
import { useAuthNav } from '@/modules/auth/hooks/navigation.ts';
import { useAnimated } from '@/shared/components/animated/animated.tsx';
import { TextInput } from '@/shared/components/input/text.input.tsx';
import { LucideMail } from 'lucide-react-native';
import { APP_COLOR } from '@/shared/utils/colors.ts';
import { ButtonAsync } from '@/shared/components/button/button.async.tsx';

export function AuthStartView() {
  const navigator = useAuthNav();

  return (
    <AppScreen scroll fixFirst id="auth/login" footer={<AuthFooter navigator={navigator} />}>
      <AuthTitle title={'Sign In'} subtitle="Log in to your account. " />
      <AuthStartForm navigator={navigator} />
    </AppScreen>
  );
}

function AuthStartForm({
  navigator,
}: Readonly<{
  navigator: ReturnType<typeof useAuthNav>;
}>) {
  const Animated = useAnimated();
  const screen = useAppScreenContext();

  return (
    <View className="mt-1 px-5">
      <TextInput
        lowercase
        field="email"
        fontWeight="400"
        fontFamily="Poppins"
        className="mb-4 mt-7"
        title={'Email'}
        placeholder={'your.mail@email.com'}
        icon={<LucideMail size={14} color={APP_COLOR.COLOR_INK_LIGHT} />}
      />
      <TextInput
        secured
        field="password"
        fontWeight="400"
        fontFamily="Poppins"
        placeholder={'••••••••••'}
        title={'Password'}
      />
      <Animated.View entering={FadeInDown.duration(300)} className={clsx('my-5 mt-6 w-full flex-row')}>
        <View className="flex-1" />
        <TouchableOpacity testID="auth-login-reset-button-test-id" onPress={navigator.resetScreen}>
          <TextView
            fontWeight={'400'}
            fontFamily="Poppins"
            style={{ textAlign: 'right' }}
            className="text-slate-700 dark:text-white mr-2 text-base underline">
            {'Reset Password?'}
          </TextView>
        </TouchableOpacity>
      </Animated.View>
      {!screen.keyboardVisible && (
        <>
          <Animated.View entering={FadeInDown.duration(300)}>
            <ButtonAsync
              action={navigator.login}
              styleType={'primary'}
              title={'Login'}
              classname={{ parent: 'py-3 mt-7' }}
            />
          </Animated.View>
        </>
      )}
    </View>
  );
}
