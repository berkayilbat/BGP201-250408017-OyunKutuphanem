import type { PreviewGame } from '../types';

/**
 * Navigasyon testi için geçici önizleme oyun verileri.
 * Hafta 10'da (Asenkron Programlama) RAWG REST API'den canlı verilerle değiştirilecektir.
 */
export const PREVIEW_GAMES: PreviewGame[] = [
  {
    id: 3328,
    name: 'The Witcher 3: Wild Hunt',
    year: '2015',
    genre: 'RPG • Aksiyon',
    rating: '4.7',
    summary:
      'Hafta 10 tamamlandığında bu alanda RAWG API üzerinden gelen gerçek oyun açıklaması, platform bilgileri ve kapak görseli yer alacak.',
  },
  {
    id: 28,
    name: 'Red Dead Redemption 2',
    year: '2018',
    genre: 'Aksiyon • Macera',
    rating: '4.8',
    summary:
      'Hafta 12 (Firebase) tamamlandığında bu ekrandan oyunu Oynanacak, Devam Ediyor veya Bitti listene ekleyip Firestore üzerinde saklayabileceksin.',
  },
  {
    id: 326243,
    name: 'Elden Ring',
    year: '2022',
    genre: 'Aksiyon RPG',
    rating: '4.8',
    summary:
      'React Navigation Stack + Tab yapısı ve parametreli ekran geçişi aktif durumdadır.',
  },
];
