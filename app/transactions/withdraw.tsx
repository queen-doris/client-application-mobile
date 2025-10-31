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

export default function WithdrawScreen() {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [balance] = useState(12500.75); // TODO: Get from API
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  const handleWithdraw = async () => {
    const withdrawAmount = parseFloat(amount);
    
    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (withdrawAmount > balance) {
      setError('Insufficient balance');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // TODO: Implement actual API call
      // await apiService.withdraw(withdrawAmount, description);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess('Withdrawal successful!');
      
      // Navigate back after success
      setTimeout(() => {
        router.back();
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Withdrawal failed');
    } finally {
      setLoading(false);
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
            title: 'Make a Withdrawal',
            headerShown: true,
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
          }} 
        />
        
        <View style={styles.content}>
          <Card variant="elevated" style={styles.card}>
            <CardHeader>
              <View style={styles.cardHeader}>
                <View style={[styles.iconContainer, { backgroundColor: `${colors.destructive}20` }]}>
                  <Ionicons name="remove-circle" size={32} color={colors.destructive} />
                </View>
                <ThemedText type="title" style={[styles.title, { color: colors.text }]}>
                  Make a Withdrawal
                </ThemedText>
                <ThemedText style={[styles.subtitle, { color: colors.mutedForeground }]}>
                  Enter the amount you want to withdraw from your account
                </ThemedText>
              </View>
            </CardHeader>

            <CardContent>
              {/* Balance Info */}
              <View style={[styles.balanceInfo, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
                <Text style={[styles.balanceLabel, { color: colors.mutedForeground }]}>
                  Available Balance
                </Text>
                <Text style={[styles.balanceAmount, { color: colors.success }]}>
                  ${balance.toFixed(2)}
                </Text>
              </View>

              {/* Alerts */}
              {success && (
                <Alert variant="success">
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}
              
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Amount Input */}
              <View style={styles.inputGroup}>
                <Label>Amount ($)</Label>
                <Input
                  placeholder="0.00"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="decimal-pad"
                  autoFocus
                />
                <Text style={[styles.helperText, { color: colors.mutedForeground }]}>
                  Enter the withdrawal amount
                </Text>
              </View>

              {/* Description Input */}
              <View style={styles.inputGroup}>
                <Label>Description (Optional)</Label>
                <Input
                  placeholder="Enter a description for this withdrawal"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={3}
                  style={{ height: 80, textAlignVertical: 'top', paddingTop: 12 }}
                />
              </View>

              {/* Action Buttons */}
              <View style={styles.buttonGroup}>
                <Button
                  onPress={handleWithdraw}
                  loading={loading}
                  disabled={loading || !!success}
                  variant="destructive"
                  fullWidth
                  size="lg"
                  style={styles.withdrawButton}
                >
                  <Ionicons name="checkmark-circle" size={20} color={colors.destructiveForeground} />
                  <Text style={[styles.buttonText, { color: colors.destructiveForeground }]}>
                    Confirm Withdrawal
                  </Text>
                </Button>

                <Button
                  variant="outline"
                  onPress={() => router.back()}
                  disabled={loading}
                  fullWidth
                  size="lg"
                >
                  Cancel
                </Button>
              </View>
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
    padding: Spacing.lg,
  },
  content: {
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
  },
  card: {
    width: '100%',
  },
  cardHeader: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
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
    paddingHorizontal: Spacing.md,
  },
  balanceInfo: {
    padding: Spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  balanceLabel: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  helperText: {
    fontSize: 12,
    marginTop: Spacing.xs,
  },
  buttonGroup: {
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  withdrawButton: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
