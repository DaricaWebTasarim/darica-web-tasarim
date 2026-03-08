# Site Configuration

Bu doküman, `config/site.json` dosyasının yapısını, tüm alanları ve kullanımını detaylı olarak açıklar.

## ⚠️ KRİTİK UYARI

**CONFIG UYGULAMA KURALLARI:**
- ✅ Hardcoded DEĞİŞKEN YASAK - Her şey config'den
- ✅ Domain bağımsız yapı ZORUNLU
- ✅ Tüm schema alanları config'de
- ✅ Dashboard'dan düzenlenebilir OLMALI
- ✅ Validation (Zod) EKSİKSİZ
- ✅ Migration guide TAM
- ✅ Hiçbir hardcoded değer olmayacak

## 📋 Config Dosyası Yapısı

**Dosya Konumu:** `/config/site.json`

**Özellikler:**
- Domain-bağımsız
- Dashboard'dan düzenlenebilir
- Hardcoded hiçbir değer yok
- Tüm sayfalar bu dosyadan okur

## 🗂️ Tam JSON Schema

```json
{
  "site": {
    "domain": "pendikwebtasarim.com",
    "name": "Pendik Web Tasarım",
    "title": "Pendik Web Tasarım ve Yazılım Ajansı",
    "city": "Pendik",
    "district": "İstanbul",
    "country": "Türkiye"
  },
  "contact": {
    "phone": "+90 545 181 4040",
    "email": "info@pendikwebtasarim.com",
    "website": "https://pendikwebtasarim.com",
    "whatsapp": "https://wa.me/905451814040?text=Merhaba",
    "liveSupport": "https://tawk.to/karakar",
    "address": {
      "street": "",
      "district": "Pendik",
      "city": "İstanbul",
      "postalCode": "34890",
      "country": "TR"
    },
    "geo": {
      "latitude": "40.8767",
      "longitude": "29.2344"
    },
    "workingHours": {
      "weekdays": "09:00 - 18:00",
      "saturday": "10:00 - 16:00",
      "sunday": "Kapalı"
    }
  },
  "social": {
    "facebook": "",
    "instagram": "",
    "twitter": "",
    "linkedin": "",
    "youtube": ""
  },
  "seo": {
    "metaTitle": "Pendik Web Tasarım | Profesyonel Web Sitesi Hizmetleri",
    "metaDescription": "Pendik'te profesyonel web tasarım ve yazılım hizmetleri. Kurumsal web sitesi, e-ticaret, SEO ve hosting çözümleri. Hemen teklif alın!",
    "keywords": [
      "pendik web tasarım",
      "pendik web sitesi",
      "pendik yazılım",
      "pendik e-ticaret",
      "pendik seo"
    ],
    "ogImage": "/KARAKAR-Web.webp",
    "favicon": "/favicon.ico",
    "logo": "/karakar.webp"
  },
  "schema": {
    "localBusiness": {
      "name": "Pendik Web Tasarım",
      "description": "Pendik'in en iyi web tasarım ve yazılım ajansı. Profesyonel web sitesi, e-ticaret ve SEO hizmetleri.",
      "slogan": "Pendik'in Dijital Çözüm Ortağı",
      "award": "Bölgenin En İyi Web Tasarım Ajansı",
      "priceRange": "₺₺",
      "areaServed": "Pendik",
      "knowsAbout": [
        "Web Tasarım",
        "Web Yazılım",
        "E-Ticaret",
        "SEO",
        "Kurumsal Web Sitesi",
        "Hosting"
      ]
    },
    "organization": {
      "foundedYear": "2020",
      "employeeCount": "10-50",
      "legalName": "KARAKAR Web Tasarım ve Yazılım Ajansı"
    },
    "aggregateRating": {
      "ratingValue": "4.9",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    }
  },
  "business": {
    "projectCount": "500+",
    "clientCount": "300+",
    "satisfactionRate": "98%",
    "experienceYears": "10+"
  },
  "integrations": {
    "googleAnalytics": "",
    "googleSearchConsole": "",
    "googleMapsApiKey": "",
    "facebookPixel": "",
    "tawkTo": "karakar"
  }
}
```

## 📝 Alan Açıklamaları

### Site Bilgileri

