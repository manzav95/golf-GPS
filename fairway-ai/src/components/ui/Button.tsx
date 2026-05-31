import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'glass';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  onPress,
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  leftIcon,
  rightIcon,
}: ButtonProps) {
  const theme = useTheme();
  const { colors, borderRadius } = theme;

  const sizeStyles: Record<ButtonSize, { paddingV: number; paddingH: number; fontSize: number; height: number }> = {
    xs: { paddingV: 6, paddingH: 12, fontSize: 12, height: 32 },
    sm: { paddingV: 8, paddingH: 16, fontSize: 13, height: 36 },
    md: { paddingV: 12, paddingH: 20, fontSize: 15, height: 44 },
    lg: { paddingV: 14, paddingH: 24, fontSize: 16, height: 52 },
    xl: { paddingV: 16, paddingH: 28, fontSize: 17, height: 58 },
  };

  const variantStyles: Record<ButtonVariant, { bg: string; text: string; border?: string }> = {
    primary: { bg: colors.brand.primary, text: '#FFFFFF' },
    secondary: { bg: colors.background.elevated, text: colors.text.primary, border: colors.border.default },
    ghost: { bg: 'transparent', text: colors.brand.primary },
    danger: { bg: '#EF4444', text: '#FFFFFF' },
    glass: { bg: colors.glass.background, text: colors.text.primary, border: colors.glass.border },
  };

  const s = sizeStyles[size];
  const v = variantStyles[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={[
        {
          height: s.height,
          paddingVertical: s.paddingV,
          paddingHorizontal: s.paddingH,
          backgroundColor: v.bg,
          borderRadius: borderRadius.xl,
          borderWidth: v.border ? 1 : 0,
          borderColor: v.border,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.5 : 1,
          alignSelf: fullWidth ? 'stretch' : 'auto',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} size="small" />
      ) : (
        <>
          {leftIcon && <View style={{ marginRight: 6 }}>{leftIcon}</View>}
          <Text
            style={[
              {
                color: v.text,
                fontSize: s.fontSize,
                fontWeight: '600',
                letterSpacing: 0,
              },
              textStyle,
            ]}
          >
            {children}
          </Text>
          {rightIcon && <View style={{ marginLeft: 6 }}>{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
}
