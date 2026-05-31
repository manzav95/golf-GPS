import React, { useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components/ui/Button';
import { Badge } from '../../src/components/ui/Badge';
import { Card } from '../../src/components/ui/Card';
import { HoleMap } from '../../src/components/golf/HoleMap';
import { useCourseStore } from '../../src/store/courseStore';
import { useRoundStore } from '../../src/store/roundStore';
import { mockHoles } from '../../src/mock/holes';

const { width } = Dimensions.get('window');
const PARS = [4, 5, 4, 4, 3, 5, 3, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5];

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { courses, toggleSaveCourse } = useCourseStore();
  const { startRound } = useRoundStore();
  const [previewHole, setPreviewHole] = useState(0);

  const course = courses.find(c => c.id === id) ?? courses[0];
  const holeLayouts = mockHoles;

  const handleStartRound = () => {
    startRound(course.id, course.name, `${course.city}, ${course.state}`);
    router.push(`/round/active/hole/1` as any);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>

        {/* Hero Image */}
        <View style={{ height: 280, position: 'relative' }}>
          <Image
            source={{ uri: course.imageUrl }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'transparent', 'transparent', 'rgba(0,0,0,0.7)']}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />

          {/* Back button */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              position: 'absolute',
              top: insets.top + 12,
              left: 20,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(0,0,0,0.5)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18, color: '#fff' }}>←</Text>
          </TouchableOpacity>

          {/* Save button */}
          <TouchableOpacity
            onPress={() => toggleSaveCourse(course.id)}
            style={{
              position: 'absolute',
              top: insets.top + 12,
              right: 20,
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(0,0,0,0.5)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18 }}>{course.isSaved ? '♥' : '♡'}</Text>
          </TouchableOpacity>

          {/* Course name overlay */}
          <View style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: '800', color: '#fff', letterSpacing: -0.5 }}>
              {course.name}
            </Text>
            <Text style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
              📍 {course.city}, {course.state}
            </Text>
          </View>
        </View>

        {/* Course Stats */}
        <View style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
            {[
              { label: 'Par', value: String(course.par) },
              { label: 'Rating', value: course.courseRating.toFixed(1) },
              { label: 'Slope', value: String(course.slopeRating) },
              { label: 'Yards', value: course.yardageTotal.toLocaleString() },
            ].map((stat, i) => (
              <View
                key={i}
                style={{
                  flex: 1,
                  backgroundColor: colors.background.elevated,
                  borderRadius: borderRadius.lg,
                  padding: 10,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary }}>{stat.value}</Text>
                <Text style={{ fontSize: 10, color: colors.text.tertiary, fontWeight: '500', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Info row */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {course.greenFeeRange && (
              <Badge variant="brand">{course.greenFeeRange}</Badge>
            )}
            {course.isPublic ? (
              <Badge variant="success">Public</Badge>
            ) : (
              <Badge variant="warning">Private</Badge>
            )}
            {course.distanceMiles && (
              <Badge variant="info">{course.distanceMiles} mi away</Badge>
            )}
          </View>

          {/* Hole preview map */}
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3, marginBottom: 14 }}>
            Hole Preview
          </Text>

          {/* Hole selector */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {holeLayouts.map((hole, i) => (
                <TouchableOpacity
                  key={hole.id}
                  onPress={() => setPreviewHole(i)}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: previewHole === i ? colors.brand.primary : colors.background.elevated,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 1,
                    borderColor: previewHole === i ? colors.brand.primary : colors.border.default,
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '600', color: previewHole === i ? '#fff' : colors.text.secondary }}>
                    {hole.holeNumber}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Hole map preview */}
          <Card padding={12} style={{ marginBottom: 20, alignItems: 'center' }}>
            <HoleMap hole={holeLayouts[previewHole]} compact />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 12 }}>
              <View>
                <Text style={{ fontSize: 12, color: colors.text.secondary }}>
                  {holeLayouts[previewHole].description}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 16, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border.subtle, width: '100%' }}>
              <Text style={{ fontSize: 13, color: colors.text.secondary }}>
                ⬤ {holeLayouts[previewHole].yardageBlack}y (Black)
              </Text>
              <Text style={{ fontSize: 13, color: colors.text.secondary }}>
                Par {holeLayouts[previewHole].par}
              </Text>
              <Text style={{ fontSize: 13, color: colors.text.secondary }}>
                HCP {holeLayouts[previewHole].handicapStroke}
              </Text>
            </View>
          </Card>

          {/* Hole list */}
          <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text.primary, letterSpacing: -0.3, marginBottom: 14 }}>
            Hole-by-Hole
          </Text>
          <Card padding={0} style={{ overflow: 'hidden', marginBottom: 0 }}>
            {/* Header */}
            <View style={{
              flexDirection: 'row',
              paddingHorizontal: 14,
              paddingVertical: 8,
              backgroundColor: colors.background.elevated,
            }}>
              <Text style={{ width: 32, fontSize: 11, fontWeight: '600', color: colors.text.tertiary, textTransform: 'uppercase' }}>Hole</Text>
              <Text style={{ flex: 1, fontSize: 11, fontWeight: '600', color: colors.text.tertiary, textTransform: 'uppercase' }}>Par</Text>
              <Text style={{ width: 52, fontSize: 11, fontWeight: '600', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'right' }}>Black</Text>
              <Text style={{ width: 52, fontSize: 11, fontWeight: '600', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'right' }}>White</Text>
              <Text style={{ width: 36, fontSize: 11, fontWeight: '600', color: colors.text.tertiary, textTransform: 'uppercase', textAlign: 'right' }}>HCP</Text>
            </View>
            {holeLayouts.map((hole, i) => (
              <View
                key={hole.id}
                style={{
                  flexDirection: 'row',
                  paddingHorizontal: 14,
                  paddingVertical: 11,
                  borderTopWidth: 1,
                  borderTopColor: colors.border.subtle,
                  backgroundColor: i % 2 === 0 ? 'transparent' : colors.background.elevated + '50',
                  alignItems: 'center',
                }}
              >
                <Text style={{ width: 32, fontSize: 14, fontWeight: '700', color: colors.text.primary }}>{hole.holeNumber}</Text>
                <View style={{
                  flex: 1,
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  backgroundColor: hole.par === 3 ? colors.brand.secondary + '20' : hole.par === 5 ? colors.brand.accent + '20' : colors.brand.primary + '15',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'flex-start',
                }}>
                  <Text style={{ fontSize: 13, fontWeight: '700', color: hole.par === 3 ? colors.brand.secondary : hole.par === 5 ? colors.brand.accent : colors.brand.primary }}>
                    {hole.par}
                  </Text>
                </View>
                <Text style={{ width: 52, fontSize: 13, color: colors.text.secondary, textAlign: 'right' }}>{hole.yardageBlack}</Text>
                <Text style={{ width: 52, fontSize: 13, color: colors.text.secondary, textAlign: 'right' }}>{hole.yardageWhite}</Text>
                <Text style={{ width: 36, fontSize: 12, color: colors.text.tertiary, textAlign: 'right' }}>{hole.handicapStroke}</Text>
              </View>
            ))}
            {/* Totals */}
            <View style={{
              flexDirection: 'row',
              paddingHorizontal: 14,
              paddingVertical: 12,
              borderTopWidth: 1.5,
              borderTopColor: colors.border.strong,
              backgroundColor: colors.background.elevated,
            }}>
              <Text style={{ width: 32, fontSize: 13, fontWeight: '700', color: colors.text.primary }}>TOT</Text>
              <Text style={{ flex: 1, fontSize: 13, fontWeight: '700', color: colors.text.primary }}>{course.par}</Text>
              <Text style={{ width: 52, fontSize: 13, fontWeight: '700', color: colors.text.primary, textAlign: 'right' }}>
                {holeLayouts.reduce((s, h) => s + h.yardageBlack, 0).toLocaleString()}
              </Text>
              <Text style={{ width: 52, fontSize: 13, fontWeight: '700', color: colors.text.primary, textAlign: 'right' }}>
                {holeLayouts.reduce((s, h) => s + h.yardageWhite, 0).toLocaleString()}
              </Text>
              <Text style={{ width: 36 }} />
            </View>
          </Card>
        </View>
      </ScrollView>

      {/* Start Round FAB */}
      <View style={{
        position: 'absolute',
        bottom: insets.bottom + 16,
        left: 20,
        right: 20,
      }}>
        <TouchableOpacity
          onPress={handleStartRound}
          activeOpacity={0.85}
          style={{ borderRadius: 18, overflow: 'hidden' }}
        >
          <LinearGradient
            colors={[colors.brand.primary, colors.brand.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              height: 58,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <Text style={{ fontSize: 20 }}>⛳</Text>
            <Text style={{ fontSize: 17, fontWeight: '700', color: '#fff', letterSpacing: -0.3 }}>
              Start Round at {course.name.split(' ')[0]}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
