# Özellikler Listesi

Bu doküman, projenin tüm özelliklerini, önceliklerini ve browser desteğini detaylı olarak açıklar.

## ⚠️ KRİTİK UYARI

**ÖZELLİK UYGULAMA KURALLARI:**
- ✅ P0 özellikleri MUTLAKA ilk deploy'da
- ✅ SSG rendering EKSİKSİZ
- ✅ Server-side data fetching ZORUNLU (useEffect + fetch YASAK)
- ✅ Tüm mobil özellikler ÇALIŞIR durumda
- ✅ PWA manifest + icons EKLE
- ✅ Loading states HER YERDE
- ✅ Form validation TAM
- ✅ Hiçbir özellik yarım bırakılmayacak

## 🎯 Özellik Öncelikleri

### P0 (Kritik - İlk Deploy)
- SSG (Static Site Generation)
- Next.js tasarım sistemi (birebir kopya)
- Domain-bağımsız config yapısı
- Server-side data fetching
- Tüm schema markup'lar
- Responsive design
- Core sayfalar (Ana, Hizmetler, Fiyatlar, İletişim)
- Admin panel (temel CRUD)
- SMTP email gönderimi

### P1 (Önemli - İlk Hafta)
- PWA (manifest + icons)
- Image optimization (WebP, AVIF)
- Lazy loading + blur placeholders
- Skeleton loaders
- Form validation (Zod)
- Rate limiting
- Yorum sistemi
- Hizmet bölgeleri
- SSS sayfası

### P2 (İyileştirmeler - Sonraki Versiyonlar)
- Touch gestures
- Bottom sheet modals
- Swipe navigation
- Advanced animations
- Analytics dashboard
- A/B testing

## 🎨 Frontend Özellikleri

### Rendering & Performance

**SSG (Static Site Generation)**
- ✅ Build time'da HTML oluşturma
- ✅ CDN'de cache
- ✅ Sıfır server yükü
- ✅ En hızlı TTFB
- ✅ PSI Mobil %100 hedef

**Image Optimization**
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
  formats={['image/avif', 'image/webp']}
/>
```

**Lazy Loading**
- Below the fold content
- Images
- Components (React.lazy)
- Third-party scripts

**Code Splitting**
- Automatic (Next.js)
- Route-based
- Component-based (dynamic imports)

### Tasarım Sistemi

**Next.js Birebir Kopya**
- ✅ Renk paleti (siyah, beyaz, mavi)
- ✅ Geist font
- ✅ Typography scale
- ✅ Spacing system
- ✅ Component styles
- ✅ Animations

**Components**
- Button (4 variants)
- Card (hover effects)
- Input, Textarea, Select
- Modal
- Bottom Sheet (mobil)
- Skeleton
- Breadcrumb
- Navigation
- Footer

**Micro-interactions**
```css
/* Hover Scale */
.hover:scale-[1.02]

/* Button Ripple */
@keyframes ripple

/* Card Shadow */
.hover:shadow-lg

/* Link Underline */
.hover:underline-offset-4
```

### Responsive Design

**Mobile-First**
```tsx
// Breakpoints
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px

// Usage
<div className="text-sm md:text-base lg:text-lg">
```

**Touch-Friendly**
- Minimum 44px touch targets
- Larger buttons on mobile
- Swipe gestures
- Bottom sheet modals

**Safe Areas**
```css
/* iOS Safe Areas */
padding-top: env(safe-area-inset-top);
padding-bottom: env(safe-area-inset-bottom);
```

### Mobil Optimizasyonlar

**Native App Benzeri**
- ✅ Smooth transitions
- ✅ Touch gestures
- ✅ Bottom sheet modals
- ✅ Sticky bottom bar
- ✅ Scroll to top button
- ✅ Pull-to-refresh (yok - statik site)
- ✅ Haptic feedback benzeri animasyonlar

**Sticky Bottom Bar**
```tsx
'use client'

export function StickyBottomBar() {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    let lastScroll = 0
    
    const handleScroll = () => {
      const currentScroll = window.scrollY
      
      if (currentScroll > 300) {
        setVisible(currentScroll > lastScroll) // Scroll down
      } else {
        setVisible(false)
      }
      
      lastScroll = currentScroll
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <div className={cn(
      'fixed bottom-0 left-0 right-0 z-50 md:hidden',
      'flex gap-2 bg-white p-4 shadow-lg',
      'transition-transform duration-300',
      visible ? 'translate-y-0' : 'translate-y-full'
    )}>
      <a href="tel:+905451814040" className="flex-1">
        <Button className="w-full">Telefon</Button>
      </a>
      <a href="https://wa.me/905451814040" className="flex-1">
        <Button variant="secondary" className="w-full">WhatsApp</Button>
      </a>
    </div>
  )
}
```

**Scroll to Top**
```tsx
'use client'

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  
  if (!visible) return null
  
  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-20 right-4 z-40 rounded-full bg-black p-3 text-white shadow-lg md:bottom-4"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  )
}
```

**Swipe Gestures**
```tsx
'use client'

