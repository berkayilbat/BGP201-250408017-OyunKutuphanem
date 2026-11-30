/**
 * Kullanıcının kütüphanesindeki bir oyunun durumunu temsil eder.
 */
export type LibraryStatus = 'plan_to_play' | 'playing' | 'completed';

/**
 * Aktif veri kaynağı bilgisi (RAWG anahtarı varsa RAWG, yoksa anahtarsız Metacritic/CheapShark API).
 */
export type ApiSource = 'RAWG (Metacritic)' | 'Metacritic Top 100 (Public API)';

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
 * CheapShark Public REST API (/deals) yanıt öğesi (Metacritic puanlı oyunlar).
 */
export interface CheapSharkDealItem {
  internalName: string;
  title: string;
  gameID: string;
  metacriticScore: string;
  metacriticLink: string | null;
  steamRatingText: string | null;
  steamRatingPercent: string;
  steamRatingCount: string;
  steamAppID: string | null;
  releaseDate: number;
  salePrice: string;
  normalPrice: string;
  thumb: string;
}

/**
 * CheapShark Public REST API (/games?id=...) detay yanıtı.
 */
export interface CheapSharkGameDetailResponse {
  info: {
    title: string;
    steamAppID: string | null;
    thumb: string;
  };
  cheapestPriceEver?: {
    price: string;
    date: number;
  };
  deals: Array<{
    storeID: string;
    dealID: string;
    price: string;
    retailPrice: string;
    savings: string;
  }>;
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
