import type { Metadata } from 'next'
import { Check, Sparkles } from 'lucide-react'
import { getSiteConfig } from '@/lib/config'
import { getPrices } from '@/lib/content'
import { getPageSettings } from '@/lib/page-settings'
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { generateBreadcrumbSchema, generateProductSchema } from '@/lib/schema'
import { PriceComparisonTable } from '@/components/shared/price-comparison-table'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig()
  const pageSettings = await getPageSettings()
  const baseUrl = `https://${config.site.domain}`
  
  const seoTitle = pageSettings?.['fiyatlarimiz']?.seo?.title
  const seoDescription = pageSettings?.['fiyatlarimiz']?.seo?.description
  const seoKeywords = pageSettings?.['fiyatlarimiz']?.seo?.keywords
  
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
      url: `${baseUrl}/fiyatlarimiz`,
      siteName: config.site.name,
      images: [
        {
          url: `${baseUrl}${config.seo.ogImage}`,
          width: 1200,
          height: 630,
          alt: `${config.site.name} Fiyatlarımız`,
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
      canonical: `${baseUrl}/fiyatlarimiz`,
    },
  }
}

export default async function FiyatlarimizPage() {
  const config = await getSiteConfig()
  const prices = await getPrices()
  const pageSettings = await getPageSettings()

  const comparisonTitle = pageSettings?.['fiyatlarimiz']?.comparison?.title || ''
  const comparisonDescription = pageSettings?.['fiyatlarimiz']?.comparison?.description || ''

  const baseUrl = `https://${config.site.domain}`
  const breadcrumbItems = [
    { name: 'Fiyatlarımız', url: `${baseUrl}/fiyatlarimiz` }
  ]
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems)
  const productSchemas = prices.map((pkg: any) => generateProductSchema(pkg, config)).filter(Boolean)

  return (
    <>
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {productSchemas.map((schema, idx) => (
        <script
          key={`product-schema-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      
      <div className="min-h-screen bg-white">
        <section className="border-b border-gray-200 bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto">
            <div className="mx-auto max-w-3xl text-center">
              {pageSettings?.fiyatlarimiz?.title && (
                <h1 className="text-h1-mobile font-semibold text-black md:text-h1-tablet lg:text-h1-desktop">
                  {pageSettings?.fiyatlarimiz?.title}
                </h1>
              )}
              {pageSettings?.fiyatlarimiz?.subtitle && (
                <p className="mt-6 text-[18px] text-gray-900">
                  {pageSettings?.fiyatlarimiz?.subtitle}
                </p>
              )}
              <div className="mt-6 flex justify-center">
                <Breadcrumb items={breadcrumbItems} siteTitle={config.site.name} />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-20">
              {prices.map((pkg: any) => (
                <div
                  key={pkg.id}
                  className={`group relative flex flex-col rounded-2xl border-2 p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${
                    pkg.featured
                      ? 'border-gray-300 bg-gray-50 shadow-md'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="flex items-center gap-1.5 rounded-full bg-[#006BFF] px-4 py-1.5 shadow-lg">
                        <Sparkles className="h-3.5 w-3.5 text-white" />
                        <span className="text-xs font-bold text-white uppercase tracking-wide">Popüler</span>
                      </div>
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-2 text-black">
                        {pkg.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-600">
                        {pkg.description}
                      </p>
                    </div>

                    <div className="mb-8">
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-bold tracking-tight text-black">
                          {pkg.price.toLocaleString('tr-TR')}₺
                        </span>
                      </div>
                      {pkg.period && (
                        <p className="mt-2 text-sm text-gray-500">
                          {pkg.period}
                        </p>
                      )}
                    </div>

                    {pkg.features && pkg.features.length > 0 && (
                      <div className="space-y-3 mb-8">
                        {pkg.features.slice(0, 6).map((feature: any, idx: number) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="mt-0.5 rounded-full p-0.5 bg-black">
                              <Check className="h-3.5 w-3.5 text-white" />
                            </div>
                            <span className="text-sm leading-relaxed text-gray-700">
                              {typeof feature === 'string' ? feature : feature.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {comparisonTitle && (
              <div className="mt-20">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                    {comparisonTitle}
                  </h2>
                  {comparisonDescription && (
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                      {comparisonDescription}
                    </p>
                  )}
                </div>
                <PriceComparisonTable />
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
