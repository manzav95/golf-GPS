import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../src/store/authStore';
import { useTheme } from '../src/hooks/useTheme';

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, hasCompletedOnboarding } = useAuthStore();
  const theme = useTheme();

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isAuthenticated && hasCompletedOnboarding) {
        router.replace('/(tabs)');
      } else if (isAuthenticated && !hasCompletedOnboarding) {
        router.replace('/(auth)/handicap-setup');
      } else {
        router.replace('/(auth)/welcome');
      }
    }, 100);
    return () => clearTimeout(timeout);
  }, [isAuthenticated, hasCompletedOnboarding]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background.primary, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color={theme.colors.brand.primary} />
    </View>
  );
}
