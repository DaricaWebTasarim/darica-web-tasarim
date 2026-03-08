# Proje Yapısı

Bu doküman, projenin klasör yapısını, dosya organizasyonunu, naming conventions ve import stratejisini detaylı olarak açıklar.

## ⚠️ KRİTİK UYARI

**PROJE GELİŞTİRME KURALLARI:**
- ✅ Bu dosyadaki HER SATIR eksiksiz uygulanacak
- ✅ Hiçbir özellik "sonra yapılır" diye atlanmayacak
- ✅ Sıralama önemli - adım adım ilerleme zorunlu
- ✅ 404 hatası, çalışmayan link, eksik sayfa KABUL EDİLMEZ
- ✅ Proje bitene kadar TÜM .md dosyaları tamamlanacak
- ✅ Test edilmeden bir sonraki adıma geçilmeyecek

## 📁 Klasör Yapısı

```
/
├── app/                          # Next.js App Router
│   ├── (frontend)/              # Frontend route group
│   │   ├── page.tsx             # Ana sayfa
│   │   ├── layout.tsx           # Frontend layout
│   │   ├── kurumsal/
│   │   │   └── page.tsx
│   │   ├── hizmetlerimiz/
│   │   │   └── page.tsx
│   │   ├── [service-slug]/      # Direkt slug (örn: /web-tasarim)
│   │   │   └── page.tsx
│   │   ├── fiyatlarimiz/
│   │   │   └── page.tsx
│   │   ├── hizmet-bolgeleri/
│   │   │   └── page.tsx
│   │   ├── [region-slug]/      # Direkt slug (örn: /esenyali-web-sitesi-tasarimi)
│   │   │   └── page.tsx
│   │   ├── sss/
│   │   │   └── page.tsx
│   │   ├── iletisim/
│   │   │   └── page.tsx
│   │   ├── teklif-al/
│   │   │   └── page.tsx
│   │   └── fiyat-hesapla/
│   │       └── page.tsx
│   ├── admin/                   # Admin route group
│   │   ├── layout.tsx           # Admin layout
│   │   ├── page.tsx             # Dashboard
│   │   ├── hizmetler/
│   │   │   ├── page.tsx
│   │   │   ├── yeni/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── fiyatlar/
│   │   │   ├── page.tsx
│   │   │   ├── yeni/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── bolgeler/
│   │   │   ├── page.tsx
│   │   │   ├── yeni/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── yorumlar/
│   │   │   ├── page.tsx
│   │   │   ├── yeni/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── sss/
│   │   │   ├── page.tsx
│   │   │   ├── yeni/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── ayarlar/
│   │   │   └── page.tsx
│   │   └── seo/
│   │       └── page.tsx
│   ├── api/                     # API routes
│   │   ├── contact/
│   │   │   └── route.ts
│   │   ├── quote/
│   │   │   └── route.ts
│   │   ├── calculator/
│   │   │   └── route.ts
│   │   └── admin/
│   │       ├── services/
│   │       │   └── route.ts
│   │       ├── prices/
│   │       │   └── route.ts
│   │       ├── regions/
│   │       │   └── route.ts
│   │       ├── reviews/
│   │       │   └── route.ts
│   │       ├── faq/
│   │       │   └── route.ts
│   │       └── config/
│   │           └── route.ts
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── sitemap.ts               # Dynamic sitemap
│   ├── robots.ts                # Robots.txt
│   └── opengraph-image.tsx      # OG image generator
│
├── components/                   # React components
│   ├── ui/                      # UI components (Next.js style)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   ├── modal.tsx
│   │   ├── bottom-sheet.tsx
│   │   ├── skeleton.tsx
│   │   └── ...
│   ├── layout/                  # Layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── navigation.tsx
│   │   ├── mobile-nav.tsx
│   │   ├── breadcrumb.tsx
│   │   ├── sticky-bottom-bar.tsx
│   │   └── scroll-to-top.tsx
│   ├── sections/                # Page sections
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── stats.tsx
│   │   ├── features.tsx
│   │   ├── pricing.tsx
│   │   ├── regions.tsx
│   │   ├── reviews.tsx
│   │   ├── faq.tsx
│   │   ├── cta.tsx
│   │   └── content-area.tsx
│   ├── forms/                   # Form components
│   │   ├── contact-form.tsx
│   │   ├── quote-form.tsx
│   │   ├── calculator-form.tsx
│   │   └── quick-contact.tsx
│   ├── admin/                   # Admin components
│   │   ├── sidebar.tsx
│   │   ├── editor.tsx
│   │   ├── image-upload.tsx
│   │   ├── seo-fields.tsx
│   │   └── ...
│   └── shared/                  # Shared components
│       ├── service-card.tsx
│       ├── price-card.tsx
│       ├── region-card.tsx
│       ├── review-card.tsx
│       ├── faq-item.tsx
│       └── ...
│
├── lib/                         # Utilities & helpers
│   ├── utils.ts                 # General utilities
│   ├── cn.ts                    # Class name merger
│   ├── config.ts                # Config loader
│   ├── email.ts                 # Email sender
│   ├── validation.ts            # Zod schemas
│   ├── schema.ts                # Schema markup generators
│   ├── seo.ts                   # SEO utilities
│   └── constants.ts             # Constants
│
├── config/                      # Configuration files
│   └── site.json                # Site configuration (editable)
│
├── content/                     # JSON data files
│   ├── services.json            # Services data
│   ├── prices.json              # Price packages
│   ├── regions.json             # Service regions
│   ├── reviews.json             # Customer reviews
│   ├── faq.json                 # FAQ items
│   └── submissions.json         # Form submissions
│
├── public/                      # Static assets
│   ├── karakar.webp             # Logo
│   ├── KARAKAR-Web.webp         # OG image
│   ├── favicon.ico              # Favicon
│   ├── manifest.json            # PWA manifest
│   ├── icons/                   # PWA icons
│   └── images/                  # Other images
│
├── docs/                        # Documentation
│   ├── project-structure.md     # This file
│   ├── seo-strategy.md
│   ├── design-system.md
│   ├── features.md
│   ├── admin-panel.md
│   ├── deployment.md
│   └── site-config.md
│
├── .env.local                   # Environment variables
├── .gitignore
├── next.config.js               # Next.js config
├── tailwind.config.ts           # Tailwind config (Next.js style)
├── tsconfig.json                # TypeScript config
├── package.json
└── README.md
```

