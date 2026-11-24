import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Oyun Ara</Text>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Örn: The Witcher 3, Elden Ring..."
        placeholderTextColor={COLORS.textMuted}
        returnKeyType="search"
      />

      <SprintPlaceholderCard
        badge="Hafta 11 Hedefi"
        title="FlatList + Debounce Arama & Filtreleme"
        description="Hafta 11 atölyesinde arama çubuğuna debounce optimizasyonu, FlatList ile dinamik sonuç listeleme ve tür filtreleme eklenecektir."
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
  label: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
  },
  input: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
  },
});
