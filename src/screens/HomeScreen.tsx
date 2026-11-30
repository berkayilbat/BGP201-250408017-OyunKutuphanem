import React, { useCallback, useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  COLORS,
  FONT_SIZES,
  LINE_HEIGHTS,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { fetchPopularGames, getActiveApiSource } from '../services/api';
import { GameCard } from '../components/GameCard';
import { ErrorView, LoadingView } from '../components/StateView';
import type { GameSummary } from '../types';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const apiSource = getActiveApiSource();

  const loadGames = useCallback(async (isPullRefresh = false) => {
    if (isPullRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setErrorMessage(null);

    try {
      const fetchedGames = await fetchPopularGames();
      setGames(fetchedGames);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Oyunlar alınırken beklenmeyen bir hata oluştu.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadGames();
  }, [loadGames]);

  const handleOpenDetail = (game: GameSummary) => {
    navigation.navigate('GameDetail', {
      gameId: game.id,
      gameName: game.name,
    });
  };

  if (isLoading && games.length === 0) {
    return (
      <View style={styles.container}>
        <LoadingView message="Popüler oyunlar yükleniyor..." />
      </View>
    );
  }

  if (errorMessage && games.length === 0) {
    return (
      <View style={styles.container}>
        <ErrorView
          title="Oyunlar Yüklenemedi"
          message={errorMessage}
          onRetry={() => void loadGames()}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={() => void loadGames(true)}
          tintColor={COLORS.primary}
          colors={[COLORS.primary]}
        />
      }
    >
      <Text style={styles.heading}>Oyun Kütüphanem</Text>
      <Text style={styles.subheading}>
        Keşfet, listele, puanla ve kişisel oyun yorumlarını arşivle.
      </Text>

      <View style={styles.statusRow}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>API: {apiSource}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{games.length} Popüler Oyun</Text>
        </View>
      </View>

      {errorMessage ? (
        <View style={styles.inlineError}>
          <Text style={styles.inlineErrorText}>{errorMessage}</Text>
        </View>
      ) : null}

      <Text style={styles.sectionTitle}>Popüler Oyunlar</Text>
      {games.map((game) => (
        <GameCard key={game.id} game={game} onPress={handleOpenDetail} />
      ))}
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
  heading: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
  },
  subheading: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    lineHeight: LINE_HEIGHTS.md,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  statusBadge: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  statusText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  inlineError: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
  },
  inlineErrorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.xs,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
});
