# Deployment Kılavuzu

Bu doküman, projenin Vercel'e deploy edilmesi, environment variables ayarlanması, domain bağlanması ve yeni site için migration sürecini açıklar.

## ⚠️ KRİTİK UYARI

**DEPLOYMENT UYGULAMA KURALLARI:**
- ✅ Deploy öncesi TÜM testler geçmeli
- ✅ Environment variables EKSİKSİZ
- ✅ Build hatası KABUL EDİLMEZ
- ✅ 404 sayfası yok, tüm linkler çalışır
- ✅ SSL sertifikası aktif
- ✅ Sitemap ve robots.txt erişilebilir
- ✅ Schema markup doğru
- ✅ Performance test (PSI) yapılacak

## 🚀 İlk Deploy (Pendik Web Tasarım)

### 1. Proje Hazırlığı

**Config Dosyasını Düzenle**
```bash
# config/site.json
{
  "site": {
    "domain": "pendikwebtasarim.com",
    "name": "Pendik Web Tasarım",
    "city": "Pendik"
  }
}
```

**Environment Variables Hazırla**
```bash
# .env.local (local development)
SMTP_HOST=mail.karakar.web.tr
SMTP_PORT=587
SMTP_USER=info@karakar.web.tr
SMTP_PASS=K@r@K@r_W3b.112!.
SMTP_FROM=info@karakar.web.tr

ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password_here

NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GSC_ID=
NEXT_PUBLIC_GMAPS_KEY=
NEXT_PUBLIC_FB_PIXEL=
```

**İçerikleri Gir**
- Dashboard'dan hizmetler ekle
- Fiyat paketleri ekle
- Hizmet bölgeleri ekle (5 örnek)
- Yorumlar ekle
- SSS ekle

### 2. Local Test

```bash
# Development server
npm run dev

# Test URL: http://localhost:3000
# Admin URL: http://localhost:3000/admin

# Production build test
npm run build
npm start
```

**Test Checklist:**
- [ ] Ana sayfa yükleniyor
- [ ] Tüm sayfalar çalışıyor
- [ ] Formlar çalışıyor (email gönderimi)
- [ ] Admin panel çalışıyor
- [ ] SEO metadata doğru
- [ ] Schema markup doğru
- [ ] Responsive tasarım
- [ ] Mobil özellikler (sticky bar, scroll to top)

### 3. GitHub'a Push

```bash
# Git init (ilk kez)
git init
git add .
git commit -m "Initial commit: Pendik Web Tasarım"

# GitHub repo oluştur
# https://github.com/new

# Remote ekle
git remote add origin https://github.com/username/pendik-web-tasarim.git
git branch -M main
git push -u origin main
```

### 4. Vercel'e Deploy

**Vercel Hesabı Oluştur**
- https://vercel.com/signup
- GitHub ile giriş yap

**Yeni Proje Oluştur**
1. "Add New Project" tıkla
2. GitHub repo'yu seç
3. Framework: Next.js (otomatik algılar)
4. Root Directory: `./`
5. Build Command: `npm run build`
6. Output Directory: `.next`

**Environment Variables Ekle**
```
SMTP_HOST=mail.karakar.web.tr
SMTP_PORT=587
SMTP_USER=info@karakar.web.tr
SMTP_PASS=K@r@K@r_W3b.112!.
SMTP_FROM=info@karakar.web.tr

ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password_here

NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GSC_ID=
NEXT_PUBLIC_GMAPS_KEY=
NEXT_PUBLIC_FB_PIXEL=
```

**Deploy**
- "Deploy" butonuna tıkla
- Build süreci başlar (~2-3 dakika)
- Deploy tamamlanır

**Vercel URL:**
```
https://pendik-web-tasarim.vercel.app
```

### 5. Domain Bağlama

**Vercel'de:**
1. Project Settings → Domains
2. "Add Domain" tıkla
3. `pendikwebtasarim.com` gir
4. DNS kayıtlarını gösterir

**Domain Sağlayıcıda (örn: GoDaddy, Namecheap):**

**A Record:**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**CNAME Record (www):**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**Doğrulama:**
- DNS propagation: 5-30 dakika
- Vercel otomatik SSL sertifikası oluşturur
- https://pendikwebtasarim.com aktif olur

### 6. Post-Deploy Kontroller

**SEO Kontrolleri:**
```bash
# Sitemap
https://pendikwebtasarim.com/sitemap.xml

# Robots.txt
https://pendikwebtasarim.com/robots.txt

# Schema markup
View Page Source → JSON-LD kontrol
```

**Performance Test:**
- Google PageSpeed Insights
- Lighthouse (Chrome DevTools)
- GTmetrix

**Google Search Console:**
1. https://search.google.com/search-console
2. Property ekle: `pendikwebtasarim.com`
3. Ownership doğrula (DNS TXT record)
4. Sitemap gönder: `https://pendikwebtasarim.com/sitemap.xml`

**Google Analytics:**
1. https://analytics.google.com
2. Property oluştur
3. Tracking ID al (G-XXXXXXXXXX)
4. Vercel environment variables'a ekle
5. Redeploy