```typescript
interface SiteInfo {
  domain: string          // Domain adı (örn: pendikwebtasarim.com)
  name: string           // Kısa site adı (örn: Pendik Web Tasarım)
  title: string          // Tam başlık (örn: Pendik Web Tasarım ve Yazılım Ajansı)
  city: string           // Şehir (örn: Pendik)
  district: string       // İlçe (örn: İstanbul)
  country: string        // Ülke (örn: Türkiye)
}
```

**Kullanım:**
```tsx
const config = await getSiteConfig()

<title>{config.site.title}</title>
<h1>{config.site.name}</h1>
```

### İletişim Bilgileri

```typescript
interface ContactInfo {
  phone: string          // Telefon (+90 545 181 4040)
  email: string          // Email (info@domain.com)
  website: string        // Website URL (https://domain.com)
  whatsapp: string       // WhatsApp link (https://wa.me/...)
  liveSupport: string    // Canlı destek (https://tawk.to/...)
  address: {
    street: string       // Sokak/Cadde
    district: string     // İlçe
    city: string         // Şehir
    postalCode: string   // Posta kodu
    country: string      // Ülke kodu (TR)
  }
  geo: {
    latitude: string     // Enlem
    longitude: string    // Boylam
  }
  workingHours: {
    weekdays: string     // Hafta içi (09:00 - 18:00)
    saturday: string     // Cumartesi (10:00 - 16:00)
    sunday: string       // Pazar (Kapalı)
  }
}
```

**Kullanım:**
```tsx
<a href={`tel:${config.contact.phone}`}>
  {config.contact.phone}
</a>

<a href={config.contact.whatsapp}>
  WhatsApp
</a>
```

### Sosyal Medya

```typescript
interface SocialMedia {
  facebook: string       // Facebook URL
  instagram: string      // Instagram URL
  twitter: string        // Twitter URL
  linkedin: string       // LinkedIn URL
  youtube: string        // YouTube URL
}
```

**Kullanım:**
```tsx
{config.social.facebook && (
  <a href={config.social.facebook}>Facebook</a>
)}
```

### SEO Ayarları

```typescript
interface SEOSettings {
  metaTitle: string      // Meta title (60 char)
  metaDescription: string // Meta description (155 char)
  keywords: string[]     // Anahtar kelimeler
  ogImage: string        // OG image path
  favicon: string        // Favicon path
  logo: string           // Logo path
}
```

**Kullanım:**
```tsx
export const metadata: Metadata = {
  title: config.seo.metaTitle,
  description: config.seo.metaDescription,
  keywords: config.seo.keywords,
  openGraph: {
    images: [config.seo.ogImage],
  },
}
```

### Schema Markup

```typescript
interface SchemaSettings {
  localBusiness: {
    name: string         // İşletme adı
    description: string  // Açıklama
    slogan: string       // Slogan
    award: string        // Ödül/Başarı
    priceRange: string   // Fiyat aralığı (₺, ₺₺, ₺₺₺)
    areaServed: string   // Hizmet bölgesi
    knowsAbout: string[] // Uzmanlık alanları
  }
  organization: {
    foundedYear: string  // Kuruluş yılı
    employeeCount: string // Çalışan sayısı
    legalName: string    // Yasal isim
  }
  aggregateRating: {
    ratingValue: string  // Ortalama puan (4.9)
    reviewCount: string  // Yorum sayısı (127)
    bestRating: string   // En iyi puan (5)
    worstRating: string  // En kötü puan (1)
  }
}
```

**Kullanım:**
```tsx
const schema = {
  "@type": "LocalBusiness",
  "name": config.schema.localBusiness.name,
  "description": config.schema.localBusiness.description,
  "slogan": config.schema.localBusiness.slogan,
  // ...
}
```

### Business Stats

```typescript
interface BusinessStats {
  projectCount: string      // Proje sayısı (500+)
  clientCount: string       // Müşteri sayısı (300+)
  satisfactionRate: string  // Memnuniyet oranı (98%)
  experienceYears: string   // Deneyim yılı (10+)
}
```

**Kullanım:**
```tsx
<div className="stats">
  <div className="stat">
    <div className="value">{config.business.projectCount}</div>
    <div className="label">Proje</div>
  </div>
  <div className="stat">
    <div className="value">{config.business.clientCount}</div>
    <div className="label">Müşteri</div>
  </div>
</div>
```

