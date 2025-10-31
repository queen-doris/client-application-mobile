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

export default function RegisterScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    deviceId: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  const handleRegister = async () => {
    // Validation
    if (!formData.name || !formData.email || !formData.deviceId || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      // TODO: Implement actual registration with API
      // const response = await apiService.register(formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to login with registered flag
      router.push('/auth/login?registered=1');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
            title: 'Create Account',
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
                  Create Account
                </ThemedText>
                <ThemedText style={[styles.subtitle, { color: colors.mutedForeground }]}>
                  Register for SMS services
                </ThemedText>
              </View>
            </CardHeader>

            <CardContent>
              {/* Error Alert */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Full Name Input */}
              <View style={styles.inputGroup}>
                <Label>Full Name</Label>
                <Input
                  placeholder="John Doe"
                  value={formData.name}
                  onChangeText={(value) => updateField('name', value)}
                  autoCapitalize="words"
                />
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Label>Email</Label>
                <Input
                  placeholder="client@example.com"
                  value={formData.email}
                  onChangeText={(value) => updateField('email', value)}
          autoCapitalize="none"
          keyboardType="email-address"
                  autoComplete="email"
                />
              </View>

              {/* Device ID Input */}
              <View style={styles.inputGroup}>
                <Label>Device ID</Label>
                <Input
                  placeholder="Enter your device ID"
                  value={formData.deviceId}
                  onChangeText={(value) => updateField('deviceId', value)}
                />
                <Text style={[styles.helperText, { color: colors.mutedForeground }]}>
                  Your unique device identifier
                </Text>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Label>Password</Label>
                <Input
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChangeText={(value) => updateField('password', value)}
          secureTextEntry
                  autoComplete="password"
                />
              </View>

              {/* Confirm Password Input */}
              <View style={styles.inputGroup}>
                <Label>Confirm Password</Label>
                <Input
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChangeText={(value) => updateField('confirmPassword', value)}
          secureTextEntry
                  autoComplete="password"
        />
              </View>
        
              {/* Register Button */}
              <Button
          onPress={handleRegister}
                loading={loading}
          disabled={loading}
                fullWidth
                size="lg"
                style={[styles.registerButton, { backgroundColor: colors.primary }]}
              >
                Create Account
              </Button>

              {/* Login Link */}
              <TouchableOpacity 
                onPress={() => router.push('/auth/login')}
                style={styles.loginLink}
              >
                <Text style={[styles.loginText, { color: colors.mutedForeground }]}>
                  Already have an account?{' '}
                  <Text style={[styles.loginTextBold, { color: colors.accent }]}>Sign in</Text>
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
  helperText: {
    fontSize: 12,
    marginTop: Spacing.xs,
  },
  registerButton: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  loginLink: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  loginText: {
    fontSize: 14,
    textAlign: 'center',
  },
  loginTextBold: {
    fontWeight: '600',
  },
});
