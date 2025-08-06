import React from 'react';
import { View } from 'react-native';
import { TextView } from '@/shared/components/typograhpy/typography.tsx';
import clsx from 'clsx';
import { BackButton } from '@/shared/components/button/back.tsx';

interface AuthTitleProps {
  title: string;
  subtitle?: string;
  back?: () => void;
  row?: boolean;
}

export function AuthTitle(props: Readonly<AuthTitleProps>) {
  return (
    <View className={clsx('dark:bg-black flex w-full items-start justify-start bg-white p-3 px-5')}>
      <View className={clsx('mt-7')}>
        <View className="flex-row">
          {props.back && <BackButton action={props.back} classname="-ml-4 mr-1" />}
          <TextView fontWeight="700" fontFamily="Poppins" className={clsx('mb-1 text-3xl text-black dark:text-white')}>
            {props.title}
          </TextView>
        </View>

        <TextView fontWeight="400" fontFamily="Poppins" className={clsx('text-slate-500 text-base dark:text-white')}>
          {props.subtitle}
        </TextView>
      </View>
    </View>
  );
}
