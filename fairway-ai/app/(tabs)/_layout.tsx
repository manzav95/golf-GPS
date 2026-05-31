import { Tabs } from 'expo-router';
import { View, Text, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { BlurView } from 'expo-blur';

function TabIcon({ emoji, focused, label }: { emoji: string; focused: boolean; label: string }) {
  const theme = useTheme();
  const { colors } = theme;
  return (
    <View style={{ alignItems: 'center', gap: 2, paddingTop: 6 }}>
      <Text style={{ fontSize: focused ? 22 : 20, opacity: focused ? 1 : 0.5 }}>{emoji}</Text>
      <Text style={{
        fontSize: 10,
        fontWeight: focused ? '600' : '400',
        color: focused ? colors.brand.primary : colors.text.tertiary,
        letterSpacing: 0.2,
      }}>
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const theme = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 56 + insets.bottom,
          backgroundColor: theme.isDark
            ? 'rgba(22,27,34,0.92)'
            : 'rgba(250,250,248,0.92)',
          borderTopWidth: 1,
          borderTopColor: colors.border.subtle,
          elevation: 0,
        },
        tabBarBackground: () => (
          <BlurView
            intensity={60}
            tint={theme.isDark ? 'dark' : 'light'}
            style={{ flex: 1 }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} label="Home" />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="🔍" focused={focused} label="Search" />,
        }}
      />
      <Tabs.Screen
        name="rounds"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="📋" focused={focused} label="Rounds" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} label="Profile" />,
        }}
      />
    </Tabs>
  );
}
