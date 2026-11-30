/**
 * Kullanıcının kütüphanesindeki bir oyunun durumunu temsil eder.
 */
export type LibraryStatus = 'plan_to_play' | 'playing' | 'completed';

/**
 * Aktif veri kaynağı bilgisi (RAWG anahtarı varsa RAWG, yoksa anahtarsız FreeToGame API).
 */
export type ApiSource = 'RAWG' | 'FreeToGame';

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
 * Harici REST API'den çekilen oyun özet modeli (Hafta 10).
 */
export interface GameSummary {
  id: number;
  slug: string;
  name: string;
  released: string | null;
  background_image: string | null;
  rating: number | null;
  ratings_count: number;
  metacritic: number | null;
  genres: Genre[];
  platforms?: PlatformInfo[];
  shortDescription?: string;
}

/**
 * Harici REST API'den çekilen oyun detay modeli (Hafta 10).
 */
export interface GameDetail extends GameSummary {
  description_raw: string;
  playtime: number;
  website?: string;
  publisher?: string;
  developer?: string;
}

/**
 * RAWG API /games yanıt formatı.
 */
export interface RawgGamesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: GameSummary[];
}

/**
 * FreeToGame Public REST API (/api/games) yanıt öğesi.
 */
export interface FreeToGameItem {
  id: number;
  title: string;
  thumbnail: string;
  short_description: string;
  game_url: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
}

/**
 * FreeToGame Public REST API (/api/game?id=...) detay yanıtı.
 */
export interface FreeToGameDetail extends FreeToGameItem {
  description: string;
  status: string;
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
