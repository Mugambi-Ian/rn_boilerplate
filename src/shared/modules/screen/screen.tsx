import type { ReactNode, Ref } from 'react';
import React, { memo } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { KeyboardAvoidingView, Platform, RefreshControl, SafeAreaView, ScrollView, View } from 'react-native';
import type { NavigationRoute } from '@/shared/modules/navigation/navigation';
import clsx from 'clsx';
import { useAppScreenContext } from '@/shared/modules/screen/context/screen.tsx';
export interface AppScreenProps {
  scroll?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  modal?: ReactNode;
  fixFirst?: boolean;
  removePadding?: boolean;
  id: NavigationRoute;
  children: ReactNode;
  footerPadding?: number;
  includeInFix?: (1 | 2 | 3)[];
  scrollRef?: Ref<ScrollView>;
  onLayout?: (event: LayoutChangeEvent) => void;
  refresh?: { control?: () => Promise<any> | undefined; refreshing?: boolean; classname?: string };
}

export const AppScreen = memo((props: Readonly<AppScreenProps>) => {
  const screen = useAppScreenContext();

  return (
    <>
      <KeyboardAvoidingView
        onLayout={props.onLayout}
        className="dark:bg-black size-full flex-1 bg-white"
        keyboardVerticalOffset={props.footerPadding}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <SafeAreaView
          testID={props.id.replaceAll('/', '-') + '-screen-test-id'}
          className={clsx(
            'dark:bg-black w-full bg-white',
            Platform.select({
              default: screen.keyboardVisible ? 'h-[100.5%]' : 'h-[99%]',
              ios: 'h-[100.75%]',
            }),
          )}>
          {props.header}

          {props.scroll ? (
            <ScrollView
              ref={props.scrollRef ?? screen.scrollRef}
              contentInsetAdjustmentBehavior="automatic"
              showsVerticalScrollIndicator={false}
              stickyHeaderIndices={props.fixFirst ? [0, ...(props.includeInFix || [])] : []}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ flexGrow: 1 }}
              className={clsx('flex-1', !props.fixFirst && !props.removePadding && 'p-3')}
              refreshControl={
                props.refresh && (
                  <RefreshControl
                    refreshing={!!props.refresh.refreshing}
                    onRefresh={props.refresh.control}
                    className={props.refresh.classname}
                  />
                )
              }>
              {props.children}
              <View className="h-20 w-full" />
            </ScrollView>
          ) : (
            <View className="flex-1 px-1">{props.children}</View>
          )}

          {/* Sticky Footer */}
          {props.footer}
        </SafeAreaView>
      </KeyboardAvoidingView>
      {props.modal}
    </>
  );
});
