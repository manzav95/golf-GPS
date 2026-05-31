import React from 'react';
import { View, ViewStyle, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '../../hooks/useTheme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  padding?: number;
  borderRadius?: number;
  onPress?: () => void;
  tint?: 'light' | 'dark' | 'default';
}

export function GlassCard({
  children,
  style,
  intensity = 40,
  padding = 16,
  borderRadius: radiusProp,
  onPress,
  tint,
}: GlassCardProps) {
  const theme = useTheme();
  const { colors, borderRadius } = theme;

  const blurTint = tint ?? (theme.isDark ? 'dark' : 'light');
  const radius = radiusProp ?? borderRadius.xl;

  const inner = (
    <BlurView
      intensity={intensity}
      tint={blurTint}
      style={{
        borderRadius: radius,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.glass.border,
        padding,
      }}
    >
      {children}
    </BlurView>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[{ borderRadius: radius, overflow: 'hidden' }, style]}
      >
        {inner}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[{ borderRadius: radius, overflow: 'hidden' }, style]}>
      {inner}
    </View>
  );
}
