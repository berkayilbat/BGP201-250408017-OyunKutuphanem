import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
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
import {
  addLibraryItem,
  deleteLibraryItem,
  fetchLibraryItemByGameId,
  updateLibraryItem,
} from '../services/libraryService';
import { useAuth } from '../hooks/useAuth';
import { ErrorView, LoadingView } from '../components/StateView';
import { LibraryReviewForm } from '../components/LibraryReviewForm';
import type { LibraryFormValues } from '../components/LibraryReviewForm';
import type { GameDetail, UserLibraryItem } from '../types';
import type { RootStackParamList } from '../navigation/types';

type GameDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'GameDetail'
>;

export default function GameDetailScreen({ route }: GameDetailScreenProps) {
  const { gameId, gameName } = route.params;
  const { user } = useAuth();

  const [game, setGame] = useState<GameDetail | null>(null);
  const [libraryItem, setLibraryItem] = useState<UserLibraryItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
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
        const existing = user
          ? await fetchLibraryItemByGameId(user.uid, gameId)
          : null;

        if (gameId <= 0) {
          setGame({
            id: gameId,
            slug: (existing?.name ?? gameName).toLowerCase(),
            name: existing?.name ?? gameName,
            released: existing?.released ?? null,
            background_image: existing?.backgroundImage ?? null,
            rating: null,
            ratings_count: 0,
            metacritic: null,
            genres: (existing?.genres ?? []).map((g, idx) => ({
              id: idx,
              name: g,
              slug: g.toLowerCase(),
            })),
            description_raw:
              'Bu oyun kütüphanene manuel olarak eklendi. Yukarıdaki alandan puanını, durumunu veya kişisel notunu güncelleyebilirsin.',
            playtime: 0,
          });
        } else {
          const detail = await fetchGameDetail(gameId);
          setGame(detail);
        }
        setLibraryItem(existing);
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
    [gameId, user]
  );

  useEffect(() => {
    void loadDetail();
  }, [loadDetail]);

  const handleSaveLibraryItem = async (values: LibraryFormValues) => {
    if (!user) {
      return;
    }

    setIsSaving(true);
    try {
      if (libraryItem?.id) {
        await updateLibraryItem(libraryItem.id, values, user.uid);
        setLibraryItem({ ...libraryItem, ...values });
        Alert.alert('Güncellendi', 'Kütüphane kaydın başarıyla güncellendi.');
      } else {
        const created = await addLibraryItem({
          uid: user.uid,
          gameId,
          name: game?.name ?? gameName,
          backgroundImage: game?.background_image ?? null,
          released: game?.released ?? null,
          genres: game?.genres.map((item) => item.name) ?? [],
          ...values,
        });
        setLibraryItem(created);
        Alert.alert('Kaydedildi', 'Oyun kişisel kütüphanene eklendi.');
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Kayıt sırasında hata oluştu.';
      Alert.alert('Hata', message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteLibraryItem = async () => {
    if (!libraryItem?.id) {
      return;
    }

    setIsSaving(true);
    try {
      await deleteLibraryItem(libraryItem.id, user?.uid);
      setLibraryItem(null);
      Alert.alert('Silindi', 'Oyun kütüphanenden kaldırıldı.');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Silme sırasında hata oluştu.';
      Alert.alert('Hata', message);
    } finally {
      setIsSaving(false);
    }
  };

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
      </View>

      <LibraryReviewForm
        existingItem={libraryItem}
        isSaving={isSaving}
        onSave={handleSaveLibraryItem}
        onDelete={handleDeleteLibraryItem}
      />

      <View style={styles.summaryCard}>
        <Text style={styles.sectionTitle}>Oyun Bilgileri</Text>
        <Text style={styles.summaryText}>
          {game?.description_raw || 'Bu oyun için açıklama bulunamadı.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md, gap: SPACING.md },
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
  title: { flex: 1, color: COLORS.textPrimary, fontSize: FONT_SIZES.xl, fontWeight: '800' },
  metacriticBadge: {
    backgroundColor: COLORS.success,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  metacriticText: { color: COLORS.background, fontSize: FONT_SIZES.sm, fontWeight: '800' },
  meta: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm },
  rating: { color: COLORS.warning, fontSize: FONT_SIZES.md, fontWeight: '700' },
  infoLine: { color: COLORS.accent, fontSize: FONT_SIZES.xs, fontWeight: '600' },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  sectionTitle: { color: COLORS.textPrimary, fontSize: FONT_SIZES.md, fontWeight: '700' },
  summaryText: { color: COLORS.textSecondary, fontSize: FONT_SIZES.sm, lineHeight: LINE_HEIGHTS.md },
});
