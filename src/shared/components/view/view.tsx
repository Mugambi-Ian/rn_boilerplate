import React from 'react';
import type { ViewProps } from 'react-native';
import { View } from 'react-native';

export function EmptyView(_: Readonly<ViewProps>) {
  return (
    <View style={{ display: 'none' }} testID="empty-view-test-id">
      <View />
    </View>
  );
}
