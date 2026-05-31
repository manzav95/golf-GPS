import React from 'react';
import { View, ViewStyle, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  onPress?: () => void;
  elevated?: boolean;
  borderRadius?: number;
}

export function Card({ children, style, padding = 16, onPress, elevated = false, borderRadius: radiusProp }: CardProps) {
  const theme = useTheme();
  const { colors, borderRadius, shadow } = theme;

  const cardStyle: ViewStyle = {
    backgroundColor: colors.background.surface,
    borderRadius: radiusProp ?? borderRadius.xl,
    padding,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    ...(elevated ? shadow.md : {}),
  };

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={[cardStyle, style]}>
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={[cardStyle, style]}>
      {children}
    </View>
  );
}
