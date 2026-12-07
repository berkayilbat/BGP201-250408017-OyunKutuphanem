import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { useDebounce } from '../hooks/useDebounce';
import { searchGames } from '../services/api';
import { GameCard } from '../components/GameCard';
import { EmptyView, ErrorView, LoadingView } from '../components/StateView';
import type { GameSummary } from '../types';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type SearchScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface ScoreFilterOption {
  label: string;
  minScore: number | undefined;
}

const SCORE_FILTERS: ScoreFilterOption[] = [
  { label: 'Tümü', minScore: undefined },
  { label: 'MC 90+', minScore: 90 },
  { label: 'MC 85+', minScore: 85 },
  { label: 'MC 80+', minScore: 80 },
];

export default function SearchScreen({ navigation }: SearchScreenProps) {
  const [query, setQuery] = useState('');
  const [minMetacritic, setMinMetacritic] = useState<number | undefined>(
    undefined
  );
  const [results, setResults] = useState<GameSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, 400);

  const runSearch = useCallback(
    async (isPullRefresh = false) => {
      if (isPullRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setErrorMessage(null);

      try {
        const data = await searchGames(debouncedQuery, minMetacritic);
        setResults(data);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Arama yapılırken beklenmeyen bir hata oluştu.';
        setErrorMessage(message);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [debouncedQuery, minMetacritic]
  );

  useEffect(() => {
    void runSearch();
  }, [runSearch]);

  const handleOpenDetail = (game: GameSummary) => {
    navigation.navigate('GameDetail', {
      gameId: game.id,
      gameName: game.name,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Oyun ara... (Örn: Witcher, Portal, BioShock)"
            placeholderTextColor={COLORS.textMuted}
            returnKeyType="search"
            autoCorrect={false}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')}>
              <Ionicons
                name="close-circle"
                size={18}
                color={COLORS.textMuted}
              />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.filterRow}>
          {SCORE_FILTERS.map((filter) => {
            const isSelected = filter.minScore === minMetacritic;
            return (
              <Pressable
                key={filter.label}
                style={[
                  styles.filterPill,
                  isSelected && styles.filterPillActive,
                ]}
                onPress={() => setMinMetacritic(filter.minScore)}
              >
                <Text
                  style={[
                    styles.filterText,
                    isSelected && styles.filterTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.resultCount}>
          {debouncedQuery.trim()
            ? `"${debouncedQuery.trim()}" için ${results.length} sonuç`
            : `Önerilen ${results.length} oyun listeleniyor`}
        </Text>
      </View>

      {isLoading ? (
        <LoadingView message="Oyunlar aranıyor..." />
      ) : errorMessage ? (
        <ErrorView
          title="Arama Başarısız"
          message={errorMessage}
          onRetry={() => void runSearch()}
        />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          initialNumToRender={10}
          keyboardShouldPersistTaps="handled"
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => void runSearch(true)}
              tintColor={COLORS.primary}
              colors={[COLORS.primary]}
            />
          }
          ListEmptyComponent={
            <EmptyView
              title="Sonuç Bulunamadı"
              message="Farklı bir oyun adı deneyebilir veya Metacritic puan filtresini temizleyebilirsin."
            />
          }
          renderItem={({ item }) => (
            <GameCard game={item} onPress={handleOpenDetail} />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  controls: {
    padding: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  filterPill: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  filterPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  filterTextActive: {
    color: COLORS.textPrimary,
  },
  resultCount: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
  listContent: {
    padding: SPACING.md,
    paddingTop: SPACING.xs,
    flexGrow: 1,
  },
  separator: {
    height: SPACING.md,
  },
});
