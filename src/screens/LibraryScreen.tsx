import React, { useMemo, useState } from 'react';
import {
  Pressable,
  SectionList,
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
import { SAMPLE_LIBRARY_ITEMS } from '../constants/mockLibrary';
import { LibraryItemCard } from '../components/LibraryItemCard';
import { EmptyView } from '../components/StateView';
import type { LibraryStatus, UserLibraryItem } from '../types';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type LibraryScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Library'>,
  NativeStackScreenProps<RootStackParamList>
>;

type LibraryFilterKey = 'all' | LibraryStatus | 'favorites';

interface LibraryFilterOption {
  key: LibraryFilterKey;
  label: string;
}

interface LibrarySection {
  status: LibraryStatus;
  title: string;
  data: UserLibraryItem[];
}

const LIBRARY_FILTERS: LibraryFilterOption[] = [
  { key: 'all', label: 'Tümü' },
  { key: 'playing', label: 'Devam Ediyor' },
  { key: 'plan_to_play', label: 'Oynanacak' },
  { key: 'completed', label: 'Bitti' },
  { key: 'favorites', label: 'Favoriler' },
];

const SECTION_META: Array<{ status: LibraryStatus; title: string }> = [
  { status: 'playing', title: 'Devam Ediyor' },
  { status: 'plan_to_play', title: 'Oynanacak' },
  { status: 'completed', title: 'Bitti' },
];

export default function LibraryScreen({ navigation }: LibraryScreenProps) {
  const [activeFilter, setActiveFilter] = useState<LibraryFilterKey>('all');
  const [searchText, setSearchText] = useState('');

  const sections = useMemo<LibrarySection[]>(() => {
    const normalizedQuery = searchText.trim().toLowerCase();

    const filtered = SAMPLE_LIBRARY_ITEMS.filter((item) => {
      if (activeFilter === 'favorites' && !item.isFavorite) {
        return false;
      }
      if (
        activeFilter !== 'all' &&
        activeFilter !== 'favorites' &&
        item.status !== activeFilter
      ) {
        return false;
      }
      if (normalizedQuery) {
        const inName = item.name.toLowerCase().includes(normalizedQuery);
        const inNote = item.personalNote.toLowerCase().includes(normalizedQuery);
        return inName || inNote;
      }
      return true;
    });

    return SECTION_META.map((section) => ({
      status: section.status,
      title: section.title,
      data: filtered.filter((item) => item.status === section.status),
    })).filter((section) => section.data.length > 0);
  }, [activeFilter, searchText]);

  const handleOpenDetail = (item: UserLibraryItem) => {
    navigation.navigate('GameDetail', {
      gameId: item.gameId,
      gameName: item.name,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Kütüphanemde ara..."
            placeholderTextColor={COLORS.textMuted}
            autoCorrect={false}
          />
          {searchText.length > 0 ? (
            <Pressable onPress={() => setSearchText('')}>
              <Ionicons
                name="close-circle"
                size={18}
                color={COLORS.textMuted}
              />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.tabRow}>
          {LIBRARY_FILTERS.map((tab) => {
            const isSelected = tab.key === activeFilter;
            return (
              <Pressable
                key={tab.key}
                style={[styles.tabPill, isSelected && styles.tabPillActive]}
                onPress={() => setActiveFilter(tab.key)}
              >
                <Text
                  style={[styles.tabText, isSelected && styles.tabTextActive]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id ?? String(item.gameId)}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        SectionSeparatorComponent={() => <View style={styles.sectionGap} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{section.data.length}</Text>
            </View>
          </View>
        )}
        renderItem={({ item }) => (
          <LibraryItemCard item={item} onPress={handleOpenDetail} />
        )}
        ListEmptyComponent={
          <EmptyView
            iconName="library-outline"
            title="Kayıt Bulunamadı"
            message="Seçili filtreye veya aramaya uygun oyun kütüphanende bulunmuyor."
          />
        }
      />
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
    paddingVertical: SPACING.sm,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
  },
  tabRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  tabPill: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  tabPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  tabTextActive: {
    color: COLORS.textPrimary,
  },
  listContent: {
    padding: SPACING.md,
    paddingTop: SPACING.xs,
    flexGrow: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
  },
  countBadge: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  countText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '700',
  },
  separator: {
    height: SPACING.sm,
  },
  sectionGap: {
    height: SPACING.sm,
  },
});