import { useSwipeable } from 'react-swipeable'

export function SwipeableCard({ children }: { children: React.ReactNode }) {
  const handlers = useSwipeable({
    onSwipedLeft: () => console.log('Swiped left'),
    onSwipedRight: () => console.log('Swiped right'),
    trackMouse: true,
  })
  
  return <div {...handlers}>{children}</div>
}
```

### Loading States

**Skeleton Screens**
```tsx
export function ServicesSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="rounded-lg border border-gray-200 p-6">
          <Skeleton className="h-8 w-8 rounded-lg" />
          <Skeleton className="mt-4 h-6 w-3/4" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-1 h-4 w-5/6" />
        </div>
      ))}
    </div>
  )
}
```

**Button Loading**
```tsx
export function Button({ loading, children, ...props }: ButtonProps) {
  return (
    <button disabled={loading} {...props}>
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Yükleniyor...
        </>
      ) : (
        children
      )}
    </button>
  )
}
```

**Form Submit Loading**
```tsx
'use client'

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    
    try {
      await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(data),
      })
      
      // Success
    } catch (error) {
      // Error
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset disabled={isSubmitting}>
        {/* Form fields */}
      </fieldset>
      
      <Button type="submit" loading={isSubmitting}>
        Gönder
      </Button>
    </form>
  )
}
```

**Page Transitions**
```tsx
// app/template.tsx
'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
```

### PWA (Progressive Web App)

**Manifest.json**
```json
{
  "name": "Pendik Web Tasarım",
  "short_name": "Pendik Web",
  "description": "Profesyonel web tasarım ve yazılım hizmetleri",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#000000",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

**Meta Tags**
```tsx
// app/layout.tsx
export const metadata = {
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Pendik Web Tasarım',
  },
}
```

## 🔧 Backend Özellikleri

### Data Fetching

**Server-Side Only (ZORUNLU)**
```tsx
// ✅ Doğru
export default async function Page() {
  const config = await getSiteConfig()
  const services = await getServices()
  
  return <ServicesSection services={services} config={config} />
}

// ❌ Yanlış (YASAK)
'use client'
export function ServicesSection() {
  const [services, setServices] = useState([])
  
  useEffect(() => {
    fetch('/api/services').then(...)
  }, [])
}
```

**Data Sources**
- JSON files (content/)
- Config file (config/site.json)
- File system (fs.readFile)

### Email System

**SMTP Configuration**
```typescript
// lib/email.ts
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function sendEmail(to: string, subject: string, html: string) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject,
    html,
  })
}
```

**Email Templates**
```typescript
export function getContactEmailTemplate(data: ContactFormData) {
  return `
    <h1>Yeni İletişim Formu</h1>
    <p><strong>Ad:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Telefon:</strong> ${data.phone}</p>
    <p><strong>Mesaj:</strong></p>
    <p>${data.message}</p>
  `
}
```

### Form Validation

**Zod Schemas**
```typescript
// lib/validation.ts
import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Ad en az 2 karakter olmalı'),
  company: z.string().optional(),
  email: z.string().email('Geçerli bir email giriniz'),
  phone: z.string().regex(/^05\d{9}$/, 'Telefon 05 ile başlamalı ve 11 haneli olmalı'),
  service: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, 'Mesaj en az 10 karakter olmalı'),
  privacy: z.boolean().refine((val) => val === true, 'KVKK onayı gereklidir'),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
```

**React Hook Form Integration**
```tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })
  
  const onSubmit = async (data: ContactFormData) => {
    // Submit logic
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        {...register('name')}
        placeholder="Adınız"
        error={errors.name?.message}
      />
      {/* Other fields */}
    </form>
  )
}
```

### Security

**Rate Limiting**
```typescript
// lib/rate-limit.ts
import { LRUCache } from 'lru-cache'

const rateLimit = new LRUCache({
  max: 500,
  ttl: 60000, // 1 minute
})

export function checkRateLimit(ip: string): boolean {
  const tokenCount = (rateLimit.get(ip) as number) || 0
  
  if (tokenCount > 5) {
    return false // Rate limited
  }
  
  rateLimit.set(ip, tokenCount + 1)
  return true
}
```

**Honeypot Field**
```tsx
export function ContactForm() {
  return (
    <form>
      {/* Visible fields */}
      
      {/* Honeypot (hidden) */}
      <input
        type="text"
        name="website"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
    </form>
  )
}
```

**CSRF Protection**
```typescript
// Automatic with Next.js API routes
export async function POST(request: Request) {
  // CSRF token check
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  
  if (origin !== `https://${host}`) {
    return new Response('Forbidden', { status: 403 })
  }
  
  // Process request
}
```

## 📊 SEO Özellikleri

### Metadata Generation

**Static Pages**
```typescript
export const metadata: Metadata = {
  title: 'Pendik Web Tasarım',
  description: '...',
}
```

**Dynamic Pages**
```typescript
export async function generateMetadata({ params }): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug)
  
  return {
    title: `${service.name} | Pendik Web Tasarım`,
    description: service.description,
  }
}
```

### Schema Markup

**10 Farklı Schema Tipi**
1. LocalBusiness
2. Organization
3. WebSite
4. Service
5. Product/Offer
6. BreadcrumbList
7. FAQPage
8. Review
9. Article
10. HowTo

Detaylar: [SEO Strategy](./seo-strategy.md)

### Sitemap & Robots

**Dinamik Sitemap**
```typescript
// app/sitemap.ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Generate from content
}
```

**Robots.txt**
```typescript
// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: 'https://pendikwebtasarim.com/sitemap.xml',
  }
}
```

## 🎨 Admin Panel Özellikleri

### Dashboard

**Overview**
- Son form mesajları (opsiyonel)
- Hızlı istatistikler (opsiyonel)

### Content Management

**WYSIWYG Editor (TipTap)**
```tsx
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