## 📝 Naming Conventions

### Dosya İsimlendirme

**React Components:**
- PascalCase: `ServiceCard.tsx`, `HeroSection.tsx`
- Klasör içinde: `service-card/index.tsx` veya `service-card.tsx`

**Pages (App Router):**
- kebab-case: `hizmet-bolgeleri/page.tsx`
- Dynamic routes: `[slug]/page.tsx`, `[id]/page.tsx`

**Utilities:**
- camelCase: `utils.ts`, `emailSender.ts`

**Config & Data:**
- kebab-case: `site.json`, `services.json`

**Styles:**
- kebab-case: `globals.css`, `admin-layout.css`

### Component İsimlendirme

```tsx
// ✅ Doğru
export function ServiceCard({ service }: ServiceCardProps) {}
export default function HomePage() {}

// ❌ Yanlış
export function serviceCard() {}
export default function homePage() {}
```

### Variable İsimlendirme

```tsx
// ✅ Doğru
const siteConfig = getSiteConfig()
const serviceList = getServices()
const isLoading = true

// ❌ Yanlış
const SiteConfig = getSiteConfig()
const service_list = getServices()
const loading = true
```

## 📦 Import Stratejisi

### Import Sırası

```tsx
// 1. React & Next.js
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

// 2. External libraries
import { z } from 'zod'
import { useForm } from 'react-hook-form'

// 3. Internal utilities
import { cn } from '@/lib/utils'
import { getSiteConfig } from '@/lib/config'

// 4. Components
import { Button } from '@/components/ui/button'
import { ServiceCard } from '@/components/shared/service-card'

// 5. Types
import type { Service, SiteConfig } from '@/types'

// 6. Styles (if any)
import './styles.css'
```

### Path Aliases

`tsconfig.json` içinde:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["./components/*"],
      "@/lib/*": ["./lib/*"],
      "@/config/*": ["./config/*"],
      "@/content/*": ["./content/*"]
    }
  }
}
```

**Kullanım:**

```tsx
// ✅ Doğru
import { Button } from '@/components/ui/button'
import { getSiteConfig } from '@/lib/config'

// ❌ Yanlış
import { Button } from '../../../components/ui/button'
import { getSiteConfig } from '../../lib/config'
```

## 🔄 Data Flow

### Server-Side Data Fetching (ZORUNLU)

**✅ Doğru Yöntem:**

```tsx
// app/(frontend)/page.tsx
import fs from 'fs/promises'
import path from 'path'
import { HeroSection } from '@/components/sections/hero'

export default async function HomePage() {
  // Server-side data fetching
  const configPath = path.join(process.cwd(), 'config/site.json')
  const configData = await fs.readFile(configPath, 'utf-8')
  const siteConfig = JSON.parse(configData)
  
  const servicesPath = path.join(process.cwd(), 'content/services.json')
  const servicesData = await fs.readFile(servicesPath, 'utf-8')
  const services = JSON.parse(servicesData)
  
  // Props olarak geç
  return (
    <div>
      <HeroSection config={siteConfig} />
      <ServicesSection services={services} />
    </div>
  )
}
```

**❌ Yanlış Yöntem (YASAK):**

```tsx
// ❌ Client component'te useEffect + fetch YASAK
'use client'

export function ServicesSection() {
  const [services, setServices] = useState([])
  
  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(setServices)
  }, [])
  
  // ...
}
```

### Client Components

Client components sadece interaktivite için kullanılır:

```tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function ContactForm({ config }: { config: SiteConfig }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Form logic...
  
  return <form>...</form>
}
```

## 🎨 Component Organizasyonu

### Component Yapısı

```tsx
// components/shared/service-card.tsx

