import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components/ui/Button';
import { useAuthStore } from '../../src/store/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { signIn, isLoading } = useAuthStore();

  const [email, setEmail] = useState('tyler@fairwayai.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    await signIn(email, password);
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: colors.background.primary }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flex: 1, paddingHorizontal: 24 }}>
          {/* Header */}
          <View style={{ paddingTop: insets.top + 16, marginBottom: 40 }}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width: 36, height: 36,
                borderRadius: 18,
                backgroundColor: colors.background.elevated,
                alignItems: 'center', justifyContent: 'center',
                marginBottom: 32,
              }}
            >
              <Text style={{ fontSize: 16, color: colors.text.primary }}>←</Text>
            </TouchableOpacity>

            <Text style={{ fontSize: 10, fontWeight: '600', color: colors.brand.primary, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
              Welcome Back
            </Text>
            <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text.primary, letterSpacing: -1, marginBottom: 8 }}>
              Sign in to{'\n'}Fairway AI
            </Text>
            <Text style={{ fontSize: 16, color: colors.text.secondary }}>
              Continue your game intelligence
            </Text>
          </View>

          {/* Form */}
          <View style={{ gap: 16 }}>
            <View>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.secondary, marginBottom: 8, letterSpacing: 0.3 }}>
                Email Address
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor={colors.text.tertiary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={{
                  height: 52,
                  backgroundColor: colors.background.elevated,
                  borderRadius: borderRadius.xl,
                  paddingHorizontal: 16,
                  fontSize: 16,
                  color: colors.text.primary,
                  borderWidth: 1,
                  borderColor: colors.border.default,
                }}
              />
            </View>

            <View>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.secondary, marginBottom: 8, letterSpacing: 0.3 }}>
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.text.tertiary}
                secureTextEntry
                style={{
                  height: 52,
                  backgroundColor: colors.background.elevated,
                  borderRadius: borderRadius.xl,
                  paddingHorizontal: 16,
                  fontSize: 16,
                  color: colors.text.primary,
                  borderWidth: 1,
                  borderColor: colors.border.default,
                }}
              />
            </View>

            {error ? (
              <View style={{ backgroundColor: '#FEF2F2', borderRadius: 10, padding: 12 }}>
                <Text style={{ color: '#EF4444', fontSize: 14 }}>{error}</Text>
              </View>
            ) : null}

            <TouchableOpacity style={{ alignSelf: 'flex-end' }}>
              <Text style={{ fontSize: 14, color: colors.brand.primary, fontWeight: '500' }}>
                Forgot password?
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 32 }}>
            <Button
              onPress={handleLogin}
              loading={isLoading}
              size="xl"
              fullWidth
              style={{ backgroundColor: colors.brand.primary }}
            >
              Sign In
            </Button>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 24, gap: 12 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.border.default }} />
              <Text style={{ fontSize: 13, color: colors.text.tertiary }}>or continue with</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.border.default }} />
            </View>

            {/* Social login buttons */}
            {[
              { label: 'Continue with Apple', icon: '🍎' },
              { label: 'Continue with Google', icon: '🔍' },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                style={{
                  height: 52,
                  backgroundColor: colors.background.elevated,
                  borderRadius: borderRadius.xl,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  borderWidth: 1,
                  borderColor: colors.border.default,
                  marginBottom: 12,
                }}
              >
                <Text style={{ fontSize: 18 }}>{item.icon}</Text>
                <Text style={{ fontSize: 15, fontWeight: '500', color: colors.text.primary }}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24, paddingBottom: insets.bottom + 24 }}>
            <Text style={{ fontSize: 14, color: colors.text.secondary }}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
              <Text style={{ fontSize: 14, color: colors.brand.primary, fontWeight: '600' }}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
