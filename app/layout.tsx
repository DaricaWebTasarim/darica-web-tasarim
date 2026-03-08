import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LayoutContent } from "@/components/layout/layout-content";
import { getSiteConfig } from '@/lib/config'
import { getServices, getRegions, getPages } from '@/lib/content';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig()
  
  return {
    metadataBase: new URL(`https://${config.site.domain}`),
    title: {
      default: config.site.name,
      template: `%s | ${config.site.name}`,
    },
    description: config.seo.metaDescription,
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      siteName: config.site.name,
      locale: 'tr_TR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@cayirovawebtasarim',
      creator: '@cayirovawebtasarim',
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const config = await getSiteConfig()
  const services = await getServices()
  const regions = await getRegions()
  const pages = await getPages()

  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#171717" />
        
        {/* Google Search Console Verification */}
        {config.searchConsole?.verificationCode && (
          <meta name="google-site-verification" content={config.searchConsole.verificationCode} />
        )}
      </head>
      <body className="font-sans antialiased">
        {/* Google Analytics - 5 saniye sonra yükle */}
        {(gaId || config.analytics?.googleAnalytics) && (
          <Script id="google-analytics-delayed" strategy="afterInteractive">
            {`
              setTimeout(function() {
                var script = document.createElement('script');
                script.async = true;
                script.src = 'https://www.googletagmanager.com/gtag/js?id=${config.analytics?.googleAnalytics || gaId}';
                document.head.appendChild(script);
                
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${config.analytics?.googleAnalytics || gaId}');
              }, 5000);
            `}
          </Script>
        )}
        
        {/* Google Tag Manager - 5 saniye sonra yükle */}
        {config.analytics?.googleTagManager && (
          <>
            <Script id="google-tag-manager" strategy="afterInteractive">
              {`
                setTimeout(function() {
                  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                  })(window,document,'script','dataLayer','${config.analytics.googleTagManager}');
                }, 5000);
              `}
            </Script>
            <noscript>
              <iframe 
                src={`https://www.googletagmanager.com/ns.html?id=${config.analytics.googleTagManager}`}
                height="0" 
                width="0" 
                style={{ display: 'none', visibility: 'hidden' }}
              />
            </noscript>
          </>
        )}
        
        <LayoutContent config={config} services={services} regions={regions} pages={pages}>
          {children}
        </LayoutContent>
      </body>
    </html>
  )
}
