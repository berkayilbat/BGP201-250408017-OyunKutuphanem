# 🎮 Oyun Yorumlama & Kişisel Kütüphane — BGP 201 Haftalık Proje Planı

> **Ders:** BGP 201 Mobil Programlama (Dönem Projesi — %30 Ağırlık)  
> **Teknoloji:** React Native (Expo `blank-typescript`) + TypeScript + React Navigation  
> **Harici API:** RAWG Video Games Database REST API  
> **Bulut Arka Uç (Zorunlu):** Firebase (Authentication + Firestore)  
> **Depo Adı:** `BGP201-250408017-OyunKutuphanem` *(Berkay Yılbat — Bireysel)*

---

## Temel Kurulum (Hafta 4–7 / Ara Kontrol Hazırlığı) — *Tamamlandı*
**Amaç:** Yönerge 3.2 ve 3.3'e tam uyumlu proje iskeleti, tema dosyası, Context API ve React Navigation (`Stack + Tab`) yapısını kurmak.

- [x] `npx create-expo-app@latest --template blank-typescript` ile TypeScript proje kurulumu
- [x] Yönerge 3.2 klasör yapısı (`App.tsx`, `src/screens`, `components`, `navigation`, `context`, `services`, `hooks`, `types`, `utils`, `constants`, `docs/`)
- [x] Tema dosyası (`src/constants/theme.ts`: `COLORS`, `FONT_SIZES`, `LINE_HEIGHTS`, `SPACING`, `RADIUS`)
- [x] React Navigation (`@react-navigation/native`, `native-stack`, `bottom-tabs`) ile 7 ekranlı `Stack + Tab` navigasyonu
- [x] `AuthContext` (`useState` / `useContext`) ekranlar arası paylaşılan oturum durumu
- [x] `.env.example` (RAWG + Firebase değişkenleri) ve `.gitignore` güvenlik kuralları
- **Örnek Commit:** `H7: Proje iskeleti, tema ve React Navigation (Stack + Tab) eklendi`

---

## Hafta 9 (Atölye 1): Formlar ve Veri Doğrulama
**Zorunlu Hedef:** En az 1 kayıt/ekleme formu ve hatalı girişte kullanıcıya uyarı mesajı (5 puan) + Ara kontrol demosu hazırlığı.
- [ ] `LoginScreen` ve `RegisterScreen` formlarının `src/utils/validation.ts` ile tam doğrulama akışı
- [ ] `GameDetailScreen` içine **Kişisel Puanlama (1–5) & Yorum/Not Ekleme Formu** (boş yorum/geçersiz puan uyarıları)
- [ ] **Bonus (+1):** `KeyboardAvoidingView` + `useRef` ile alanlar arası klavye odak yönetimi (`onSubmitEditing`)
- **Örnek Commit:** `H9: Kayit, giris ve oyun yorumlama formlari ile dogrulama eklendi`

---

## Hafta 10 (Atölye 2): Asenkron Programlama (REST API) — *Tamamlandı*
**Zorunlu Hedef:** Harici REST API'den (`RAWG` / `FreeToGame`) `fetch` ile veri çekme, yükleniyor ve hata durumları (6 puan).
- [x] `src/services/api.ts` içine popüler oyun listesi (`fetchPopularGames`) ve detay (`fetchGameDetail`) asenkron servisleri (RAWG anahtarı varsa RAWG, yoksa anahtarsız FreeToGame Public REST API desteği)
- [x] `src/components/GameCard.tsx` ve `src/components/StateView.tsx` (`LoadingView` + `ErrorView` / Tekrar Dene) bileşenleri
- [x] `HomeScreen` ve `GameDetailScreen` ekranlarında canlı API verisi, `ActivityIndicator` yükleniyor ve hata + "Tekrar Dene" ekranı
- [x] **Bonus (+1):** `RefreshControl` ile aşağı çekerek yenileme (pull-to-refresh)
- **Örnek Commit:** `H10: Harici REST API entegrasyonu, yukleniyor/hata durumlari ve pull-to-refresh eklendi`

---

