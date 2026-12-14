import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import { fetchUserLibrary } from '../services/libraryService';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';
import type { UserLibraryItem } from '../types';

export default function ProfileScreen() {
  const { user, isFirebaseReady, signOut } = useAuth();
  const [items, setItems] = useState<UserLibraryItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      if (!user) {
        setItems([]);
        return;
      }

      let isActive = true;
      fetchUserLibrary(user.uid)
        .then((data) => {
          if (isActive) {
            setItems(data);
          }
        })
        .catch(() => {
          // İstatistikler arka planda sessizce güncellenir
        });

      return () => {
        isActive = false;
      };
    }, [user])
  );

  const completedCount = items.filter((item) => item.status === 'completed').length;
  const planCount = items.filter((item) => item.status === 'plan_to_play').length;
  const favoriteCount = items.filter((item) => item.isFavorite).length;

  const ratedItems = items.filter((item) => item.personalRating !== null);
  const averageRating =
    ratedItems.length > 0
      ? (
          ratedItems.reduce(
            (sum, item) => sum + (item.personalRating ?? 0),
            0
          ) / ratedItems.length
        ).toFixed(1)
      : '-';

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Çıkış yapılamadı.';
      Alert.alert('Hata', message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.name}>{user?.displayName ?? 'Misafir Oyuncu'}</Text>
        <Text style={styles.email}>{user?.email ?? '-'}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            {isFirebaseReady
              ? 'Bulut: Firebase Auth + Firestore Aktif'
              : 'Yerel Hesap + Depolama Aktif (.env Firebase bekliyor)'}
          </Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Bitti</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{planCount}</Text>
          <Text style={styles.statLabel}>Oynanacak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{favoriteCount}</Text>
          <Text style={styles.statLabel}>Favori</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{averageRating}</Text>
          <Text style={styles.statLabel}>Ort. ★</Text>
        </View>
      </View>

      <SprintPlaceholderCard
        badge="Hafta 13 Bonus Hedefi"
        title="Kamera / Galeri Profil Fotoğrafı"
        description="Hafta 13 atölyesinde isteğe bağlı +2 puanlık bonus olarak galeriden veya kameradan profil fotoğrafı seçme ve izin yönetimi eklenecektir."
      />

      <Pressable
        style={styles.logoutButton}
        onPress={() => void handleSignOut()}
      >
        <Text style={styles.logoutText}>Oturumu Kapat</Text>
      </Pressable>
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
  profileCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
  },
  email: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    marginTop: SPACING.xs,
  },
  statusText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xs,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statNumber: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
  },
  logoutButton: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: 'auto',
  },
  logoutText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
});
