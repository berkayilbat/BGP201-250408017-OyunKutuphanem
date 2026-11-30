import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import type { GameSummary } from '../types';

export interface GameCardProps {
  game: GameSummary;
  rank?: number;
  onPress: (game: GameSummary) => void;
}

function formatReleaseYear(released: string | null): string {
  if (!released) {
    return 'Tarih yok';
  }
  return released.slice(0, 4);
}

export function GameCard({ game, rank, onPress }: GameCardProps) {
  const genreNames = game.genres.map((genre) => genre.name).join(' • ');
  const releaseYear = formatReleaseYear(game.released);
  const isHighMetacritic = (game.metacritic ?? 0) >= 90;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(game)}
    >
      <View style={styles.imageWrapper}>
        {game.background_image ? (
          <Image
            source={{ uri: game.background_image }}
            style={styles.coverImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.imageFallback}>
            <Ionicons
              name="game-controller-outline"
              size={36}
              color={COLORS.textMuted}
            />
          </View>
        )}

        {rank !== undefined ? (
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>#{rank}</Text>
          </View>
        ) : null}

        {game.metacritic !== null ? (
          <View
            style={[
              styles.metacriticBadge,
              isHighMetacritic
                ? styles.metacriticHigh
                : styles.metacriticMedium,
            ]}
          >
            <Text style={styles.metacriticText}>MC {game.metacritic}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.body}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>
            {game.name}
          </Text>
          {game.rating !== null && game.rating > 0 ? (
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>★ {game.rating.toFixed(1)}</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.meta} numberOfLines={1}>
          {releaseYear}
          {genreNames ? ` • ${genreNames}` : ''}
        </Text>

        {game.shortDescription ? (
          <Text style={styles.description} numberOfLines={2}>
            {game.shortDescription}
          </Text>
        ) : null}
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
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.85,
  },
  imageWrapper: {
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.surfaceElevated,
  },
  imageFallback: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  rankText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '800',
  },
  metacriticBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  metacriticHigh: {
    backgroundColor: COLORS.success,
  },
  metacriticMedium: {
    backgroundColor: COLORS.warning,
  },
  metacriticText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.xs,
    fontWeight: '800',
  },
  body: {
    padding: SPACING.md,
    gap: SPACING.xs,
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
  description: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: LINE_HEIGHTS.sm,
    marginTop: SPACING.xs,
  },
});
