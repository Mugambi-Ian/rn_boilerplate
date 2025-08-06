import React, { useMemo } from 'react';
import { Text } from 'react-native';
import type { StyleProp, TextProps, TextStyle } from 'react-native';
import type { AnimatedScrollViewProps } from 'react-native-reanimated';
import type { FontFamily, FontWeight } from '@/shared/assets/fonts/font.ts';
import { font_select } from '@/shared/assets/fonts/font.ts';

export interface TextViewProps extends TextProps {
  id?: string;
  fontFamily: FontFamily;
  fontWeight: FontWeight;
  align?: TextStyle['textAlign'];
  exiting?: AnimatedScrollViewProps['exiting'];
  entering?: AnimatedScrollViewProps['entering'];
}

export function TextView({ style, align, fontWeight, fontFamily, ...props }: Readonly<TextViewProps>) {
  const styleResolved = useMemo<StyleProp<TextStyle>>(() => {
    const composedStyle: StyleProp<TextStyle>[] = [font_select(fontFamily, fontWeight)];

    if (align) {
      composedStyle.push({ textAlign: align });
    }

    if (style) {
      composedStyle.push(style);
    }

    return composedStyle;
  }, [style, fontFamily, fontWeight, align]);

  return (
    <Text {...props} style={styleResolved}>
      {props.children}
    </Text>
  );
}
