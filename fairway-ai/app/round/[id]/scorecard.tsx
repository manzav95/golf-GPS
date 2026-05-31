import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../../src/hooks/useTheme';
import { ScoreInput } from '../../../src/components/golf/ScoreInput';
import { Button } from '../../../src/components/ui/Button';
import { useRoundStore } from '../../../src/store/roundStore';
import { mockHoles } from '../../../src/mock/holes';
import { getScoreColor } from '../../../src/utils/scoreUtils';

const PARS = [4, 5, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5];

export default function ScorecardScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { activeRound, updateScore, endRound } = useRoundStore();

  const scores = activeRound?.scores ?? mockHoles.map((h, i) => ({
    holeNumber: h.holeNumber,
    score: null as number | null,
    putts: null as number | null,
    fairwayHit: null as boolean | null,
    gir: null as boolean | null,
    penalties: 0,
    upAndDown: null,
    sandSave: null,
    driveDistance: null,
  }));

  const totalScore = scores.reduce((sum, s) => sum + (s.score ?? 0), 0);
  const totalPar = PARS.reduce((a, b) => a + b, 0);
  const totalPutts = scores.reduce((sum, s) => sum + (s.putts ?? 0), 0);
  const scoreToPar = totalScore - totalPar;

  const frontNinePar = PARS.slice(0, 9).reduce((a, b) => a + b, 0);
  const backNinePar = PARS.slice(9).reduce((a, b) => a + b, 0);
  const frontScore = scores.slice(0, 9).reduce((s, h) => s + (h.score ?? 0), 0);
  const backScore = scores.slice(9).reduce((s, h) => s + (h.score ?? 0), 0);

  const handleFinish = () => {
    if (activeRound) {
      endRound();
      router.replace(`/round/${activeRound.id}/summary` as any);
    } else {
      router.replace('/(tabs)/rounds' as any);
    }
  };

  const renderRow = (holeIndex: number) => {
    const hole = mockHoles[holeIndex];
    const score = scores[holeIndex];
    const par = PARS[holeIndex];
    const scoreColor = score.score !== null ? getScoreColor(score.score, par, colors) : colors.text.tertiary;

    return (
      <View
        key={holeIndex}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.subtle,
          backgroundColor: holeIndex % 2 === 0 ? 'transparent' : colors.background.elevated + '50',
        }}
      >
        {/* Hole # */}
        <Text style={{ width: 24, fontSize: 13, fontWeight: '700', color: colors.text.primary }}>
          {hole.holeNumber}
        </Text>
        {/* Par */}
        <Text style={{ width: 22, fontSize: 12, color: colors.text.secondary, textAlign: 'center' }}>
          {par}
        </Text>
        {/* Score */}
        <View style={{ flex: 1, alignItems: 'center' }}>
          <ScoreInput
            value={score.score}
            par={par}
            onChange={(val) => updateScore(hole.holeNumber, { score: val })}
            small
          />
        </View>
        {/* Putts */}
        <View style={{ width: 56, alignItems: 'center' }}>
          <ScoreInput
            value={score.putts}
            par={2}
            onChange={(val) => updateScore(hole.holeNumber, { putts: val })}
            min={0}
            max={6}
            small
          />
        </View>
        {/* FH toggle */}
        {par !== 3 && (
          <TouchableOpacity
            onPress={() => updateScore(hole.holeNumber, { fairwayHit: !score.fairwayHit })}
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              backgroundColor: score.fairwayHit === true
                ? colors.ui.success + '25'
                : score.fairwayHit === false
                ? colors.ui.error + '20'
                : colors.background.elevated,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: score.fairwayHit === true
                ? colors.ui.success
                : score.fairwayHit === false
                ? colors.ui.error
                : colors.border.default,
              marginLeft: 4,
            }}
          >
            <Text style={{ fontSize: 13 }}>
              {score.fairwayHit === true ? '✓' : score.fairwayHit === false ? '✗' : '·'}
            </Text>
          </TouchableOpacity>
        )}
        {par === 3 && <View style={{ width: 32 }} />}
        {/* GIR toggle */}
        <TouchableOpacity
          onPress={() => updateScore(hole.holeNumber, { gir: !score.gir })}
          style={{
            width: 28,
            height: 28,
            borderRadius: 8,
            backgroundColor: score.gir === true
              ? colors.brand.primary + '25'
              : score.gir === false
              ? colors.background.elevated
              : colors.background.elevated,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: score.gir === true ? colors.brand.primary : colors.border.default,
            marginLeft: 4,
          }}
        >
          <Text style={{ fontSize: 13 }}>
            {score.gir === true ? '⛳' : '·'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      {/* Header */}
      <LinearGradient
        colors={theme.isDark ? ['#0D2E16', '#0D1117'] : ['#E8F5E9', colors.background.primary]}
        style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 16 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.background.elevated, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={{ fontSize: 16, color: colors.text.primary }}>←</Text>
          </TouchableOpacity>
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary }}>Scorecard</Text>
          <View style={{ width: 36 }} />
        </View>

        {/* Score summary */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 36, fontWeight: '800', color: colors.text.primary, letterSpacing: -1.5 }}>
              {totalScore || '—'}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.secondary }}>Total</Text>
          </View>
          <View style={{ width: 1, backgroundColor: colors.border.default }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 36, fontWeight: '800', color: scoreToPar < 0 ? colors.score.birdie : scoreToPar > 0 ? colors.score.bogey : colors.score.par, letterSpacing: -1.5 }}>
              {totalScore ? (scoreToPar === 0 ? 'E' : scoreToPar > 0 ? `+${scoreToPar}` : `${scoreToPar}`) : '—'}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.secondary }}>vs Par</Text>
          </View>
          <View style={{ width: 1, backgroundColor: colors.border.default }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 36, fontWeight: '800', color: colors.text.primary, letterSpacing: -1.5 }}>
              {totalPutts || '—'}
            </Text>
            <Text style={{ fontSize: 12, color: colors.text.secondary }}>Putts</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Column headers */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: colors.background.elevated,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.default,
      }}>
        <Text style={{ width: 24, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase' }}>H</Text>
        <Text style={{ width: 22, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>P</Text>
        <Text style={{ flex: 1, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>Score</Text>
        <Text style={{ width: 56, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>Putts</Text>
        <Text style={{ width: 32, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>FH</Text>
        <Text style={{ width: 32, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>GIR</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Front 9 */}
        <View style={{ paddingLeft: 12, paddingVertical: 8, backgroundColor: colors.background.elevated + '80' }}>
          <Text style={{ fontSize: 11, fontWeight: '700', color: colors.text.secondary, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Front Nine · Par {frontNinePar} · {frontScore || '—'}
          </Text>
        </View>
        {Array.from({ length: 9 }, (_, i) => renderRow(i))}

        {/* Back 9 */}
        <View style={{ paddingLeft: 12, paddingVertical: 8, backgroundColor: colors.background.elevated + '80', marginTop: 2 }}>
          <Text style={{ fontSize: 11, fontWeight: '700', color: colors.text.secondary, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Back Nine · Par {backNinePar} · {backScore || '—'}
          </Text>
        </View>
        {Array.from({ length: 9 }, (_, i) => renderRow(i + 9))}

        {/* Finish round button */}
        <View style={{ padding: 16 }}>
          <TouchableOpacity
            onPress={handleFinish}
            style={{ borderRadius: 16, overflow: 'hidden' }}
          >
            <LinearGradient
              colors={[colors.brand.primary, colors.brand.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ height: 56, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 17, fontWeight: '700', color: '#fff' }}>
                Finish Round & View Summary
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
