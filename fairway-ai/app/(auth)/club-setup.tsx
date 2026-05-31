import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components/ui/Button';
import { useUserStore } from '../../src/store/userStore';
import { useAuthStore } from '../../src/store/authStore';
import { mockClubs } from '../../src/mock/user';

export default function ClubSetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { clubs, updateClub } = useUserStore();
  const { setOnboardingComplete } = useAuthStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const mainClubs = clubs.filter(c => c.type !== 'putter').slice(0, 10);

  const handleEdit = (clubId: string, currentValue: number) => {
    setEditingId(clubId);
    setEditValue(String(currentValue));
  };

  const handleSave = (clubId: string) => {
    const dist = parseInt(editValue, 10);
    if (!isNaN(dist) && dist > 0 && dist <= 400) {
      const club = clubs.find(c => c.id === clubId);
      if (club) updateClub({ ...club, avgDistanceYards: dist });
    }
    setEditingId(null);
    setEditValue('');
  };

  const handleFinish = () => {
    setOnboardingComplete();
    router.replace('/(tabs)');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingTop: insets.top + 16, marginBottom: 32 }}>
          <View style={{ flexDirection: 'row', gap: 4, marginBottom: 32 }}>
            {[1, 2].map((step) => (
              <View key={step} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: colors.brand.primary }} />
            ))}
          </View>

          <Text style={{ fontSize: 10, fontWeight: '600', color: colors.brand.primary, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Step 2 of 2
          </Text>
          <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text.primary, letterSpacing: -1, marginBottom: 8 }}>
            Your Club{'\n'}Distances
          </Text>
          <Text style={{ fontSize: 16, color: colors.text.secondary, lineHeight: 24 }}>
            Enter your average carry distances. We've pre-filled typical values — tap any to edit.
          </Text>
        </View>

        {/* Club list */}
        <View style={{ gap: 8, marginBottom: 24 }}>
          {mainClubs.map((club) => {
            const isEditing = editingId === club.id;
            const emoji: Record<string, string> = {
              driver: '🏌️', wood: '🪵', hybrid: '🔀', iron: '⛳', wedge: '🔧', putter: '🏳️',
            };
            return (
              <View
                key={club.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 14,
                  backgroundColor: colors.background.surface,
                  borderRadius: borderRadius.lg,
                  borderWidth: 1,
                  borderColor: isEditing ? colors.brand.primary : colors.border.default,
                }}
              >
                <Text style={{ fontSize: 18, marginRight: 12 }}>{emoji[club.type]}</Text>
                <Text style={{ flex: 1, fontSize: 15, fontWeight: '600', color: colors.text.primary }}>
                  {club.name}
                </Text>
                {isEditing ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <TextInput
                      value={editValue}
                      onChangeText={setEditValue}
                      keyboardType="number-pad"
                      style={{
                        width: 64,
                        height: 36,
                        backgroundColor: colors.background.elevated,
                        borderRadius: 8,
                        paddingHorizontal: 8,
                        fontSize: 15,
                        fontWeight: '600',
                        color: colors.text.primary,
                        borderWidth: 1,
                        borderColor: colors.brand.primary,
                        textAlign: 'center',
                      }}
                      autoFocus
                      selectTextOnFocus
                    />
                    <TouchableOpacity
                      onPress={() => handleSave(club.id)}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        backgroundColor: colors.brand.primary,
                        borderRadius: 8,
                      }}
                    >
                      <Text style={{ color: '#fff', fontSize: 13, fontWeight: '600' }}>Save</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity
                    onPress={() => handleEdit(club.id, club.avgDistanceYards)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      backgroundColor: colors.background.elevated,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 8,
                    }}
                  >
                    <Text style={{ fontSize: 15, fontWeight: '700', color: colors.brand.primary }}>
                      {club.avgDistanceYards}
                    </Text>
                    <Text style={{ fontSize: 11, color: colors.text.secondary }}>yds</Text>
                    <Text style={{ fontSize: 12, color: colors.text.tertiary, marginLeft: 2 }}>✏️</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>

        <View style={{
          backgroundColor: colors.brand.primary + '12',
          borderRadius: borderRadius.xl,
          padding: 14,
          marginBottom: 24,
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 10,
        }}>
          <Text style={{ fontSize: 18 }}>💡</Text>
          <Text style={{ flex: 1, fontSize: 14, color: colors.text.secondary, lineHeight: 20 }}>
            Don't worry if these aren't perfect. Fairway AI learns your actual distances as you play and updates them automatically.
          </Text>
        </View>

        <Button onPress={handleFinish} size="xl" fullWidth>
          Start Playing
        </Button>

        <TouchableOpacity style={{ marginTop: 16 }} onPress={handleFinish}>
          <Text style={{ textAlign: 'center', fontSize: 14, color: colors.text.secondary }}>
            Skip — I'll add distances later
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
