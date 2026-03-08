# Admin Panel Kullanım Kılavuzu

Bu doküman, admin panelinin yapısını, özelliklerini ve kullanımını detaylı olarak açıklar.

## ⚠️ KRİTİK UYARI

**ADMIN PANEL UYGULAMA KURALLARI:**
- ✅ Tüm CRUD işlemleri ÇALIŞIR durumda
- ✅ TipTap editor FULL-WIDTH, split view
- ✅ Image upload + compression ÇALIŞMALI
- ✅ SEO & Schema yönetimi EKLE
- ✅ Form validation (Zod) ZORUNLU
- ✅ Her sayfa test edilecek
- ✅ Hiçbir form hatalı olmayacak
- ✅ Dashboard'dan config düzenleme ÇALIŞMALI

## 🔐 Giriş

**URL:** `http://localhost:3000/admin` (development)
**URL:** `https://pendikwebtasarim.com/admin` (production)

**Kimlik Bilgileri:**
- Kullanıcı Adı: `.env.local` dosyasında `ADMIN_USERNAME`
- Şifre: `.env.local` dosyasında `ADMIN_PASSWORD`

## 📊 Dashboard Yapısı

### Layout

```
┌─────────────────────────────────────────┐
│ Header (Logo + Logout)                  │
├──────────┬──────────────────────────────┤
│          │                              │
│ Sidebar  │ Main Content                 │
│          │                              │
│ - Genel  │ [Active Page Content]        │
│ - İçerik │                              │
│ - SEO    │                              │
│ - Ayarlar│                              │
│          │                              │
└──────────┴──────────────────────────────┘
```

### Sidebar Menü

**Genel**
- Dashboard (Ana Sayfa)

**İçerik Yönetimi**
- Hizmetler
- Fiyat Paketleri
- Hizmet Bölgeleri
- Yorumlar
- SSS

**SEO & Schema**
- SEO Ayarları
- Schema Yönetimi

**Ayarlar**
- Site Ayarları
- İletişim Bilgileri
- Sosyal Medya
- Entegrasyonlar

## 📝 Hizmetler Yönetimi

### Hizmet Listesi

**URL:** `/admin/hizmetler`

**Görünüm:**
```
┌────────────────────────────────────────┐
│ Hizmetler                    [+ Yeni]  │
├────────────────────────────────────────┤
│ ┌────────────────────────────────────┐ │
│ │ 🎨 Web Tasarım          [Düzenle]  │ │
│ │ Profesyonel web tasarım...         │ │
│ │ Slug: web-tasarim                  │ │
│ └────────────────────────────────────┘ │
│ ┌────────────────────────────────────┐ │
│ │ 💻 Web Yazılım          [Düzenle]  │ │
│ │ Özel web yazılım...                │ │
│ │ Slug: web-yazilim                  │ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

**Özellikler:**
- Hizmet listesi (card view)
- Arama
- Sıralama (drag-drop)
- Toplu silme

### Hizmet Ekleme/Düzenleme

**URL:** `/admin/hizmetler/yeni` veya `/admin/hizmetler/[id]`

**Form Alanları:**

```tsx
// Genel Bilgiler
- Hizmet Adı *
- Slug (otomatik oluşur)
- Kısa Açıklama *
- Icon (dropdown: Layout, Code2, ShoppingCart, vb.)
- Öne Çıkan (checkbox)

// Detaylı İçerik
- Detaylı Açıklama (TipTap WYSIWYG Editor)
  - Full-width editor
  - Split view preview
  - Toolbar: Bold, Italic, Heading, List, Link, vb.

// Görsel
- Görsel Yükle (drag-drop)
- Alt Text *
- Otomatik compression

// Özellikler
- Özellik Listesi (array)
  - [+ Özellik Ekle]
  - Her özellik: Text input + Sil butonu

// SEO
- Meta Title (60 karakter - sayaç)
- Meta Description (155 karakter - sayaç)
- Keywords (virgülle ayrılmış)
- OG Image (upload veya mevcut görsel)

