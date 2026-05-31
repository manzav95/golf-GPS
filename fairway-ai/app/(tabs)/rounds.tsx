import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/hooks/useTheme';
import { Card } from '../../src/components/ui/Card';
import { Badge } from '../../src/components/ui/Badge';
import { ScoreHistoryChart } from '../../src/components/charts/ScoreHistoryChart';
import { HandicapTrendChart } from '../../src/components/charts/HandicapTrendChart';
import { useRoundStore } from '../../src/store/roundStore';
import { useUserStore } from '../../src/store/userStore';
import { formatDate, formatHandicap } from '../../src/utils/scoreUtils';
import { mockScoreHistory, mockScoreLabels } from '../../src/mock/rounds';

const PARS = [4, 5, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5];
const totalPar = PARS.reduce((a, b) => a + b, 0);

export default function RoundsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { colors } = theme;
  const { rounds } = useRoundStore();
  const { handicapIndex, handicapHistory } = useUserStore();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* Header */}
        <View style={{ paddingTop: insets.top + 16, paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text.primary, letterSpacing: -0.5 }}>
            Round History
          </Text>
        </View>

        {/* Score History Chart */}
        <View style={{
          marginHorizontal: 16,
          marginBottom: 20,
          backgroundColor: colors.background.surface,
          borderRadius: 20,
          padding: 16,
          borderWidth: 1,
          borderColor: colors.border.subtle,
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
            <View>
              <Text style={{ fontSize: 12, color: colors.text.secondary, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>
                Score Trend
              </Text>
              <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.5 }}>
                Last 12 Rounds
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontSize: 11, color: colors.text.tertiary }}>Best</Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.brand.primary }}>
                {Math.min(...mockScoreHistory)}
              </Text>
            </View>
          </View>
          <ScoreHistoryChart scores={mockScoreHistory} labels={mockScoreLabels} par={totalPar} />
        </View>

        {/* Handicap Trend */}
        <View style={{
          marginHorizontal: 16,
          marginBottom: 20,
          backgroundColor: colors.background.surface,
          borderRadius: 20,
          padding: 16,
          borderWidth: 1,
          borderColor: colors.border.subtle,
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
            <View>
              <Text style={{ fontSize: 12, color: colors.text.secondary, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>
                Handicap Index
              </Text>
              <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.5 }}>
                {formatHandicap(handicapIndex)}
              </Text>
            </View>
            <Badge variant="success">↓ improving</Badge>
          </View>
          <HandicapTrendChart data={handicapHistory} />
        </View>

        {/* Round list */}
        <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3, marginBottom: 14 }}>
            All Rounds
          </Text>
          <View style={{ gap: 10 }}>
            {rounds.map((round) => {
              const scoreToPar = (round.totalScore ?? 72) - totalPar;
              const scoreLabel = scoreToPar === 0 ? 'E' : scoreToPar > 0 ? `+${scoreToPar}` : `${scoreToPar}`;
              const scoreColor =
                scoreToPar < 0 ? colors.score.birdie :
                scoreToPar === 0 ? colors.score.par :
                scoreToPar <= 5 ? colors.score.bogey :
                colors.score.double;

              return (
                <TouchableOpacity
                  key={round.id}
                  onPress={() => router.push(`/round/${round.id}/summary` as any)}
                  activeOpacity={0.85}
                >
                  <Card padding={0} style={{ overflow: 'hidden' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
                      {/* Score color bar */}
                      <View style={{ width: 4, backgroundColor: scoreColor }} />
                      <View style={{ flex: 1, padding: 14 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text.primary }} numberOfLines={1}>
                              {round.courseName}
                            </Text>
                            <Text style={{ fontSize: 12, color: colors.text.secondary, marginTop: 2 }}>
                              {formatDate(round.startedAt)} · {round.teeColor.charAt(0).toUpperCase() + round.teeColor.slice(1)} tees
                            </Text>
                          </View>
                          <View style={{ alignItems: 'flex-end', marginLeft: 12 }}>
                            <Text style={{ fontSize: 26, fontWeight: '800', color: scoreColor, letterSpacing: -1 }}>
                              {round.totalScore}
                            </Text>
                            <Text style={{ fontSize: 13, fontWeight: '600', color: scoreColor }}>
                              {scoreLabel}
                            </Text>
                          </View>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 16, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border.subtle }}>
                          <View>
                            <Text style={{ fontSize: 10, color: colors.text.tertiary, textTransform: 'uppercase', letterSpacing: 0.5 }}>Putts</Text>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>{round.totalPutts}</Text>
                          </View>
                          <View>
                            <Text style={{ fontSize: 10, color: colors.text.tertiary, textTransform: 'uppercase', letterSpacing: 0.5 }}>FH%</Text>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>
                              {round.fairwaysHit ? Math.round((round.fairwaysHit / 14) * 100) : 0}%
                            </Text>
                          </View>
                          <View>
                            <Text style={{ fontSize: 10, color: colors.text.tertiary, textTransform: 'uppercase', letterSpacing: 0.5 }}>GIR</Text>
                            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>
                              {round.greensInRegulation}/18
                            </Text>
                          </View>
                          {round.differential && (
                            <View>
                              <Text style={{ fontSize: 10, color: colors.text.tertiary, textTransform: 'uppercase', letterSpacing: 0.5 }}>Diff</Text>
                              <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>
                                {round.differential.toFixed(1)}
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
