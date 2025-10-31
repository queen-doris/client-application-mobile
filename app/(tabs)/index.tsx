import { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  RefreshControl,
  Platform,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, Spacing, BorderRadius, Shadows } from '@/constants/theme';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Alert, AlertDescription } from '@/components/ui/Alert';

// Transaction type matching web frontend
type Transaction = {
  id: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  description?: string;
  createdAt: string;
};

export default function DashboardScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [balance, setBalance] = useState(12500.75);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'deposits' | 'withdrawals'>('all');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isLowBalance = balance < 100;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (isRefreshing = false) => {
    if (isRefreshing) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    
    try {
      // TODO: Replace with actual API calls
      // const [balanceRes, transactionsRes] = await Promise.all([
      //   apiService.getBalance(),
      //   apiService.getTransactions()
      // ]);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      setBalance(12500.75);
      setTransactions([
        {
          id: '1',
          type: 'deposit',
          amount: 3000,
          status: 'completed',
          description: 'Salary Deposit',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          type: 'deposit',
          amount: 500,
          status: 'completed',
          description: 'Savings',
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: '3',
          type: 'withdrawal',
          amount: 250,
          status: 'completed',
          description: 'Emergency',
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ]);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const deposits = transactions.filter(t => t.type === 'deposit');
  const withdrawals = transactions.filter(t => t.type === 'withdrawal');
  const filteredTransactions =
    activeTab === 'deposits'
      ? deposits
      : activeTab === 'withdrawals'
      ? withdrawals
      : transactions;

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <ThemedText>Loading...</ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <ThemedText style={[styles.headerTitle, { color: colors.text }]}>
          Client Dashboard
        </ThemedText>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push('/profile')}
        >
          <Ionicons name="person-circle-outline" size={28} color={colors.text} />
        </TouchableOpacity>
      </View>

    <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl 
          refreshing={refreshing} 
          onRefresh={() => fetchData(true)} 
            colors={[colors.accent]}
            tintColor={colors.accent}
          />
        }
      >
        {/* Alerts */}
        {isLowBalance && (
          <Alert variant="warning" style={styles.alert}>
            <AlertDescription>
              Low balance alert: Your balance is below $100. Consider making a deposit.
            </AlertDescription>
          </Alert>
        )}

        {error && (
          <Alert variant="destructive" style={styles.alert}>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert variant="success" style={styles.alert}>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {/* Balance Card */}
        <Card variant="elevated" style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Ionicons name="wallet" size={24} color={colors.accent} />
            <ThemedText style={[styles.balanceLabel, { color: colors.mutedForeground }]}>
              Account Balance
            </ThemedText>
          </View>
          <ThemedText style={[styles.balanceAmount, { color: colors.success }]}>
            {formatCurrency(balance)}
          </ThemedText>
          
          <View style={styles.actionsRow}>
            <Button
              variant="default"
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/transactions/add')}
            >
              <Ionicons name="add-circle-outline" size={20} color={colors.primaryForeground} />
              <Text style={[styles.actionButtonText, { color: colors.primaryForeground }]}>
                Deposit
              </Text>
            </Button>

            <Button
              variant="outline"
              style={styles.actionButton}
              onPress={() => router.push('/transactions/withdraw')}
            >
              <Ionicons name="remove-circle-outline" size={20} color={colors.primary} />
              <Text style={[styles.actionButtonText, { color: colors.primary }]}>Withdraw</Text>
            </Button>
          </View>
        </Card>

        {/* Transaction Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              activeTab === 'all' && { ...styles.activeTab, backgroundColor: colors.accent },
            ]}
            onPress={() => setActiveTab('all')}
          >
            <Ionicons
              name="list"
              size={20}
              color={activeTab === 'all' ? colors.accentForeground : colors.text}
            />
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'all' ? colors.accentForeground : colors.text },
              ]}
            >
              All
            </Text>
            <Badge variant={activeTab === 'all' ? 'default' : 'secondary'} style={styles.tabBadge}>
              {transactions.length}
            </Badge>
            </TouchableOpacity>

            <TouchableOpacity 
            style={[
              styles.tab,
              activeTab === 'deposits' && { ...styles.activeTab, backgroundColor: colors.accent },
            ]}
            onPress={() => setActiveTab('deposits')}
          >
            <Ionicons
              name="arrow-down"
              size={20}
              color={activeTab === 'deposits' ? colors.accentForeground : colors.text}
            />
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'deposits' ? colors.accentForeground : colors.text },
              ]}
            >
              Deposits
            </Text>
            <Badge
              variant={activeTab === 'deposits' ? 'default' : 'secondary'}
              style={styles.tabBadge}
            >
              {deposits.length}
            </Badge>
            </TouchableOpacity>

            <TouchableOpacity 
            style={[
              styles.tab,
              activeTab === 'withdrawals' && {
                ...styles.activeTab,
                backgroundColor: colors.accent,
              },
            ]}
            onPress={() => setActiveTab('withdrawals')}
          >
            <Ionicons
              name="arrow-up"
              size={20}
              color={activeTab === 'withdrawals' ? colors.accentForeground : colors.text}
            />
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'withdrawals' ? colors.accentForeground : colors.text },
              ]}
            >
              Withdrawals
            </Text>
            <Badge
              variant={activeTab === 'withdrawals' ? 'default' : 'secondary'}
              style={styles.tabBadge}
            >
              {withdrawals.length}
            </Badge>
            </TouchableOpacity>
        </View>

        {/* Transactions Card */}
        <Card variant="elevated" style={styles.transactionsCard}>
          <View style={styles.transactionsHeader}>
            <Ionicons name="receipt-outline" size={20} color={colors.text} />
            <ThemedText style={[styles.transactionsTitle, { color: colors.text }]}>
              {activeTab === 'deposits'
                ? 'Deposits'
                : activeTab === 'withdrawals'
                ? 'Withdrawals'
                : 'All Transactions'}
            </ThemedText>
          </View>
          
          {filteredTransactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="document-text-outline" size={48} color={colors.mutedForeground} />
              <ThemedText style={[styles.emptyStateText, { color: colors.mutedForeground }]}>
                No transactions found
              </ThemedText>
            </View>
          ) : (
            filteredTransactions
              .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
              .map(transaction => (
                <View
                  key={transaction.id}
                  style={[styles.transactionItem, { borderBottomColor: colors.border }]}
                >
                  <View
                    style={[
                  styles.transactionIcon,
                      {
                        backgroundColor:
                          transaction.type === 'deposit' ? `${colors.success}20` : `${colors.destructive}20`,
                      },
                    ]}
                  >
                  <Ionicons 
                    name={transaction.type === 'deposit' ? 'arrow-down' : 'arrow-up'} 
                    size={18} 
                      color={transaction.type === 'deposit' ? colors.success : colors.destructive}
                    />
                  </View>

                  <View style={styles.transactionDetails}>
                    <View style={styles.transactionInfo}>
                      <Badge
                        variant={transaction.type === 'deposit' ? 'success' : 'secondary'}
                        style={styles.transactionTypeBadge}
                      >
                        {transaction.type}
                      </Badge>
                      <Text style={[styles.transactionDescription, { color: colors.text }]}>
                        {transaction.description || '-'}
                      </Text>
                      <Text style={[styles.transactionDate, { color: colors.mutedForeground }]}>
                        {formatDate(transaction.createdAt)}
                      </Text>
                    </View>

                    <View style={styles.transactionRight}>
                      <Text
                    style={[
                      styles.transactionAmount, 
                          {
                            color:
                              transaction.type === 'deposit' ? colors.success : colors.destructive,
                          },
                        ]}
                      >
                        {transaction.type === 'deposit' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </Text>
                      <Badge
                        variant={
                          transaction.status === 'completed'
                            ? 'default'
                            : transaction.status === 'failed'
                            ? 'destructive'
                            : 'secondary'
                        }
                        style={styles.statusBadge}
                      >
                        {transaction.status}
                      </Badge>
                    </View>
                  </View>
              </View>
            ))
          )}
        </Card>
      </ScrollView>
        </View>
  );
}

// Custom hook for theme
function useTheme() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  return { colors, colorScheme };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    ...Platform.select({
      ios: {
        paddingTop: 60,
      },
      android: {
        paddingTop: Spacing.xl,
      },
    }),
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  profileButton: {
    padding: Spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  alert: {
    marginBottom: Spacing.md,
  },
  balanceCard: {
    marginBottom: Spacing.lg,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  balanceLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: Spacing.lg,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.lg,
      backgroundColor: 'transparent',
    },
  activeTab: {
    ...Shadows.sm,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  tabBadge: {
    marginLeft: Spacing.xs,
  },
  transactionsCard: {
    marginBottom: Spacing.lg,
  },
  transactionsHeader: {
      flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  transactionsTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptyState: {
      alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyStateText: {
    marginTop: Spacing.md,
    fontSize: 14,
    },
    transactionItem: {
      flexDirection: 'row',
      alignItems: 'center',
    paddingVertical: Spacing.md,
      borderBottomWidth: 1,
    },
    transactionIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    marginRight: Spacing.md,
    },
    transactionDetails: {
      flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTypeBadge: {
    marginBottom: Spacing.xs,
  },
  transactionDescription: {
      fontSize: 16,
      fontWeight: '500',
      marginBottom: 2,
    },
    transactionDate: {
      fontSize: 12,
  },
  transactionRight: {
    alignItems: 'flex-end',
    },
    transactionAmount: {
      fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  statusBadge: {
    fontSize: 10,
    },
  });
