import fs from 'fs/promises'
import path from 'path'
import Link from 'next/link'
import { getPrices } from '@/lib/content'
import { Button } from '@/components/ui/button'
import { PricesPageSettings } from './page-settings-form'
import { Check, Sparkles, Edit } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function AdminPricesPage() {
  const prices = await getPrices()
  
  // Page settings oku
  const pageSettingsPath = path.join(process.cwd(), 'content', 'page-settings.json')
  const pageSettingsContent = await fs.readFile(pageSettingsPath, 'utf-8')
  const pageSettings = JSON.parse(pageSettingsContent)

  return (
    <div className="space-y-6">
      {/* Page Settings */}
      <PricesPageSettings pageSettings={pageSettings['fiyatlarimiz'] || {}} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black">Fiyat Paketleri</h1>
          <p className="text-gray-900 mt-2">{prices.length} paket mevcut</p>
        </div>
        <Link href="/admin/prices/yeni">
          <Button>+ Yeni Paket Ekle</Button>
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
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
              {pkg.name && (
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2 text-black">
                    {pkg.name}
                  </h3>
                  {pkg.description && (
                    <p className="text-sm leading-relaxed text-gray-600">
                      {pkg.description}
                    </p>
                  )}
                </div>
              )}

              {pkg.price && (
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
              )}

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

            <div className="mt-auto pt-4">
              <Link href={`/admin/prices/${pkg.id}`} className="block">
                <Button className="w-full" variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Düzenle
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
