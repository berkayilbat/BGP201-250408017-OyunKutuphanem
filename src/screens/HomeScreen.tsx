import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  RefreshControl,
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
import { fetchTopMetacriticGames, getActiveApiSource } from '../services/api';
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
      const fetchedGames = await fetchTopMetacriticGames(100);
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
        <LoadingView message="Metacritic Top 100 oyunlar yükleniyor..." />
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
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={games}
      keyExtractor={(item) => String(item.id)}
      initialNumToRender={10}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={() => void loadGames(true)}
          tintColor={COLORS.primary}
          colors={[COLORS.primary]}
        />
      }
      ListHeaderComponent={
        <View style={styles.headerBlock}>
          <Text style={styles.heading}>Metacritic Top 100</Text>
          <Text style={styles.subheading}>
            En yüksek Metacritic puanına sahip 100 oyun, puana göre sıralı.
          </Text>

          <View style={styles.statusRow}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{apiSource}</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{games.length} Oyun</Text>
            </View>
          </View>

          {errorMessage ? (
            <View style={styles.inlineError}>
              <Text style={styles.inlineErrorText}>{errorMessage}</Text>
            </View>
          ) : null}
        </View>
      }
      renderItem={({ item, index }) => (
        <GameCard game={item} rank={index + 1} onPress={handleOpenDetail} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
  },
  headerBlock: {
    gap: SPACING.sm,
    marginBottom: SPACING.md,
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
  separator: {
    height: SPACING.md,
  },
});