### Entegrasyonlar

```typescript
interface Integrations {
  googleAnalytics: string      // GA ID (G-XXXXXXXXXX)
  googleSearchConsole: string  // GSC ID
  googleMapsApiKey: string     // Maps API key
  facebookPixel: string        // FB Pixel ID
  tawkTo: string              // Tawk.to ID
}
```

**Kullanım:**
```tsx
// Google Analytics
{config.integrations.googleAnalytics && (
  <Script
    src={`https://www.googletagmanager.com/gtag/js?id=${config.integrations.googleAnalytics}`}
  />
)}

// Google Maps
<iframe
  src={`https://maps.google.com/maps?q=${config.contact.geo.latitude},${config.contact.geo.longitude}&output=embed&key=${config.integrations.googleMapsApiKey}`}
/>
```

## 🔧 Config Kullanımı

### Server Component'te

```tsx
// app/(frontend)/page.tsx
import { getSiteConfig } from '@/lib/config'

export default async function HomePage() {
  const config = await getSiteConfig()
  
  return (
    <div>
      <h1>{config.site.title}</h1>
      <p>{config.schema.localBusiness.description}</p>
    </div>
  )
}
```

### Client Component'te (Props ile)

```tsx
// app/(frontend)/page.tsx (Server)
export default async function HomePage() {
  const config = await getSiteConfig()
  
  return <ContactForm config={config} />
}

// components/forms/contact-form.tsx (Client)
'use client'

export function ContactForm({ config }: { config: SiteConfig }) {
  return (
    <form>
      <input type="email" placeholder={config.contact.email} />
    </form>
  )
}
```

### Metadata Generation

```tsx
// app/(frontend)/layout.tsx
import type { Metadata } from 'next'
import { getSiteConfig } from '@/lib/config'

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig()
  
  return {
    title: {
      default: config.seo.metaTitle,
      template: `%s | ${config.site.name}`,
    },
    description: config.seo.metaDescription,
    keywords: config.seo.keywords,
    openGraph: {
      title: config.seo.metaTitle,
      description: config.seo.metaDescription,
      url: config.contact.website,
      siteName: config.site.name,
      images: [
        {
          url: `${config.contact.website}${config.seo.ogImage}`,
          width: 1200,
          height: 630,
        },
      ],
      locale: 'tr_TR',
      type: 'website',
    },
  }
}
```

### Schema Generation

```tsx
// lib/schema.ts
import type { SiteConfig } from '@/types'

export function generateLocalBusinessSchema(config: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "additionalType": "WebDesignAgency",
    "name": config.schema.localBusiness.name,
    "description": config.schema.localBusiness.description,
    "image": `${config.contact.website}${config.seo.logo}`,
    "logo": `${config.contact.website}${config.seo.logo}`,
    "url": config.contact.website,
    "telephone": config.contact.phone,
    "email": config.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": config.contact.address.street,
      "addressLocality": config.contact.address.district,
      "addressRegion": config.contact.address.city,
      "postalCode": config.contact.address.postalCode,
      "addressCountry": config.contact.address.country,
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": config.contact.geo.latitude,
      "longitude": config.contact.geo.longitude,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": config.contact.workingHours.weekdays.split(' - ')[0],
        "closes": config.contact.workingHours.weekdays.split(' - ')[1],
      },
    ],
    "priceRange": config.schema.localBusiness.priceRange,
    "areaServed": {
      "@type": "City",
      "name": config.schema.localBusiness.areaServed,
    },
    "knowsAbout": config.schema.localBusiness.knowsAbout,
    "slogan": config.schema.localBusiness.slogan,
    "award": config.schema.localBusiness.award,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": config.schema.aggregateRating.ratingValue,
      "reviewCount": config.schema.aggregateRating.reviewCount,
      "bestRating": config.schema.aggregateRating.bestRating,
      "worstRating": config.schema.aggregateRating.worstRating,
    },
  }
}
```

## 🔄 Config Güncelleme

### Dashboard'dan Güncelleme

```typescript
// app/api/admin/config/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { updateSiteConfig } from '@/lib/config'

export async function POST(request: NextRequest) {
  const config = await request.json()
  
  // Validate
  // ...
  
  // Update
  await updateSiteConfig(config)
  
  return NextResponse.json({ success: true })
}
```

### Manuel Güncelleme

```bash
# config/site.json dosyasını düzenle
nano config/site.json

