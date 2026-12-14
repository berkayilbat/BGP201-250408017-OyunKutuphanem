import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import type { LibraryStatus } from '../types';

export type LibraryFilterKey = 'all' | LibraryStatus | 'favorites';

interface LibraryFilterOption {
  key: LibraryFilterKey;
  label: string;
}

const LIBRARY_FILTERS: LibraryFilterOption[] = [
  { key: 'all', label: 'Tümü' },
  { key: 'playing', label: 'Devam Ediyor' },
  { key: 'plan_to_play', label: 'Oynanacak' },
  { key: 'completed', label: 'Bitti' },
  { key: 'favorites', label: 'Favoriler' },
];

export interface LibraryFilterBarProps {
  searchText: string;
  onChangeSearch: (value: string) => void;
  activeFilter: LibraryFilterKey;
  onSelectFilter: (filter: LibraryFilterKey) => void;
  onPressAdd: () => void;
}

export function LibraryFilterBar({
  searchText,
  onChangeSearch,
  activeFilter,
  onSelectFilter,
  onPressAdd,
}: LibraryFilterBarProps) {
  return (
    <View style={styles.controls}>
      <View style={styles.topRow}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={searchText}
            onChangeText={onChangeSearch}
            placeholder="Kütüphanemde ara..."
            placeholderTextColor={COLORS.textMuted}
            autoCorrect={false}
          />
          {searchText.length > 0 ? (
            <Pressable onPress={() => onChangeSearch('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </Pressable>
          ) : null}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          onPress={onPressAdd}
        >
          <Ionicons name="add" size={20} color={COLORS.textPrimary} />
          <Text style={styles.addButtonText}>Ekle</Text>
        </Pressable>
      </View>

      <View style={styles.tabRow}>
        {LIBRARY_FILTERS.map((tab) => {
          const isSelected = tab.key === activeFilter;
          return (
            <Pressable
              key={tab.key}
              style={[styles.tabPill, isSelected && styles.tabPillActive]}
              onPress={() => onSelectFilter(tab.key)}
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
  );
}

const styles = StyleSheet.create({
  controls: {
    padding: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  searchBar: {
    flex: 1,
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  addButtonPressed: {
    opacity: 0.85,
  },
  addButtonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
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
});