export function Editor({ content, onChange }: EditorProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
  })
  
  return (
    <div>
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}
```

**Split View Preview**
```tsx
export function ContentEditor() {
  const [content, setContent] = useState('')
  
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Editor */}
      <div>
        <Editor content={content} onChange={setContent} />
      </div>
      
      {/* Preview */}
      <div className="rounded-lg border border-gray-200 p-6">
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  )
}
```

### CRUD Operations

**Services**
- Create, Read, Update, Delete
- Image upload
- SEO fields
- Slug generation

**Prices**
- Package management
- Feature list
- Pricing

**Regions**
- Region management
- Geo coordinates
- Custom content

**Reviews**
- Review management
- Rating (1-5 stars)
- Approval system
- Sorting (drag-drop)

**FAQ**
- Question/Answer pairs
- Categories
- Ordering

### SEO Management

**Per-Page SEO**
- Title (60 char counter)
- Description (155 char counter)
- Keywords
- OG image

**Schema Management**
- LocalBusiness fields
- Organization fields
- AggregateRating

### Image Management

**Upload & Optimization**
```typescript
export async function uploadImage(file: File) {
  // Compress
  const compressed = await compressImage(file)
  
  // Generate sizes
  const sizes = await generateSizes(compressed, [400, 800, 1200])
  
  // Save
  await saveImages(sizes)
  
  return {
    url: '/images/...',
    sizes,
  }
}
```

**Bulk Operations**
- Toplu silme
- Toplu ekleme
- Alt text düzenleme

## 🌐 Browser Support

### Desktop
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Mobile
- ✅ iOS Safari 14+
- ✅ Chrome Android 90+
- ✅ Samsung Internet 14+

### Feature Detection
```typescript
// Check for modern features
const supportsWebP = document.createElement('canvas')
  .toDataURL('image/webp')
  .indexOf('data:image/webp') === 0

const supportsAVIF = // Similar check
```

## 📈 Performance Benchmarks

### Target Metrics

**Lighthouse Scores**
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100

**Core Web Vitals**
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1

**Other Metrics**
- TTFB: < 600ms
- FCP: < 1.8s
- TTI: < 3.8s

## 📚 İlgili Dokümanlar

- [Project Structure](./project-structure.md) - Klasör yapısı
- [SEO Strategy](./seo-strategy.md) - SEO detayları
- [Design System](./design-system.md) - Tasarım sistemi
- [Admin Panel](./admin-panel.md) - Dashboard kullanımı

---

**Not:** Tüm özellikler domain-bağımsız ve config-driven'dır.
