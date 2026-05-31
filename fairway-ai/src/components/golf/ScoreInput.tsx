import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { getScoreColor } from '../../utils/scoreUtils';

interface ScoreInputProps {
  value: number | null;
  par: number;
  onChange: (val: number) => void;
  label?: string;
  min?: number;
  max?: number;
  small?: boolean;
}

export function ScoreInput({ value, par, onChange, label, min = 1, max = 12, small = false }: ScoreInputProps) {
  const theme = useTheme();
  const { colors } = theme;

  const scoreColor = value !== null
    ? getScoreColor(value, par, colors)
    : colors.text.tertiary;

  const size = small ? 36 : 44;
  const fontSize = small ? 13 : 20;

  return (
    <View style={{ alignItems: 'center', gap: 4 }}>
      {label && (
        <Text style={{ fontSize: 10, fontWeight: '600', color: colors.text.secondary, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          {label}
        </Text>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: small ? 4 : 6 }}>
        <TouchableOpacity
          onPress={() => onChange(Math.max(min, (value ?? par) - 1))}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.background.elevated,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: colors.border.default,
          }}
        >
          <Text style={{ fontSize: small ? 16 : 20, fontWeight: '300', color: colors.text.secondary }}>−</Text>
        </TouchableOpacity>
        <View style={{
          width: small ? 44 : 56,
          height: size,
          borderRadius: 12,
          backgroundColor: value !== null ? scoreColor + '18' : colors.background.elevated,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1.5,
          borderColor: value !== null ? scoreColor : colors.border.default,
        }}>
          <Text style={{ fontSize, fontWeight: '700', color: value !== null ? scoreColor : colors.text.tertiary }}>
            {value ?? '—'}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => onChange(Math.min(max, (value ?? par) + 1))}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.background.elevated,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: colors.border.default,
          }}
        >
          <Text style={{ fontSize: small ? 16 : 20, fontWeight: '300', color: colors.text.secondary }}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
