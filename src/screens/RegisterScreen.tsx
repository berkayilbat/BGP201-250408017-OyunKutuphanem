import React, { useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  COLORS,
  FONT_SIZES,
  RADIUS,
  SPACING,
} from '../constants/theme';
import { useAuth } from '../hooks/useAuth';
import {
  validateDisplayName,
  validateEmail,
  validatePassword,
} from '../utils/validation';
import type { RootStackParamList } from '../navigation/types';

type RegisterScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Register'
>;

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { register, isFirebaseReady } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const handleRegister = async () => {
    const nameCheck = validateDisplayName(displayName);
    if (!nameCheck.isValid) {
      setErrorText(nameCheck.errorMessage);
      return;
    }

    const emailCheck = validateEmail(email);
    if (!emailCheck.isValid) {
      setErrorText(emailCheck.errorMessage);
      return;
    }

    const passwordCheck = validatePassword(password);
    if (!passwordCheck.isValid) {
      setErrorText(passwordCheck.errorMessage);
      return;
    }

    setErrorText(null);
    setIsSubmitting(true);

    try {
      await register(displayName, email, password);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Kayıt oluşturulamadı.';
      setErrorText(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>Hesap Oluştur</Text>
      <Text style={styles.subtitle}>
        {isFirebaseReady
          ? 'Firebase Authentication ile hesabını oluştur ve arşivini kaydet.'
          : 'Demo modunda kayıt ol; .env eklendiğinde Firebase ile senkronize olur.'}
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Ad Soyad</Text>
        <TextInput
          style={styles.input}
          value={displayName}
          onChangeText={setDisplayName}
          placeholder="Adınız Soyadınız"
          placeholderTextColor={COLORS.textMuted}
          returnKeyType="next"
          onSubmitEditing={() => emailInputRef.current?.focus()}
        />

        <Text style={styles.label}>E-posta</Text>
        <TextInput
          ref={emailInputRef}
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="ornek@eposta.com"
          placeholderTextColor={COLORS.textMuted}
          autoCapitalize="none"
          keyboardType="email-address"
          returnKeyType="next"
          onSubmitEditing={() => passwordInputRef.current?.focus()}
        />

        <Text style={styles.label}>Şifre</Text>
        <TextInput
          ref={passwordInputRef}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="En az 6 karakter"
          placeholderTextColor={COLORS.textMuted}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={() => void handleRegister()}
        />

        {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}

        <Pressable
          style={[
            styles.primaryButton,
            isSubmitting && styles.primaryButtonDisabled,
          ]}
          disabled={isSubmitting}
          onPress={() => void handleRegister()}
        >
          {isSubmitting ? (
            <ActivityIndicator color={COLORS.textPrimary} />
          ) : (
            <Text style={styles.primaryButtonText}>Kayıt Ol</Text>
          )}
        </Pressable>

        <Pressable
          style={styles.linkButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.linkText}>Zaten hesabın var mı? Giriş Yap</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.md,
  },
  form: {
    gap: SPACING.sm,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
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
  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
  linkButton: {
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  linkText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
});
