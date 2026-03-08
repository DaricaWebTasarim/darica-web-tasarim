# SEO Stratejisi

Bu doküman, projenin SEO stratejisini, schema markup detaylarını, lokal SEO taktiklerini ve teknik SEO gereksinimlerini açıklar.

## ⚠️ KRİTİK UYARI

**SEO UYGULAMA KURALLARI:**
- ✅ 10 Schema tipi MUTLAKA eksiksiz uygulanacak
- ✅ Her sayfa için metadata ZORUNLU
- ✅ Sitemap.xml ve robots.txt EKSİKSİZ
- ✅ Breadcrumb her sayfada (ana sayfa hariç)
- ✅ OG images otomatik generate
- ✅ Canonical URLs tüm sayfalarda
- ✅ Hiçbir schema eksik bırakılmayacak
- ✅ Test edilmeden deploy YAPILMAYACAK

## 🎯 SEO Hedefleri

- **Birincil Hedef:** Google'da 1. sıra (lokal aramalar)
- **Performans:** PSI Mobil %100
- **Rendering:** SSG (Static Site Generation)
- **Odak:** Lokal SEO (şehir/bölge bazlı)

## 🔑 Anahtar Kelime Stratejisi

### Pendik Örneği

**Ana Anahtar Kelimeler:**
- Pendik web tasarım
- Pendik web sitesi
- Pendik web yazılım
- Pendik e-ticaret
- Pendik SEO

**Uzun Kuyruk Anahtar Kelimeler:**
- Pendik'te web tasarım firması
- Pendik'te web sitesi yapan firmalar
- Pendik kurumsal web tasarım
- Pendik e-ticaret sitesi
- Pendik web tasarım ajansı

**Bölge Bazlı Anahtar Kelimeler:**
- Kurtköy web tasarım
- Kaynarca web sitesi
- Esenyalı web yazılım
- Velibaba e-ticaret
- Pendik Merkez SEO

### Anahtar Kelime Yerleşimi

**Title Tag:**
```
[Şehir] Web Tasarım | Profesyonel Web Sitesi Hizmetleri
Örnek: Pendik Web Tasarım | Profesyonel Web Sitesi Hizmetleri
```

**Meta Description:**
```
[Şehir]'te profesyonel web tasarım ve yazılım hizmetleri. Kurumsal web sitesi, e-ticaret, SEO ve hosting çözümleri. Hemen teklif alın!
```

**H1:**
```
[Şehir] Web Tasarım ve Yazılım Ajansı
```

**H2 Örnekleri:**
- [Şehir]'te Web Tasarım Hizmetleri
- Neden [Şehir] Web Tasarım?
- [Şehir] Hizmet Bölgelerimiz

## 📊 Schema Markup Detayları

### 1. LocalBusiness Schema

**En önemli schema - Her sayfada olmalı**

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "additionalType": "WebDesignAgency",
  "name": "Pendik Web Tasarım",
  "description": "Pendik'in en iyi web tasarım ve yazılım ajansı. Profesyonel web sitesi, e-ticaret ve SEO hizmetleri.",
  "image": "https://pendikwebtasarim.com/karakar.webp",
  "logo": "https://pendikwebtasarim.com/karakar.webp",
  "url": "https://pendikwebtasarim.com",
  "telephone": "+905451814040",
  "email": "info@pendikwebtasarim.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "",
    "addressLocality": "Pendik",
    "addressRegion": "İstanbul",
    "postalCode": "34890",
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "40.8767",
    "longitude": "29.2344"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "16:00"
    }
  ],
  "priceRange": "₺₺",
  "areaServed": {
    "@type": "City",
    "name": "Pendik"
  },
  "knowsAbout": [
    "Web Tasarım",
    "Web Yazılım",
    "E-Ticaret",
    "SEO",
    "Kurumsal Web Sitesi",
    "Hosting"
  ],
  "slogan": "Pendik'in Dijital Çözüm Ortağı",
  "award": "Bölgenin En İyi Web Tasarım Ajansı",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "127",
    "bestRating": "5",
    "worstRating": "1"
  }
}
```

**Dinamik Oluşturma:**

```typescript
// lib/schema.ts
export function generateLocalBusinessSchema(config: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "additionalType": "WebDesignAgency",
    "name": config.site.name,
    "description": config.schema.localBusiness.description,
    "url": `https://${config.site.domain}`,
    "telephone": config.contact.phone,
    "email": config.contact.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": config.site.city,
      "addressRegion": config.site.district,
      "addressCountry": "TR"
    },
    // ...
  }
}
```

### 2. Organization Schema

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Pendik Web Tasarım",
  "legalName": "KARAKAR Web Tasarım ve Yazılım Ajansı",
  "url": "https://pendikwebtasarim.com",
  "logo": "https://pendikwebtasarim.com/karakar.webp",
  "foundingDate": "2020",
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "value": "10-50"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+905451814040",
    "contactType": "customer service",
    "email": "info@pendikwebtasarim.com",
    "availableLanguage": "Turkish"
  },
  "sameAs": [
    "https://www.facebook.com/...",
    "https://www.instagram.com/...",
    "https://www.linkedin.com/..."
  ]
}
```

