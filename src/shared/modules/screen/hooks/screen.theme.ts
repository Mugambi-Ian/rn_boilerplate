import { useTheme as useNativeScheme } from '@react-navigation/native';

export function useScreenTheme() {
  const scheme = useNativeScheme();
  return {
    isDark: scheme.dark,
  };
}
