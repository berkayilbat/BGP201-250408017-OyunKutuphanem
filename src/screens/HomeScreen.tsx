import React from 'react';
import {
  Pressable,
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
import { PREVIEW_GAMES } from '../constants/mockPreview';
import { isRawgApiConfigured } from '../services/api';
import { isFirebaseConfigured } from '../services/firebase';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const rawgReady = isRawgApiConfigured();
  const firebaseReady = isFirebaseConfigured();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>Oyun Kütüphanem</Text>
      <Text style={styles.subheading}>
        Keşfet, listele, puanla ve kişisel oyun yorumlarını arşivle.
      </Text>

      <View style={styles.statusRow}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            RAWG API: {rawgReady ? 'Hazır' : '.env Bekliyor'}
          </Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            Firebase: {firebaseReady ? 'Hazır' : '.env Bekliyor'}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Navigasyon Önizleme Kartları</Text>
      {PREVIEW_GAMES.map((game) => (
        <Pressable
          key={game.id}
          style={({ pressed }) => [
            styles.gameCard,
            pressed && styles.gameCardPressed,
          ]}
          onPress={() =>
            navigation.navigate('GameDetail', {
              gameId: game.id,
              gameName: game.name,
            })
          }
        >
          <View style={styles.cardHeader}>
            <Text style={styles.gameTitle}>{game.name}</Text>
            <Text style={styles.rating}>★ {game.rating}</Text>
          </View>
          <Text style={styles.meta}>
            {game.year} • {game.genre}
          </Text>
          <Text style={styles.cardHint}>Detay ekranına git →</Text>
        </Pressable>
      ))}

      <SprintPlaceholderCard
        badge="Hafta 10 Hedefi"
        title="RAWG REST API Entegrasyonu"
        description="Hafta 10 atölyesinde bu ekrana RAWG API'den popüler ve yeni çıkan oyunlar asenkron olarak yüklenecektir."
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
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  gameCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  gameCardPressed: {
    opacity: 0.85,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  gameTitle: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  rating: {
    color: COLORS.warning,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  meta: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  cardHint: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
});
