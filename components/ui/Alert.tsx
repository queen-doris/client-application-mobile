import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'default' | 'destructive' | 'success' | 'warning';
  style?: ViewStyle;
  title?: string;
}

export function Alert({ children, variant = 'default', style, title }: AlertProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const getAlertStyle = (): ViewStyle => {
    const variantStyles: { [key: string]: ViewStyle } = {
      default: {
        backgroundColor: colors.secondary,
        borderColor: colors.border,
      },
      destructive: {
        backgroundColor: `${colors.destructive}15`,
        borderColor: colors.destructive,
      },
      success: {
        backgroundColor: `${colors.success}15`,
        borderColor: colors.success,
      },
      warning: {
        backgroundColor: `${colors.warning}15`,
        borderColor: colors.warning,
      },
    };

    return {
      ...styles.alert,
      ...variantStyles[variant],
    };
  };

  const getIconName = () => {
    const iconMap: { [key: string]: any } = {
      default: 'information-circle',
      destructive: 'alert-circle',
      success: 'checkmark-circle',
      warning: 'warning',
    };
    return iconMap[variant];
  };

  const getIconColor = () => {
    const colorMap: { [key: string]: string } = {
      default: colors.text,
      destructive: colors.destructive,
      success: colors.success,
      warning: colors.warning,
    };
    return colorMap[variant];
  };

  return (
    <View style={[getAlertStyle(), style]}>
      <View style={styles.content}>
        <Ionicons name={getIconName()} size={20} color={getIconColor()} style={styles.icon} />
        <View style={styles.textContainer}>
          {title && (
            <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          )}
          {children}
        </View>
      </View>
    </View>
  );
}

export function AlertDescription({ children, style }: { children: React.ReactNode; style?: any }) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  return (
    <Text style={[styles.description, { color: colors.text }, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  alert: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    marginVertical: Spacing.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    marginRight: Spacing.sm,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
});

