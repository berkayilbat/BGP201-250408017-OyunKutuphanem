import React, { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { AuthUser } from '../types';

export interface AuthContextValue {
  user: AuthUser | null;
  signInDemo: (email: string) => void;
  registerDemo: (displayName: string, email: string) => void;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Ekranlar arası paylaşılan oturum durumu (Hafta 6: Context API).
 * Hafta 12'de bu sağlayıcı Firebase Authentication'a bağlanacaktır.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>({
    uid: 'demo-user-1',
    email: 'ogrenci@universite.edu.tr',
    displayName: 'Demo Öğrenci',
  });

  const signInDemo = (email: string) => {
    const cleanEmail = email.trim();
    const fallbackName = cleanEmail.split('@')[0] || 'Oyuncu';
    setUser({
      uid: 'demo-user-1',
      email: cleanEmail,
      displayName: fallbackName,
    });
  };

  const registerDemo = (displayName: string, email: string) => {
    setUser({
      uid: 'demo-user-1',
      email: email.trim(),
      displayName: displayName.trim(),
    });
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signInDemo,
        registerDemo,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
