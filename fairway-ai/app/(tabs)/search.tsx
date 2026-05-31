import React, { useState } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../src/hooks/useTheme';
import { CourseCard } from '../../src/components/golf/CourseCard';
import { Badge } from '../../src/components/ui/Badge';
import { useCourseStore } from '../../src/store/courseStore';
import { mockCourses, mockSavedCourses, mockRecentCourses, mockNearbyCourses } from '../../src/mock/courses';

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { searchQuery, setSearchQuery, searchResults } = useCourseStore();
  const [activeTab, setActiveTab] = useState<'nearby' | 'saved' | 'recent'>('nearby');

  const tabs = [
    { key: 'nearby', label: 'Nearby', count: mockNearbyCourses.length },
    { key: 'saved', label: 'Saved', count: mockSavedCourses.length },
    { key: 'recent', label: 'Recent', count: mockRecentCourses.length },
  ] as const;

  const displayCourses =
    searchQuery.length > 0
      ? searchResults
      : activeTab === 'nearby'
      ? mockNearbyCourses
      : activeTab === 'saved'
      ? mockSavedCourses
      : mockRecentCourses;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 12,
        paddingHorizontal: 20,
        paddingBottom: 16,
        backgroundColor: colors.background.primary,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.subtle,
      }}>
        <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text.primary, letterSpacing: -0.5, marginBottom: 16 }}>
          Find Courses
        </Text>

        {/* Search bar */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.background.elevated,
          borderRadius: borderRadius.xl,
          paddingHorizontal: 14,
          height: 48,
          borderWidth: 1,
          borderColor: searchQuery.length > 0 ? colors.brand.primary : colors.border.default,
          gap: 10,
        }}>
          <Text style={{ fontSize: 16, color: colors.text.tertiary }}>🔍</Text>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search courses, cities..."
            placeholderTextColor={colors.text.tertiary}
            style={{ flex: 1, fontSize: 15, color: colors.text.primary }}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <View style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                backgroundColor: colors.text.tertiary,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 11, color: '#fff', fontWeight: '700' }}>✕</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 90 }}>
        {/* Tabs (only show when not searching) */}
        {searchQuery.length === 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16, gap: 8 }}
          >
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: borderRadius.full,
                  backgroundColor: activeTab === tab.key ? colors.brand.primary : colors.background.elevated,
                  borderWidth: 1,
                  borderColor: activeTab === tab.key ? colors.brand.primary : colors.border.default,
                }}
              >
                <Text style={{
                  fontSize: 14,
                  fontWeight: '600',
                  color: activeTab === tab.key ? '#fff' : colors.text.secondary,
                }}>
                  {tab.label}
                </Text>
                <View style={{
                  backgroundColor: activeTab === tab.key ? 'rgba(255,255,255,0.25)' : colors.border.default,
                  borderRadius: 8,
                  paddingHorizontal: 6,
                  paddingVertical: 1,
                }}>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: activeTab === tab.key ? '#fff' : colors.text.secondary }}>
                    {tab.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Results header */}
        <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
          {searchQuery.length > 0 ? (
            <Text style={{ fontSize: 14, color: colors.text.secondary }}>
              {displayCourses.length} result{displayCourses.length !== 1 ? 's' : ''} for "{searchQuery}"
            </Text>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: 15, color: colors.text.tertiary }}>📍</Text>
              <Text style={{ fontSize: 14, color: colors.text.secondary }}>
                {activeTab === 'nearby' ? 'Courses near you' : activeTab === 'saved' ? 'Your saved courses' : 'Recently visited'}
              </Text>
            </View>
          )}
        </View>

        {/* Course list */}
        <View style={{ paddingHorizontal: 20, gap: 14 }}>
          {displayCourses.length > 0 ? (
            displayCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onPress={() => router.push(`/course/${course.id}` as any)}
              />
            ))
          ) : (
            <View style={{ alignItems: 'center', paddingVertical: 48 }}>
              <Text style={{ fontSize: 40, marginBottom: 12 }}>🔍</Text>
              <Text style={{ fontSize: 18, fontWeight: '600', color: colors.text.primary, marginBottom: 6 }}>
                No courses found
              </Text>
              <Text style={{ fontSize: 14, color: colors.text.secondary, textAlign: 'center' }}>
                Try searching for a course name or city
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
