import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/hooks/useTheme';
import { Card } from '../../src/components/ui/Card';
import { Badge } from '../../src/components/ui/Badge';
import { ProgressRing } from '../../src/components/ui/ProgressRing';
import { StatDonut } from '../../src/components/charts/StatDonut';
import { useAuthStore } from '../../src/store/authStore';
import { useUserStore } from '../../src/store/userStore';
import { formatHandicap } from '../../src/utils/scoreUtils';

type ClubType = 'driver' | 'wood' | 'hybrid' | 'iron' | 'wedge' | 'putter';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { colors } = theme;
  const { user, signOut } = useAuthStore();
  const { handicapIndex, clubs, stats } = useUserStore();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [distanceUnit, setDistanceUnit] = useState<'yards' | 'meters'>('yards');

  const handleSignOut = () => {
    signOut();
    router.replace('/(auth)/welcome');
  };

  const donutSegments = [
    { value: stats.birdieCount, color: colors.score.birdie, label: 'Birdies' },
    { value: stats.parCount, color: colors.score.par, label: 'Pars' },
    { value: stats.bogeyCount, color: colors.score.bogey, label: 'Bogeys' },
    { value: stats.doubleBogeyPlusCount, color: colors.score.double, label: '2+' },
  ];

  const clubTypeEmoji: Record<ClubType, string> = {
    driver: '🏌️', wood: '🪵', hybrid: '🔀', iron: '⛳', wedge: '🔧', putter: '🏳️',
  };

  const mainClubs = clubs.filter(c => ['driver', 'wood', 'hybrid', 'iron', 'wedge'].includes(c.type));

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 90 }}>

        {/* Profile Hero */}
        <LinearGradient
          colors={theme.isDark
            ? ['#0D2E16', '#0D1117']
            : ['#E8F5E9', '#F0FDF4', colors.background.primary]
          }
          style={{ paddingTop: insets.top + 12, paddingHorizontal: 20, paddingBottom: 28 }}
        >
          <View style={{ alignItems: 'center', paddingVertical: 8 }}>
            {/* Avatar */}
            <View style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              backgroundColor: colors.brand.primary + '20',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 3,
              borderColor: colors.brand.primary + '40',
              marginBottom: 12,
            }}>
              <Text style={{ fontSize: 40 }}>👤</Text>
            </View>
            <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.5 }}>
              {user?.displayName ?? 'Golfer'}
            </Text>
            <Text style={{ fontSize: 14, color: colors.text.secondary, marginTop: 2 }}>
              @{user?.username ?? 'golfer'}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
              <Badge variant="premium">✦ Premium</Badge>
              <Badge variant="success">{stats.roundsPlayed} rounds</Badge>
            </View>
          </View>

          {/* Stats row */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: 24,
            backgroundColor: colors.glass.background,
            borderRadius: 16,
            paddingVertical: 16,
            borderWidth: 1,
            borderColor: colors.glass.border,
          }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '800', color: colors.brand.primary, letterSpacing: -1 }}>
                {formatHandicap(handicapIndex)}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.secondary, fontWeight: '500', marginTop: 2 }}>Handicap</Text>
            </View>
            <View style={{ width: 1, backgroundColor: colors.border.default }} />
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text.primary, letterSpacing: -1 }}>
                {stats.bestRoundScore}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.secondary, fontWeight: '500', marginTop: 2 }}>Best Round</Text>
            </View>
            <View style={{ width: 1, backgroundColor: colors.border.default }} />
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text.primary, letterSpacing: -1 }}>
                {stats.scoringAverage.toFixed(1)}
              </Text>
              <Text style={{ fontSize: 11, color: colors.text.secondary, fontWeight: '500', marginTop: 2 }}>Avg Score</Text>
            </View>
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
                segments={donutSegments}
                size={100}
                strokeWidth={12}
                centerLabel={`${stats.birdieCount}`}
                centerSublabel="birdies"
              />
              <View style={{ flex: 1, gap: 8 }}>
                {donutSegments.map((seg, i) => (
                  <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: seg.color }} />
                    <Text style={{ flex: 1, fontSize: 13, color: colors.text.secondary }}>{seg.label}</Text>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>{seg.value}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Progress rings row */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: colors.border.subtle }}>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <ProgressRing
                  size={64}
                  progress={stats.fairwayHitPercentage / 100}
                  color={colors.brand.secondary}
                  label={`${Math.round(stats.fairwayHitPercentage)}%`}
                  sublabel="FH"
                />
                <Text style={{ fontSize: 11, color: colors.text.secondary }}>Fairways</Text>
              </View>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <ProgressRing
                  size={64}
                  progress={stats.girPercentage / 100}
                  color={colors.brand.primary}
                  label={`${Math.round(stats.girPercentage)}%`}
                  sublabel="GIR"
                />
                <Text style={{ fontSize: 11, color: colors.text.secondary }}>Greens</Text>
              </View>
              <View style={{ alignItems: 'center', gap: 6 }}>
                <ProgressRing
                  size={64}
                  progress={Math.min(1, stats.puttsPerRound / 36)}
                  color={colors.brand.accent}
                  label={stats.puttsPerRound.toFixed(0)}
                  sublabel="putts"
                  strokeWidth={6}
                />
                <Text style={{ fontSize: 11, color: colors.text.secondary }}>Putts/Rnd</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Club Distances */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 17, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3 }}>
              Club Distances
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/club-setup')}>
              <Text style={{ fontSize: 13, color: colors.brand.primary, fontWeight: '500' }}>Edit</Text>
            </TouchableOpacity>
          </View>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            {mainClubs.map((club, i) => (
              <View
                key={club.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderBottomWidth: i < mainClubs.length - 1 ? 1 : 0,
                  borderBottomColor: colors.border.subtle,
                }}
              >
                <Text style={{ fontSize: 16, marginRight: 12 }}>
                  {clubTypeEmoji[club.type as ClubType]}
                </Text>
                <Text style={{ flex: 1, fontSize: 14, fontWeight: '500', color: colors.text.primary }}>
                  {club.name}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  {/* Distance bar */}
                  <View style={{
                    width: 60,
                    height: 4,
                    backgroundColor: colors.border.default,
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}>
                    <View style={{
                      width: `${(club.avgDistanceYards / 280) * 100}%`,
                      height: '100%',
                      backgroundColor: colors.brand.primary,
                      borderRadius: 2,
                    }} />
                  </View>
                  <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text.primary, minWidth: 36, textAlign: 'right' }}>
                    {club.avgDistanceYards}
                  </Text>
                  <Text style={{ fontSize: 11, color: colors.text.secondary }}>yds</Text>
                </View>
              </View>
            ))}
          </Card>
        </View>

        {/* Settings */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3, marginBottom: 12 }}>
            Settings
          </Text>
          <Card padding={0} style={{ overflow: 'hidden' }}>
            {[
              {
                label: 'Notifications',
                right: <Switch value={notificationsOn} onValueChange={setNotificationsOn} trackColor={{ true: colors.brand.primary }} />,
              },
              {
                label: 'Distance Unit',
                right: (
                  <View style={{ flexDirection: 'row', gap: 4 }}>
                    {(['yards', 'meters'] as const).map((unit) => (
                      <TouchableOpacity
                        key={unit}
                        onPress={() => setDistanceUnit(unit)}
                        style={{
                          paddingHorizontal: 10,
                          paddingVertical: 4,
                          borderRadius: 8,
                          backgroundColor: distanceUnit === unit ? colors.brand.primary : colors.background.elevated,
                        }}
                      >
                        <Text style={{ fontSize: 12, fontWeight: '600', color: distanceUnit === unit ? '#fff' : colors.text.secondary }}>
                          {unit === 'yards' ? 'yds' : 'm'}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                ),
              },
              { label: 'Privacy Policy', right: <Text style={{ color: colors.text.tertiary, fontSize: 14 }}>→</Text> },
              { label: 'Terms of Service', right: <Text style={{ color: colors.text.tertiary, fontSize: 14 }}>→</Text> },
              { label: 'Help & Support', right: <Text style={{ color: colors.text.tertiary, fontSize: 14 }}>→</Text> },
            ].map((item, i, arr) => (
              <TouchableOpacity
                key={i}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                  borderBottomColor: colors.border.subtle,
                }}
              >
                <Text style={{ flex: 1, fontSize: 15, color: colors.text.primary }}>{item.label}</Text>
                {item.right}
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        {/* Subscription */}
        <View style={{ paddingHorizontal: 16, marginBottom: 16 }}>
          <LinearGradient
            colors={[colors.brand.accent + '22', colors.brand.primary + '22']}
            style={{ borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.brand.primary + '30' }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View>
                <Badge variant="premium" style={{ marginBottom: 8 }}>✦ Premium Plan</Badge>
                <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary }}>
                  Fairway AI Premium
                </Text>
                <Text style={{ fontSize: 13, color: colors.text.secondary, marginTop: 4 }}>
                  AI caddie · Shot tracking · Analytics
                </Text>
              </View>
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.brand.accent }}>$9.99/mo</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Sign Out */}
        <View style={{ paddingHorizontal: 16, marginBottom: 8 }}>
          <TouchableOpacity
            onPress={handleSignOut}
            style={{
              height: 52,
              borderRadius: 16,
              backgroundColor: '#FEF2F2',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: '#FCA5A5',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#EF4444' }}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ textAlign: 'center', fontSize: 12, color: colors.text.tertiary, paddingVertical: 16 }}>
          Fairway AI v1.0.0 · Powered by AI
        </Text>
      </ScrollView>
    </View>
  );
}
