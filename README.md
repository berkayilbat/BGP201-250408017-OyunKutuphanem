# 🎮 Oyun Yorumlama & Kişisel Kütüphane Uygulaması

## 1. Proje ve Öğrenci Bilgileri
- **Ders:** BGP 201 Mobil Programlama — Dönem Projesi
- **Proje Adı:** OyunKutuphanem (Kişisel Oyun Arşivi ve Yorumlama Uygulaması)
- **Kategori:** Hobi ve Koleksiyon
- **Öğrenci Adı Soyadı:** Berkay Yılbat
- **Öğrenci Numarası:** 250408017
- **Çalışma Şekli:** Bireysel
- **GitHub Depo Adı:** `BGP201-250408017-OyunKutuphanem`

---

## 2. Uygulamanın Amacı
Kullanıcıların **RAWG Video Games Database API** üzerinden oyunları keşfedip arayabildiği; oynadığı, devam ettiği veya oynamayı planladığı oyunları **Firebase Firestore** üzerinde kişisel listeler (*Oynanacak*, *Devam Ediyor*, *Bitti*, *Favoriler*) halinde arşivleyip puanlayabildiği ve yorum/not ekleyebildiği bir React Native mobil uygulamasıdır.

---

## 3. Özellik Listesi
- **Kullanıcı Kimlik Doğrulama (Firebase Auth):** E-posta ve şifre ile kayıt olma, giriş yapma ve oturumu kapatma.
- **Form Doğrulama:** Kayıt, giriş ve oyun yorum/puan ekleme formlarında hatalı giriş kontrolü ve uyarı mesajları.
- **Harici REST API Entegrasyonu (RAWG API):** Popüler ve yeni çıkan oyunları asenkron çekme, yükleniyor ve hata durumları yönetimi.
- **Dinamik Liste ve Optimize Arama:** `FlatList` ile oyun listeleme, debounce optimizasyonlu arama ve tür filtreleme.
- **Kişisel Kütüphane (Firestore CRUD):** Oyunları listelere ekleme, listeleme, kişisel puan (1–5) ve not/yorum güncelleme, favorilere ekleme ve silme.
- **İsteğe Bağlı Bonus Özellik:** `expo-image-picker` ile kamera/galeri izni yönetimi ve profil fotoğrafı seçimi *(Hafta 13)*.

---

## 4. Kullanılan Kütüphaneler ve API'ler
- **Framework & Dil:** React Native (Expo `blank-typescript`), TypeScript
- **Navigasyon:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`
- **İkonlar:** `@expo/vector-icons`
- **Bulut Arka Uç:** Firebase Authentication & Cloud Firestore *(Hafta 12)*
- **Harici REST API:** [RAWG Video Games Database API](https://rawg.io/apidocs)

---

## 5. Proje Klasör Yapısı (BGP 201 Bölüm 3.2)
```text
├── App.tsx                  # Uygulama giriş noktası (SafeAreaProvider + AuthProvider + AppNavigator)
├── app.json                 # Expo yapılandırması
├── package.json             # Bağımlılıklar ve scriptler
├── tsconfig.json            # TypeScript strict yapılandırması
├── .env.example             # RAWG ve Firebase ortam değişkeni şablonu (.env depoya yüklenmez)
├── .gitignore               # node_modules ve .env koruma kuralları
├── README.md                # Proje dokümantasyonu
├── assets/                  # Görseller ve uygulama ikonları
├── docs/                    # Haftalık plan, wireframe, ekran görüntüleri ve demo videosu
└── src/
    ├── screens/             # HomeScreen, SearchScreen, LibraryScreen, ProfileScreen, GameDetailScreen, LoginScreen, RegisterScreen
    ├── components/          # Tekrar kullanılan UI bileşenleri
    ├── navigation/          # AppNavigator.tsx, TabNavigator.tsx, types.ts
    ├── context/             # AuthContext.tsx (ekranlar arası paylaşılan oturum durumu)
    ├── services/            # api.ts (RAWG), firebase.ts (Auth & Firestore)
    ├── hooks/               # useAuth.ts (özel hook'lar)
    ├── types/               # index.ts (TypeScript veri modelleri)
    ├── utils/               # validation.ts (form doğrulama fonksiyonları)
    └── constants/           # theme.ts (COLORS, FONT_SIZES, SPACING, RADIUS)
```

---

## 6. Kurulum ve Çalıştırma Adımları
1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. `.env.example` dosyasını `.env` olarak kopyalayıp kendi **RAWG API** ve **Firebase** anahtarlarınızı girin.
3. TypeScript tip kontrolünü çalıştırın:
   ```bash
   npx tsc --noEmit
   ```
4. Uygulamayı başlatın:
   ```bash
   npx expo start
   ```
5. Telefonunuzdaki **Expo Go** uygulamasıyla QR kodu okutun veya Android emülatörde `a` tuşuna basın.

---

## 7. Ekran Görüntüleri *(Final teslimde en az 5 ekran görüntüsü `docs/` içine eklenecektir)*
| Giriş Ekranı | Keşfet | Arama | Oyun Detay | Kütüphanem |
| :---: | :---: | :---: | :---: | :---: |
| *Eklenecek* | *Eklenecek* | *Eklenecek* | *Eklenecek* | *Eklenecek* |

---

## 8. Demo Videosu
- 2–3 dakikalık ekran kaydı final tesliminde `docs/` klasörüne (veya video bağlantısı olarak buraya) eklenecektir.

---

## 9. Yapay Zekâ Kullanım Beyanı (BGP 201 Bölüm 3.6)
Bu projenin planlama, klasör mimarisi kurulumu, TypeScript tip tanımları ve hata ayıklama aşamalarında yapay zekâ destekli kodlama asistanından yardımcı araç olarak faydalanılmıştır. Üretilen tüm kodlar tarafımca incelenmiş, düzenlenmiş, test edilmiş olup proje sunumunda her dosya açıklanabilir durumdadır.