// Butonlar
[Kaydet] [Önizle] [İptal]
```

**Validasyon:**
```typescript
const serviceSchema = z.object({
  name: z.string().min(2, 'Hizmet adı en az 2 karakter olmalı'),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug sadece küçük harf, rakam ve tire içerebilir'),
  description: z.string().min(10, 'Açıklama en az 10 karakter olmalı'),
  icon: z.string(),
  featured: z.boolean(),
  content: z.string().min(50, 'Detaylı içerik en az 50 karakter olmalı'),
  image: z.string().url().optional(),
  imageAlt: z.string().optional(),
  features: z.array(z.string()),
  seo: z.object({
    title: z.string().max(60, 'Title en fazla 60 karakter olabilir'),
    description: z.string().max(155, 'Description en fazla 155 karakter olabilir'),
    keywords: z.array(z.string()),
  }),
})
```

## 💰 Fiyat Paketleri Yönetimi

### Paket Listesi

**URL:** `/admin/fiyatlar`

**Görünüm:**
```
┌────────────────────────────────────────┐
│ Fiyat Paketleri              [+ Yeni]  │
├────────────────────────────────────────┤
│ ┌────────────────────────────────────┐ │
│ │ Başlangıç Paketi    [Düzenle] [Sil]│ │
│ │ 18.000₺                            │ │
│ │ 5 sayfa, Responsive, SEO...        │ │
│ └────────────────────────────────────┘ │
│ ┌────────────────────────────────────┐ │
│ │ Profesyonel Paket   [Düzenle] [Sil]│ │
│ │ 24.000₺                            │ │
│ │ 10 sayfa, Blog, Gelişmiş SEO...    │ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

### Paket Ekleme/Düzenleme

**Form Alanları:**

```tsx
// Genel
- Paket Adı *
- Fiyat (₺) *
- Öne Çıkan (checkbox)
- Popüler (badge gösterir)

// Özellikler
- Özellik Listesi (array)
  - [+ Özellik Ekle]
  - Her özellik: Text + Icon (check/x)

// Açıklama
- Kısa Açıklama
- Detaylı Açıklama (TipTap)

// CTA
- Buton Metni (default: "Paket Seçin")
- Buton Linki

// SEO (Product Schema için)
- Stokta var (checkbox)
- Geçerlilik Tarihi

[Kaydet] [Önizle] [İptal]
```

## 🗺️ Hizmet Bölgeleri Yönetimi

### Bölge Listesi

**URL:** `/admin/bolgeler`

**Özellikler:**
- Bölge listesi
- Harita görünümü (opsiyonel)
- Arama
- Filtreleme (şehir)

### Bölge Ekleme/Düzenleme

**Form Alanları:**

```tsx
// Genel
- Bölge Adı * (örn: Kurtköy)
- Slug (otomatik: kurtkoy-web-sitesi-tasarimi) (direkt URL: /kurtkoy-web-sitesi-tasarimi)
- Şehir * (örn: Pendik)

// Konum
- Enlem (Latitude)
- Boylam (Longitude)
- Adres (opsiyonel)

// İçerik
- Hero Başlık
- Hero Alt Başlık
- Ana İçerik (TipTap)
- SEO İçerik 1 (TipTap)
- SEO İçerik 2 (TipTap)

// Görsel
- Hero Görsel
- Alt Text

// Hizmetler
- Gösterilecek Hizmetler (multi-select)

// Fiyatlar
- Gösterilecek Paketler (multi-select)

// SSS
- Bölgeye Özel SSS (array)
  - Soru + Cevap

// SEO
- Meta Title (60 char)
- Meta Description (155 char)
- Keywords
- OG Image

[Kaydet] [Önizle] [İptal]
```

## ⭐ Yorum Yönetimi

### Yorum Listesi

**URL:** `/admin/yorumlar`

**Görünüm:**
```
┌────────────────────────────────────────┐
│ Yorumlar                     [+ Yeni]  │
│ [Tümü] [Onaylı] [Beklemede]           │
├────────────────────────────────────────┤
│ ┌────────────────────────────────────┐ │
│ │ ⭐⭐⭐⭐⭐ Ahmet Yılmaz             │ │
│ │ "Çok profesyonel bir ekip..."      │ │
│ │ Hizmet: Web Tasarım                │ │
│ │ Durum: ✅ Onaylı    [Düzenle] [Sil]│ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

**Özellikler:**
- Filtreleme (onaylı/beklemede)
- Sıralama (drag-drop)
- Toplu onaylama
- Toplu silme

### Yorum Ekleme/Düzenleme

**Form Alanları:**

```tsx
// Müşteri Bilgileri
- Ad Soyad *
- Şirket (opsiyonel)
- Fotoğraf (upload)
- Pozisyon (opsiyonel)

// Yorum
- Puan * (1-5 yıldız, 0.5 artışlarla)
- Yorum Metni *
- Tarih *

// Kategoriler (multi-select)
- Hız
- Kalite
- Destek
- Fiyat

// İlişkilendirme
- Hizmet (dropdown)
- Bölge (dropdown)
- Sayfa (multi-select: Ana Sayfa, Hizmetler, vb.)

// Ayarlar
- Onaylı (checkbox)
- Öne Çıkan (checkbox)
- Sıralama (number)

[Kaydet] [Önizle] [İptal]
```

**Toplu Import:**
```tsx
// CSV/JSON import
[Dosya Seç] [İçe Aktar]