import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Service } from '@/types'

interface ServiceCardProps {
  service: Service
  className?: string
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  return (
    <Link
      href={`/${service.slug}`}
      className={cn(
        'group block rounded-lg border border-gray-200 p-6',
        'hover:border-gray-300 hover:shadow-lg transition-all',
        className
      )}
    >
      <div className="mb-4">
        <service.icon className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
      <p className="text-gray-600">{service.description}</p>
    </Link>
  )
}
```

### Barrel Exports

```tsx
// components/ui/index.ts
export { Button } from './button'
export { Card } from './card'
export { Input } from './input'
export { Modal } from './modal'

// Kullanım
import { Button, Card, Input } from '@/components/ui'
```

## 📊 Data Management

### Config Dosyası

```typescript
// lib/config.ts
import fs from 'fs/promises'
import path from 'path'
import type { SiteConfig } from '@/types'

export async function getSiteConfig(): Promise<SiteConfig> {
  const configPath = path.join(process.cwd(), 'config/site.json')
  const data = await fs.readFile(configPath, 'utf-8')
  return JSON.parse(data)
}

export async function updateSiteConfig(config: SiteConfig): Promise<void> {
  const configPath = path.join(process.cwd(), 'config/site.json')
  await fs.writeFile(configPath, JSON.stringify(config, null, 2))
}
```

### Content Dosyaları

```typescript
// lib/content.ts
import fs from 'fs/promises'
import path from 'path'

export async function getServices() {
  const filePath = path.join(process.cwd(), 'content/services.json')
  const data = await fs.readFile(filePath, 'utf-8')
  return JSON.parse(data)
}

export async function getServiceBySlug(slug: string) {
  const services = await getServices()
  return services.find((s: any) => s.slug === slug)
}

// Similar functions for prices, regions, reviews, faq
```

## 🔐 Environment Variables

```env
# .env.local

# SMTP (Hardcoded)
SMTP_HOST=mail.karakar.web.tr
SMTP_PORT=587
SMTP_USER=info@karakar.web.tr
SMTP_PASS=K@r@K@r_W3b.112!.
SMTP_FROM=info@karakar.web.tr

# Admin
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password

# Integrations
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GSC_ID=
NEXT_PUBLIC_GMAPS_KEY=
NEXT_PUBLIC_FB_PIXEL=
```

**Kullanım:**

```typescript
// Server-side
const smtpHost = process.env.SMTP_HOST

// Client-side (NEXT_PUBLIC_ prefix gerekli)
const gaId = process.env.NEXT_PUBLIC_GA_ID
```

## 🎯 Best Practices

### 1. Server Components Öncelikli

```tsx
// ✅ Default: Server Component
export default async function Page() {
  const data = await fetchData()
  return <div>{data}</div>
}

// ✅ Sadece gerektiğinde Client Component
'use client'
export function InteractiveComponent() {
  const [state, setState] = useState()
  return <button onClick={() => setState(...)}>Click</button>
}
```

### 2. Type Safety

```typescript
// types/index.ts
export interface SiteConfig {
  site: {
    domain: string
    name: string
    title: string
    city: string
  }
  contact: {
    phone: string
    email: string
    // ...
  }
  // ...
}

export interface Service {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  // ...
}
```

### 3. Error Handling

```tsx
// app/(frontend)/hizmetlerimiz/[slug]/page.tsx
import { notFound } from 'next/navigation'

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const service = await getServiceBySlug(params.slug)
  
  if (!service) {
    notFound() // Shows 404 page
  }
  
  return <div>{service.name}</div>
}
```

### 4. Metadata Generation

```tsx
// app/(frontend)/[service-slug]/page.tsx
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: { 'service-slug': string } }): Promise<Metadata> {
  const service = await getServiceBySlug(params['service-slug'])
  const config = await getSiteConfig()
  
  return {
    title: `${service.name} | ${config.site.name}`,
    description: service.description,
    keywords: [service.name, `${config.site.city} ${service.name}`, ...config.seo.keywords],
    openGraph: {
      title: service.name,
      description: service.description,
      url: `https://${config.site.domain}/${service.slug}`,
      images: [service.image || config.seo.ogImage],
    },
    alternates: {
      canonical: `https://${config.site.domain}/${service.slug}`,
    },
  }
}
```

## 📚 İlgili Dokümanlar

- [SEO Strategy](./seo-strategy.md) - SEO ve schema markup detayları
- [Design System](./design-system.md) - Tasarım sistemi ve component'ler
- [Features](./features.md) - Tüm özellikler listesi
- [Admin Panel](./admin-panel.md) - Dashboard kullanımı
- [Site Config](./site-config.md) - Config dosyası yapısı
- [Deployment](./deployment.md) - Deploy adımları

---

**Not:** Bu yapı domain-bağımsız ve tamamen config-driven'dır. Hardcoded hiçbir değer yoktur.
