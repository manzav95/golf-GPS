import { useColorScheme } from 'react-native';
import { createTheme, Theme } from '../theme';

export function useTheme(): Theme {
  const colorScheme = useColorScheme();
  return createTheme(colorScheme === 'dark');
}
