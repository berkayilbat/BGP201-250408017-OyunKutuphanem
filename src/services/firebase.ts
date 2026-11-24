/**
 * Firebase (Authentication + Firestore) yapılandırma katmanı.
 * BGP 201 Yönergesi gereği tüm projelerde zorunludur (Hafta 12).
 *
 * Anahtarlar kesinlikle kaynak koda gömülmez; .env dosyasından okunur.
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
