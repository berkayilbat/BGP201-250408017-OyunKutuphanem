import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';

export interface LoadingViewProps {
  message?: string;
}

export function LoadingView({
  message = 'Veriler yükleniyor...',
}: LoadingViewProps) {
  return (
    <View style={styles.centerContainer}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.loadingText}>{message}</Text>
    </View>
  );
}

export interface ErrorViewProps {
  title?: string;
  message: string;
  onRetry: () => void;
}

export function ErrorView({
  title = 'Bir hata oluştu',
  message,
  onRetry,
}: ErrorViewProps) {
  return (
    <View style={styles.centerContainer}>
      <View style={styles.errorCard}>
        <Ionicons
          name="alert-circle-outline"
          size={40}
          color={COLORS.danger}
        />
        <Text style={styles.errorTitle}>{title}</Text>
        <Text style={styles.errorMessage}>{message}</Text>
        <Pressable
          style={({ pressed }) => [
            styles.retryButton,
            pressed && styles.retryButtonPressed,
          ]}
          onPress={onRetry}
        >
          <Ionicons name="refresh" size={18} color={COLORS.textPrimary} />
          <Text style={styles.retryButtonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    </View>
  );
}

export interface EmptyViewProps {
  title: string;
  message: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export function EmptyView({
  title,
  message,
  iconName = 'search-outline',
}: EmptyViewProps) {
  return (
    <View style={styles.centerContainer}>
      <View style={styles.errorCard}>
        <Ionicons name={iconName} size={38} color={COLORS.textMuted} />
        <Text style={styles.errorTitle}>{title}</Text>
        <Text style={styles.errorMessage}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  errorCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  errorTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    textAlign: 'center',
  },
  errorMessage: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: LINE_HEIGHTS.md,
    textAlign: 'center',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.xs,
  },
  retryButtonPressed: {
    opacity: 0.85,
  },
  retryButtonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});
