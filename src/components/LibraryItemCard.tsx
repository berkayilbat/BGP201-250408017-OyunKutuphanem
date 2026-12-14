import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import type { LibraryStatus, UserLibraryItem } from '../types';

export interface LibraryItemCardProps {
  item: UserLibraryItem;
  onPress: (item: UserLibraryItem) => void;
  onToggleFavorite: (item: UserLibraryItem) => void;
  onChangeStatus: (item: UserLibraryItem, nextStatus: LibraryStatus) => void;
  onDelete: (item: UserLibraryItem) => void;
}

const STATUS_BUTTONS: Array<{ key: LibraryStatus; label: string }> = [
  { key: 'plan_to_play', label: 'Oynanacak' },
  { key: 'playing', label: 'Devam' },
  { key: 'completed', label: 'Bitti' },
];

export function LibraryItemCard({
  item,
  onPress,
  onToggleFavorite,
  onChangeStatus,
  onDelete,
}: LibraryItemCardProps) {
  const year = item.released ? item.released.slice(0, 4) : 'Yeni Kayıt';
  const genresText = item.genres.join(' • ');

  const confirmRemove = () => {
    Alert.alert(
      'Kütüphaneden Çıkar',
      `"${item.name}" kütüphanenden silinsin mi?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => onDelete(item),
        },
      ]
    );
  };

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

          <Pressable
            hitSlop={8}
            onPress={() => onToggleFavorite(item)}
          >
            <Ionicons
              name={item.isFavorite ? 'heart' : 'heart-outline'}
              size={20}
              color={item.isFavorite ? COLORS.danger : COLORS.textMuted}
            />
          </Pressable>

          <Pressable hitSlop={8} onPress={confirmRemove}>
            <Ionicons
              name="trash-outline"
              size={19}
              color={COLORS.danger}
            />
          </Pressable>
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

      <View style={styles.quickStatusRow}>
        {STATUS_BUTTONS.map((btn) => {
          const active = item.status === btn.key;
          return (
            <Pressable
              key={btn.key}
              style={[styles.statusChip, active && styles.statusChipActive]}
              onPress={() => {
                if (!active) {
                  onChangeStatus(item, btn.key);
                }
              }}
            >
              <Text
                style={[
                  styles.statusChipText,
                  active && styles.statusChipTextActive,
                ]}
              >
                {btn.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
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
    opacity: 0.9,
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
  quickStatusRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginTop: SPACING.sm,
  },
  statusChip: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  statusChipActive: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primary,
  },
  statusChipText: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  statusChipTextActive: {
    color: COLORS.primary,
  },
});
