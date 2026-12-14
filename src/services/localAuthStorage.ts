import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthUser } from '../types';

/**
 * Yerel kimlik doğrulama depolaması.
 * Firebase (.env) henüz bağlanmamışken kayıt olunan hesapları cihazda kalıcı saklar
 * ve giriş sırasında e-posta + şifre eşleşmesini birebir doğrular.
 */

const USERS_STORAGE_KEY = '@oyunkutuphanem:users';
const SESSION_STORAGE_KEY = '@oyunkutuphanem:active_session';

interface StoredLocalAccount extends AuthUser {
  password: string;
}

async function readStoredAccounts(): Promise<StoredLocalAccount[]> {
  const raw = await AsyncStorage.getItem(USERS_STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw) as StoredLocalAccount[];
  } catch {
    return [];
  }
}

async function writeStoredAccounts(
  accounts: StoredLocalAccount[]
): Promise<void> {
  await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(accounts));
}

export async function getPersistedLocalSession(): Promise<AuthUser | null> {
  const raw = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export async function registerLocalAccount(
  displayName: string,
  email: string,
  password: string
): Promise<AuthUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const cleanName = displayName.trim();
  const accounts = await readStoredAccounts();

  const alreadyExists = accounts.some(
    (acc) => acc.email.toLowerCase() === normalizedEmail
  );
  if (alreadyExists) {
    throw new Error('Bu e-posta adresi ile zaten bir hesap kayıtlı.');
  }

  const newAccount: StoredLocalAccount = {
    uid: `local-user-${Date.now()}`,
    email: normalizedEmail,
    displayName: cleanName,
    password,
  };

  await writeStoredAccounts([...accounts, newAccount]);

  const sessionUser: AuthUser = {
    uid: newAccount.uid,
    email: newAccount.email,
    displayName: newAccount.displayName,
  };
  await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
  return sessionUser;
}

export async function signInLocalAccount(
  email: string,
  password: string
): Promise<AuthUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = await readStoredAccounts();

  const matched = accounts.find(
    (acc) => acc.email.toLowerCase() === normalizedEmail
  );

  if (!matched) {
    throw new Error(
      'Bu e-posta ile kayıtlı hesap bulunamadı. Önce Kayıt Ol ekranından hesap oluşturun.'
    );
  }

  if (matched.password !== password) {
    throw new Error('E-posta veya şifre hatalı.');
  }

  const sessionUser: AuthUser = {
    uid: matched.uid,
    email: matched.email,
    displayName: matched.displayName,
  };
  await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
  return sessionUser;
}

export async function signOutLocalAccount(): Promise<void> {
  await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
}
