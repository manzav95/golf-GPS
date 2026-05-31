import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../../src/hooks/useTheme';
import { Card } from '../../../src/components/ui/Card';
import { Badge } from '../../../src/components/ui/Badge';
import { GlassCard } from '../../../src/components/ui/GlassCard';
import { ScoreHistoryChart } from '../../../src/components/charts/ScoreHistoryChart';
import { StatDonut } from '../../../src/components/charts/StatDonut';
import { ProgressRing } from '../../../src/components/ui/ProgressRing';
import { useRoundStore } from '../../../src/store/roundStore';
import { mockRounds } from '../../../src/mock/rounds';
import { formatDate, getScoreDistribution } from '../../../src/utils/scoreUtils';

const PARS = [4, 5, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5];
const totalPar = PARS.reduce((a, b) => a + b, 0);

const AI_INSIGHTS = [
  'Your putting was exceptional today — 30 total putts suggests excellent green reading.',
  'Iron approach play was a strength, hitting 9 greens in regulation.',
  'Consider practicing from 150–175 yards: you missed 6 of 8 approach shots in this range.',
  'Your tee-to-green game ranks in the top 20% of your rounds this year.',
  'Wind conditions (+12mph) affected your back nine scoring — consider club up strategy next time.',
];

export default function RoundSummaryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors } = theme;
  const { rounds } = useRoundStore();

  const round = rounds.find(r => r.id === id) ?? mockRounds[0];

  const totalScore = round.totalScore ?? 79;
  const scoreToPar = totalScore - totalPar;
  const scoreLabel = scoreToPar === 0 ? 'Even Par' : scoreToPar > 0 ? `+${scoreToPar}` : `${scoreToPar}`;
  const scoreColor =
    scoreToPar < 0 ? colors.score.birdie :
    scoreToPar === 0 ? colors.score.par :
    scoreToPar <= 5 ? colors.score.bogey :
    colors.score.double;

  const pars = round.scores.map((_, i) => PARS[i]);
  const distribution = getScoreDistribution(round.scores, pars);

  const donutSegments = [
    { value: distribution.eagles + distribution.birdies, color: colors.score.birdie, label: 'Birds' },
    { value: distribution.pars, color: colors.score.par, label: 'Pars' },
    { value: distribution.bogeys, color: colors.score.bogey, label: 'Bogeys' },
    { value: distribution.doubles + distribution.worse, color: colors.score.double, label: '2+' },
  ].filter(s => s.value > 0);

  const scoreHistory = [82, 77, 84, 80, 81, totalScore];
  const scoreLabels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Hero */}
        <LinearGradient
          colors={
            scoreToPar < 0
              ? [colors.score.birdie + '40', colors.background.primary]
              : scoreToPar === 0
              ? [colors.score.par + '30', colors.background.primary]
              : [colors.background.elevated, colors.background.primary]
          }
          style={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 32 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 24 }}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.background.elevated, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}
            >
              <Text style={{ fontSize: 16, color: colors.text.primary }}>←</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, fontWeight: '600', color: colors.text.secondary, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Round Complete
              </Text>
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3 }} numberOfLines={1}>
                {round.courseName}
              </Text>
            </View>
            <TouchableOpacity
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 10,
                backgroundColor: colors.background.elevated,
                borderWidth: 1,
                borderColor: colors.border.default,
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.primary }}>📤 Share</Text>
            </TouchableOpacity>
          </View>

          {/* Score display */}
          <View style={{ alignItems: 'center', paddingVertical: 8 }}>
            <Text style={{ fontSize: 13, color: colors.text.secondary, marginBottom: 4 }}>
              {formatDate(round.startedAt)} · {round.teeColor.charAt(0).toUpperCase() + round.teeColor.slice(1)} Tees
            </Text>
            <Text style={{ fontSize: 72, fontWeight: '800', color: scoreColor, letterSpacing: -4 }}>
              {totalScore}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={{ fontSize: 22, fontWeight: '700', color: scoreColor }}>
                {scoreLabel}
              </Text>
              <Badge variant={scoreToPar < 0 ? 'success' : scoreToPar > 5 ? 'error' : 'default'}>
                {scoreToPar < 0 ? '🔥 Personal Best' : scoreToPar > 5 ? 'Tough Day' : 'Good Round'}
              </Badge>
            </View>
            {round.differential && (
              <Text style={{ fontSize: 14, color: colors.text.secondary, marginTop: 8 }}>
                Differential: {round.differential.toFixed(1)}
              </Text>
            )}
          </View>

          {/* Quick stats */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 16, backgroundColor: colors.glass.background, borderRadius: 16, paddingVertical: 16, borderWidth: 1, borderColor: colors.glass.border }}>
            {[
              { label: 'Putts', value: String(round.totalPutts ?? 31) },
              { label: 'FH%', value: round.fairwaysHit ? `${Math.round((round.fairwaysHit / 14) * 100)}%` : '—' },
              { label: 'GIR', value: `${round.greensInRegulation ?? 9}/18` },
              { label: 'Penalties', value: String(round.penalties ?? 1) },
            ].map((stat, i) => (
              <View key={i} style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text.primary }}>{stat.value}</Text>
                <Text style={{ fontSize: 11, color: colors.text.secondary, fontWeight: '500', marginTop: 2 }}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Score Distribution */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <Card padding={16}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.primary, marginBottom: 16, letterSpacing: -0.3 }}>
              Score Distribution
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
              <StatDonut
                segments={donutSegments.length > 0 ? donutSegments : [{ value: 1, color: colors.border.default, label: '' }]}
                size={96}
                strokeWidth={11}
              />
              <View style={{ flex: 1, gap: 8 }}>
                {[
                  { label: 'Birdies', value: distribution.birdies, color: colors.score.birdie },
                  { label: 'Pars', value: distribution.pars, color: colors.score.par },
                  { label: 'Bogeys', value: distribution.bogeys, color: colors.score.bogey },
                  { label: 'Doubles+', value: distribution.doubles + distribution.worse, color: colors.score.double },
                ].map((item, i) => (
                  <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: item.color }} />
                    <Text style={{ flex: 1, fontSize: 13, color: colors.text.secondary }}>{item.label}</Text>
                    <Text style={{ fontSize: 15, fontWeight: '700', color: item.value > 0 ? colors.text.primary : colors.text.tertiary }}>
                      {item.value}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* GIR / FH progress rings */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border.subtle }}>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <ProgressRing
                  size={60}
                  progress={(round.fairwaysHit ?? 9) / 14}
                  color={colors.brand.secondary}
                  label={`${round.fairwaysHit ?? 9}`}
                  sublabel="FH"
                />
                <Text style={{ fontSize: 11, color: colors.text.secondary }}>Fairways</Text>
              </View>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <ProgressRing
                  size={60}
                  progress={(round.greensInRegulation ?? 9) / 18}
                  color={colors.brand.primary}
                  label={`${round.greensInRegulation ?? 9}`}
                  sublabel="GIR"
                />
                <Text style={{ fontSize: 11, color: colors.text.secondary }}>Greens</Text>
              </View>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <ProgressRing
                  size={60}
                  progress={Math.min(1, (round.totalPutts ?? 31) / 36)}
                  color={colors.brand.accent}
                  label={`${round.totalPutts ?? 31}`}
                  sublabel="putts"
                  strokeWidth={6}
                />
                <Text style={{ fontSize: 11, color: colors.text.secondary }}>Putts</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Score trend */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <Card padding={16}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.primary, marginBottom: 16, letterSpacing: -0.3 }}>
              Recent Score Trend
            </Text>
            <ScoreHistoryChart scores={scoreHistory} labels={scoreLabels} par={totalPar} height={140} />
          </Card>
        </View>

        {/* AI Insights */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <View style={{ borderRadius: 20, overflow: 'hidden' }}>
            <LinearGradient
              colors={theme.isDark ? ['#0D2E16', '#0A1F0F'] : ['#E8F5E9', '#F0FDF4']}
              style={{ padding: 16 }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <View style={{
                  width: 36, height: 36, borderRadius: 10,
                  backgroundColor: colors.brand.primary + '20',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 18 }}>🤖</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text.primary }}>AI Caddie Insights</Text>
                  <Text style={{ fontSize: 12, color: colors.text.secondary }}>Powered by Fairway AI</Text>
                </View>
                <Badge variant="premium" style={{ marginLeft: 'auto' }}>✦ Premium</Badge>
              </View>

              <View style={{ gap: 12 }}>
                {AI_INSIGHTS.map((insight, i) => (
                  <View
                    key={i}
                    style={{
                      flexDirection: 'row',
                      gap: 10,
                      backgroundColor: colors.background.surface + 'CC',
                      borderRadius: 12,
                      padding: 12,
                      borderWidth: 1,
                      borderColor: colors.border.subtle,
                    }}
                  >
                    <View style={{
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      backgroundColor: colors.brand.primary,
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 1,
                    }}>
                      <Text style={{ fontSize: 11, color: '#fff', fontWeight: '700' }}>{i + 1}</Text>
                    </View>
                    <Text style={{ flex: 1, fontSize: 14, color: colors.text.secondary, lineHeight: 20 }}>
                      {insight}
                    </Text>
                  </View>
                ))}
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Hole-by-hole scores */}
        <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.background.elevated }}>
              <Text style={{ width: 28, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase' }}>H</Text>
              <Text style={{ flex: 1, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase' }}>Par</Text>
              <Text style={{ width: 44, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>Score</Text>
              <Text style={{ width: 36, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>Putts</Text>
              <Text style={{ width: 28, fontSize: 10, fontWeight: '700', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'center' }}>GIR</Text>
            </View>
            {round.scores.map((score, i) => {
              const par = PARS[i];
              const diff = (score.score ?? par) - par;
              const scoreColor =
                diff <= -2 ? colors.score.eagle :
                diff === -1 ? colors.score.birdie :
                diff === 0 ? colors.score.par :
                diff === 1 ? colors.score.bogey :
                colors.score.double;

              return (
                <View
                  key={i}
                  style={{
                    flexDirection: 'row',
                    paddingHorizontal: 12,
                    paddingVertical: 9,
                    borderTopWidth: 1,
                    borderTopColor: colors.border.subtle,
                    alignItems: 'center',
                    backgroundColor: i % 2 === 0 ? 'transparent' : colors.background.elevated + '40',
                  }}
                >
                  <Text style={{ width: 28, fontSize: 13, fontWeight: '600', color: colors.text.primary }}>{i + 1}</Text>
                  <Text style={{ flex: 1, fontSize: 13, color: colors.text.secondary }}>{par}</Text>
                  <View style={{
                    width: 44,
                    alignItems: 'center',
                  }}>
                    <View style={{
                      width: 28,
                      height: 28,
                      borderRadius: diff <= -2 ? 14 : 6,
                      backgroundColor: scoreColor + '20',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderWidth: diff !== 0 ? 1.5 : 0,
                      borderColor: scoreColor,
                    }}>
                      <Text style={{ fontSize: 13, fontWeight: '700', color: scoreColor }}>
                        {score.score ?? '—'}
                      </Text>
                    </View>
                  </View>
                  <Text style={{ width: 36, fontSize: 13, color: colors.text.secondary, textAlign: 'center' }}>
                    {score.putts ?? '—'}
                  </Text>
                  <Text style={{ width: 28, textAlign: 'center', fontSize: 13 }}>
                    {score.gir === true ? '✅' : score.gir === false ? '❌' : '—'}
                  </Text>
                </View>
              );
            })}
          </Card>
        </View>

        {/* CTA buttons */}
        <View style={{ paddingHorizontal: 16, gap: 10 }}>
          <TouchableOpacity
            onPress={() => router.replace('/search' as any)}
            style={{ borderRadius: 16, overflow: 'hidden' }}
          >
            <LinearGradient
              colors={[colors.brand.primary, colors.brand.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ height: 54, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#fff' }}>⛳ Play Another Round</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.replace('/(tabs)' as any)}
            style={{
              height: 54,
              borderRadius: 16,
              backgroundColor: colors.background.elevated,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: colors.border.default,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text.primary }}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
