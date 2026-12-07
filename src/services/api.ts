import type {
  ApiSource,
  CheapSharkDealItem,
  CheapSharkGameDetailResponse,
  GameDetail,
  GameSummary,
  RawgGamesResponse,
} from '../types';

/**
 * Harici REST API servis katmanı (Hafta 10: Asenkron Programlama).
 * En yüksek Metacritic puanlı 100 oyunu asenkron olarak çeker:
 * - .env içinde EXPO_PUBLIC_RAWG_API_KEY tanımlıysa RAWG API (ordering=-metacritic) kullanılır.
 * - Anahtar girilmemişse anahtar gerektirmeyen CheapShark Public REST API üzerinden
 *   gerçek Metacritic puanlı en yüksek 100 oyun otomatik olarak çekilir.
 */

export const RAWG_BASE_URL =
  process.env.EXPO_PUBLIC_RAWG_BASE_URL || 'https://api.rawg.io/api';

export const CHEAPSHARK_BASE_URL = 'https://www.cheapshark.com/api/1.0';
export const RAWG_API_KEY = process.env.EXPO_PUBLIC_RAWG_API_KEY || '';

const TOP_GAMES_LIMIT = 100;
const API_USER_AGENT = 'OyunKutuphanem/1.0 (BGP201-Student-Project)';

const gameSummaryCache = new Map<number, GameSummary>();

export function isRawgApiConfigured(): boolean {
  return (
    RAWG_API_KEY.trim().length > 0 &&
    RAWG_API_KEY !== 'buraya_rawg_api_anahtarini_yaz'
  );
}

export function getActiveApiSource(): ApiSource {
  return isRawgApiConfigured()
    ? 'RAWG (Metacritic)'
    : 'Metacritic Top 100 (Public API)';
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

function formatUnixDate(timestampSec: number): string | null {
  if (!timestampSec || timestampSec <= 0) {
    return null;
  }
  const date = new Date(timestampSec * 1000);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return date.toISOString().slice(0, 10);
}

function mapCheapSharkDealToSummary(item: CheapSharkDealItem): GameSummary {
  const numericId = Number(item.gameID);
  const metacritic = Number(item.metacriticScore) || null;
  const steamPercent = Number(item.steamRatingPercent) || 0;
  const starRating =
    steamPercent > 0 ? Number((steamPercent / 20).toFixed(1)) : null;

  const shortDescription =
    item.steamRatingText && steamPercent > 0
      ? `Steam: ${item.steamRatingText} (%${steamPercent})`
      : undefined;

  return {
    id: numericId,
    slug: item.internalName.toLowerCase(),
    name: item.title,
    released: formatUnixDate(item.releaseDate),
    background_image: item.thumb || null,
    rating: starRating,
    ratings_count: Number(item.steamRatingCount) || 0,
    metacritic,
    genres: [],
    platforms: [{ platform: { id: 1, name: 'PC (Steam)', slug: 'pc' } }],
    shortDescription,
  };
}

async function fetchJson<T>(url: string, withUserAgent = false): Promise<T> {
  const headers: Record<string, string> = withUserAgent
    ? { 'User-Agent': API_USER_AGENT }
    : {};

  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(
      `Sunucu hatası oluştu (HTTP ${response.status}). Lütfen tekrar deneyin.`
    );
  }

  const data: T = (await response.json()) as T;
  return data;
}

/**
 * En yüksek Metacritic puanlı ilk 100 oyunu asenkron olarak çeker.
 */
export async function fetchTopMetacriticGames(
  limit = TOP_GAMES_LIMIT
): Promise<GameSummary[]> {
  if (isRawgApiConfigured()) {
    const [page1, page2, page3] = await Promise.all([
      fetchJson<RawgGamesResponse>(
        buildRawgUrl('/games', {
          ordering: '-metacritic',
          metacritic: '80,100',
          page: 1,
          page_size: 40,
        })
      ),
      fetchJson<RawgGamesResponse>(
        buildRawgUrl('/games', {
          ordering: '-metacritic',
          metacritic: '80,100',
          page: 2,
          page_size: 40,
        })
      ),
      fetchJson<RawgGamesResponse>(
        buildRawgUrl('/games', {
          ordering: '-metacritic',
          metacritic: '80,100',
          page: 3,
          page_size: 20,
        })
      ),
    ]);

    const combined = [...page1.results, ...page2.results, ...page3.results].slice(
      0,
      limit
    );
    combined.forEach((game) => gameSummaryCache.set(game.id, game));
    return combined;
  }

  const [page0, page1] = await Promise.all([
    fetchJson<CheapSharkDealItem[]>(
      `${CHEAPSHARK_BASE_URL}/deals?storeID=1&sortBy=Metacritic&metacritic=80&pageSize=60&pageNumber=0`,
      true
    ),
    fetchJson<CheapSharkDealItem[]>(
      `${CHEAPSHARK_BASE_URL}/deals?storeID=1&sortBy=Metacritic&metacritic=80&pageSize=60&pageNumber=1`,
      true
    ),
  ]);

  const seenIds = new Set<number>();
  const uniqueGames: GameSummary[] = [];

  for (const deal of [...page0, ...page1]) {
    const mapped = mapCheapSharkDealToSummary(deal);
    if (seenIds.has(mapped.id)) {
      continue;
    }
    seenIds.add(mapped.id);
    gameSummaryCache.set(mapped.id, mapped);
    uniqueGames.push(mapped);

    if (uniqueGames.length >= limit) {
      break;
    }
  }

  return uniqueGames;
}

