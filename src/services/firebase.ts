import { FirebaseError, getApp, getApps, initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import type { Auth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';

/**
 * Firebase (Authentication + Firestore) yapılandırma katmanı (Hafta 12).
 * Anahtarlar kaynak koda gömülmez; .env dosyasından (EXPO_PUBLIC_FIREBASE_*) okunur.
 */

export interface FirebaseEnvConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const FIREBASE_CONFIG: FirebaseEnvConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
};

export function isFirebaseConfigured(): boolean {
  return (
    FIREBASE_CONFIG.apiKey.trim().length > 0 &&
    FIREBASE_CONFIG.apiKey !== 'buraya_firebase_api_key' &&
    FIREBASE_CONFIG.projectId.trim().length > 0 &&
    FIREBASE_CONFIG.projectId !== 'proje-adi'
  );
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;

function ensureFirebaseApp(): FirebaseApp {
  if (!isFirebaseConfigured()) {
    throw new Error(
      'Firebase yapılandırılmamış. Lütfen .env dosyasına Firebase anahtarlarını ekleyin.'
    );
  }

  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(FIREBASE_CONFIG);
  }
  return cachedApp;
}

export function getFirebaseAuth(): Auth {
  if (!cachedAuth) {
    cachedAuth = getAuth(ensureFirebaseApp());
  }
  return cachedAuth;
}

export function getFirebaseDb(): Firestore {
  if (!cachedDb) {
    cachedDb = getFirestore(ensureFirebaseApp());
  }
  return cachedDb;
}

/**
 * Firebase Auth hata kodlarını anlaşılır Türkçe uyarı mesajlarına dönüştürür.
 */
export function mapFirebaseAuthError(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'auth/invalid-email':
        return 'Geçersiz e-posta adresi.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'E-posta veya şifre hatalı.';
      case 'auth/email-already-in-use':
        return 'Bu e-posta adresi ile zaten bir hesap kayıtlı.';
      case 'auth/weak-password':
        return 'Şifre çok zayıf. En az 6 karakter kullanın.';
      case 'auth/network-request-failed':
        return 'İnternet bağlantısı kurulamadı. Lütfen bağlantınızı kontrol edin.';
      case 'auth/too-many-requests':
        return 'Çok fazla başarısız deneme yapıldı. Lütfen biraz sonra tekrar deneyin.';
      default:
        return `Kimlik doğrulama hatası (${error.code}).`;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Beklenmeyen bir kimlik doğrulama hatası oluştu.';
}
