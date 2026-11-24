/**
 * RAWG REST API yapılandırma katmanı.
 * Hafta 10 (Asenkron Programlama) kapsamında fetch/axios istekleri bu dosyadan yönetilecektir.
 */

export const RAWG_BASE_URL =
  process.env.EXPO_PUBLIC_RAWG_BASE_URL || 'https://api.rawg.io/api';

export const RAWG_API_KEY = process.env.EXPO_PUBLIC_RAWG_API_KEY || '';

export function isRawgApiConfigured(): boolean {
  return (
    RAWG_API_KEY.trim().length > 0 &&
    RAWG_API_KEY !== 'buraya_rawg_api_anahtarini_yaz'
  );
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
