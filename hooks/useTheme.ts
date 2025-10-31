import { useColorScheme } from './use-color-scheme';
import { Colors } from '../constants/theme';

export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  return {
    colors: Colors[colorScheme ?? 'light'],
    isDark,
  };
}
