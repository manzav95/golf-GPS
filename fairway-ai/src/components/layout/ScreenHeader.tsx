import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../hooks/useTheme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightContent?: React.ReactNode;
  transparent?: boolean;
  large?: boolean;
}

export function ScreenHeader({ title, subtitle, showBack = false, rightContent, transparent = false, large = false }: ScreenHeaderProps) {
  const theme = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={{
        paddingTop: insets.top + 8,
        paddingBottom: 12,
        paddingHorizontal: 20,
        backgroundColor: transparent ? 'transparent' : colors.background.primary,
        borderBottomWidth: transparent ? 0 : 1,
        borderBottomColor: colors.border.subtle,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        {showBack ? (
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: colors.background.elevated,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}
          >
            <Text style={{ fontSize: 18, color: colors.text.primary }}>←</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 36 }} />
        )}
        <View style={{ flex: 1, alignItems: large ? 'flex-start' : 'center' }}>
          <Text style={{
            fontSize: large ? 28 : 17,
            fontWeight: large ? '700' : '600',
            color: colors.text.primary,
            letterSpacing: large ? -0.5 : 0,
          }}>
            {title}
          </Text>
          {subtitle && (
            <Text style={{ fontSize: 13, color: colors.text.secondary, marginTop: 2 }}>
              {subtitle}
            </Text>
          )}
        </View>
        <View style={{ width: 36, alignItems: 'flex-end' }}>
          {rightContent}
        </View>
      </View>
    </View>
  );
}
