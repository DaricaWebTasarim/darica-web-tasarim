# Tasarım Sistemi

Bu doküman, projenin tasarım sistemini açıklar. **Tamamen Next.js (nextjs.org) sitesinin birebir kopyasıdır.**

## ⚠️ KRİTİK UYARI

**TASARIM UYGULAMA KURALLARI:**
- ✅ Next.js GitHub kaynaklarından EXACT kopyalama
- ✅ Renkler: #000000, #FFFFFF, #0070F3 (değişmez)
- ✅ Geist font ZORUNLU
- ✅ Tüm component'ler Next.js ile BİREBİR aynı
- ✅ Emoji YASAK - Sadece Lucide outline icons
- ✅ Spacing: 4px base unit (değişmez)
- ✅ Animations: 200ms duration, ease-out
- ✅ Hiçbir tasarım detayı atlanmayacak

## 🎨 Tasarım Prensibi

**Hedef:** Next.js resmi sitesinin (nextjs.org) tasarımını %100 kopyalamak.

- Renk paleti: Aynı
- Tipografi: Aynı (Geist font)
- Spacing: Aynı
- Components: Aynı
- Animations: Aynı
- Layout: Aynı

## 🎨 Renk Paleti

### Primary Colors

```css
/* Next.js Color System */
--color-black: #000000;
--color-white: #FFFFFF;
--color-blue: #0070F3;
```

### Grayscale

```css
--gray-50: #FAFAFA;
--gray-100: #F5F5F5;
--gray-200: #E5E5E5;
--gray-300: #D4D4D4;
--gray-400: #A3A3A3;
--gray-500: #737373;
--gray-600: #525252;
--gray-700: #404040;
--gray-800: #262626;
--gray-900: #171717;
--gray-950: #0A0A0A;
```

### Semantic Colors

```css
/* Text */
--text-primary: #000000;
--text-secondary: #666666;
--text-tertiary: #999999;

/* Background */
--bg-primary: #FFFFFF;
--bg-secondary: #FAFAFA;
--bg-tertiary: #F5F5F5;

/* Border */
--border-primary: #E5E5E5;
--border-secondary: #D4D4D4;

/* Accent */
--accent-primary: #0070F3;
--accent-hover: #0060DF;
```

### Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        blue: {
          DEFAULT: '#0070F3',
          hover: '#0060DF',
        },
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
}

export default config
```

## 🔤 Typography

### Font Family

**Geist Font (Next.js'in kendi fontu)**

```typescript
// app/layout.tsx
import { GeistSans, GeistMono } from 'geist/font'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
```

### Font Sizes & Line Heights

```css
/* Headings */
.text-h1 {
  font-size: 3.75rem; /* 60px */
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.text-h2 {
  font-size: 3rem; /* 48px */
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.text-h3 {
  font-size: 2.25rem; /* 36px */
  line-height: 2.5rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}

.text-h4 {
  font-size: 1.875rem; /* 30px */
  line-height: 2.25rem;
  font-weight: 600;
}

.text-h5 {
  font-size: 1.5rem; /* 24px */
  line-height: 2rem;
  font-weight: 600;
}

.text-h6 {
  font-size: 1.25rem; /* 20px */
  line-height: 1.75rem;
  font-weight: 600;
}

/* Body */
.text-body-lg {
  font-size: 1.125rem; /* 18px */
  line-height: 1.75rem;
}

.text-body {
  font-size: 1rem; /* 16px */
  line-height: 1.5rem;
}

.text-body-sm {
  font-size: 0.875rem; /* 14px */
  line-height: 1.25rem;
}

.text-caption {
  font-size: 0.75rem; /* 12px */
  line-height: 1rem;
}
```

### Font Subsetting (Türkçe)

```typescript
// next.config.js
module.exports = {
  experimental: {
    optimizeFonts: true,
  },
  // Font subsetting için Türkçe karakterler
  i18n: {
    locales: ['tr'],
    defaultLocale: 'tr',
  },
}
```

## 📐 Spacing System

Next.js spacing scale (4px base):

```css
/* Spacing Scale */
--spacing-0: 0;
--spacing-1: 0.25rem;  /* 4px */
--spacing-2: 0.5rem;   /* 8px */
--spacing-3: 0.75rem;  /* 12px */
--spacing-4: 1rem;     /* 16px */
--spacing-5: 1.25rem;  /* 20px */
--spacing-6: 1.5rem;   /* 24px */
--spacing-8: 2rem;     /* 32px */
--spacing-10: 2.5rem;  /* 40px */
--spacing-12: 3rem;    /* 48px */
--spacing-16: 4rem;    /* 64px */
--spacing-20: 5rem;    /* 80px */
--spacing-24: 6rem;    /* 96px */
--spacing-32: 8rem;    /* 128px */
```

### Container

```css
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1rem;
  padding-right: 1rem;
}

@media (min-width: 640px) {
  .container {
    max-width: 640px;
  }
}

@media (min-width: 768px) {
  .container {
    max-width: 768px;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
}

@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
}

@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}
```

## 🎨 Components

### Button

```tsx
// components/ui/button.tsx
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        // Base styles
        'inline-flex items-center justify-center rounded-lg font-medium transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        
        // Variants
        {
          'bg-black text-white hover:bg-gray-800': variant === 'primary',
          'bg-white text-black border border-gray-200 hover:bg-gray-50': variant === 'secondary',
          'border border-gray-200 hover:bg-gray-50': variant === 'outline',
          'hover:bg-gray-100': variant === 'ghost',
        },
        
        // Sizes
        {
          'h-8 px-3 text-sm': size === 'sm',
          'h-10 px-4 text-base': size === 'md',
          'h-12 px-6 text-lg': size === 'lg',
        },
        
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
```

### Card

```tsx
// components/ui/card.tsx
import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function Card({ className, hover = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-gray-200 bg-white p-6',
        hover && 'transition-all hover:border-gray-300 hover:shadow-lg',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
```

### Input

```tsx
// components/ui/input.tsx
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2',
        'text-sm placeholder:text-gray-400',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}
```

### Modal

```tsx
// components/ui/modal.tsx
'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
}

