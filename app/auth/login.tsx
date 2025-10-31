import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Text } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Alert, AlertDescription } from '@/components/ui/Alert';
import { ThemedText } from '@/components/themed-text';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // TODO: Implement actual authentication with API
      // const response = await apiService.login(email, password, showOtp ? otp : undefined);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo: navigate to dashboard
      router.replace('/(tabs)');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      // If backend demands OTP, reveal the field
      if (message.toLowerCase().includes('otp')) {
        setShowOtp(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!email) {
      setError('Enter your email to resend the OTP');
      return;
    }
    
    setError('');
    setInfo('');
    
    try {
      // TODO: Implement resend OTP API call
      setInfo('If your account is verified, a new OTP has been emailed.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend OTP');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Stack.Screen 
          options={{ 
            title: 'Client Login',
            headerShown: true,
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
          }} 
        />
        
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={24} color={colors.text} />
              <Text style={[styles.backText, { color: colors.text }]}>Back to Home</Text>
            </TouchableOpacity>
          </View>

          <Card variant="elevated" style={styles.card}>
            <CardHeader>
              <View style={styles.cardHeader}>
                <ThemedText type="title" style={[styles.title, { color: colors.text }]}>
                  Client Login
                </ThemedText>
                <ThemedText style={[styles.subtitle, { color: colors.mutedForeground }]}>
                  Sign in to your account
                </ThemedText>
              </View>
            </CardHeader>

            <CardContent>
              {/* Alerts */}
              {info && (
                <Alert variant="default">
                  <AlertDescription>{info}</AlertDescription>
                </Alert>
              )}
              
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Label>Email</Label>
                <Input
                  placeholder="client@example.com"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                />
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Label>Password</Label>
                <Input
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoComplete="password"
                />
              </View>

              {/* OTP Input (conditional) */}
              {showOtp && (
                <View style={styles.inputGroup}>
                  <Label>OTP</Label>
                  <Input
                    placeholder="6-digit code"
                    value={otp}
                    onChangeText={setOtp}
                    keyboardType="number-pad"
                    maxLength={6}
                  />
                  <TouchableOpacity onPress={handleResendOtp} style={styles.resendButton}>
                    <Text style={[styles.resendText, { color: colors.accent }]}>
                      Resend OTP
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Login Button */}
              <Button
                onPress={handleLogin}
                loading={loading}
                disabled={loading}
                fullWidth
                size="lg"
                style={[styles.loginButton, { backgroundColor: colors.primary }]}
              >
                Sign In
              </Button>

              {/* Register Link */}
              <TouchableOpacity 
                onPress={() => router.push('/auth/register')}
                style={styles.registerLink}
              >
                <Text style={[styles.registerText, { color: colors.mutedForeground }]}>
                  Don't have an account?{' '}
                  <Text style={[styles.registerTextBold, { color: colors.accent }]}>Register</Text>
                </Text>
              </TouchableOpacity>
            </CardContent>
          </Card>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  content: {
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
  },
  header: {
    marginBottom: Spacing.lg,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  backText: {
    fontSize: 14,
  },
  card: {
    width: '100%',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  resendButton: {
    alignSelf: 'flex-end',
    marginTop: Spacing.xs,
  },
  resendText: {
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  registerLink: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  registerText: {
    fontSize: 14,
    textAlign: 'center',
  },
  registerTextBold: {
    fontWeight: '600',
  },
});
