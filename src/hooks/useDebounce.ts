import { useEffect, useState } from 'react';

/**
 * Arama çubuğu optimizasyonu (Hafta 11):
 * Kullanıcı yazmayı bıraktıktan belirli bir süre (varsayılan 400ms) sonra
 * değeri güncelleyerek gereksiz API isteklerini önler.
 */
export function useDebounce<T>(value: T, delayMs = 400): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delayMs]);

  return debouncedValue;
}
