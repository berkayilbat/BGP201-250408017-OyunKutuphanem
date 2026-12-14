import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getFirebaseDb, isFirebaseConfigured } from './firebase';
import { SAMPLE_LIBRARY_ITEMS } from '../constants/mockLibrary';
import type { LibraryStatus, UserLibraryItem } from '../types';

/**
 * Kişisel Oyun Kütüphanesi Firestore CRUD servisi (Hafta 12).
 * - Firebase (.env) bağlıysa doğrudan Cloud Firestore'a yazar/okur.
 * - Bağlı değilse her kullanıcının (uid) kütüphanesini AsyncStorage üzerinde kalıcı saklar.
 */

const LIBRARIES_COLLECTION = 'libraries';
const LOCAL_LIBRARY_PREFIX = '@oyunkutuphanem:library:';

export type CreateLibraryPayload = Omit<UserLibraryItem, 'id' | 'updatedAt'>;

export interface UpdateLibraryPayload {
  status?: LibraryStatus;
  isFavorite?: boolean;
  personalRating?: number | null;
  personalNote?: string;
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

async function readLocalLibrary(uid: string): Promise<UserLibraryItem[]> {
  const key = `${LOCAL_LIBRARY_PREFIX}${uid}`;
  const raw = await AsyncStorage.getItem(key);

  if (!raw) {
    const seeded = SAMPLE_LIBRARY_ITEMS.map((item, idx) => ({
      ...item,
      id: `seed-${uid}-${idx}`,
      uid,
    }));
    await AsyncStorage.setItem(key, JSON.stringify(seeded));
    return seeded;
  }

  try {
    return JSON.parse(raw) as UserLibraryItem[];
  } catch {
    return [];
  }
}

async function writeLocalLibrary(
  uid: string,
  items: UserLibraryItem[]
): Promise<void> {
  const key = `${LOCAL_LIBRARY_PREFIX}${uid}`;
  await AsyncStorage.setItem(key, JSON.stringify(items));
}

/**
 * Kullanıcının tüm kütüphane kayıtlarını listeler (Firestore: getDocs + where).
 */
export async function fetchUserLibrary(uid: string): Promise<UserLibraryItem[]> {
  if (!isFirebaseConfigured()) {
    return readLocalLibrary(uid);
  }

  const db = getFirebaseDb();
  const q = query(
    collection(db, LIBRARIES_COLLECTION),
    where('uid', '==', uid)
  );
  const snapshot = await getDocs(q);

  const items: UserLibraryItem[] = snapshot.docs.map((docSnap) => {
    const data = docSnap.data() as Omit<UserLibraryItem, 'id'>;
    return {
      ...data,
      id: docSnap.id,
    };
  });

  return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/**
 * Belirli bir oyunun kullanıcının kütüphanesinde olup olmadığını kontrol eder.
 */
export async function fetchLibraryItemByGameId(
  uid: string,
  gameId: number
): Promise<UserLibraryItem | null> {
  if (!isFirebaseConfigured()) {
    const localItems = await readLocalLibrary(uid);
    return localItems.find((item) => item.gameId === gameId) ?? null;
  }

  const db = getFirebaseDb();
  const q = query(
    collection(db, LIBRARIES_COLLECTION),
    where('uid', '==', uid),
    where('gameId', '==', gameId)
  );
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  const firstDoc = snapshot.docs[0];
  const data = firstDoc.data() as Omit<UserLibraryItem, 'id'>;
  return {
    ...data,
    id: firstDoc.id,
  };
}

/**
 * Kütüphaneye yeni oyun kaydı ekler (Firestore: addDoc).
 */
export async function addLibraryItem(
  payload: CreateLibraryPayload
): Promise<UserLibraryItem> {
  const updatedAt = getTodayIso();

  if (!isFirebaseConfigured()) {
    const current = await readLocalLibrary(payload.uid);
    const created: UserLibraryItem = {
      ...payload,
      id: `local-${Date.now()}`,
      updatedAt,
    };
    await writeLocalLibrary(payload.uid, [created, ...current]);
    return created;
  }

  const db = getFirebaseDb();
  const docData: Omit<UserLibraryItem, 'id'> = {
    ...payload,
    updatedAt,
  };
  const docRef = await addDoc(collection(db, LIBRARIES_COLLECTION), docData);

  return {
    ...docData,
    id: docRef.id,
  };
}

/**
 * Kütüphanedeki oyunun durum, favori, puan veya notunu günceller (Firestore: updateDoc).
 */
export async function updateLibraryItem(
  docId: string,
  updates: UpdateLibraryPayload,
  uid?: string
): Promise<void> {
  const updatedAt = getTodayIso();

  if (!isFirebaseConfigured()) {
    if (!uid) return;
    const current = await readLocalLibrary(uid);
    const next = current.map((item) =>
      item.id === docId ? { ...item, ...updates, updatedAt } : item
    );
    await writeLocalLibrary(uid, next);
    return;
  }

  const db = getFirebaseDb();
  const itemRef = doc(db, LIBRARIES_COLLECTION, docId);
  await updateDoc(itemRef, {
    ...updates,
    updatedAt,
  });
}

/**
 * Kütüphaneden oyun kaydını siler (Firestore: deleteDoc).
 */
export async function deleteLibraryItem(
  docId: string,
  uid?: string
): Promise<void> {
  if (!isFirebaseConfigured()) {
    if (!uid) return;
    const current = await readLocalLibrary(uid);
    const next = current.filter((item) => item.id !== docId);
    await writeLocalLibrary(uid, next);
    return;
  }

  const db = getFirebaseDb();
  const itemRef = doc(db, LIBRARIES_COLLECTION, docId);
  await deleteDoc(itemRef);
}
