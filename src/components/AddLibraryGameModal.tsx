import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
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
import { validateGameTitle, validateReviewNote } from '../utils/validation';
import type { LibraryStatus } from '../types';

export interface NewLibraryGameInput {
  name: string;
  genre: string;
  status: LibraryStatus;
  isFavorite: boolean;
  personalRating: number | null;
  personalNote: string;
}

export interface AddLibraryGameModalProps {
  visible: boolean;
  isSaving: boolean;
  onClose: () => void;
  onGoToSearch: () => void;
  onSubmit: (values: NewLibraryGameInput) => Promise<void>;
}

const STATUS_OPTIONS: Array<{ key: LibraryStatus; label: string }> = [
  { key: 'plan_to_play', label: 'Oynanacak' },
  { key: 'playing', label: 'Devam Ediyor' },
  { key: 'completed', label: 'Bitti' },
];

const RATING_STARS = [1, 2, 3, 4, 5];

export function AddLibraryGameModal({
  visible,
  isSaving,
  onClose,
  onGoToSearch,
  onSubmit,
}: AddLibraryGameModalProps) {
  const [name, setName] = useState('');
  const [genre, setGenre] = useState('');
  const [status, setStatus] = useState<LibraryStatus>('plan_to_play');
  const [isFavorite, setIsFavorite] = useState(false);
  const [personalRating, setPersonalRating] = useState<number | null>(null);
  const [personalNote, setPersonalNote] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);

  const resetForm = () => {
    setName('');
    setGenre('');
    setStatus('plan_to_play');
    setIsFavorite(false);
    setPersonalRating(null);
    setPersonalNote('');
    setErrorText(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSave = async () => {
    const titleCheck = validateGameTitle(name);
    if (!titleCheck.isValid) {
      setErrorText(titleCheck.errorMessage);
      return;
    }

    const noteCheck = validateReviewNote(personalNote);
    if (!noteCheck.isValid) {
      setErrorText(noteCheck.errorMessage);
      return;
    }

    setErrorText(null);
    await onSubmit({
      name: name.trim(),
      genre: genre.trim(),
      status,
      isFavorite,
      personalRating,
      personalNote: personalNote.trim(),
    });
    resetForm();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Kütüphaneye Oyun Ekle</Text>
            <Pressable onPress={handleClose}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </Pressable>
          </View>

          <Pressable
            style={styles.apiShortcut}
            onPress={() => {
              handleClose();
              onGoToSearch();
            }}
          >
            <Ionicons name="compass-outline" size={18} color={COLORS.accent} />
            <Text style={styles.apiShortcutText}>
              İstersen API üzerinden oyun aramak için tıkla →
            </Text>
          </Pressable>

          <ScrollView contentContainerStyle={styles.formContent}>
            <Text style={styles.label}>Oyun Adı *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Örn: Elden Ring, GTA V..."
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.label}>Tür (İsteğe Bağlı)</Text>
            <TextInput
              style={styles.input}
              value={genre}
              onChangeText={setGenre}
              placeholder="Örn: RPG, Aksiyon, FPS"
              placeholderTextColor={COLORS.textMuted}
            />

            <View style={styles.statusHeader}>
              <Text style={styles.label}>Liste Durumu</Text>
              <Pressable
                style={styles.favToggle}
                onPress={() => setIsFavorite((prev) => !prev)}
              >
                <Ionicons
                  name={isFavorite ? 'heart' : 'heart-outline'}
                  size={18}
                  color={isFavorite ? COLORS.danger : COLORS.textSecondary}
                />
                <Text style={styles.favText}>Favori</Text>
              </Pressable>
            </View>

            <View style={styles.pillRow}>
              {STATUS_OPTIONS.map((opt) => {
                const selected = opt.key === status;
                return (
                  <Pressable
                    key={opt.key}
                    style={[styles.pill, selected && styles.pillActive]}
                    onPress={() => setStatus(opt.key)}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        selected && styles.pillTextActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>Kişisel Puanım</Text>
            <View style={styles.starsRow}>
              {RATING_STARS.map((star) => {
                const filled = personalRating !== null && star <= personalRating;
                return (
                  <Pressable
                    key={star}
                    onPress={() =>
                      setPersonalRating((prev) => (prev === star ? null : star))
                    }
                  >
                    <Ionicons
                      name={filled ? 'star' : 'star-outline'}
                      size={26}
                      color={filled ? COLORS.warning : COLORS.textMuted}
                    />
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>Kişisel Yorum / Not</Text>
            <TextInput
              style={[styles.input, styles.noteInput]}
              value={personalNote}
              onChangeText={setPersonalNote}
              placeholder="Oyun hakkındaki notun..."
              placeholderTextColor={COLORS.textMuted}
              multiline
              textAlignVertical="top"
            />

            {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

            <Pressable
              style={[styles.saveButton, isSaving && styles.buttonDisabled]}
              disabled={isSaving}
              onPress={() => void handleSave()}
            >
              {isSaving ? (
                <ActivityIndicator color={COLORS.textPrimary} />
              ) : (
                <Text style={styles.saveButtonText}>Kütüphaneye Ekle</Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.overlay,
  },
  sheet: {
    maxHeight: '88%',
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
  },
  apiShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
  },
  apiShortcutText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  formContent: {
    gap: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  input: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
  },
  noteInput: {
    minHeight: 72,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  favToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  favText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  pill: {
    backgroundColor: COLORS.surfaceElevated,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  pillActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  pillText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  pillTextActive: {
    color: COLORS.textPrimary,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  saveButtonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
});
