import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { fetchGameDetail } from '../services/api';
import { ErrorView, LoadingView } from '../components/StateView';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';
import type { GameDetail } from '../types';
import type { RootStackParamList } from '../navigation/types';

type GameDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'GameDetail'
>;

export default function GameDetailScreen({ route }: GameDetailScreenProps) {
  const { gameId, gameName } = route.params;
  const [game, setGame] = useState<GameDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadDetail = useCallback(
    async (isPullRefresh = false) => {
      if (isPullRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setErrorMessage(null);

      try {
        const detail = await fetchGameDetail(gameId);
        setGame(detail);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Oyun detayları alınırken beklenmeyen bir hata oluştu.';
        setErrorMessage(message);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [gameId]
  );

  useEffect(() => {
    void loadDetail();
  }, [loadDetail]);

  if (isLoading && !game) {
    return (
      <View style={styles.container}>
        <LoadingView message="Oyun detayları yükleniyor..." />
      </View>
    );
  }

  if (errorMessage && !game) {
    return (
      <View style={styles.container}>
        <ErrorView
          title="Oyun Detayı Yüklenemedi"
          message={errorMessage}
          onRetry={() => void loadDetail()}
        />
      </View>
    );
  }

  const genresText = game?.genres.map((item) => item.name).join(' • ') ?? '';
  const platformsText =
    game?.platforms?.map((item) => item.platform.name).join(', ') ?? '';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={() => void loadDetail(true)}
          tintColor={COLORS.primary}
          colors={[COLORS.primary]}
        />
      }
    >
      {game?.background_image ? (
        <Image
          source={{ uri: game.background_image }}
          style={styles.coverImage}
          resizeMode="cover"
        />
      ) : null}

      <View style={styles.heroCard}>
        <View style={styles.heroHeader}>
          <Text style={styles.title}>{game?.name ?? gameName}</Text>
          {game?.metacritic ? (
            <View style={styles.metacriticBadge}>
              <Text style={styles.metacriticText}>MC {game.metacritic}</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.meta}>
          {game?.released ? `Çıkış: ${game.released}` : 'Çıkış tarihi yok'}
          {genresText ? ` • ${genresText}` : ''}
        </Text>

        {game?.rating !== null && game?.rating !== undefined && game.rating > 0 ? (
          <Text style={styles.rating}>
            Oyuncu Puanı: ★ {game.rating.toFixed(1)} / 5
          </Text>
        ) : null}

        {platformsText ? (
          <Text style={styles.infoLine}>Platform: {platformsText}</Text>
        ) : null}

        {game?.developer ? (
          <Text style={styles.infoLine}>
            Geliştirici: {game.developer}
            {game.publisher ? ` • Yayıncı: ${game.publisher}` : ''}
          </Text>
        ) : null}
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Oyun Bilgileri</Text>
        <Text style={styles.summaryText}>
          {game?.description_raw || 'Bu oyun için açıklama bulunamadı.'}
        </Text>
      </View>

      <SprintPlaceholderCard
        badge="Hafta 12 Hedefi"
        title="Kütüphaneye Ekleme & Firestore Kaydı"
        description="Hafta 12 atölyesinde bu ekrandan oyunu Oynanacak, Devam Ediyor veya Bitti listene ekleyip puan ve yorumunu Firestore veritabanına kaydedebileceksin."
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
  coverImage: {
    width: '100%',
    height: 190,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surfaceElevated,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  title: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
  },
  metacriticBadge: {
    backgroundColor: COLORS.success,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  metacriticText: {
    color: COLORS.background,
    fontSize: FONT_SIZES.sm,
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
  infoLine: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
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