# Değişiklikleri kaydet
# Yeni deploy
npm run build
```

## 🔀 Domain Değiştirme (Migration)

### Adımlar

**1. Config Güncelle**
```json
{
  "site": {
    "domain": "uskudarwebtasarim.com",  // ✏️ Değişti
    "name": "Üsküdar Web Tasarım",      // ✏️ Değişti
    "title": "Üsküdar Web Tasarım ve Yazılım Ajansı", // ✏️ Değişti
    "city": "Üsküdar",                  // ✏️ Değişti
    "district": "İstanbul",
    "country": "Türkiye"
  },
  "contact": {
    "email": "info@uskudarwebtasarim.com", // ✏️ Değişti
    "website": "https://uskudarwebtasarim.com", // ✏️ Değişti
    // Telefon, WhatsApp, LiveSupport aynı kalır
  },
  "seo": {
    "metaTitle": "Üsküdar Web Tasarım | ...", // ✏️ Değişti
    "keywords": ["üsküdar web tasarım", ...], // ✏️ Değişti
  },
  "schema": {
    "localBusiness": {
      "name": "Üsküdar Web Tasarım",    // ✏️ Değişti
      "description": "Üsküdar'ın en iyi...", // ✏️ Değişti
      "slogan": "Üsküdar'ın Dijital Çözüm Ortağı", // ✏️ Değişti
      "areaServed": "Üsküdar",          // ✏️ Değişti
    }
  }
}
```

**2. İçerikleri Sil**
```bash
# Dashboard'dan tüm içerikleri sil
# Veya JSON dosyalarını temizle
rm content/services.json
rm content/prices.json
rm content/regions.json
rm content/reviews.json
rm content/faq.json
```

**3. Yeni İçerik Gir**
- Dashboard'dan yeni hizmetler ekle
- Yeni fiyatlar ekle
- Yeni bölgeler ekle (Üsküdar mahalleleri)
- Yeni yorumlar ekle
- Yeni SSS ekle

**4. Deploy**
```bash
npm run build
vercel --prod
```

## ✅ Validation

### Zod Schema

```typescript
// lib/validation.ts
import { z } from 'zod'

export const siteConfigSchema = z.object({
  site: z.object({
    domain: z.string().regex(/^[a-z0-9.-]+\.[a-z]{2,}$/, 'Geçerli domain giriniz'),
    name: z.string().min(2, 'Site adı en az 2 karakter olmalı'),
    title: z.string().min(5, 'Başlık en az 5 karakter olmalı'),
    city: z.string().min(2, 'Şehir adı en az 2 karakter olmalı'),
    district: z.string(),
    country: z.string(),
  }),
  contact: z.object({
    phone: z.string().regex(/^\+90 5\d{2} \d{3} \d{2} \d{2}$/, 'Geçerli telefon giriniz'),
    email: z.string().email('Geçerli email giriniz'),
    website: z.string().url('Geçerli URL giriniz'),
    whatsapp: z.string().url('Geçerli WhatsApp linki giriniz'),
    liveSupport: z.string().url().optional(),
    // ...
  }),
  seo: z.object({
    metaTitle: z.string().max(60, 'Title en fazla 60 karakter olabilir'),
    metaDescription: z.string().max(155, 'Description en fazla 155 karakter olabilir'),
    keywords: z.array(z.string()),
    // ...
  }),
  // ...
})

export type SiteConfig = z.infer<typeof siteConfigSchema>
```

### Kullanım

```typescript
import { siteConfigSchema } from '@/lib/validation'

export async function POST(request: NextRequest) {
  const data = await request.json()
  
  try {
    const validConfig = siteConfigSchema.parse(data)
    await updateSiteConfig(validConfig)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: error.errors }, { status: 400 })
  }
}
```

## 📚 İlgili Dokümanlar

- [Project Structure](./project-structure.md) - Config loader implementation
- [SEO Strategy](./seo-strategy.md) - Schema generation
- [Admin Panel](./admin-panel.md) - Config editing interface
- [Deployment](./deployment.md) - Migration process

---

**Not:** Config dosyası tüm sitenin tek gerçek kaynağıdır (single source of truth). Hardcoded hiçbir değer yoktur.
