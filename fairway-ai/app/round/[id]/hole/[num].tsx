import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, Dimensions, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../../../src/hooks/useTheme';
import { HoleMap } from '../../../../src/components/golf/HoleMap';
import { ClubRecommendCard } from '../../../../src/components/golf/ClubRecommendCard';
import { GlassCard } from '../../../../src/components/ui/GlassCard';
import { useRoundStore } from '../../../../src/store/roundStore';
import { useUserStore } from '../../../../src/store/userStore';
import { mockHoles, getHoleByNumber } from '../../../../src/mock/holes';

const { width } = Dimensions.get('window');

export default function GPSHoleScreen() {
  const { id, num } = useLocalSearchParams<{ id: string; num: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors } = theme;
  const { activeRound, currentHoleNumber, nextHole, prevHole, goToHole } = useRoundStore();
  const { clubs } = useUserStore();

  const holeNum = parseInt(num ?? '1', 10);
  const hole = getHoleByNumber(holeNum) ?? mockHoles[0];

  const [selectedTee, setSelectedTee] = useState<'black' | 'blue' | 'white' | 'red'>('white');
  const yardage = {
    black: hole.yardageBlack,
    blue: hole.yardageBlue,
    white: hole.yardageWhite,
    red: hole.yardageRed,
  }[selectedTee];

  // Find best club recommendation
  const recommendedClub = clubs
    .filter(c => c.type !== 'putter' && c.avgDistanceYards <= yardage + 10)
    .sort((a, b) => b.avgDistanceYards - a.avgDistanceYards)[0] ?? clubs[7];
  const alternativeClub = clubs
    .filter(c => c.type !== 'putter' && c.avgDistanceYards < recommendedClub.avgDistanceYards)
    .sort((a, b) => b.avgDistanceYards - a.avgDistanceYards)[0];

  const teeOptions: Array<{ key: 'black' | 'blue' | 'white' | 'red'; color: string; label: string }> = [
    { key: 'black', color: '#1A1A1A', label: 'Championship' },
    { key: 'blue', color: '#1D4ED8', label: 'Men\'s' },
    { key: 'white', color: '#FFFFFF', label: 'Regular' },
    { key: 'red', color: '#DC2626', label: 'Forward' },
  ];

  const goTo = (n: number) => {
    goToHole(n);
    router.replace(`/round/${id}/hole/${n}` as any);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.isDark ? '#0A1F0F' : '#0D2E16' }}>
      {/* Map fills the screen */}
      <View style={{ flex: 1, position: 'relative' }}>
        <HoleMap
          hole={hole}
          selectedTee={selectedTee}
          showYardages
        />

        {/* Top overlay - hole info */}
        <View style={{
          position: 'absolute',
          top: insets.top + 10,
          left: 16,
          right: 16,
        }}>
          <BlurView intensity={50} tint={theme.isDark ? 'dark' : 'dark'} style={{ borderRadius: 16, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12 }}>
              <TouchableOpacity
                onPress={() => router.back()}
                style={{
                  width: 36, height: 36, borderRadius: 18,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 16, color: '#fff' }}>←</Text>
              </TouchableOpacity>

              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  Hole
                </Text>
                <Text style={{ fontSize: 28, fontWeight: '800', color: '#fff', letterSpacing: -1 }}>
                  {hole.holeNumber}
                </Text>
              </View>

              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  Par
                </Text>
                <Text style={{ fontSize: 28, fontWeight: '800', color: '#fff', letterSpacing: -1 }}>
                  {hole.par}
                </Text>
              </View>

              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                  Yards
                </Text>
                <Text style={{ fontSize: 28, fontWeight: '800', color: '#fff', letterSpacing: -1 }}>
                  {yardage}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => router.push(`/round/${id}/scorecard` as any)}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 10,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                }}
              >
                <Text style={{ fontSize: 12, color: '#fff', fontWeight: '600' }}>📋 Card</Text>
              </TouchableOpacity>
            </View>
          </BlurView>
        </View>

        {/* Tee selector */}
        <View style={{ position: 'absolute', top: insets.top + 80, right: 16 }}>
          <BlurView intensity={50} tint="dark" style={{ borderRadius: 12, overflow: 'hidden' }}>
            <View style={{ padding: 6, gap: 4 }}>
              {teeOptions.map(t => (
                <TouchableOpacity
                  key={t.key}
                  onPress={() => setSelectedTee(t.key)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: t.key === selectedTee ? 'rgba(255,255,255,0.25)' : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: t.key === selectedTee ? 2 : 1,
                    borderColor: t.key === selectedTee ? '#fff' : 'rgba(255,255,255,0.2)',
                  }}
                >
                  <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: t.color, borderWidth: 1, borderColor: 'rgba(0,0,0,0.2)' }} />
                </TouchableOpacity>
              ))}
            </View>
          </BlurView>
        </View>

        {/* Bottom overlay */}
        <View style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingBottom: insets.bottom + 8,
          paddingHorizontal: 16,
          paddingTop: 12,
        }}>
          {/* Club recommendation */}
          <ClubRecommendCard
            distanceToPin={yardage}
            recommendedClub={recommendedClub}
            alternativeClub={alternativeClub}
            windAdjustment={-8}
            notes="Aim left of center to avoid bunker complex"
          />

          {/* Hole navigation */}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <TouchableOpacity
              onPress={() => holeNum > 1 && goTo(holeNum - 1)}
              disabled={holeNum <= 1}
              style={{
                flex: 1,
                height: 48,
                borderRadius: 14,
                overflow: 'hidden',
                opacity: holeNum <= 1 ? 0.4 : 1,
              }}
            >
              <BlurView intensity={50} tint="dark" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>← Prev</Text>
              </BlurView>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push(`/round/${id}/scorecard` as any)}
              style={{ flex: 1, height: 48, borderRadius: 14, overflow: 'hidden' }}
            >
              <LinearGradient
                colors={[colors.brand.primary, colors.brand.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
              >
                <Text style={{ color: '#fff', fontSize: 15, fontWeight: '700' }}>Score →</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => holeNum < 18 && goTo(holeNum + 1)}
              disabled={holeNum >= 18}
              style={{
                flex: 1,
                height: 48,
                borderRadius: 14,
                overflow: 'hidden',
                opacity: holeNum >= 18 ? 0.4 : 1,
              }}
            >
              <BlurView intensity={50} tint="dark" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>Next →</Text>
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* Hole mini-nav */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 8 }}
            contentContainerStyle={{ gap: 4 }}
          >
            {mockHoles.map(h => (
              <TouchableOpacity
                key={h.holeNumber}
                onPress={() => goTo(h.holeNumber)}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  backgroundColor: h.holeNumber === holeNum ? colors.brand.primary : 'rgba(255,255,255,0.12)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 1,
                  borderColor: h.holeNumber === holeNum ? colors.brand.primary : 'rgba(255,255,255,0.2)',
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: '600', color: '#fff' }}>{h.holeNumber}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </View>
  );
}