## Hafta 11 (Atölye 3): Dinamik Listeler, Arama ve Filtreleme — *Tamamlandı*
**Zorunlu Hedef:** `FlatList` / `SectionList` ile dinamik liste, arama veya filtreleme (4 puan).
- [x] `src/hooks/useDebounce.ts` hook'u ile arama çubuğu optimizasyonu (400 ms)
- [x] `SearchScreen` ekranında `FlatList` ile canlı oyun arama ve Metacritic puan filtreleme (`Tümü`, `MC 90+`, `MC 85+`, `MC 80+`)
- [x] `EmptyView` boş sonuç (Empty State) görünümü
- [x] **Bonus (+1):** `LibraryScreen` ekranında `SectionList` ile oyunları duruma göre (*Devam Ediyor*, *Oynanacak*, *Bitti*) gruplama ve kütüphane içi arama/filtreleme
- **Örnek Commit:** `H11: FlatList dinamik arama, debounce, filtreleme ve SectionList kutuphane eklendi`

---

## Hafta 12 (Atölye 4): Firebase (Authentication + Firestore) — *Tamamlandı*
**Zorunlu Hedef:** Firebase ile gerçek kayıt/giriş (6 puan) ve Firestore'da ekleme-listeleme-güncelleme-silme (6 puan).
- [x] `firebase` JS SDK kurulumu ve `src/services/firebase.ts` yapılandırması (`.env` üzerinden)
- [x] `AuthContext` içine Firebase Authentication (`signInWithEmailAndPassword`, `createUserWithEmailAndPassword`, `updateProfile`, `onAuthStateChanged`, `signOut`) bağlanması
- [x] `src/services/libraryService.ts` ile Firestore `libraries` koleksiyonunda CRUD işlemleri (Ekleme, Listeleme, Puan/Not/Durum Güncelleme, Silme)
- [x] `LibraryReviewForm` ile `GameDetailScreen`, `LibraryScreen` ve `ProfileScreen` ekranlarının Firestore verisine bağlanması
- [x] **Bonus (+1):** Güncelleme (`updateDoc`), silme (`deleteDoc`) ve oturumdan çıkış (`signOut`) akışlarının tamamlanması
- **Örnek Commit:** `H12: Firebase Authentication ve Firestore kutuphane CRUD islemleri eklendi`

---

## Hafta 13 (Atölye 5): Cihaz Donanımı & Eksik Tamamlama
**Zorunlu Hedef:** Tüm zorunlu özelliklerin tamamlanması; hata, yükleniyor ve boş liste durumlarının gözden geçirilmesi (4 puan).
- [ ] Tüm ekranlarda hata, yükleniyor ve boş liste durumlarının doğrulanması
- [ ] `ProfileScreen` ekranında Firestore verisinden dinamik istatistikler (Bitti, Oynanacak, Favori, Ortalama Puan)
- [ ] **Bonus (+2 puan):** `expo-image-picker` ile `ProfileScreen` ekranında kamera/galeriden profil fotoğrafı seçme, izin isteme ve izin reddini yönetme
- **Örnek Commit:** `H13: Bos/hata durumlari tamamlandi ve kamera-galeri izin yonetimi eklendi`

---

## Hafta 14 (Atölye 6): Test, Dokümantasyon ve Final Teslimi
**Zorunlu Hedef:** Hata düzeltme, eksiksiz `README.md`, 2–3 dk demo videosu ve final teslimi (4 puan).
- [ ] `npx tsc --noEmit` ile sıfır TypeScript hatası kontrolü
- [ ] Temiz kurulum testi (`npm install` + `npx expo start`)
- [ ] En az 5 ekran görüntüsü ve 2–3 dakikalık demo videosunun `docs/` klasörüne eklenmesi
- [ ] `README.md` tüm zorunlu başlıklarla (yapay zekâ beyanı dahil) tamamlanması
- [ ] **Bonus (+1):** `EAS Build` ile kurulabilir Android APK derlenmesi
- **Örnek Commit:** `H14: Final testleri, README, ekran goruntuleri ve demo videosu eklendi`

---

## Hafta 15: Canlı Sunum ve Kod Soru-Cevap (15 Puan)
- [ ] Sınıfta canlı demo (Bireysel: 7–10 dk / Grup: 12–15 dk)
- [ ] Öğretim elemanının seçeceği 2–3 dosyayı (ör. `AppNavigator.tsx`, `api.ts`, `firebase.ts`, `AuthContext.tsx`) satır satır açıklama provası