export function Modal({ isOpen, onClose, children, className }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div
        className={cn(
          'relative z-10 w-full max-w-lg rounded-lg bg-white p-6 shadow-xl',
          'animate-in fade-in-0 zoom-in-95',
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}
```

### Bottom Sheet (Mobil)

```tsx
// components/ui/bottom-sheet.tsx
'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export function BottomSheet({ isOpen, onClose, children }: BottomSheetProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Sheet */}
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 rounded-t-2xl bg-white p-6',
          'animate-in slide-in-from-bottom duration-300',
          'max-h-[90vh] overflow-y-auto'
        )}
      >
        {/* Handle */}
        <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-gray-300" />
        
        {children}
      </div>
    </div>
  )
}
```

### Skeleton

```tsx
// components/ui/skeleton.tsx
import { cn } from '@/lib/utils'

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-gray-200', className)}
      {...props}
    />
  )
}
```

## 🎭 Animations

### Transition Durations

```css
/* Next.js Animation Timings */
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;

/* Easing Functions */
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

### Micro-interactions

```css
/* Hover Scale */
.hover-scale {
  transition: transform 200ms cubic-bezier(0, 0, 0.2, 1);
}

.hover-scale:hover {
  transform: scale(1.02);
}

/* Button Ripple Effect */
@keyframes ripple {
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
}

/* Card Shadow */
.card-hover {
  transition: box-shadow 200ms cubic-bezier(0, 0, 0.2, 1);
}

.card-hover:hover {
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

/* Link Underline */
.link-underline {
  position: relative;
}

.link-underline::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background-color: currentColor;
  transition: width 200ms cubic-bezier(0, 0, 0.2, 1);
}

.link-underline:hover::after {
  width: 100%;
}
```

### Page Transitions

```tsx
// app/template.tsx
'use client'

import { motion } from 'framer-motion'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
```

## 📱 Responsive Breakpoints

```css
/* Tailwind Breakpoints (Next.js default) */
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X Extra large devices */
```

### Mobile-First Approach

```tsx
// ✅ Doğru
<div className="text-sm md:text-base lg:text-lg">
  Responsive Text
</div>

// ❌ Yanlış
<div className="lg:text-lg md:text-base text-sm">
  Wrong Order
</div>
```

## 🎨 Layout Patterns

### Hero Section

```tsx
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20 md:py-32">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black" />
      
      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-5xl font-bold text-white md:text-6xl lg:text-7xl">
            Pendik Web Tasarım
          </h1>
          <p className="mt-6 text-lg text-gray-300 md:text-xl">
            Profesyonel web sitesi hizmetleri
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg">Teklif Al</Button>
            <Button size="lg" variant="outline">Bizi Arayın</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
```

### Grid Layout

```tsx
export function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  )
}
```

## 🎯 Icons

**Lucide React (Outline Icons)**

```tsx
import { Layout, Code2, ShoppingCart, Search, Server, Building2 } from 'lucide-react'

export function ServiceIcon({ name }: { name: string }) {
  const icons = {
    'web-tasarim': Layout,
    'web-yazilim': Code2,
    'e-ticaret': ShoppingCart,
    'seo': Search,
    'hosting': Server,
    'kurumsal': Building2,
  }
  
  const Icon = icons[name as keyof typeof icons] || Layout
  
  return <Icon className="h-6 w-6" />
}
```

## 📚 İlgili Dokümanlar

- [Project Structure](./project-structure.md) - Component organizasyonu
- [Features](./features.md) - UI özellikleri
- [SEO Strategy](./seo-strategy.md) - Metadata ve OG images

---

**Not:** Bu tasarım sistemi Next.js resmi sitesinin (nextjs.org) %100 kopyasıdır. Tüm renkler, fontlar, spacing, ve component'ler aynıdır.
