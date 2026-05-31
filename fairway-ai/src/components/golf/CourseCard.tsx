import React from 'react';
import { View, Text, Image, TouchableOpacity, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Badge } from '../ui/Badge';
import { Course } from '../../types/course';

interface CourseCardProps {
  course: Course;
  onPress?: () => void;
  style?: ViewStyle;
  compact?: boolean;
}

export function CourseCard({ course, onPress, style, compact = false }: CourseCardProps) {
  const theme = useTheme();
  const { colors, borderRadius, shadow } = theme;

  if (compact) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[
          {
            width: 180,
            backgroundColor: colors.background.surface,
            borderRadius: borderRadius.xl,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: colors.border.subtle,
            ...shadow.sm,
          },
          style,
        ]}
      >
        <Image
          source={{ uri: course.thumbnailUrl }}
          style={{ width: '100%', height: 100 }}
          resizeMode="cover"
        />
        <View style={{ padding: 10 }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.primary }} numberOfLines={1}>
            {course.name}
          </Text>
          <Text style={{ fontSize: 11, color: colors.text.secondary, marginTop: 2 }}>
            {course.city}, {course.state}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 6 }}>
            <Text style={{ fontSize: 11, color: colors.text.secondary }}>
              Par {course.par}
            </Text>
            <Text style={{ fontSize: 11, color: colors.text.tertiary }}>·</Text>
            <Text style={{ fontSize: 11, color: colors.text.secondary }}>
              {course.slopeRating} slope
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        {
          backgroundColor: colors.background.surface,
          borderRadius: borderRadius.xl,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: colors.border.subtle,
          ...shadow.sm,
        },
        style,
      ]}
    >
      <Image
        source={{ uri: course.thumbnailUrl }}
        style={{ width: '100%', height: 160 }}
        resizeMode="cover"
      />
      <View style={{ position: 'absolute', top: 12, right: 12 }}>
        {course.isSaved && (
          <View style={{
            backgroundColor: 'rgba(0,0,0,0.55)',
            borderRadius: 20,
            width: 32,
            height: 32,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Text style={{ fontSize: 16 }}>♥</Text>
          </View>
        )}
      </View>
      <View style={{ padding: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text.primary }} numberOfLines={1}>
              {course.name}
            </Text>
            <Text style={{ fontSize: 13, color: colors.text.secondary, marginTop: 2 }}>
              {course.city}, {course.state}
            </Text>
          </View>
          <Badge variant="success" size="sm">{course.par}</Badge>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 12 }}>
          <View>
            <Text style={{ fontSize: 10, color: colors.text.tertiary, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Rating</Text>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>{course.courseRating}</Text>
          </View>
          <View style={{ width: 1, height: 24, backgroundColor: colors.border.default }} />
          <View>
            <Text style={{ fontSize: 10, color: colors.text.tertiary, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Slope</Text>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>{course.slopeRating}</Text>
          </View>
          <View style={{ width: 1, height: 24, backgroundColor: colors.border.default }} />
          <View>
            <Text style={{ fontSize: 10, color: colors.text.tertiary, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Yardage</Text>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>{course.yardageTotal.toLocaleString()}</Text>
          </View>
          {course.distanceMiles && (
            <>
              <View style={{ width: 1, height: 24, backgroundColor: colors.border.default }} />
              <View>
                <Text style={{ fontSize: 10, color: colors.text.tertiary, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 }}>Distance</Text>
                <Text style={{ fontSize: 14, fontWeight: '600', color: colors.text.primary }}>{course.distanceMiles} mi</Text>
              </View>
            </>
          )}
        </View>
        {course.greenFeeRange && (
          <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 12, color: colors.text.secondary }}>Green Fee:</Text>
            <Text style={{ fontSize: 12, fontWeight: '600', color: colors.brand.primary }}>{course.greenFeeRange}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
