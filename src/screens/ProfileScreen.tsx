import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import { SprintPlaceholderCard } from '../components/SprintPlaceholderCard';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Text style={styles.name}>{user?.displayName ?? 'Misafir Oyuncu'}</Text>
        <Text style={styles.email}>{user?.email ?? '-'}</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Bitti</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Oynanacak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Favori</Text>
        </View>
      </View>

      <SprintPlaceholderCard
        badge="Hafta 12–13 Hedefi"
        title="Firebase Auth & İsteğe Bağlı Profil Fotoğrafı"
        description="Hafta 12'de gerçek Firebase oturum bilgisi bağlanacak, Hafta 13'te isteğe bağlı bonus olarak galeriden/kameradan profil fotoğrafı seçme özelliği eklenebilecektir."
      />

      <Pressable style={styles.logoutButton} onPress={signOut}>
        <Text style={styles.logoutText}>Oturumu Kapat (Login Ekranını Test Et)</Text>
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
    padding: SPACING.md,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  statNumber: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.xl,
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
