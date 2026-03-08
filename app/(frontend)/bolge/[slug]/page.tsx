import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { getSiteConfig } from '@/lib/config'
import { getRegions, getServices, getPrices } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { generateServiceSchema, generateBreadcrumbSchema, generateRegionLocalBusinessSchema, generateRegionArticleSchema } from '@/lib/schema'

interface RegionPageProps {
  params: {
    'region-slug': string
  }
}

export const revalidate = 3600

export async function generateStaticParams() {
  const regions = await getRegions()
  return regions.map((region) => ({
    'region-slug': region.slug,
  }))
}

export async function generateMetadata({ params }: RegionPageProps): Promise<Metadata> {
  const config = await getSiteConfig()
  const regions = await getRegions()
  const region = regions.find(r => r.slug === params['region-slug'])
  
  const baseUrl = `https://${config.site.domain}`
  if (!region) return {}
  
  return {
    title: {
      absolute: region.seo?.title || region.name,
    },
    description: region.seo?.description,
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
      title: region.seo?.title,
      description: region.seo?.description,
      url: `${baseUrl}/${region.slug}`,
      siteName: config.site.name,
      images: [
        {
          url: region.seo?.ogImage || `${baseUrl}${config.seo.ogImage}`,
          width: 1200,
          height: 630,
          alt: `${region.name} - ${config.site.name}`,
        },
      ],
      locale: 'tr_TR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: region.seo?.title,
      description: region.seo?.description,
      images: [region.seo?.ogImage || `${baseUrl}${config.seo.ogImage}`],
    },
    alternates: {
      canonical: `${baseUrl}/${region.slug}`,
    },
  }
}

export default async function RegionDetailPage({ params }: RegionPageProps) {
  const config = await getSiteConfig()
  const regions = await getRegions()
  const region = regions.find(r => r.slug === params['region-slug'])

  if (!region) {
    notFound()
  }

  const services = await getServices()
  const prices = await getPrices()
  const { getReviews } = await import('@/lib/content')
  const reviews = await getReviews()
  
  const regionServices = services.filter(s => region.services?.includes(s.id))
  const regionPrices = prices.filter(p => region.prices?.includes(p.id))

  const baseUrl = `https://${config.site.domain}`
  const breadcrumbItems = [
    { name: 'Hizmet Bölgeleri', url: `${baseUrl}/hizmet-bolgeleri` },
    { name: region.name, url: `${baseUrl}/${region.slug}` }
  ]
  const localBusinessSchema = generateRegionLocalBusinessSchema(config, region, reviews)
  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems)
  const articleSchema = generateRegionArticleSchema(region, config)

  return (
    <>
      {localBusinessSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      )}
      {articleSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      )}
      
      <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="border-b border-gray-200 bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto">
          <div className="mx-auto max-w-3xl">
            <div className="mb-4">
              <Link href="/hizmet-bolgeleri" className="text-sm text-gray-900 hover:text-black">
                ← Hizmet Bölgeleri
              </Link>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="h-8 w-8 text-gray-900" />
              <h1 className="text-h1-mobile font-semibold text-black md:text-h1-tablet lg:text-h1-desktop">
                {region.hero?.title}
              </h1>
            </div>
            <p className="text-[18px] text-gray-900">
              {region.hero?.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto">
          <div className="mx-auto max-w-4xl">
            <article 
              className="prose prose-lg prose-gray max-w-none prose-headings:font-semibold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-gray-700 prose-p:leading-relaxed prose-strong:text-black prose-strong:font-semibold prose-em:text-gray-900 prose-ul:my-6 prose-ol:my-6 prose-li:text-gray-700 prose-table:my-8 prose-th:bg-gray-100 prose-th:text-black prose-th:font-semibold prose-td:text-gray-700"
              dangerouslySetInnerHTML={{ __html: region.content }}
            />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-gray-200 bg-white py-16">
        <div className="container mx-auto">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-h3 font-semibold text-black md:text-4xl">
              {region.name} Web Tasarım Hizmeti Alın
            </h2>
            <p className="mt-4 text-lg text-gray-900">
              Ücretsiz danışmanlık için hemen iletişime geçin.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/teklif-al">
                <Button size="lg" className="w-full sm:w-auto">
                  Ücretsiz Teklif Al
                </Button>
              </Link>
              <Link href={`tel:${config.contact.phone}`}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Phone className="mr-2 h-5 w-5" />
                  {config.contact.phone}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}
