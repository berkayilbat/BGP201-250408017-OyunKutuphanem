import type {
  ApiSource,
  FreeToGameDetail,
  FreeToGameItem,
  GameDetail,
  GameSummary,
  RawgGamesResponse,
} from '../types';

/**
 * Harici REST API servis katmanı (Hafta 10: Asenkron Programlama).
 * - .env içinde EXPO_PUBLIC_RAWG_API_KEY tanımlıysa RAWG API kullanılır.
 * - Anahtar girilmemişse uygulama hatasız çalışabilmesi için anahtar gerektirmeyen
 *   FreeToGame Public REST API (https://www.freetogame.com/api) otomatik devreye girer.
 */

export const RAWG_BASE_URL =
  process.env.EXPO_PUBLIC_RAWG_BASE_URL || 'https://api.rawg.io/api';

export const FREETOGAME_BASE_URL = 'https://www.freetogame.com/api';

export const RAWG_API_KEY = process.env.EXPO_PUBLIC_RAWG_API_KEY || '';

const DEFAULT_PAGE_SIZE = 20;

export function isRawgApiConfigured(): boolean {
  return (
    RAWG_API_KEY.trim().length > 0 &&
    RAWG_API_KEY !== 'buraya_rawg_api_anahtarini_yaz'
  );
}

export function getActiveApiSource(): ApiSource {
  return isRawgApiConfigured() ? 'RAWG' : 'FreeToGame';
}

export function buildRawgUrl(
  endpoint: string,
  params: Record<string, string | number | undefined> = {}
): string {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const searchParams = new URLSearchParams();

  if (RAWG_API_KEY) {
    searchParams.append('key', RAWG_API_KEY);
  }

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  return `${RAWG_BASE_URL}${cleanEndpoint}?${searchParams.toString()}`;
}

function mapFreeToGameToSummary(item: FreeToGameItem): GameSummary {
  const genreSlug = item.genre.toLowerCase().replace(/\s+/g, '-');
  const platformSlug = item.platform.toLowerCase().replace(/\s+/g, '-');

  return {
    id: item.id,
    slug: item.title.toLowerCase().replace(/\s+/g, '-'),
    name: item.title,
    released: item.release_date || null,
    background_image: item.thumbnail || null,
    rating: null,
    ratings_count: 0,
    metacritic: null,
    genres: item.genre ? [{ id: item.id, name: item.genre, slug: genreSlug }] : [],
    platforms: item.platform
      ? [
          {
            platform: {
              id: item.id,
              name: item.platform,
              slug: platformSlug,
            },
          },
        ]
      : [],
    shortDescription: item.short_description,
  };
}

function mapFreeToGameToDetail(item: FreeToGameDetail): GameDetail {
  return {
    ...mapFreeToGameToSummary(item),
    description_raw: item.description || item.short_description || '',
    playtime: 0,
    website: item.game_url,
    publisher: item.publisher,
    developer: item.developer,
  };
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Sunucu hatası oluştu (HTTP ${response.status}). Lütfen tekrar deneyin.`
    );
  }

  const data: T = (await response.json()) as T;
  return data;
}

/**
 * Ana sayfa için popüler oyun listesini asenkron olarak çeker.
 */
export async function fetchPopularGames(
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE
): Promise<GameSummary[]> {
  if (isRawgApiConfigured()) {
    const url = buildRawgUrl('/games', {
      ordering: '-rating',
      page,
      page_size: pageSize,
    });
    const data = await fetchJson<RawgGamesResponse>(url);
    return data.results;
  }

  const url = `${FREETOGAME_BASE_URL}/games?sort-by=popularity`;
  const data = await fetchJson<FreeToGameItem[]>(url);
  const startIndex = (page - 1) * pageSize;
  return data.slice(startIndex, startIndex + pageSize).map(mapFreeToGameToSummary);
}

/**
 * Seçilen oyunun detaylı bilgilerini asenkron olarak çeker.
 */
export async function fetchGameDetail(gameId: number): Promise<GameDetail> {
  if (isRawgApiConfigured()) {
    const url = buildRawgUrl(`/games/${gameId}`);
    return fetchJson<GameDetail>(url);
  }

  const url = `${FREETOGAME_BASE_URL}/game?id=${gameId}`;
  const data = await fetchJson<FreeToGameDetail>(url);
  return mapFreeToGameToDetail(data);
}
