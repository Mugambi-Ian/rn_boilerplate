import clsx from 'clsx';
import type { Ref } from 'react';
import React from 'react';
import { Platform, TouchableOpacity, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { APP_COLOR } from '@/shared/utils/colors.ts';

interface BackButtonProps {
  action: () => void;
  classname?: string;
  ref?: Ref<typeof TouchableOpacity>;
}

export function BackButton(props: Readonly<BackButtonProps>) {
  return (
    <TouchableOpacity
      onPress={props.action}
      testID="auth-title-back-button-test-id"
      className={clsx('-ml-1 p-1', Platform.select({ ios: '-mt-1', android: 'mt-[2px]' }), props.classname)}>
      <View className={clsx('bg-orange-600 size-8 rounded-full p-1 dark:bg-white/20')}>
        <ArrowLeft width={24} height={24} fill={APP_COLOR.COLOR_WHITE} />
      </View>
    </TouchableOpacity>
  );
}
