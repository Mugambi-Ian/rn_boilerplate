import LottieView from 'lottie-react-native';
import type { FunctionComponent, ReactNode } from 'react';
import React from 'react';
import type { ViewProps } from 'react-native';
import anim from './lottie/loading.json';
import type { IContentLoaderProps } from 'react-content-loader/native';
import ContentLoader, { Rect } from 'react-content-loader/native';
import { View } from 'react-native';
import { SlideInDown } from 'react-native-reanimated';
import { useScreenTheme } from '@/shared/modules/screen/hooks/screen.theme.ts';
import { APP_COLOR } from '@/shared/utils/colors.ts';
import clsx from 'clsx';
import { useAnimated } from '@/shared/components/animated/animated.tsx';

export function LoadingLottieView(props: Readonly<ViewProps>) {
  const Animated = useAnimated();
  return (
    <Animated.View entering={SlideInDown.duration(300)} {...props}>
      <LottieView source={anim} autoPlay loop style={{ width: 360, height: 360, alignSelf: 'center' }} />
    </Animated.View>
  );
}

export function withSkeletonLoaderPropsHOC(Component: FunctionComponent) {
  return function ({ children, isLoading = false }: { isLoading?: boolean; children: ReactNode }): ReactNode {
    if (!isLoading) return <> {children}</>;
    return <Component />;
  };
}

interface IBoxLoaderProps extends IContentLoaderProps {
  radius?: number;
}
export function SkeletonLoader(props: Readonly<IBoxLoaderProps>) {
  const { isDark } = useScreenTheme();
  return (
    <View className={clsx('opacity-30', props.className)} style={props.style} testID="skeleton-loader">
      <ContentLoader
        {...props}
        viewBox={`0 0 ${props.width} ${props.height}`}
        backgroundColor={isDark ? APP_COLOR.COLOR_INK : APP_COLOR.COLOR_INK_LIGHT}
        foregroundColor="#ecebeb">
        <Rect x="0" y="0" rx={props.radius ?? '2'} ry={props.radius ?? '5'} width={props.width} height={props.height} />
      </ContentLoader>
    </View>
  );
}
