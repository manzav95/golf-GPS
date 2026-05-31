import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components/ui/Button';
import { useUserStore } from '../../src/store/userStore';

const HANDICAP_RANGES = [
  { label: 'Scratch or Better', value: 0, description: 'Scores at or below par' },
  { label: '1–5', value: 3, description: 'Low single digit' },
  { label: '6–10', value: 8, description: 'Single digit' },
  { label: '11–15', value: 13, description: 'Mid-range golfer' },
  { label: '16–20', value: 18, description: 'Average weekend player' },
  { label: '21–25', value: 23, description: 'High handicap' },
  { label: '26–30', value: 28, description: 'Developing golfer' },
  { label: '31+', value: 34, description: 'Beginner / casual' },
];

export default function HandicapSetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { setHandicap } = useUserStore();
  const [selected, setSelected] = useState<number | null>(null);

  const handleContinue = () => {
    if (selected !== null) {
      setHandicap(selected);
    }
    router.push('/(auth)/club-setup');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background.primary }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingTop: insets.top + 16, marginBottom: 32 }}>
          {/* Progress indicator */}
          <View style={{ flexDirection: 'row', gap: 4, marginBottom: 32 }}>
            {[1, 2].map((step) => (
              <View
                key={step}
                style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: step === 1 ? colors.brand.primary : colors.border.default,
                }}
              />
            ))}
          </View>

          <Text style={{ fontSize: 10, fontWeight: '600', color: colors.brand.primary, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
            Step 1 of 2
          </Text>
          <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text.primary, letterSpacing: -1, marginBottom: 8 }}>
            What's your{'\n'}handicap?
          </Text>
          <Text style={{ fontSize: 16, color: colors.text.secondary, lineHeight: 24 }}>
            We'll use this to personalize your AI caddie recommendations and calculate accurate differentials.
          </Text>
        </View>

        {/* Handicap options */}
        <View style={{ gap: 10, marginBottom: 32 }}>
          {HANDICAP_RANGES.map((range) => {
            const isSelected = selected === range.value;
            return (
              <TouchableOpacity
                key={range.value}
                onPress={() => setSelected(range.value)}
                activeOpacity={0.8}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 16,
                  borderRadius: borderRadius.xl,
                  backgroundColor: isSelected ? colors.brand.primary + '15' : colors.background.surface,
                  borderWidth: 2,
                  borderColor: isSelected ? colors.brand.primary : colors.border.default,
                }}
              >
                <View
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    borderWidth: 2,
                    borderColor: isSelected ? colors.brand.primary : colors.border.strong,
                    backgroundColor: isSelected ? colors.brand.primary : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 14,
                  }}
                >
                  {isSelected && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' }} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: isSelected ? colors.brand.primary : colors.text.primary }}>
                    {range.label}
                  </Text>
                  <Text style={{ fontSize: 13, color: colors.text.secondary, marginTop: 2 }}>
                    {range.description}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            onPress={() => setSelected(-1)}
            activeOpacity={0.8}
            style={{
              padding: 16,
              borderRadius: borderRadius.xl,
              backgroundColor: colors.background.surface,
              borderWidth: 2,
              borderColor: selected === -1 ? colors.brand.primary : colors.border.default,
            }}
          >
            <Text style={{ fontSize: 15, fontWeight: '500', color: colors.text.secondary, textAlign: 'center' }}>
              I don't have one yet
            </Text>
          </TouchableOpacity>
        </View>

        <Button
          onPress={handleContinue}
          size="xl"
          fullWidth
          disabled={selected === null}
        >
          Continue
        </Button>

        <TouchableOpacity style={{ marginTop: 16 }} onPress={handleContinue}>
          <Text style={{ textAlign: 'center', fontSize: 14, color: colors.text.secondary }}>
            Skip for now
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