### 3. WebSite Schema (Sitelinks Searchbox)

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Pendik Web Tasarım",
  "url": "https://pendikwebtasarim.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://pendikwebtasarim.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

### 4. Service Schema

**Her hizmet için ayrı schema**

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Web Tasarım",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Pendik Web Tasarım"
  },
  "areaServed": {
    "@type": "City",
    "name": "Pendik"
  },
  "description": "Profesyonel ve modern web tasarım hizmetleri. Responsive, SEO-uyumlu ve kullanıcı dostu web siteleri.",
  "offers": {
    "@type": "Offer",
    "availability": "https://schema.org/InStock",
    "priceRange": "₺₺"
  }
}
```

### 5. Product/Offer Schema (Fiyat Paketleri)

**Google'da fiyat gösterimi için kritik**

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Başlangıç Web Tasarım Paketi",
  "description": "5 sayfa, responsive tasarım, temel SEO, 1 yıl hosting",
  "image": "https://pendikwebtasarim.com/packages/baslangic.webp",
  "brand": {
    "@type": "Brand",
    "name": "Pendik Web Tasarım"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://pendikwebtasarim.com/fiyatlarimiz",
    "priceCurrency": "TRY",
    "price": "18000",
    "priceValidUntil": "2025-12-31",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Pendik Web Tasarım"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "127"
  }
}
```

### 6. BreadcrumbList Schema

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Ana Sayfa",
      "item": "https://pendikwebtasarim.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Hizmet Bölgeleri",
      "item": "https://pendikwebtasarim.com/hizmet-bolgeleri"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Kurtköy Web Sitesi Tasarımı",
      "item": "https://pendikwebtasarim.com/kurtkoy-web-sitesi-tasarimi"
    }
  ]
}
```

### 7. FAQPage Schema

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Web sitesi fiyatları ne kadardır?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Web sitesi fiyatlarımız 18.000₺'den başlamaktadır. Detaylı fiyatlandırma için fiyatlarımız sayfasını ziyaret edebilirsiniz."
      }
    }
  ]
}
```

### 8. Review Schema

```json
{
  "@context": "https://schema.org",
  "@type": "Review",
  "itemReviewed": {
    "@type": "LocalBusiness",
    "name": "Pendik Web Tasarım"
  },
  "author": {
    "@type": "Person",
    "name": "Ahmet Yılmaz"
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": "5",
    "bestRating": "5",
    "worstRating": "1"
  },
  "reviewBody": "Çok profesyonel bir ekip. Web sitemiz harika oldu, teşekkürler!",
  "datePublished": "2024-01-15"
}
```

### 9. Article Schema (SEO İçerik Alanları)

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Pendik'te Web Tasarım Neden Önemlidir?",
  "author": {
    "@type": "Organization",
    "name": "Pendik Web Tasarım"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Pendik Web Tasarım",
    "logo": {
      "@type": "ImageObject",
      "url": "https://pendikwebtasarim.com/karakar.webp"
    }
  },
  "datePublished": "2024-01-01",
  "dateModified": "2024-01-15",
  "image": "https://pendikwebtasarim.com/og-image.webp"
}
```

### 10. HowTo Schema (SSS için)

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Web Sitesi Nasıl Yapılır?",
  "description": "Profesyonel web sitesi yapım süreci adım adım",
  "step": [
    {
      "@type": "HowToStep",
      "name": "İhtiyaç Analizi",
      "text": "İlk olarak web sitenizin amacını ve hedef kitlenizi belirleriz."
    },
    {
      "@type": "HowToStep",
      "name": "Tasarım",
      "text": "Modern ve kullanıcı dostu tasarım oluşturulur."
    }
  ]
}
```

## 📄 Metadata API Kullanımı

### Static Metadata

