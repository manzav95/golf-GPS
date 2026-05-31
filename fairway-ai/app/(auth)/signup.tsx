import React, { useState } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { Button } from '../../src/components/ui/Button';
import { useAuthStore } from '../../src/store/authStore';

export default function SignupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { colors, borderRadius } = theme;
  const { signUp, isLoading } = useAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setError('');
    await signUp(email, password, name);
    router.replace('/(auth)/handicap-setup');
  };

  const inputStyle = {
    height: 52,
    backgroundColor: colors.background.elevated,
    borderRadius: borderRadius.xl,
    paddingHorizontal: 16,
    fontSize: 16 as const,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.default,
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
          <View style={{ paddingTop: insets.top + 16, marginBottom: 40 }}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width: 36, height: 36, borderRadius: 18,
                backgroundColor: colors.background.elevated,
                alignItems: 'center', justifyContent: 'center', marginBottom: 32,
              }}
            >
              <Text style={{ fontSize: 16, color: colors.text.primary }}>←</Text>
            </TouchableOpacity>

            <Text style={{ fontSize: 10, fontWeight: '600', color: colors.brand.primary, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 }}>
              Create Account
            </Text>
            <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text.primary, letterSpacing: -1, marginBottom: 8 }}>
              Join the{'\n'}Fairway AI Tour
            </Text>
            <Text style={{ fontSize: 16, color: colors.text.secondary }}>
              Start playing smarter golf today
            </Text>
          </View>

          <View style={{ gap: 16 }}>
            <View>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.secondary, marginBottom: 8 }}>Full Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Tiger Woods"
                placeholderTextColor={colors.text.tertiary}
                autoCapitalize="words"
                style={inputStyle}
              />
            </View>
            <View>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.secondary, marginBottom: 8 }}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor={colors.text.tertiary}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={inputStyle}
              />
            </View>
            <View>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.text.secondary, marginBottom: 8 }}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Min. 8 characters"
                placeholderTextColor={colors.text.tertiary}
                secureTextEntry
                style={inputStyle}
              />
            </View>

            {error ? (
              <View style={{ backgroundColor: '#FEF2F2', borderRadius: 10, padding: 12 }}>
                <Text style={{ color: '#EF4444', fontSize: 14 }}>{error}</Text>
              </View>
            ) : null}

            <Text style={{ fontSize: 12, color: colors.text.tertiary, lineHeight: 18 }}>
              By creating an account, you agree to our{' '}
              <Text style={{ color: colors.brand.primary }}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={{ color: colors.brand.primary }}>Privacy Policy</Text>
            </Text>
          </View>

          <View style={{ marginTop: 32 }}>
            <Button onPress={handleSignup} loading={isLoading} size="xl" fullWidth>
              Create Account
            </Button>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 24, gap: 12 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.border.default }} />
              <Text style={{ fontSize: 13, color: colors.text.tertiary }}>or sign up with</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.border.default }} />
            </View>

            {[
              { label: 'Sign up with Apple', icon: '🍎' },
              { label: 'Sign up with Google', icon: '🔍' },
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
            <Text style={{ fontSize: 14, color: colors.text.secondary }}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={{ fontSize: 14, color: colors.brand.primary, fontWeight: '600' }}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
