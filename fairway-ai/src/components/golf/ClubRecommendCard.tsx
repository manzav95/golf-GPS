import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { Club } from '../../types/user';

interface ClubRecommendProps {
  distanceToPin: number;
  recommendedClub: Club;
  alternativeClub?: Club;
  windAdjustment?: number;
  notes?: string;
}

export function ClubRecommendCard({ distanceToPin, recommendedClub, alternativeClub, windAdjustment, notes }: ClubRecommendProps) {
  const theme = useTheme();
  const { colors } = theme;

  const clubEmoji: Record<string, string> = {
    driver: '🏌️',
    wood: '🪵',
    hybrid: '🔀',
    iron: '⛳',
    wedge: '🔧',
    putter: '🏳️',
  };

  return (
    <GlassCard intensity={60} padding={14}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <Text style={{ fontSize: 11, fontWeight: '600', color: colors.text.secondary, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          AI Caddie
        </Text>
        <Badge variant="premium" size="sm">✦ Premium</Badge>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {/* Distance */}
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 28, fontWeight: '700', color: colors.text.primary, letterSpacing: -1 }}>
            {distanceToPin}
          </Text>
          <Text style={{ fontSize: 10, color: colors.text.secondary, fontWeight: '500', marginTop: -2 }}>yards</Text>
        </View>

        <View style={{ width: 1, height: 40, backgroundColor: colors.border.default }} />

        {/* Recommended club */}
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 10, color: colors.text.secondary, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.4 }}>
            Recommended
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 }}>
            <Text style={{ fontSize: 18 }}>{clubEmoji[recommendedClub.type]}</Text>
            <Text style={{ fontSize: 18, fontWeight: '700', color: colors.brand.primary }}>
              {recommendedClub.name}
            </Text>
            <Text style={{ fontSize: 13, color: colors.text.secondary }}>
              ~{recommendedClub.avgDistanceYards}y
            </Text>
          </View>
        </View>

        {/* Alternative */}
        {alternativeClub && (
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 10, color: colors.text.secondary, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.4 }}>Alt</Text>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.secondary, marginTop: 3 }}>
              {alternativeClub.name}
            </Text>
          </View>
        )}
      </View>

      {(windAdjustment || notes) && (
        <View style={{ marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border.subtle }}>
          {windAdjustment && (
            <Text style={{ fontSize: 12, color: colors.brand.secondary, fontWeight: '500' }}>
              💨 Wind: {windAdjustment > 0 ? '+' : ''}{windAdjustment}y adjustment
            </Text>
          )}
          {notes && (
            <Text style={{ fontSize: 12, color: colors.text.secondary, marginTop: 4 }}>
              {notes}
            </Text>
          )}
        </View>
      )}
    </GlassCard>
  );
}
