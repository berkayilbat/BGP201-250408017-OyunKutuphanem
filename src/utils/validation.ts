/**
 * Form doğrulama yardımcı fonksiyonları (Hafta 9: Formlar ve Doğrulama).
 */

export interface ValidationResult {
  isValid: boolean;
  errorMessage: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { isValid: false, errorMessage: 'E-posta adresi boş bırakılamaz.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { isValid: false, errorMessage: 'Geçerli bir e-posta adresi giriniz.' };
  }
  return { isValid: true, errorMessage: null };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { isValid: false, errorMessage: 'Şifre boş bırakılamaz.' };
  }
  if (password.length < 6) {
    return {
      isValid: false,
      errorMessage: 'Şifre en az 6 karakter olmalıdır.',
    };
  }
  return { isValid: true, errorMessage: null };
}

export function validateDisplayName(name: string): ValidationResult {
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return {
      isValid: false,
      errorMessage: 'Ad soyad en az 2 karakter olmalıdır.',
    };
  }
  return { isValid: true, errorMessage: null };
}

export function validateReviewNote(note: string): ValidationResult {
  if (note.trim().length > 500) {
    return {
      isValid: false,
      errorMessage: 'Kişisel yorum en fazla 500 karakter olabilir.',
    };
  }
  return { isValid: true, errorMessage: null };
}

export function validateGameTitle(title: string): ValidationResult {
  const trimmed = title.trim();
  if (!trimmed) {
    return {
      isValid: false,
      errorMessage: 'Oyun adı boş bırakılamaz.',
    };
  }
  if (trimmed.length < 2) {
    return {
      isValid: false,
      errorMessage: 'Oyun adı en az 2 karakter olmalıdır.',
    };
  }
  return { isValid: true, errorMessage: null };
}