## 🔄 Yeni Domain İçin Deploy (Üsküdar Örneği)

### 1. İçerikleri Temizle

**Dashboard'dan:**
- Tüm hizmetleri sil
- Tüm fiyatları sil
- Tüm bölgeleri sil
- Tüm yorumları sil
- Tüm SSS'leri sil

**Veya JSON dosyalarını temizle:**
```bash
# content/ klasöründeki tüm JSON dosyalarını sıfırla
echo "[]" > content/services.json
echo "[]" > content/prices.json
echo "[]" > content/regions.json
echo "[]" > content/reviews.json
echo "[]" > content/faq.json
```

### 2. Config Güncelle

```json
{
  "site": {
    "domain": "uskudarwebtasarim.com",
    "name": "Üsküdar Web Tasarım",
    "title": "Üsküdar Web Tasarım ve Yazılım Ajansı",
    "city": "Üsküdar",
    "district": "İstanbul",
    "country": "Türkiye"
  },
  "contact": {
    "phone": "+90 545 181 4040",
    "email": "info@uskudarwebtasarim.com",
    "website": "https://uskudarwebtasarim.com",
    "whatsapp": "https://wa.me/905451814040?text=Merhaba",
    "liveSupport": "https://tawk.to/karakar",
    "address": {
      "district": "Üsküdar",
      "city": "İstanbul"
    },
    "geo": {
      "latitude": "41.0214",
      "longitude": "29.0598"
    }
  },
  "seo": {
    "metaTitle": "Üsküdar Web Tasarım | Profesyonel Web Sitesi Hizmetleri",
    "metaDescription": "Üsküdar'da profesyonel web tasarım ve yazılım hizmetleri...",
    "keywords": [
      "üsküdar web tasarım",
      "üsküdar web sitesi",
      "üsküdar yazılım"
    ]
  },
  "schema": {
    "localBusiness": {
      "name": "Üsküdar Web Tasarım",
      "description": "Üsküdar'ın en iyi web tasarım ve yazılım ajansı...",
      "slogan": "Üsküdar'ın Dijital Çözüm Ortağı",
      "award": "Bölgenin En İyi Web Tasarım Ajansı",
      "areaServed": "Üsküdar"
    }
  }
}
```

### 3. Yeni İçerik Gir

**Dashboard'dan:**
- Hizmetler ekle (aynı hizmetler, farklı içerik)
- Fiyatlar ekle (aynı paketler)
- Bölgeler ekle (Üsküdar mahalleleri):
  - Altunizade
  - Çengelköy
  - Kısıklı
  - Beylerbeyi
  - Acıbadem
