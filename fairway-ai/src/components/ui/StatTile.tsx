import React from 'react';
import { View, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface StatTileProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number; // positive = improving, negative = worsening
  icon?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  accentColor?: string;
}

export function StatTile({ label, value, unit, trend, icon, onPress, style, accentColor }: StatTileProps) {
  const theme = useTheme();
  const { colors, borderRadius, shadow } = theme;

  const content = (
    <View
      style={[
        {
          backgroundColor: colors.background.surface,
          borderRadius: borderRadius.xl,
          padding: 16,
          borderWidth: 1,
          borderColor: colors.border.subtle,
          ...shadow.sm,
        },
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <Text style={{ fontSize: 12, color: colors.text.secondary, fontWeight: '500', letterSpacing: 0.3, textTransform: 'uppercase' }}>
          {label}
        </Text>
        {icon}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3 }}>
        <Text style={{ fontSize: 28, fontWeight: '700', color: accentColor ?? colors.text.primary, letterSpacing: -1 }}>
          {value}
        </Text>
        {unit && (
          <Text style={{ fontSize: 13, color: colors.text.secondary, fontWeight: '500' }}>
            {unit}
          </Text>
        )}
      </View>
      {trend !== undefined && (
        <Text style={{ fontSize: 12, color: trend >= 0 ? colors.ui.success : colors.ui.error, marginTop: 4, fontWeight: '500' }}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend).toFixed(1)} vs last 5
        </Text>
      )}
    </View>
  );

  if (onPress) {
    return <TouchableOpacity onPress={onPress} activeOpacity={0.85}>{content}</TouchableOpacity>;
  }
  return content;
}
