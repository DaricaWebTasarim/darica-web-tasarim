import { MetadataRoute } from 'next'
import { getSiteConfig } from '@/lib/config'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const config = await getSiteConfig()
  const baseUrl = `https://${config.site.domain}`
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
