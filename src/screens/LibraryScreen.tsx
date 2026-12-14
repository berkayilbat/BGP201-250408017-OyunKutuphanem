import React, { useCallback, useMemo, useState } from 'react';
import { Alert, RefreshControl, SectionList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS, FONT_SIZES, RADIUS, SPACING } from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import { addLibraryItem, deleteLibraryItem, fetchUserLibrary, updateLibraryItem } from '../services/libraryService';
import { AddLibraryGameModal } from '../components/AddLibraryGameModal';
import type { NewLibraryGameInput } from '../components/AddLibraryGameModal';
import { LibraryFilterBar } from '../components/LibraryFilterBar';
import type { LibraryFilterKey } from '../components/LibraryFilterBar';
import { LibraryItemCard } from '../components/LibraryItemCard';
import { EmptyView, ErrorView, LoadingView } from '../components/StateView';
import type { LibraryStatus, UserLibraryItem } from '../types';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type LibraryScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Library'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface LibrarySection {
  status: LibraryStatus;
  title: string;
  data: UserLibraryItem[];
}

const SECTION_META: Array<{ status: LibraryStatus; title: string }> = [
  { status: 'playing', title: 'Devam Ediyor' },
  { status: 'plan_to_play', title: 'Oynanacak' },
  { status: 'completed', title: 'Bitti' },
];

export default function LibraryScreen({ navigation }: LibraryScreenProps) {
  const { user } = useAuth();
  const [items, setItems] = useState<UserLibraryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<LibraryFilterKey>('all');
  const [searchText, setSearchText] = useState('');
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const loadLibrary = useCallback(async (isPullRefresh = false) => {
    if (!user) {
      setItems([]);
      setIsLoading(false);
      return;
    }
    if (isPullRefresh) setIsRefreshing(true);
    else setIsLoading(true);
    setErrorMessage(null);

    try {
      setItems(await fetchUserLibrary(user.uid));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Kütüphane kayıtları yüklenemedi.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      void loadLibrary();
    }, [loadLibrary])
  );

  const handleAddGame = async (values: NewLibraryGameInput) => {
    if (!user) {
      return;
    }

    setIsAdding(true);
    try {
      const genres = values.genre
        ? values.genre
            .split(',')
            .map((g) => g.trim())
            .filter(Boolean)
        : [];

      const created = await addLibraryItem({
        uid: user.uid,
        gameId: -Date.now(),
        name: values.name,
        backgroundImage: null,
        released: new Date().toISOString().slice(0, 10),
        genres,
        status: values.status,
        isFavorite: values.isFavorite,
        personalRating: values.personalRating,
        personalNote: values.personalNote,
      });
      setItems((prev) => [created, ...prev]);
      setIsAddModalVisible(false);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Oyun eklenemedi.';
      Alert.alert('Hata', msg);
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleFavorite = async (item: UserLibraryItem) => {
    if (!item.id) return;
    const nextFav = !item.isFavorite;
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === item.id ? { ...entry, isFavorite: nextFav } : entry
      )
    );
    try {
      await updateLibraryItem(item.id, { isFavorite: nextFav }, item.uid);
    } catch {
      void loadLibrary();
    }
  };

  const handleChangeStatus = async (
    item: UserLibraryItem,
    nextStatus: LibraryStatus
  ) => {
    if (!item.id) return;
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === item.id ? { ...entry, status: nextStatus } : entry
      )
    );
    try {
      await updateLibraryItem(item.id, { status: nextStatus }, item.uid);
    } catch {
      void loadLibrary();
    }
  };

  const handleDeleteItem = async (item: UserLibraryItem) => {
    if (!item.id) return;
    setItems((prev) => prev.filter((entry) => entry.id !== item.id));
    try {
      await deleteLibraryItem(item.id, item.uid);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Oyun silinemedi.';
      Alert.alert('Hata', msg);
      void loadLibrary();
    }
  };

  const sections = useMemo<LibrarySection[]>(() => {
    const normalizedQuery = searchText.trim().toLowerCase();

    const filtered = items.filter((item) => {
      if (activeFilter === 'favorites' && !item.isFavorite) return false;
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'favorites' &&
        item.status !== activeFilter
      ) {
        return false;
      }
      if (normalizedQuery) {
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.personalNote.toLowerCase().includes(normalizedQuery)
        );
      }
      return true;
    });

    return SECTION_META.map((section) => ({
      status: section.status,
      title: section.title,
      data: filtered.filter((item) => item.status === section.status),
    })).filter((section) => section.data.length > 0);
  }, [items, activeFilter, searchText]);

  const handleOpenDetail = (item: UserLibraryItem) => {
    navigation.navigate('GameDetail', {
      gameId: item.gameId,
      gameName: item.name,
    });
  };

  return (
    <View style={styles.container}>
      <LibraryFilterBar
        searchText={searchText}
        onChangeSearch={setSearchText}
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
        onPressAdd={() => setIsAddModalVisible(true)}
      />

      {isLoading && items.length === 0 ? (
        <LoadingView message="Kütüphanen yükleniyor..." />
      ) : errorMessage && items.length === 0 ? (
        <ErrorView
          title="Kütüphane Yüklenemedi"
          message={errorMessage}
          onRetry={() => void loadLibrary()}
        />
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id ?? String(item.gameId)}
          contentContainerStyle={styles.listContent}
          stickySectionHeadersEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => void loadLibrary(true)}
              tintColor={COLORS.primary}
              colors={[COLORS.primary]}
            />
          }
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{section.data.length}</Text>
              </View>
            </View>
          )}
          renderItem={({ item }) => (
            <LibraryItemCard
              item={item}
              onPress={handleOpenDetail}
              onToggleFavorite={(target) => void handleToggleFavorite(target)}
              onChangeStatus={(target, next) =>
                void handleChangeStatus(target, next)
              }
              onDelete={(target) => void handleDeleteItem(target)}
            />
          )}
          ListEmptyComponent={
            <EmptyView
              iconName="library-outline"
              title="Kayıt Bulunamadı"
              message="Sağ üstteki + Ekle butonuyla veya Keşfet/Ara sekmesinden oyun ekleyebilirsin."
            />
          }
        />
      )}

      <AddLibraryGameModal
        visible={isAddModalVisible}
        isSaving={isAdding}
        onClose={() => setIsAddModalVisible(false)}
        onGoToSearch={() => navigation.navigate('Search')}
        onSubmit={handleAddGame}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  listContent: { padding: SPACING.md, paddingTop: SPACING.xs, flexGrow: 1 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  sectionTitle: { color: COLORS.textPrimary, fontSize: FONT_SIZES.lg, fontWeight: '700' },
  countBadge: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  countText: { color: COLORS.accent, fontSize: FONT_SIZES.xs, fontWeight: '700' },
  separator: { height: SPACING.sm },
  sectionGap: { height: SPACING.sm },
});
