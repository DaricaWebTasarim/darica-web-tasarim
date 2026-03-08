# Next.js.org Design System Analizi

## 🎯 Next.js.org Gerçek Değerleri

### Container Width
```css
/* Next.js.org */
max-width: 1280px; /* 80rem */
padding: 0 24px; /* 1.5rem */

/* Bizim Proje */
max-width: 1280px; /* container class default */
padding: 0 16px; /* px-4 = 1rem */
```

**FARK:** Padding 24px olmalı, bizde 16px!

---

### Typography (Geist Font)

#### Font Sizes
```css
/* Next.js.org */
Hero Title: 72px (4.5rem) - font-size: clamp(40px, 8vw, 72px)
Hero Subtitle: 20px (1.25rem)
Section Title: 48px (3rem)
Body Large: 18px (1.125rem)
Body: 16px (1rem)
Small: 14px (0.875rem)

/* Bizim Proje */
Hero Title: 60px (3.75rem) - text-6xl
Section Title: 48px (3rem) - text-5xl
Body: 16px (1rem) - text-base
```

**FARK:** Hero title 72px olmalı, bizde 60px!

#### Font Weights
```css
/* Next.js.org */
Headings: 700 (bold)
Body: 400 (normal)
Medium: 500

/* Bizim Proje */
Headings: 700 (font-bold)
Body: 400 (default)
```

**UYUMLU ✅**

---

### Buttons

#### Sizes
```css
/* Next.js.org Primary Button */
height: 48px
padding: 0 24px
font-size: 16px
border-radius: 8px
font-weight: 500

/* Next.js.org Secondary Button */
height: 40px
padding: 0 20px
font-size: 14px
border-radius: 6px

/* Bizim Proje */
Default: h-10 px-4 (40px height, 16px padding)
Small: h-8 px-3 (32px height, 12px padding)
```

**FARK:** Primary button 48px height, 24px padding olmalı!

---

### Spacing

#### Section Padding
```css
/* Next.js.org */
Section Vertical: 96px (6rem) desktop, 64px (4rem) mobile
Section Horizontal: 24px (1.5rem)

/* Bizim Proje */
Section Vertical: py-16 md:py-24 (64px/96px)
Section Horizontal: px-4 (16px)
```

**FARK:** Horizontal padding 24px olmalı!

---

### Header

#### Height & Spacing
```css
/* Next.js.org */
Height: 64px
Logo font-size: 20px
Nav font-size: 15px
Nav font-weight: 500
Nav spacing: 32px gap

/* Bizim Proje */
Height: 64px (h-16) ✅
Logo font-size: 20px (text-xl) ✅
Nav font-size: 14px (text-sm) ❌
Nav font-weight: 500 (font-medium) ✅
Nav spacing: 32px (space-x-8) ✅
```

**FARK:** Nav font-size 15px olmalı, bizde 14px!

---

### Colors

#### Next.js.org Palette
```css
/* Primary */
Black: #000000
White: #FFFFFF
Blue: #0070F3

/* Grays */
Gray 50: #FAFAFA
Gray 100: #F5F5F5
Gray 200: #E5E5E5
Gray 300: #D4D4D4
Gray 400: #A3A3A3
Gray 500: #737373
Gray 600: #525252
Gray 700: #404040
Gray 800: #262626
Gray 900: #171717
```

**UYUMLU ✅**

---

### Border Radius
```css
/* Next.js.org */
Small: 6px
Medium: 8px
Large: 12px
XLarge: 16px

/* Bizim Proje */
lg: 8px (0.5rem)
xl: 12px (0.75rem)
2xl: 16px (1rem)
```

**FARK:** 6px radius eksik!

---

## 🔧 Düzeltilmesi Gerekenler

### 1. Container Padding
```css
/* Şu an */
px-4 (16px)

/* Olmalı */
px-6 (24px)
```

### 2. Hero Title Size
```css
/* Şu an */
text-6xl (60px)

/* Olmalı */
text-7xl (72px) veya custom clamp
```

### 3. Button Primary Size
```css
/* Şu an */
h-10 px-4 (40px height, 16px padding)

/* Olmalı */
h-12 px-6 (48px height, 24px padding)
```

### 4. Nav Font Size
```css
/* Şu an */
text-sm (14px)

/* Olmalı */
text-[15px] (15px)
```

### 5. Border Radius
```css
/* Eklenecek */
sm: 6px (0.375rem)
```

---

## 📊 Karşılaştırma Tablosu

| Element | Next.js.org | Bizim Proje | Durum |
|---------|-------------|-------------|-------|
| Container Max Width | 1280px | 1280px | ✅ |
| Container Padding | 24px | 16px | ❌ |
| Hero Title | 72px | 60px | ❌ |
| Section Title | 48px | 48px | ✅ |
| Body Text | 16px | 16px | ✅ |
| Button Primary Height | 48px | 40px | ❌ |
| Button Primary Padding | 24px | 16px | ❌ |
| Nav Font Size | 15px | 14px | ❌ |
| Header Height | 64px | 64px | ✅ |
| Colors | ✅ | ✅ | ✅ |

**Uyum Oranı: 50%** ❌

---

## ✅ Yapılacaklar

1. ✅ Container padding: px-4 → px-6
2. ✅ Hero title: text-6xl → text-7xl
3. ✅ Button primary: h-10 px-4 → h-12 px-6
4. ✅ Nav font-size: text-sm → text-[15px]
5. ✅ Border radius sm: 6px ekle
6. ✅ Tüm section'larda px-4 → px-6
