import React from 'react';
import {
  View, Text, StyleSheet, Dimensions, TouchableOpacity, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components/ui/Button';
import { useAuthStore } from '../../src/store/authStore';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors } = theme;
  const { skipToApp } = useAuthStore();

  const handleSkip = () => {
    skipToApp();
    router.replace('/(tabs)');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0A1F0F' }}>
      {/* Background image placeholder with gradient */}
      <LinearGradient
        colors={['#0A1F0F', '#0D2E16', '#0A2410']}
        style={StyleSheet.absoluteFill}
      />

      {/* Course artwork - decorative circles */}
      <View style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        {/* Decorative golf course elements */}
        <View style={{
          position: 'absolute',
          top: -80,
          right: -80,
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: '#1A6B3C',
          opacity: 0.15,
        }} />
        <View style={{
          position: 'absolute',
          top: 60,
          right: -40,
          width: 200,
          height: 200,
          borderRadius: 100,
          backgroundColor: '#34D399',
          opacity: 0.08,
        }} />
        <View style={{
          position: 'absolute',
          bottom: height * 0.3,
          left: -60,
          width: 240,
          height: 240,
          borderRadius: 120,
          backgroundColor: '#0EA5E9',
          opacity: 0.06,
        }} />
      </View>

      {/* Golf course visualization (stylized) */}
      <View style={{ position: 'absolute', top: height * 0.08, width: '100%', alignItems: 'center' }}>
        {/* Fairway art */}
        <View style={{ width: 200, height: 300, alignItems: 'center', justifyContent: 'center' }}>
          {/* Rough */}
          <View style={{
            position: 'absolute',
            width: 200,
            height: 280,
            borderRadius: 100,
            backgroundColor: '#1E4D28',
            opacity: 0.6,
          }} />
          {/* Fairway */}
          <View style={{
            width: 80,
            height: 260,
            borderRadius: 40,
            backgroundColor: '#2E7D52',
            opacity: 0.9,
          }} />
          {/* Green */}
          <View style={{
            position: 'absolute',
            top: 16,
            width: 64,
            height: 46,
            borderRadius: 32,
            backgroundColor: '#40916C',
          }} />
          {/* Bunkers */}
          <View style={{
            position: 'absolute',
            top: 80,
            left: 42,
            width: 28,
            height: 20,
            borderRadius: 14,
            backgroundColor: '#D4B878',
            opacity: 0.9,
          }} />
          <View style={{
            position: 'absolute',
            top: 80,
            right: 42,
            width: 22,
            height: 16,
            borderRadius: 11,
            backgroundColor: '#D4B878',
            opacity: 0.9,
          }} />
          {/* Pin flag */}
          <View style={{
            position: 'absolute',
            top: 28,
            alignItems: 'center',
          }}>
            <View style={{ width: 1.5, height: 20, backgroundColor: '#E5E7EB' }} />
            <View style={{
              position: 'absolute',
              top: 0,
              left: 1.5,
              width: 10,
              height: 7,
              backgroundColor: '#EF4444',
              borderTopRightRadius: 2,
              borderBottomRightRadius: 2,
            }} />
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#E5E7EB', marginTop: -2 }} />
          </View>
          {/* Tee box */}
          <View style={{
            position: 'absolute',
            bottom: 14,
            width: 44,
            height: 18,
            borderRadius: 6,
            backgroundColor: '#388E3C',
            borderWidth: 1,
            borderColor: '#2E7D32',
          }} />
          {/* Yardage marker */}
          <View style={{
            position: 'absolute',
            bottom: 80,
            right: 60,
            backgroundColor: 'rgba(255,255,255,0.9)',
            borderRadius: 4,
            paddingHorizontal: 6,
            paddingVertical: 2,
          }}>
            <Text style={{ fontSize: 9, fontWeight: '700', color: '#0F172A' }}>150</Text>
          </View>
        </View>
      </View>

      {/* Bottom content */}
      <View style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingBottom: insets.bottom + 24,
        paddingHorizontal: 24,
      }}>
        <LinearGradient
          colors={['transparent', '#0A1F0F', '#0A1F0F']}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: height * 0.5 }}
        />

        {/* Logo */}
        <View style={{ marginBottom: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <View style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: '#1A6B3C',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 22 }}>⛳</Text>
            </View>
            <Text style={{ fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -1 }}>
              Fairway AI
            </Text>
          </View>
          <Text style={{ fontSize: 17, color: '#94A3B8', fontWeight: '400', lineHeight: 26 }}>
            The smartest caddie in your pocket.{'\n'}
            GPS, scoring, and AI strategy.
          </Text>
        </View>

        {/* Features */}
        <View style={{ marginBottom: 32, gap: 10 }}>
          {[
            { icon: '🗺️', text: 'Precise GPS yardages & course maps' },
            { icon: '🤖', text: 'AI caddie club recommendations' },
            { icon: '📊', text: 'Handicap tracking & shot analytics' },
          ].map((item, i) => (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: 'rgba(52, 211, 153, 0.12)',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 16 }}>{item.icon}</Text>
              </View>
              <Text style={{ fontSize: 15, color: '#CBD5E1', flex: 1 }}>{item.text}</Text>
            </View>
          ))}
        </View>

        <Button
          onPress={() => router.push('/(auth)/signup')}
          variant="primary"
          size="xl"
          fullWidth
          style={{ backgroundColor: '#1A6B3C', borderRadius: 16, marginBottom: 12 }}
        >
          Get Started — It's Free
        </Button>
        <Button
          onPress={() => router.push('/(auth)/login')}
          variant="ghost"
          size="lg"
          fullWidth
          style={{ marginBottom: 16 }}
          textStyle={{ color: '#94A3B8' }}
        >
          Already have an account? Sign in
        </Button>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={{ textAlign: 'center', fontSize: 13, color: '#475569' }}>
            Skip — Explore Demo
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