// Format:
{
  "name": "Ahmet Yılmaz",
  "company": "ABC Ltd.",
  "rating": 5,
  "comment": "...",
  "service": "web-tasarim",
  "date": "2024-01-15"
}
```

## ❓ SSS Yönetimi

### SSS Listesi

**URL:** `/admin/sss`

**Görünüm:**
```
┌────────────────────────────────────────┐
│ SSS                          [+ Yeni]  │
├────────────────────────────────────────┤
│ ┌────────────────────────────────────┐ │
│ │ ↕️ Web sitesi fiyatları ne kadar? │ │
│ │ Kategori: Fiyatlandırma            │ │
│ │                     [Düzenle] [Sil]│ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

**Özellikler:**
- Sıralama (drag-drop)
- Kategorilere göre gruplama
- Arama

### SSS Ekleme/Düzenleme

**Form Alanları:**

```tsx
// Soru & Cevap
- Soru *
- Cevap * (TipTap)

// Kategori
- Kategori (dropdown veya yeni)
  - Genel
  - Fiyatlandırma
  - Hizmetler
  - Teknik
  - vb.

// Ayarlar
- Aktif (checkbox)
- Sıralama (number)

[Kaydet] [İptal]
```

## 🎯 SEO & Schema Yönetimi

### SEO Ayarları

**URL:** `/admin/seo`

**Bölümler:**

#### 1. Genel SEO

```tsx
// Ana Sayfa SEO
- Meta Title * (60 char - sayaç)
- Meta Description * (155 char - sayaç)
- Keywords (virgülle ayrılmış)
- OG Image (upload)

// Canonical URL
- Base URL (otomatik: config'den)

// Robots
- Index (checkbox)
- Follow (checkbox)
```

#### 2. LocalBusiness Schema

```tsx
// İşletme Bilgileri
- İşletme Adı *
- Açıklama *
- Slogan
- Ödül/Başarı

// Hizmet Alanı
- Fiyat Aralığı (dropdown: ₺, ₺₺, ₺₺₺)
- Hizmet Bölgesi * (şehir)

// Uzmanlık Alanları (multi-select + custom)
- Web Tasarım ✓
- Web Yazılım ✓
- E-Ticaret ✓
- SEO ✓
- [+ Yeni Alan Ekle]
```

#### 3. Organization Schema

```tsx
// Organizasyon
- Yasal İsim
- Kuruluş Yılı
- Çalışan Sayısı (dropdown: 1-10, 10-50, 50+)

// Sertifikalar (array)
- [+ Sertifika Ekle]
- Her sertifika: İsim + Yıl

// Ödüller (array)
- [+ Ödül Ekle]
- Her ödül: İsim + Yıl
```

#### 4. AggregateRating Schema

```tsx
// Yorum İstatistikleri
- Ortalama Puan (1-5, 0.1 artışlarla)
- Toplam Yorum Sayısı
- En İyi Puan (default: 5)
- En Kötü Puan (default: 1)

// Not: Bu değerler manuel girilir
```

#### 5. Business Stats

```tsx
// İstatistikler (Ana sayfada gösterilir)
- Proje Sayısı (örn: 500+)
- Müşteri Sayısı (örn: 300+)
- Memnuniyet Oranı (örn: 98%)
- Deneyim Yılı (örn: 10+)
```

**Kaydet Butonu:**
```tsx
[Kaydet ve Önizle Schema] [İptal]
```

**Schema Önizleme:**
```json
// JSON-LD Preview
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Pendik Web Tasarım",
  ...
}
```

## ⚙️ Site Ayarları

### Genel Ayarlar

**URL:** `/admin/ayarlar`

**Bölümler:**

#### 1. Site Bilgileri

```tsx
// Temel Bilgiler
- Domain * (örn: pendikwebtasarim.com)
- Site Adı *
- Site Başlığı *
- Şehir *
- İlçe *
- Ülke (default: Türkiye)
```

#### 2. İletişim Bilgileri

```tsx
// İletişim
- Telefon * (format: +90 5XX XXX XX XX)
- Email * (format: info@domain.com)
- WhatsApp (format: 905XXXXXXXXX)
- Canlı Destek URL (örn: https://tawk.to/karakar)

// Adres
- Sokak/Cadde
- İlçe
- Şehir
- Posta Kodu
- Ülke Kodu (TR)

// Konum
- Enlem (Latitude)
- Boylam (Longitude)

// Çalışma Saatleri
- Hafta İçi (örn: 09:00 - 18:00)
- Cumartesi (örn: 10:00 - 16:00)
- Pazar (örn: Kapalı)
```

#### 3. Sosyal Medya

```tsx
// Sosyal Medya Linkleri
- Facebook URL
- Instagram URL
- Twitter URL
- LinkedIn URL
- YouTube URL
```

