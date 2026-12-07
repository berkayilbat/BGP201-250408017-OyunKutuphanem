import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import type { UserLibraryItem } from '../types';

export interface LibraryItemCardProps {
  item: UserLibraryItem;
  onPress: (item: UserLibraryItem) => void;
}

export function LibraryItemCard({ item, onPress }: LibraryItemCardProps) {
  const year = item.released ? item.released.slice(0, 4) : 'Tarih yok';
  const genresText = item.genres.join(' • ');

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(item)}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.badges}>
          {item.personalRating !== null ? (
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>★ {item.personalRating}/5</Text>
            </View>
          ) : null}
          {item.isFavorite ? (
            <Ionicons name="heart" size={18} color={COLORS.danger} />
          ) : null}
        </View>
      </View>

      <Text style={styles.meta}>
        {year}
        {genresText ? ` • ${genresText}` : ''}
      </Text>

      {item.personalNote ? (
        <Text style={styles.note} numberOfLines={2}>
          "{item.personalNote}"
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  cardPressed: {
    opacity: 0.85,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  title: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  ratingBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  ratingText: {
    color: COLORS.warning,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  meta: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
  note: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: LINE_HEIGHTS.sm,
    fontStyle: 'italic',
    marginTop: SPACING.xs,
  },
});
