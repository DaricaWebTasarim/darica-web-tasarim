# Pendik Web Tasarım - Next.js Projesi

Modern, SEO-optimized, ve performans odaklı web tasarım ajansı sitesi. Next.js App Router, SSG, ve domain-bağımsız yapı ile geliştirilmiştir.

## ⚠️ KRİTİK PROJE KURALLARI

**PROJE GELİŞTİRME DİSİPLİNİ:**
- 🚫 **"SONRA YAPARIM" YASAK** - Her özellik eksiksiz tamamlanacak
- 🚫 **404 HATA KABUL EDİLMEZ** - Tüm linkler çalışır durumda
- 🚫 **YARI KALAN İŞ YOK** - Test edilmeden geçilmeyecek
- ✅ **SIRALAMA ÖNEMLİ** - Adım adım, docs/ sırasıyla
- ✅ **TÜM .md DOSYALARI** - Her satır uygulanacak
- ✅ **NEXT.JS %100 KOPYA** - Tasarım birebir aynı
- ✅ **SERVER-SIDE ONLY** - useEffect + fetch YASAK
- ✅ **DOMAIN BAĞIMSIZ** - Hardcoded değer yok

## 🎯 Proje Özeti

Bu proje, **5 farklı domain** için kullanılacak tek bir kod tabanıdır:
- pendikwebtasarim.com (ilk site)
- uskudarwebtasarim.com
- maltepewebtasarim.com
- kartalwebtasarim.com
- tuzlawebtasarim.com

Her domain için içerik değiştirilip yeniden deploy edilecektir.

## 🚀 Teknolojiler