#### 4. Entegrasyonlar

```tsx
// Analytics & Tracking
- Google Analytics ID
- Google Search Console ID
- Facebook Pixel ID

// APIs
- Google Maps API Key

// SMTP (Hardcoded - sadece görüntüleme)
- Host: mail.karakar.web.tr (readonly)
- User: info@karakar.web.tr (readonly)
- Port: 587 (readonly)
```

#### 5. Görsel Ayarları

```tsx
// Logolar
- Ana Logo (upload)
- Favicon (upload)
- OG Image (upload)

// Mevcut Görseller
[karakar.webp] [favicon.ico] [KARAKAR-Web.webp]
```

**Kaydet:**
```tsx
[Kaydet] [Varsayılana Dön] [İptal]
```

## 🖼️ Görsel Yönetimi

### Görsel Yükleme

**Drag & Drop Interface:**
```tsx
┌────────────────────────────────────────┐
│  📁 Görselleri buraya sürükleyin       │
│     veya tıklayarak seçin              │
│                                        │
│  Desteklenen formatlar:                │
│  JPG, PNG, WebP (Max: 2MB)             │
└────────────────────────────────────────┘
```

**Otomatik İşlemler:**
1. Compression (kalite: 85%)
2. WebP dönüşümü
3. Multiple sizes (400px, 800px, 1200px)
4. Alt text zorunlu

**Görsel Listesi:**
```tsx
┌────────────────────────────────────────┐
│ [Thumbnail] hero.webp                  │
│ 1200x600 - 245 KB                      │
│ Alt: Pendik Web Tasarım                │
│                     [Düzenle] [Sil]    │
├────────────────────────────────────────┤
│ [Thumbnail] service-1.webp             │
│ 800x400 - 156 KB                       │
│ Alt: Web Tasarım Hizmeti               │
│                     [Düzenle] [Sil]    │
└────────────────────────────────────────┘
```

**Toplu İşlemler:**
- Toplu silme
- Toplu alt text düzenleme
- Toplu compression

## 📧 Form Gönderileri

### Gönderim Listesi

**URL:** `/admin/gonderimler` (opsiyonel)

**Not:** Formlar SMTP ile email gönderir, veritabanı yok. Bu bölüm opsiyoneldir.

Eğer eklenirse:
```tsx
┌────────────────────────────────────────┐
│ Form Gönderileri                       │
│ [İletişim] [Teklif] [Hesaplayıcı]     │
├────────────────────────────────────────┤
│ ┌────────────────────────────────────┐ │
│ │ Ahmet Yılmaz - ahmet@example.com   │ │
│ │ 15 Ocak 2024, 14:30                │ │
│ │ Form: İletişim                     │ │
│ │                     [Görüntüle]    │ │
│ └────────────────────────────────────┘ │
└────────────────────────────────────────┘
```

## 🎨 TipTap Editor Özellikleri

### Toolbar

```tsx
[B] [I] [U] [S] | [H1] [H2] [H3] | [•] [1.] | [Link] [Image] | [Undo] [Redo]
```

**Özellikler:**
- Bold, Italic, Underline, Strike
- Headings (H1-H6)
- Bullet list, Ordered list
- Link ekleme
- Image ekleme
- Undo/Redo
- Code block
- Blockquote
- Horizontal rule

### Split View

```tsx
┌──────────────┬──────────────┐
│   Editor     │   Preview    │
│              │              │
│ # Başlık     │ Başlık       │
│              │              │
│ Paragraf...  │ Paragraf...  │
│              │              │
└──────────────┴──────────────┘
```

### Frontend Uyumluluğu

**Editor'daki stil = Frontend'deki stil**

```tsx
// Editor CSS
.ProseMirror h1 {
  font-size: 3.75rem;
  font-weight: 700;
  line-height: 1;
}

// Frontend CSS (aynı)
.content h1 {
  font-size: 3.75rem;
  font-weight: 700;
  line-height: 1;
}
```

## 🔒 Güvenlik

### Authentication

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  if (pathname.startsWith('/admin')) {
    const session = request.cookies.get('admin-session')
    
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }
}
```

### Authorization

```typescript
// lib/auth.ts
export async function verifyAdmin(username: string, password: string) {
  return (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  )
}
```

## 📚 İlgili Dokümanlar

- [Project Structure](./project-structure.md) - Data flow ve API routes
- [Features](./features.md) - WYSIWYG editor detayları
- [SEO Strategy](./seo-strategy.md) - Schema markup yönetimi
- [Site Config](./site-config.md) - Config dosyası yapısı

---

**Not:** Admin panel tamamen lokal çalışır. Deploy sonrası siteyle bağlantı kesilir. Yeni içerik için lokal düzenleme + yeni deploy gerekir.
