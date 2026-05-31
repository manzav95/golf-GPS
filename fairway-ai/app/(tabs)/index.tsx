import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/hooks/useTheme';
import { Card } from '../../src/components/ui/Card';
import { GlassCard } from '../../src/components/ui/GlassCard';
import { StatTile } from '../../src/components/ui/StatTile';
import { Badge } from '../../src/components/ui/Badge';
import { CourseCard } from '../../src/components/golf/CourseCard';
import { useAuthStore } from '../../src/store/authStore';
import { useUserStore } from '../../src/store/userStore';
import { useRoundStore } from '../../src/store/roundStore';
import { useCourseStore } from '../../src/store/courseStore';
import { formatHandicap, formatDate, formatScoreToPar } from '../../src/utils/scoreUtils';
import { mockRounds } from '../../src/mock/rounds';
import { mockFavoriteCourses } from '../../src/mock/courses';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { colors } = theme;
  const { user } = useAuthStore();
  const { handicapIndex, stats } = useUserStore();
  const { startRound } = useRoundStore();
  const { courses } = useCourseStore();

  const recentRounds = mockRounds.slice(0, 3);
  const pars = [4, 5, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5];
  const totalPar = pars.reduce((a, b) => a + b, 0);

  const handleStartRound = () => {
    router.push('/search' as any);
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.displayName?.split(' ')[0] ?? 'Golfer';

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      >
        {/* Hero Header */}
        <LinearGradient
          colors={theme.isDark
            ? ['#0D2E16', '#0D1117', '#0D1117']
            : ['#E8F5E9', '#F0FDF4', colors.background.primary]
          }
          style={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 24 }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <View>
              <Text style={{ fontSize: 13, color: colors.text.secondary, marginBottom: 2 }}>
                {greeting},
              </Text>
              <Text style={{ fontSize: 24, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.5 }}>
                {firstName} 👋
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/profile')}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: colors.brand.primary + '20',
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 2,
                borderColor: colors.brand.primary + '40',
              }}
            >
              <Text style={{ fontSize: 20 }}>👤</Text>
            </TouchableOpacity>
          </View>

          {/* Handicap Card */}
          <GlassCard padding={18} style={{ marginBottom: 0 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontSize: 11, fontWeight: '600', color: colors.text.secondary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>
                  Current Handicap
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
                  <Text style={{ fontSize: 42, fontWeight: '800', color: colors.brand.primary, letterSpacing: -2 }}>
                    {formatHandicap(handicapIndex)}
                  </Text>
                  <Text style={{ fontSize: 14, color: colors.text.secondary, marginBottom: 6 }}>HCP</Text>
                </View>
                <Text style={{ fontSize: 13, color: colors.ui.success, fontWeight: '500' }}>
                  ↓ 0.4 since last month
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 8 }}>
                <Badge variant="premium">✦ Premium</Badge>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontSize: 11, color: colors.text.secondary }}>Rounds played</Text>
                  <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text.primary }}>{stats.roundsPlayed}</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </LinearGradient>

        {/* Quick Start Button */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <TouchableOpacity
            onPress={handleStartRound}
            activeOpacity={0.85}
            style={{
              height: 60,
              borderRadius: 18,
              overflow: 'hidden',
            }}
          >
            <LinearGradient
              colors={[colors.brand.primary, colors.brand.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <Text style={{ fontSize: 20 }}>⛳</Text>
              <Text style={{ fontSize: 17, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.3 }}>
                Start a Round
              </Text>
              <Text style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }}>→</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Stats Overview */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3, marginBottom: 14 }}>
            Your Stats
          </Text>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10 }}>
            <StatTile
              label="Scoring Avg"
              value={stats.scoringAverage.toFixed(1)}
              unit="over par"
              trend={-0.3}
              style={{ flex: 1 }}
              accentColor={colors.brand.primary}
            />
            <StatTile
              label="Putts / Round"
              value={stats.puttsPerRound.toFixed(1)}
              trend={-0.8}
              style={{ flex: 1 }}
            />
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <StatTile
              label="Fairways Hit"
              value={`${stats.fairwayHitPercentage.toFixed(0)}%`}
              trend={2.1}
              style={{ flex: 1 }}
              accentColor={colors.brand.secondary}
            />
            <StatTile
              label="GIR"
              value={`${stats.girPercentage.toFixed(0)}%`}
              trend={1.4}
              style={{ flex: 1 }}
              accentColor={colors.brand.accent}
            />
          </View>
        </View>

        {/* Recent Rounds */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3 }}>
              Recent Rounds
            </Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/rounds')}>
              <Text style={{ fontSize: 14, color: colors.brand.primary, fontWeight: '500' }}>See all</Text>
            </TouchableOpacity>
          </View>

          <View style={{ gap: 10 }}>
            {recentRounds.map((round) => {
              const scoreToPar = (round.totalScore ?? 72) - totalPar;
              const scoreLabel = scoreToPar === 0 ? 'E' : scoreToPar > 0 ? `+${scoreToPar}` : `${scoreToPar}`;
              const scoreColor = scoreToPar < 0 ? colors.score.birdie : scoreToPar === 0 ? colors.score.par : colors.score.bogey;

              return (
                <TouchableOpacity
                  key={round.id}
                  onPress={() => router.push(`/round/${round.id}/summary` as any)}
                  activeOpacity={0.85}
                >
                  <Card padding={14} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: colors.background.elevated,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 14,
                    }}>
                      <Text style={{ fontSize: 22 }}>⛳</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }} numberOfLines={1}>
                        {round.courseName}
                      </Text>
                      <Text style={{ fontSize: 12, color: colors.text.secondary, marginTop: 2 }}>
                        {formatDate(round.startedAt)}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={{ fontSize: 22, fontWeight: '800', color: scoreColor, letterSpacing: -1 }}>
                        {round.totalScore}
                      </Text>
                      <Text style={{ fontSize: 12, color: scoreColor, fontWeight: '600' }}>
                        {scoreLabel}
                      </Text>
                    </View>
                  </Card>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Favorite Courses */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3 }}>
              Favorite Courses
            </Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/search')}>
              <Text style={{ fontSize: 14, color: colors.brand.primary, fontWeight: '500' }}>Browse all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, gap: 12 }}>
            {mockFavoriteCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                compact
                onPress={() => router.push(`/course/${course.id}` as any)}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
}
