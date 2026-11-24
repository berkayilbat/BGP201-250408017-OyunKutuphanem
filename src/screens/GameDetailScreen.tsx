import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { PREVIEW_GAMES } from '../constants/mockPreview';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';
import type { RootStackParamList } from '../navigation/types';

type GameDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'GameDetail'
>;

export default function GameDetailScreen({ route }: GameDetailScreenProps) {
  const { gameId, gameName } = route.params;
  const preview = PREVIEW_GAMES.find((item) => item.id === gameId);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.heroCard}>
        <Text style={styles.title}>{gameName}</Text>
        <Text style={styles.meta}>
          RAWG ID: #{gameId}
          {preview ? ` • ${preview.year} • ${preview.genre}` : ''}
        </Text>
        {preview ? (
          <Text style={styles.rating}>Genel Puan: ★ {preview.rating}</Text>
        ) : null}
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Oyun Özeti</Text>
        <Text style={styles.summaryText}>
          {preview?.summary ??
            'Hafta 10 itibarıyla bu alan RAWG API detay uç noktasından doldurulacaktır.'}
        </Text>
      </View>

      <SprintPlaceholderCard
        badge="Hafta 9 & 12 Hedefi"
        title="Puanlama, Yorum Formu ve Firestore Kaydı"
        description="Hafta 9'da doğrulamalı kişisel yorum/puanlama formu eklenecek, Hafta 12'de bu kayıtlar kullanıcının Firestore koleksiyonuna yazılacaktır."
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  meta: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  rating: {
    color: COLORS.warning,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  summaryText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: LINE_HEIGHTS.md,
  },
});
