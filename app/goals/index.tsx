import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { api } from '@/services/api';

interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  createdAt: string;
}

export default function GoalsScreen() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const fetchGoals = async () => {
    try {
      const response = await api.getGoals();
      if (response.data) {
        setGoals(response.data);
      }
    } catch (error) {
      console.error('Error fetching goals:', error);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchGoals();
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const renderGoalItem = ({ item }: { item: Goal }) => (
    <ThemedView style={styles.goalCard}>
      <View style={styles.goalHeader}>
        <ThemedText style={styles.goalTitle}>{item.title}</ThemedText>
        <ThemedText style={styles.goalAmount}>
          ${item.currentAmount.toFixed(2)} of ${item.targetAmount.toFixed(2)}
        </ThemedText>
      </View>
      
      <View style={styles.progressBar}>
        <View 
          style={[
            styles.progressFill, 
            { 
              width: `${calculateProgress(item.currentAmount, item.targetAmount)}%`,
              backgroundColor: colors.tint,
            }
          ]} 
        />
      </View>
      
      <View style={styles.goalFooter}>
        <ThemedText style={styles.goalDate}>
          Target: {new Date(item.targetDate).toLocaleDateString()}
        </ThemedText>
        <ThemedText style={styles.goalProgress}>
          {Math.round(calculateProgress(item.currentAmount, item.targetAmount))}%
        </ThemedText>
      </View>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen 
        options={{
          title: 'Savings Goals',
          headerRight: () => (
            <TouchableOpacity onPress={() => router.push('/goals/new')}>
              <Ionicons name="add" size={24} color={colors.tint} />
            </TouchableOpacity>
          ),
        }}
      />

      {goals.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="flag-outline" size={64} color={colors.icon} />
          <ThemedText style={styles.emptyStateTitle}>No Goals Yet</ThemedText>
          <ThemedText style={styles.emptyStateText}>
            Create your first savings goal to get started
          </ThemedText>
          <TouchableOpacity 
            style={[styles.addButton, { backgroundColor: colors.tint }]}
            onPress={() => router.push('/goals/new')}
          >
            <ThemedText style={styles.addButtonText}>Create Goal</ThemedText>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={goals}
          renderItem={renderGoalItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[colors.tint]}
              tintColor={colors.tint}
            />
          }
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  goalCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  goalAmount: {
    fontSize: 16,
    fontWeight: '500',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 4,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalDate: {
    fontSize: 14,
    opacity: 0.7,
  },
  goalProgress: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 24,
  },
  addButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});
