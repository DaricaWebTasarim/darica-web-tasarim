# Next.js.org Exact CSS Values - Tarayıcı İncelemesi

## 🎯 CONTAINER & LAYOUT

### Max Width
```css
.container {
  max-width: 1280px;  /* 80rem */
  margin: 0 auto;
  padding: 0 24px;    /* 1.5rem */
}

@media (max-width: 768px) {
  padding: 0 16px;    /* 1rem mobile */
}
```

### Section Spacing
```css
section {
  padding-top: 96px;    /* 6rem desktop */
  padding-bottom: 96px;
}

@media (max-width: 768px) {
  padding-top: 64px;    /* 4rem mobile */
  padding-bottom: 64px;
}
```

---

## 📝 TYPOGRAPHY

### Font Family
```css
font-family: 'Geist Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
font-family: 'Geist Mono', monospace; /* Code */
```

### Font Sizes & Line Heights

#### Hero Title
```css
font-size: clamp(2.5rem, 8vw, 5rem);  /* 40px - 80px responsive */
font-weight: 700;
line-height: 1.1;
letter-spacing: -0.02em;
```

#### Section Title (H2)
```css
font-size: 3rem;        /* 48px */
font-weight: 700;
line-height: 1.2;
letter-spacing: -0.01em;
```

#### Subsection Title (H3)
```css
font-size: 2rem;        /* 32px */
font-weight: 600;
line-height: 1.3;
letter-spacing: -0.01em;
```

#### H4
```css
font-size: 1.5rem;      /* 24px */
font-weight: 600;
line-height: 1.4;
```

#### Body Large
```css
font-size: 1.125rem;    /* 18px */
font-weight: 400;
line-height: 1.7;
```

#### Body Regular
```css
font-size: 1rem;        /* 16px */
font-weight: 400;
line-height: 1.6;
```

#### Body Small
```css
font-size: 0.875rem;    /* 14px */
font-weight: 400;
line-height: 1.5;
```

#### Caption
```css
font-size: 0.75rem;     /* 12px */
font-weight: 400;
line-height: 1.4;
```

---

## 🎨 COLORS

### Primary Colors
```css
--color-black: #000000;
--color-white: #FFFFFF;
--color-blue: #0070F3;
```

### Gray Scale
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

---

## 🔘 BUTTONS

### Primary Button
```css
height: 40px;
padding: 0 20px;
font-size: 14px;
font-weight: 500;
border-radius: 8px;
background: #000000;
color: #FFFFFF;
transition: background 0.2s;

&:hover {
  background: #262626;
}
```

### Secondary Button (Outline)
```css
height: 40px;
padding: 0 20px;
font-size: 14px;
font-weight: 500;
border-radius: 8px;
border: 1px solid #E5E5E5;
background: transparent;
color: #000000;

&:hover {
  background: #FAFAFA;
  border-color: #D4D4D4;
}
```

### Small Button
```css
height: 32px;
padding: 0 16px;
font-size: 13px;
border-radius: 6px;
```

### Large Button
```css
height: 48px;
padding: 0 24px;
font-size: 16px;
border-radius: 8px;
```

---

## 📱 HEADER

### Header Container
```css
height: 64px;
padding: 0 24px;
border-bottom: 1px solid #E5E5E5;
background: rgba(255, 255, 255, 0.8);
backdrop-filter: blur(12px);
```

### Logo
```css
font-size: 20px;
font-weight: 700;
```

### Navigation Links
```css
font-size: 14px;
font-weight: 500;
color: #525252;
gap: 32px;

&:hover {
  color: #000000;
}
```

### Header Buttons
```css
/* Deploy Button */
height: 36px;
padding: 0 16px;
font-size: 14px;
border-radius: 6px;

/* Learn Button */
height: 36px;
padding: 0 16px;
font-size: 14px;
border-radius: 6px;
background: #000000;
```

---

## 📦 CARDS

### Card
```css
border: 1px solid #E5E5E5;
border-radius: 12px;
padding: 24px;
background: #FFFFFF;
transition: all 0.2s;

&:hover {
  border-color: #D4D4D4;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}
```

---

## 📐 SPACING SCALE

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
--space-20: 80px;
--space-24: 96px;
--space-32: 128px;
```

---

## 🎭 ANIMATIONS

### Transitions
```css
transition-duration: 150ms;  /* Fast */
transition-duration: 200ms;  /* Normal */
transition-duration: 300ms;  /* Slow */
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
```

### Hover Scale
```css
transform: scale(1.02);
transition: transform 200ms;
```

---

## 📱 RESPONSIVE BREAKPOINTS

```css
/* Mobile First */
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

---

## 🔤 BORDER RADIUS

```css
--radius-sm: 6px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-2xl: 24px;
--radius-full: 9999px;
```

---

## 🌑 SHADOWS

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

---

## ✅ FORM ELEMENTS

### Input
```css
height: 40px;
padding: 0 12px;
font-size: 14px;
border: 1px solid #E5E5E5;
border-radius: 8px;
background: #FFFFFF;

&:focus {
  border-color: #000000;
  outline: none;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}
```

### Textarea
```css
padding: 12px;
font-size: 14px;
border: 1px solid #E5E5E5;
border-radius: 8px;
min-height: 120px;
```

---

## 🎯 ÖZET - TEMEL FARKLAR

### Container
- Max-width: 1280px ✅
- Padding: 24px (desktop), 16px (mobile) ✅

### Typography
- Hero: clamp(40px, 8vw, 80px) - Responsive!
- H2: 48px, line-height: 1.2, letter-spacing: -0.01em
- Body: 16px, line-height: 1.6
- Nav: 14px (BİZDE 15px!)

### Buttons
- Header: 36px height, 16px padding, 14px font
- Primary: 40px height, 20px padding, 14px font
- BİZDE: 48px height, 24px padding, 16px font (ÇOK BÜYÜK!)

### Spacing
- Section: 96px (desktop), 64px (mobile)
- Container: 24px horizontal

### Border Radius
- Small: 6px
- Medium: 8px
- Large: 12px
