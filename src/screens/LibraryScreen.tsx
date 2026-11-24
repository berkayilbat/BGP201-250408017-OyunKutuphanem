import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';

type LibraryTabKey = 'plan_to_play' | 'playing' | 'completed' | 'favorites';

interface LibraryTabOption {
  key: LibraryTabKey;
  label: string;
}

const LIBRARY_TABS: LibraryTabOption[] = [
  { key: 'plan_to_play', label: 'Oynanacak' },
  { key: 'playing', label: 'Devam Ediyor' },
  { key: 'completed', label: 'Bitti' },
  { key: 'favorites', label: 'Favoriler' },
];

export default function LibraryScreen() {
  const [activeTab, setActiveTab] = useState<LibraryTabKey>('plan_to_play');

  return (
    <View style={styles.container}>
      <View style={styles.tabRow}>
        {LIBRARY_TABS.map((tab) => {
          const isSelected = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              style={[styles.tabPill, isSelected && styles.tabPillActive]}
              onPress={() => setActiveTab(tab.key)}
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

      <SprintPlaceholderCard
        badge="Hafta 12 Hedefi"
        title="Firestore Kişisel Kütüphane (CRUD)"
        description="Seçili sekmedeki oyunlar Firebase Firestore üzerinden listelenecek; durum güncelleme, kişisel puanlama, yorum/not ekleme ve silme işlemleri burada yapılacaktır."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    gap: SPACING.md,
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
    paddingVertical: SPACING.sm,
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