- **Framework:** Next.js 14+ (App Router)
- **Rendering:** SSG (Static Site Generation)
- **Styling:** Tailwind CSS (Next.js tasarım sistemi kopyası)
- **Font:** Geist (Next.js'in kendi fontu)
- **Icons:** Lucide React (outline icons)
- **Forms:** React Hook Form + Zod
- **Editor:** TipTap (WYSIWYG)
- **Email:** Nodemailer (SMTP)
- **Deployment:** Vercel
- **Language:** TypeScript

## 📁 Proje Yapısı

Detaylı yapı için: [`docs/project-structure.md`](./docs/project-structure.md)

```
/
├── app/                    # Next.js App Router
├── components/            # React components
├── config/               # Site configuration
├── content/              # JSON data files
├── lib/                  # Utilities
├── public/              # Static assets
├── docs/                # Documentation
└── README.md
```

## 🎨 Tasarım Sistemi

**Tamamen Next.js (nextjs.org) tasarımının kopyasıdır.**

Detaylar: [`docs/design-system.md`](./docs/design-system.md)

- Renk paleti: Siyah, beyaz, mavi accent
- Font: Geist Sans/Mono
- Components: Next.js ile birebir aynı
- Animations: Smooth transitions ve micro-interactions

## 📊 SEO Stratejisi

Detaylı strateji: [`docs/seo-strategy.md`](./docs/seo-strategy.md)

- **Hedef:** Google 1. sıra (lokal SEO)
- **PSI Mobil:** %100 hedef
- **Schema Markup:** LocalBusiness, Service, Organization, AggregateRating, Product/Offer
- **Sitemap:** Dinamik oluşturulur
- **Robots.txt:** Optimize edilmiş

## ⚙️ Kurulum

### 1. Bağımlılıkları Yükle

```bash
npm install
```

### 2. Environment Variables

`.env.local` dosyası oluşturun:

```env
# SMTP Configuration
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@domain.com
SMTP_PASS=your_smtp_password
SMTP_FROM=your_email@domain.com

# Admin Authentication
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change_this_secure_password

# Contact Email
CONTACT_EMAIL=your_contact@domain.com

# Google Analytics & Search Console
NEXT_PUBLIC_GA_ID=your_ga_id
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your_verification_code

# Optional Integrations
NEXT_PUBLIC_GMAPS_KEY=
NEXT_PUBLIC_FB_PIXEL=
```

**⚠️ ÖNEMLİ:** Bu bilgileri asla GitHub'a commit etmeyin! `.env.local` dosyası `.gitignore`'da bulunmalıdır.

### 3. Site Config Düzenle

`config/site.json` dosyasını düzenleyin (veya dashboard kullanın):

```json
{
  "site": {
    "domain": "pendikwebtasarim.com",
    "name": "Pendik Web Tasarım",
    "title": "Pendik Web Tasarım ve Yazılım Ajansı",
    "city": "Pendik"
  }
}
```

Detaylı config yapısı: [`docs/site-config.md`](./docs/site-config.md)

### 4. Development Server

```bash
npm run dev
```

Tarayıcıda açın: http://localhost:3000

## 🔧 Admin Panel

**URL:** http://localhost:3000/admin

**Özellikler:**
- İçerik yönetimi (WYSIWYG editor)
- Hizmet ekleme/düzenleme
- Fiyat paketleri yönetimi
- Hizmet bölgeleri yönetimi
- Yorum sistemi
- SEO & Schema ayarları
- Site ayarları (config düzenleme)

Detaylar: [`docs/admin-panel.md`](./docs/admin-panel.md)

## 📦 Build & Deploy

### Production Build

```bash
npm run build
```

### Vercel Deploy

Detaylı deploy adımları: [`docs/deployment.md`](./docs/deployment.md)

1. GitHub'a push
2. Vercel'e bağla
3. Environment variables ekle
4. Deploy

### Yeni Domain İçin Deploy

1. Dashboard'dan tüm içerikleri sil
2. `config/site.json` dosyasını güncelle (domain, city, vb.)
3. Yeni içerikleri gir
4. Yeni domain için deploy et

## 🎯 Özellikler

Tüm özellikler listesi: [`docs/features.md`](./docs/features.md)

### Frontend
- ✅ SSG (Static Site Generation)
- ✅ Next.js tasarım sistemi (birebir kopya)
- ✅ Responsive (mobile-first)
- ✅ PWA (manifest + icons)
- ✅ Image optimization (WebP, AVIF)
- ✅ Lazy loading + blur placeholders
- ✅ Skeleton loaders
- ✅ Smooth animations
- ✅ Touch gestures (mobil)
- ✅ Bottom sheet modals
- ✅ Sticky bottom bar (telefon/WhatsApp)
- ✅ Scroll to top button

### Backend
- ✅ Server-side data fetching (NO useEffect + fetch)
- ✅ SMTP email sending
- ✅ Form validation (Zod)
- ✅ Rate limiting
- ✅ Honeypot spam protection
- ✅ JSON-based content storage

### SEO
- ✅ Metadata API
- ✅ Schema markup (7+ types)
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ OG images (auto-generated)
- ✅ Breadcrumbs
- ✅ Canonical URLs

### Admin
- ✅ WYSIWYG editor (TipTap)
- ✅ Split view preview
- ✅ Image upload & compression
- ✅ SEO & Schema management
- ✅ Review system
- ✅ Form submissions viewer

## 📄 Sayfa Yapısı

### Frontend Sayfalar
- `/` - Ana Sayfa
- `/kurumsal` - Hakkımızda
- `/hizmetlerimiz` - Hizmetler listesi
- `/[service-slug]` - Hizmet detay (örn: /web-tasarim)
- `/fiyatlarimiz` - Fiyat paketleri
- `/hizmet-bolgeleri` - Bölgeler listesi
- `/[region-slug]` - Bölge detay (örn: /kurtkoy-web-sitesi-tasarimi)
- `/sss` - Sıkça Sorulan Sorular
- `/iletisim` - İletişim formu
- `/teklif-al` - Teklif formu
- `/fiyat-hesapla` - Fiyat hesaplayıcı

### Admin Sayfalar
- `/admin` - Dashboard
- `/admin/hizmetler` - Hizmet yönetimi
- `/admin/fiyatlar` - Fiyat yönetimi
- `/admin/bolgeler` - Bölge yönetimi
- `/admin/yorumlar` - Yorum yönetimi
- `/admin/sss` - SSS yönetimi
- `/admin/ayarlar` - Site ayarları
- `/admin/seo` - SEO & Schema

## 🔒 Güvenlik

- ✅ Environment variables (.env.local)
- ✅ Admin authentication
- ✅ Rate limiting (form spam)
- ✅ Honeypot fields
- ✅ CSRF protection
- ✅ XSS protection
- ✅ Secure headers (Vercel)

## 📱 Mobil Optimizasyon

- ✅ Native app benzeri deneyim
- ✅ Touch-friendly (44px minimum)
- ✅ Swipe gestures
- ✅ Bottom sheet modals
- ✅ Sticky bottom bar (scroll-aware)
- ✅ Smooth transitions
- ✅ iOS/Android safe areas

## 🎨 Domain Bağımsızlık

**Tüm veriler `config/site.json` dosyasından okunur.**

Hardcoded hiçbir şey yoktur:
- Site adı, domain, şehir
- İletişim bilgileri
- SEO meta tags
- Schema markup
- Business stats
- Sosyal medya linkleri

## 📚 Dokümantasyon

- [`docs/project-structure.md`](./docs/project-structure.md) - Klasör yapısı ve organizasyon
- [`docs/seo-strategy.md`](./docs/seo-strategy.md) - SEO stratejisi ve schema detayları
- [`docs/design-system.md`](./docs/design-system.md) - Tasarım sistemi (Next.js kopyası)
- [`docs/features.md`](./docs/features.md) - Tüm özellikler listesi
- [`docs/admin-panel.md`](./docs/admin-panel.md) - Dashboard kullanımı
- [`docs/deployment.md`](./docs/deployment.md) - Deploy adımları
- [`docs/site-config.md`](./docs/site-config.md) - Config dosyası yapısı

## 🤝 Geliştirici

**KARAKAR Web Tasarım ve Yazılım Ajansı**

- Telefon: +90 545 181 4040
- E-Posta: info@karakar.web.tr
- Website: https://karakar.web.tr
- WhatsApp: https://wa.me/905451814040?text=Merhaba
- Canlı Destek: https://tawk.to/karakar

## 📝 Lisans

Bu proje KARAKAR Web tarafından geliştirilmiştir.

---

**Not:** Proje başlatmadan önce tüm dokümantasyonu okuyun ve `config/site.json` dosyasını düzenleyin.