- Yorumlar ekle (yeni yorumlar)
- SSS ekle (Üsküdar'a özel)

### 4. Local Test

```bash
npm run dev

# Test:
# - Domain: uskudarwebtasarim.com (config'de)
# - Tüm metinler "Üsküdar" içermeli
# - Schema markup "Üsküdar" içermeli
# - Breadcrumb doğru
```

### 5. GitHub'a Push

```bash
git add .
git commit -m "Update: Üsküdar Web Tasarım"
git push origin main
```

### 6. Vercel'de Yeni Proje

**Seçenek A: Yeni Proje (Önerilen)**
1. Vercel'de "Add New Project"
2. Aynı GitHub repo'yu seç
3. Farklı proje adı: `uskudar-web-tasarim`
4. Environment variables ekle (aynı)
5. Deploy

**Seçenek B: Mevcut Projeyi Güncelle**
1. Mevcut projeyi sil veya rename et
2. Yeni deploy

### 7. Domain Bağla

```
uskudarwebtasarim.com → Vercel'e bağla
```

DNS ayarları aynı, sadece domain farklı.

## 🔧 Environment Variables Yönetimi

### Production Variables (Vercel)

**Vercel Dashboard:**
1. Project Settings → Environment Variables
2. Her variable için:
   - Name: `SMTP_HOST`
   - Value: `mail.karakar.web.tr`
   - Environment: Production, Preview, Development

**Güncelleme:**
- Variable değiştir
- "Save" tıkla
- **Redeploy gerekli:** Deployments → Latest → Redeploy

### Development Variables (Local)

```bash
# .env.local (Git'e commit edilmez)
SMTP_HOST=mail.karakar.web.tr
SMTP_PORT=587
SMTP_USER=info@karakar.web.tr
SMTP_PASS=K@r@K@r_W3b.112!.
SMTP_FROM=info@karakar.web.tr

ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GSC_ID=
NEXT_PUBLIC_GMAPS_KEY=
NEXT_PUBLIC_FB_PIXEL=
```

**Güvenlik:**
```bash
# .gitignore
.env.local
.env*.local
```

## 📊 CI/CD Pipeline

### Otomatik Deploy

**Vercel otomatik deploy:**
- `main` branch'e push → Production deploy
- Pull request → Preview deploy
- Commit → Build & deploy

**Workflow:**
```bash
# 1. Değişiklik yap
git add .
git commit -m "Update: Hizmet eklendi"

# 2. Push
git push origin main

# 3. Vercel otomatik build & deploy
# 4. 2-3 dakika sonra live
```

### Build Hatası Durumunda

**Vercel Dashboard:**
- Deployments → Failed deployment
- Build logs kontrol
- Hatayı düzelt
- Yeniden push

**Yaygın Hatalar:**
```bash
# Type error
npm run type-check

# Lint error
npm run lint

# Build error
npm run build
```

## 🔒 SSL Sertifikası

**Vercel Otomatik SSL:**
- Let's Encrypt kullanır
- Otomatik yenileme
- Wildcard support (*.domain.com)

**Kontrol:**
```bash
https://pendikwebtasarim.com
# Tarayıcıda kilit ikonu görünmeli
```

## 📈 Monitoring & Analytics

### Vercel Analytics

**Aktivasyon:**
1. Project Settings → Analytics
2. Enable Analytics
3. Otomatik tracking başlar

**Metrikler:**
- Page views
- Unique visitors
- Top pages
- Referrers
- Devices

### Google Analytics

**Setup:**
```typescript
// app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
```

### Error Tracking (Opsiyonel)

**Sentry:**
```bash
npm install @sentry/nextjs

# sentry.client.config.ts
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
})
```

## 🐛 Troubleshooting

### Build Fails

**Problem:** Build sırasında hata
```bash
# Local'de test et
npm run build

# Hata loglarını kontrol et
# Düzelt ve tekrar push
```

### Environment Variables Çalışmıyor

**Problem:** Env vars yüklenmiyor
```bash
# Vercel'de kontrol et:
# - Variable name doğru mu?
# - Environment seçilmiş mi? (Production)
# - Redeploy yapıldı mı?

# Redeploy
Vercel Dashboard → Deployments → Redeploy
```

### Domain Bağlanmıyor

**Problem:** Domain çalışmıyor
```bash
# DNS propagation kontrol
https://dnschecker.org

# Vercel'de domain status kontrol
Project Settings → Domains

# DNS kayıtları doğru mu?
A Record: 76.76.21.21
CNAME: cname.vercel-dns.com
```

### 404 Errors

**Problem:** Sayfalar 404 veriyor
```bash
# Routing kontrol
# app/(frontend)/[route]/page.tsx var mı?

# Build output kontrol
npm run build
# .next/server/app/ klasörü kontrol

# Vercel build logs kontrol
```

### SMTP Email Gönderilmiyor

**Problem:** Form gönderilmiyor
```bash
# Environment variables kontrol
# SMTP_* değerleri doğru mu?

# Local test
npm run dev
# Form gönder, console kontrol

# Vercel logs kontrol
Vercel Dashboard → Logs
```

## 📋 Deploy Checklist

### Pre-Deploy
- [ ] Config dosyası güncellendi
- [ ] İçerikler girildi
- [ ] Local test yapıldı
- [ ] Build başarılı (`npm run build`)
- [ ] Lint hatası yok (`npm run lint`)
- [ ] Type error yok (`npm run type-check`)
- [ ] Git commit & push

### Deploy
- [ ] Vercel'de proje oluşturuldu
- [ ] Environment variables eklendi
- [ ] Build başarılı
- [ ] Preview URL test edildi

### Post-Deploy
- [ ] Domain bağlandı
- [ ] SSL aktif
- [ ] Sitemap erişilebilir
- [ ] Robots.txt erişilebilir
- [ ] Schema markup doğru
- [ ] Google Search Console eklendi
- [ ] Google Analytics eklendi
- [ ] Performance test (PSI)
- [ ] Mobil test
- [ ] Form test (email gönderimi)

## 🔄 Maintenance

### İçerik Güncellemesi

**Küçük değişiklikler:**
1. Dashboard'dan düzenle
2. JSON dosyası güncellenir
3. Git commit & push
4. Vercel otomatik deploy

**Büyük değişiklikler:**
1. Local'de düzenle
2. Test et
3. Git commit & push
4. Vercel otomatik deploy

### Config Güncellemesi

```bash
# 1. config/site.json düzenle
# 2. Test et
npm run dev

# 3. Push
git add config/site.json
git commit -m "Update: Config güncellendi"
git push origin main

# 4. Otomatik deploy
```

### Backup

**Önerilen:**
```bash
# 1. GitHub'da zaten backup var
# 2. Ek olarak local backup

# Config backup
cp config/site.json config/site.backup.json

# Content backup
tar -czf content-backup.tar.gz content/

# Full backup
git clone https://github.com/username/repo.git backup/
```

## 📚 İlgili Dokümanlar

- [Project Structure](./project-structure.md) - Build yapısı
- [Site Config](./site-config.md) - Config migration
- [Admin Panel](./admin-panel.md) - İçerik yönetimi
- [SEO Strategy](./seo-strategy.md) - Post-deploy SEO

---

**Not:** Her deploy sonrası mutlaka test edin. Domain değişiminde tüm linkleri, schema'ları ve metadata'yı kontrol edin.