```typescript
// app/(frontend)/page.tsx
import type { Metadata } from 'next'
import { getSiteConfig } from '@/lib/config'

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig()
  
  return {
    title: config.seo.metaTitle,
    description: config.seo.metaDescription,
    keywords: config.seo.keywords,
    openGraph: {
      title: config.seo.metaTitle,
      description: config.seo.metaDescription,
      url: `https://${config.site.domain}`,
      siteName: config.site.name,
      images: [
        {
          url: `https://${config.site.domain}${config.seo.ogImage}`,
          width: 1200,
          height: 630,
          alt: config.site.name,
        },
      ],
      locale: 'tr_TR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: config.seo.metaTitle,
      description: config.seo.metaDescription,
      images: [`https://${config.site.domain}${config.seo.ogImage}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `https://${config.site.domain}`,
    },
  }
}
```

### Dynamic Metadata

```typescript
// app/(frontend)/hizmetlerimiz/[slug]/page.tsx
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug)
  const config = await getSiteConfig()
  
  return {
    title: `${service.name} | ${config.site.name}`,
    description: service.description,
    keywords: [service.name, `${config.site.city} ${service.name}`, ...config.seo.keywords],
    openGraph: {
      title: service.name,
      description: service.description,
      url: `https://${config.site.domain}/hizmetlerimiz/${service.slug}`,
      images: [service.image || config.seo.ogImage],
    },
    alternates: {
      canonical: `https://${config.site.domain}/hizmetlerimiz/${service.slug}`,
    },
  }
}
```

## 🗺️ Sitemap.xml

```typescript
// app/sitemap.ts
import { MetadataRoute } from 'next'
import { getSiteConfig } from '@/lib/config'
import { getServices, getRegions } from '@/lib/content'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const config = await getSiteConfig()
  const baseUrl = `https://${config.site.domain}`
  
  const services = await getServices()
  const regions = await getRegions()
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/kurumsal`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hizmetlerimiz`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/fiyatlarimiz`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/hizmet-bolgeleri`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sss`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/iletisim`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]
  
  // Service pages (direkt slug)
  const servicePages = services.map((service: any) => ({
    url: `${baseUrl}/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))
  
  // Region pages (direkt slug)
  const regionPages = regions.map((region: any) => ({
    url: `${baseUrl}/${region.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))
  
  return [...staticPages, ...servicePages, ...regionPages]
}
```

## 🤖 Robots.txt

```typescript
// app/robots.ts
import { MetadataRoute } from 'next'
import { getSiteConfig } from '@/lib/config'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const config = await getSiteConfig()
  const baseUrl = `https://${config.site.domain}`
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
```

## 🖼️ OG Image Generator

```typescript
// app/opengraph-image.tsx
import { ImageResponse } from 'next/og'
import { getSiteConfig } from '@/lib/config'

export const runtime = 'edge'
export const alt = 'Pendik Web Tasarım'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  const config = await getSiteConfig()
  
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 60,
          background: 'black',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
        }}
      >
        {config.site.name}
      </div>
    ),
    {
      ...size,
    }
  )
}
```

## 📈 Lokal SEO Taktikleri

### 1. Google My Business Optimizasyonu

**Schema ile entegrasyon:**
- LocalBusiness schema'da tam adres
- Geo coordinates (latitude, longitude)
- Çalışma saatleri
- Telefon numarası
- Website URL

### 2. Bölge Bazlı Landing Pages

**Her mahalle için ayrı sayfa:**
- URL: `/kurtkoy-web-sitesi-tasarimi` (direkt slug)
- Title: `Kurtköy Web Sitesi Tasarımı | Pendik Web Tasarım`
- H1: `Kurtköy'de Profesyonel Web Sitesi Tasarımı`
- İçerik: Bölgeye özel, benzersiz metin
- Schema: LocalBusiness + Service (bölge vurgusu)

### 3. NAP Consistency

**Name, Address, Phone tutarlılığı:**
- Her sayfada aynı format
- Footer'da görünür
- Schema'da aynı bilgiler
- Config dosyasından tek kaynak

### 4. Local Keywords

**Her sayfada lokal anahtar kelime:**
- [Şehir] + [Hizmet]
- [Bölge] + [Hizmet]
- "[Şehir]'te [Hizmet]"
- "[Şehir] [Hizmet] firması"

## ⚡ Performans Optimizasyonu

### 1. Core Web Vitals

**LCP (Largest Contentful Paint):**
- Hero image optimize (WebP, AVIF)
- Priority loading
- Preload critical assets

**FID (First Input Delay):**
- Minimal JavaScript
- Code splitting
- Defer non-critical scripts

**CLS (Cumulative Layout Shift):**
- Image dimensions belirtilmiş
- Font loading optimize
- Skeleton loaders

### 2. Image Optimization

```tsx
import Image from 'next/image'

<Image
  src="/hero.webp"
  alt="Pendik Web Tasarım"
  width={1200}
  height={600}
  priority // Above the fold
  placeholder="blur"
  blurDataURL="data:image/..."
/>
```

### 3. Font Optimization

```tsx
// app/layout.tsx
import { GeistSans, GeistMono } from 'geist/font'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

## 📊 SEO Checklist (Her Sayfa İçin)

- [ ] Unique title (50-60 karakter)
- [ ] Unique description (150-155 karakter)
- [ ] H1 tag (sadece 1 adet)
- [ ] H2-H6 hiyerarşisi
- [ ] Alt text (tüm resimler)
- [ ] Internal links
- [ ] Canonical URL
- [ ] Schema markup
- [ ] Breadcrumb
- [ ] OG tags
- [ ] Twitter cards
- [ ] Mobile-friendly
- [ ] Page speed optimize

## 📚 İlgili Dokümanlar

- [Project Structure](./project-structure.md) - Klasör yapısı ve data flow
- [Design System](./design-system.md) - Tasarım sistemi
- [Site Config](./site-config.md) - Config dosyası yapısı
- [Admin Panel](./admin-panel.md) - SEO ayarları yönetimi

---

**Not:** Tüm schema'lar config dosyasından dinamik oluşturulur. Hardcoded değer yoktur.