/**
 * Arama metnine ve isteğe bağlı minimum Metacritic puanına göre oyun arar (Hafta 11).
 */
export async function searchGames(
  query: string,
  minMetacritic?: number
): Promise<GameSummary[]> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    const topGames = await fetchTopMetacriticGames(40);
    if (minMetacritic) {
      return topGames.filter(
        (game) => (game.metacritic ?? 0) >= minMetacritic
      );
    }
    return topGames;
  }

  if (isRawgApiConfigured()) {
    const url = buildRawgUrl('/games', {
      search: trimmedQuery,
      ordering: '-metacritic',
      metacritic: minMetacritic ? `${minMetacritic},100` : undefined,
      page_size: 30,
    });
    const data = await fetchJson<RawgGamesResponse>(url);
    data.results.forEach((game) => gameSummaryCache.set(game.id, game));
    return data.results;
  }

  const params = new URLSearchParams({
    storeID: '1',
    title: trimmedQuery,
    sortBy: 'Metacritic',
    pageSize: '40',
  });

  if (minMetacritic) {
    params.append('metacritic', String(minMetacritic));
  }

  const url = `${CHEAPSHARK_BASE_URL}/deals?${params.toString()}`;
  const deals = await fetchJson<CheapSharkDealItem[]>(url, true);

  const seenIds = new Set<number>();
  const results: GameSummary[] = [];

  for (const deal of deals) {
    const mapped = mapCheapSharkDealToSummary(deal);
    if (seenIds.has(mapped.id)) {
      continue;
    }
    if (minMetacritic && (mapped.metacritic ?? 0) < minMetacritic) {
      continue;
    }
    seenIds.add(mapped.id);
    gameSummaryCache.set(mapped.id, mapped);
    results.push(mapped);
  }

  return results;
}

/**
 * Seçilen oyunun detaylı bilgilerini asenkron olarak çeker.
 */
export async function fetchGameDetail(gameId: number): Promise<GameDetail> {
  if (isRawgApiConfigured()) {
    const url = buildRawgUrl(`/games/${gameId}`);
    return fetchJson<GameDetail>(url);
  }

  const url = `${CHEAPSHARK_BASE_URL}/games?id=${gameId}`;
  const data = await fetchJson<CheapSharkGameDetailResponse>(url, true);
  const cached = gameSummaryCache.get(gameId);

  const bestDeal = data.deals[0];
  const cheapestEver = data.cheapestPriceEver;

  const infoLines: string[] = [];
  if (cached?.metacritic) {
    infoLines.push(`Metacritic Puanı: ${cached.metacritic} / 100`);
  }
  if (cached?.shortDescription) {
    infoLines.push(cached.shortDescription);
  }
  if (bestDeal) {
    infoLines.push(
      `Güncel En İyi Fiyat: $${bestDeal.price} (Liste Fiyatı: $${bestDeal.retailPrice})`
    );
  }
  if (cheapestEver) {
    const cheapestDate = formatUnixDate(cheapestEver.date);
    infoLines.push(
      `Tüm Zamanların En Düşük Fiyatı: $${cheapestEver.price}${
        cheapestDate ? ` (${cheapestDate})` : ''
      }`
    );
  }
  infoLines.push(
    `Mağaza Teklif Sayısı: ${data.deals.length} farklı mağazada listeleniyor.`
  );

  return {
    id: gameId,
    slug: data.info.title.toLowerCase().replace(/\s+/g, '-'),
    name: data.info.title,
    released: cached?.released ?? null,
    background_image: data.info.thumb || cached?.background_image || null,
    rating: cached?.rating ?? null,
    ratings_count: cached?.ratings_count ?? 0,
    metacritic: cached?.metacritic ?? null,
    genres: cached?.genres ?? [],
    platforms: cached?.platforms ?? [
      { platform: { id: 1, name: 'PC (Steam)', slug: 'pc' } },
    ],
    description_raw: infoLines.join('\n\n'),
    playtime: 0,
  };
}
