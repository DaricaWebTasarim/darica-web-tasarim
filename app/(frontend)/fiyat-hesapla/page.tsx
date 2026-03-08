import type { Metadata } from 'next'
import { getSiteConfig } from '@/lib/config'
import { getPageSettings } from '@/lib/page-settings'
import { CalculatorFormAdvanced } from '@/components/forms/calculator-form-advanced'
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { generateBreadcrumbSchema } from '@/lib/schema'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig()
  const pageSettings = await getPageSettings()
  const baseUrl = `https://${config.site.domain}`
  
  const seoTitle = pageSettings?.['fiyat-hesapla']?.seo?.title
  const seoDescription = pageSettings?.['fiyat-hesapla']?.seo?.description
  const seoKeywords = pageSettings?.['fiyat-hesapla']?.seo?.keywords
  
  return {
    title: seoTitle,
    description: seoDescription,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `${baseUrl}/fiyat-hesapla`,
      siteName: config.site.name,
      images: [
        {
          url: `${baseUrl}${config.seo.ogImage}`,
          width: 1200,
          height: 630,
          alt: `${config.site.name} Fiyat Hesapla`,
        },
      ],
      locale: 'tr_TR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [`${baseUrl}${config.seo.ogImage}`],
    },
    alternates: {
      canonical: `${baseUrl}/fiyat-hesapla`,
    },
  }
}

export default async function FiyatHesaplaPage() {
  const config = await getSiteConfig()
  const pageSettings = await getPageSettings()
  const baseUrl = `https://${config.site.domain}`
  const breadcrumbItems = [
    { name: 'Fiyat Hesaplama', url: `${baseUrl}/fiyat-hesapla` }
  ]
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems)

  return (
    <>
      {breadcrumbSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      )}
      
      <div className="min-h-screen bg-white">
        <section className="border-b border-gray-200 bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto">
            <div className="mx-auto max-w-3xl text-center">
              {pageSettings?.['fiyat-hesapla']?.title && (
                <h1 className="text-h1-mobile font-semibold text-black md:text-h1-tablet lg:text-h1-desktop">
                  {pageSettings['fiyat-hesapla'].title}
                </h1>
              )}
              {pageSettings?.['fiyat-hesapla']?.description && (
                <p className="mt-6 text-[18px] text-gray-900">
                  {pageSettings['fiyat-hesapla'].description}
                </p>
              )}
              <div className="mt-6 flex justify-center">
                <Breadcrumb items={breadcrumbItems} siteTitle={config.site.name} />
              </div>
            </div>
          </div>
        </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto">
          <div className="mx-auto max-w-6xl px-4">
            <CalculatorFormAdvanced config={config} />
          </div>
        </div>
      </section>
      </div>
    </>
  )
}
