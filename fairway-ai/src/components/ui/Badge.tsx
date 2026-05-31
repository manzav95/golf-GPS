import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'brand' | 'premium';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  style?: ViewStyle;
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'default', style, size = 'md' }: BadgeProps) {
  const { colors } = useTheme();

  const variantMap: Record<BadgeVariant, { bg: string; text: string }> = {
    default: { bg: colors.background.elevated, text: colors.text.secondary },
    success: { bg: colors.brand.primary + '20', text: colors.brand.primary },
    warning: { bg: colors.brand.accent + '20', text: colors.brand.accent },
    error: { bg: '#EF444420', text: '#EF4444' },
    info: { bg: colors.brand.secondary + '20', text: colors.brand.secondary },
    brand: { bg: colors.brand.primary, text: '#FFFFFF' },
    premium: { bg: '#F59E0B20', text: '#F59E0B' },
  };

  const v = variantMap[variant];
  const pad = size === 'sm' ? { paddingVertical: 2, paddingHorizontal: 6 } : { paddingVertical: 4, paddingHorizontal: 10 };
  const fs = size === 'sm' ? 10 : 12;

  return (
    <View style={[{ backgroundColor: v.bg, borderRadius: 9999, ...pad }, style]}>
      <Text style={{ color: v.text, fontSize: fs, fontWeight: '600', letterSpacing: 0.3 }}>
        {children}
      </Text>
    </View>
  );
}
