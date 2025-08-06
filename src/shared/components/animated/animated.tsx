import { FlatList, ScrollView, TouchableOpacity, View } from 'react-native';
import ReactAnim, { useReducedMotion } from 'react-native-reanimated';

export const RTouchable = ReactAnim.createAnimatedComponent(TouchableOpacity);
export const RFlatList = ReactAnim.createAnimatedComponent(FlatList);
export const useAnimated = () => {
  const shouldReduceMotion = useReducedMotion();
  return {
    View: shouldReduceMotion ? View : ReactAnim.View,
    Touchable: shouldReduceMotion ? TouchableOpacity : RTouchable,
    FlatList: shouldReduceMotion ? FlatList : RFlatList,
    ScrollView: shouldReduceMotion ? ScrollView : ReactAnim.ScrollView,
  };
};
