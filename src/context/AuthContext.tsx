import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import {
  getFirebaseAuth,
  isFirebaseConfigured,
  mapFirebaseAuthError,
} from '../services/firebase';
import {
  getPersistedLocalSession,
  registerLocalAccount,
  signInLocalAccount,
  signOutLocalAccount,
} from '../services/localAuthStorage';
import type { AuthUser } from '../types';

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthLoading: boolean;
  isFirebaseReady: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  register: (
    displayName: string,
    email: string,
    password: string
  ) => Promise<void>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Ekranlar arası paylaşılan oturum durumu (Hafta 6 Context API + Hafta 12 Firebase Auth).
 * - .env içinde Firebase yapılandırılmışsa gerçek Firebase Authentication kullanılır.
 * - Yapılandırılmamışsa cihazda kalıcı yerel hesap doğrulaması (e-posta + şifre eşleşmesi) çalışır.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const firebaseReady = isFirebaseConfigured();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    if (!firebaseReady) {
      let active = true;
      getPersistedLocalSession()
        .then((savedUser) => {
          if (active) {
            setUser(savedUser);
          }
        })
        .finally(() => {
          if (active) {
            setIsAuthLoading(false);
          }
        });
      return () => {
        active = false;
      };
    }

    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email ?? '',
          displayName:
            firebaseUser.displayName ??
            firebaseUser.email?.split('@')[0] ??
            'Oyuncu',
        });
      } else {
        setUser(null);
      }
      setIsAuthLoading(false);
    });

    return unsubscribe;
  }, [firebaseReady]);

  const signIn = async (email: string, password: string): Promise<void> => {
    const cleanEmail = email.trim();

    if (!firebaseReady) {
      const verifiedUser = await signInLocalAccount(cleanEmail, password);
      setUser(verifiedUser);
      return;
    }

    try {
      const auth = getFirebaseAuth();
      await signInWithEmailAndPassword(auth, cleanEmail, password);
    } catch (error) {
      throw new Error(mapFirebaseAuthError(error));
    }
  };

  const register = async (
    displayName: string,
    email: string,
    password: string
  ): Promise<void> => {
    const cleanName = displayName.trim();
    const cleanEmail = email.trim();

    if (!firebaseReady) {
      const createdUser = await registerLocalAccount(
        cleanName,
        cleanEmail,
        password
      );
      setUser(createdUser);
      return;
    }

    try {
      const auth = getFirebaseAuth();
      const credential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password
      );
      await updateProfile(credential.user, { displayName: cleanName });
      setUser({
        uid: credential.user.uid,
        email: credential.user.email ?? cleanEmail,
        displayName: cleanName,
      });
    } catch (error) {
      throw new Error(mapFirebaseAuthError(error));
    }
  };

  const signOut = async (): Promise<void> => {
    if (!firebaseReady) {
      await signOutLocalAccount();
      setUser(null);
      return;
    }

    try {
      const auth = getFirebaseAuth();
      await firebaseSignOut(auth);
    } catch (error) {
      throw new Error(mapFirebaseAuthError(error));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthLoading,
        isFirebaseReady: firebaseReady,
        signIn,
        register,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
