# 📐 Ekran Taslakları (Wireframe) ve React Navigation Akışı

Bu doküman, **BGP 201 Mobil Programlama** dönem projesi için hazırlanan ekran taslaklarını ve **React Navigation (`Stack + Bottom Tabs`)** mimarisini gösterir.

---

## 1. Navigasyon Mimarisi (`src/navigation/`)

```mermaid
flowchart TD
    Root["AppNavigator (Native Stack)"] -->|"user == null"| Login["LoginScreen (Giriş Yap)"]
    Login -->|"Kayıt Ol"| Register["RegisterScreen (Kayıt Ol)"]

    Root -->|"user != null"| Tabs["TabNavigator (Bottom Tabs)"]
    Root -->|"Oyun kartına tıkla"| Detail["GameDetailScreen (gameId, gameName)"]

    Tabs --> Home["1. HomeScreen (Keşfet)"]
    Tabs --> Search["2. SearchScreen (Ara)"]
    Tabs --> Library["3. LibraryScreen (Kütüphanem)"]
    Tabs --> Profile["4. ProfileScreen (Profil)"]

    Home --> Detail
    Search --> Detail
    Library --> Detail
```

---

## 2. Ekran Taslakları (7 Ekran)

### 1–2) Giriş & Kayıt Ekranları (`LoginScreen`, `RegisterScreen`)
```text
+-----------------------------------+
|         Oyun Kütüphanem           |
|   Kişisel oyun arşivine giriş     |
|                                   |
|  E-posta                          |
|  [ ornek@eposta.com            ]  |
|                                   |
|  Şifre                            |
|  [ ••••••••                    ]  |
|  * Doğrulama hata mesajı alanı *  |
|                                   |
|  [          Giriş Yap          ]  |
|     Hesabın yok mu? Kayıt Ol      |
+-----------------------------------+
```

### 3) Keşfet (`HomeScreen`)
```text
+-----------------------------------+
|  Keşfet                           |
+-----------------------------------+
|  Oyun Kütüphanem                  |
|  [RAWG API: Hazır] [Firebase: ..] |
|                                   |
|  Popüler Oyunlar (RAWG API)       |
|  +-----------------------------+  |
|  | The Witcher 3        ★ 4.7  |  |
|  | 2015 • RPG, Aksiyon         |  |
|  +-----------------------------+  |
|  | Elden Ring           ★ 4.8  |  |
|  | 2022 • Aksiyon RPG          |  |
|  +-----------------------------+  |
+-----------------------------------+
| [Keşfet] [Ara] [Kütüphane] [Prof] |
+-----------------------------------+
```

### 4) Ara (`SearchScreen`)
```text
+-----------------------------------+
|  Ara                              |
+-----------------------------------+
|  🔍 [ Oyun adı yaz... (debounce)] |
|  [Tümü] [RPG] [Aksiyon] [Indie]   |
|                                   |
|  FlatList Arama Sonuçları         |
|  +-----------------------------+  |
|  | [Img] Red Dead Redemption 2 |  |
|  |       2018 • ★ 4.8          |  |
|  +-----------------------------+  |
+-----------------------------------+
| [Keşfet] [Ara] [Kütüphane] [Prof] |
+-----------------------------------+
```

### 5) Oyun Detay (`GameDetailScreen`)
```text
+-----------------------------------+
|  [< Geri]   The Witcher 3    [♥]  |
+-----------------------------------+
|  [       Kapak Görseli         ]  |
|  The Witcher 3: Wild Hunt         |
|  2015 • RPG, Aksiyon • ★ 4.7      |
|                                   |
|  Durum: [Oynanacak] [Devam] [Bitti]|
|  Kişisel Puanım: ★★★★☆ (4/5)      |
|  Kişisel Yorumum:                 |
|  [ Yorum yaz & Firestore kaydet ] |
|                                   |
|  Oyun Özeti (RAWG API)            |
+-----------------------------------+
```

### 6) Kütüphanem (`LibraryScreen`)
```text
+-----------------------------------+
|  Kütüphanem                       |
+-----------------------------------+
| [Oynanacak] [Devam] [Bitti] [♥]   |
+-----------------------------------+
|  Firestore Kişisel Kayıtlarım     |
|  +-----------------------------+  |
|  | Elden Ring     Puanım: ★ 5  |  |
|  | "Boss savaşları efsane"     |  |
|  | [Düzenle]           [Sil]   |  |
|  +-----------------------------+  |
+-----------------------------------+
| [Keşfet] [Ara] [Kütüphane] [Prof] |
+-----------------------------------+
```

### 7) Profil (`ProfileScreen`)
```text
+-----------------------------------+
|  Profil                           |
+-----------------------------------+
|  [Foto]  Ad Soyad                 |
|          ogrenci@universite.edu   |
|  +--------+ +--------+ +-------+  |
|  |Bitti: 5| |Oyn.: 3 | |Fav: 2 |  |
|  +--------+ +--------+ +-------+  |
|                                   |
|  [ Fotoğraf Değiştir (Bonus)   ]  |
|  [        Oturumu Kapat        ]  |
+-----------------------------------+
| [Keşfet] [Ara] [Kütüphane] [Prof] |
+-----------------------------------+
```
