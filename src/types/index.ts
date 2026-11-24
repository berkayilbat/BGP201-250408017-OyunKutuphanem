/**
 * Kullanıcının kütüphanesindeki bir oyunun durumunu temsil eder.
 */
export type LibraryStatus = 'plan_to_play' | 'playing' | 'completed';

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface PlatformInfo {
  platform: {
    id: number;
    name: string;
    slug: string;
  };
}

/**
 * RAWG API'den dönen temel oyun verisi modeli (Hafta 10'da aktif kullanılacak).
 */
export interface GameSummary {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  rating: number;
  ratings_count: number;
  metacritic: number | null;
  genres: Genre[];
  platforms?: PlatformInfo[];
}

/**
 * RAWG API oyun detay modeli.
 */
export interface GameDetail extends GameSummary {
  description_raw: string;
  playtime: number;
  website?: string;
}

/**
 * Firestore üzerinde saklanacak kişisel oyun kütüphanesi kaydı (Hafta 12).
 */
export interface UserLibraryItem {
  id?: string;
  uid: string;
  gameId: number;
  name: string;
  backgroundImage: string | null;
  released: string | null;
  genres: string[];
  status: LibraryStatus;
  isFavorite: boolean;
  personalRating: number | null; // 1 - 5 arası
  personalNote: string;
  updatedAt: string;
}

/**
 * Navigasyon önizlemesi için geçici oyun kartı tipi.
 */
export interface PreviewGame {
  id: number;
  name: string;
  year: string;
  genre: string;
  rating: string;
  summary: string;
}
