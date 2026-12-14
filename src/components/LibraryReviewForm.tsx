import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { validateReviewNote } from '../utils/validation';
import type { LibraryStatus, UserLibraryItem } from '../types';

export interface LibraryFormValues {
  status: LibraryStatus;
  isFavorite: boolean;
  personalRating: number | null;
  personalNote: string;
}

export interface LibraryReviewFormProps {
  existingItem: UserLibraryItem | null;
  isSaving: boolean;
  onSave: (values: LibraryFormValues) => Promise<void>;
  onDelete: () => Promise<void>;
}

const STATUS_OPTIONS: Array<{ key: LibraryStatus; label: string }> = [
  { key: 'plan_to_play', label: 'Oynanacak' },
  { key: 'playing', label: 'Devam Ediyor' },
  { key: 'completed', label: 'Bitti' },
];

const RATING_STARS = [1, 2, 3, 4, 5];

export function LibraryReviewForm({
  existingItem,
  isSaving,
  onSave,
  onDelete,
}: LibraryReviewFormProps) {
  const [status, setStatus] = useState<LibraryStatus>(
    existingItem?.status ?? 'plan_to_play'
  );
  const [isFavorite, setIsFavorite] = useState(
    existingItem?.isFavorite ?? false
  );
  const [personalRating, setPersonalRating] = useState<number | null>(
    existingItem?.personalRating ?? null
  );
  const [personalNote, setPersonalNote] = useState(
    existingItem?.personalNote ?? ''
  );
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    setStatus(existingItem?.status ?? 'plan_to_play');
    setIsFavorite(existingItem?.isFavorite ?? false);
    setPersonalRating(existingItem?.personalRating ?? null);
    setPersonalNote(existingItem?.personalNote ?? '');
  }, [existingItem]);

  const handleSubmit = async () => {
    const noteCheck = validateReviewNote(personalNote);
    if (!noteCheck.isValid) {
      setErrorText(noteCheck.errorMessage);
      return;
    }

    setErrorText(null);
    await onSave({
      status,
      isFavorite,
      personalRating,
      personalNote: personalNote.trim(),
    });
  };

  const confirmDelete = () => {
    Alert.alert(
      'Kütüphaneden Sil',
      'Bu oyunu kütüphanenden kaldırmak istediğine emin misin?',
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => void onDelete(),
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>
          {existingItem ? 'Kütüphane Kaydım' : 'Kütüphaneme Ekle'}
        </Text>
        <Pressable
          style={styles.favoriteButton}
          onPress={() => setIsFavorite((prev) => !prev)}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? COLORS.danger : COLORS.textSecondary}
          />
          <Text style={styles.favoriteLabel}>
            {isFavorite ? 'Favori' : 'Favorile'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.label}>Liste Durumu</Text>
      <View style={styles.statusRow}>
        {STATUS_OPTIONS.map((option) => {
          const isSelected = option.key === status;
          return (
            <Pressable
              key={option.key}
              style={[
                styles.statusPill,
                isSelected && styles.statusPillActive,
              ]}
              onPress={() => setStatus(option.key)}
            >
              <Text
                style={[
                  styles.statusText,
                  isSelected && styles.statusTextActive,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Kişisel Puanım</Text>
      <View style={styles.starsRow}>
        {RATING_STARS.map((star) => {
          const isFilled = personalRating !== null && star <= personalRating;
          return (
            <Pressable
              key={star}
              onPress={() =>
                setPersonalRating((prev) => (prev === star ? null : star))
              }
            >
              <Ionicons
                name={isFilled ? 'star' : 'star-outline'}
                size={28}
                color={isFilled ? COLORS.warning : COLORS.textMuted}
              />
            </Pressable>
          );
        })}
        <Text style={styles.ratingValue}>
          {personalRating !== null ? `${personalRating} / 5` : 'Puan verilmedi'}
        </Text>
      </View>

      <Text style={styles.label}>Kişisel Yorum / Not</Text>
      <TextInput
        style={styles.noteInput}
        value={personalNote}
        onChangeText={setPersonalNote}
        placeholder="Bu oyun hakkında düşüncelerini yaz..."
        placeholderTextColor={COLORS.textMuted}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
      />

      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

      <View style={styles.actionsRow}>
        <Pressable
          style={[styles.saveButton, isSaving && styles.buttonDisabled]}
          disabled={isSaving}
          onPress={() => void handleSubmit()}
        >
          {isSaving ? (
            <ActivityIndicator color={COLORS.textPrimary} />
          ) : (
            <Text style={styles.saveButtonText}>
              {existingItem ? 'Kaydı Güncelle' : 'Kütüphaneye Kaydet'}
            </Text>
          )}
        </Pressable>

        {existingItem ? (
          <Pressable
            style={[styles.deleteButton, isSaving && styles.buttonDisabled]}
            disabled={isSaving}
            onPress={confirmDelete}
          >
            <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
  },
  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceElevated,
  },
  favoriteLabel: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  statusPill: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  statusPillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  statusText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  statusTextActive: {
    color: COLORS.textPrimary,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  ratingValue: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    marginLeft: SPACING.xs,
  },
  noteInput: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    minHeight: 84,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  saveButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
});
