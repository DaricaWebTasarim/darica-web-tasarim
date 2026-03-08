'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function YeniFiyatPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      id: `price-${Date.now()}`,
      name: formData.get('name'),
      description: formData.get('description'),
      price: Number(formData.get('price')),
      period: formData.get('period'),
      featured: formData.get('featured') === 'on',
      features: (formData.get('features') as string)?.split('\n').filter(Boolean) || [],
      cta: {
        text: formData.get('ctaText') || 'Teklif Al',
        link: formData.get('ctaLink') || '/teklif-al',
      },
      seo: {
        title: formData.get('seoTitle'),
        description: formData.get('seoDescription'),
        inStock: formData.get('inStock') === 'on',
      },
    }

    try {
      const response = await fetch('/api/admin/prices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        router.push('/admin/prices')
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-black mb-8">Yeni Fiyat Paketi Ekle</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-black mb-2">Paket Adı *</label>
          <Input name="name" required placeholder="" />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">Açıklama *</label>
          <Textarea name="description" required rows={3} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">Fiyat (₺) *</label>
            <Input name="price" type="number" required placeholder="" />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">Periyot</label>
            <Input name="period" placeholder="" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">Özellikler (Her satıra bir özellik)</label>
          <Textarea name="features" rows={6} placeholder="" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">CTA Metni</label>
            <Input name="ctaText" placeholder="" />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">CTA Linki</label>
            <Input name="ctaLink" placeholder="" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="featured" id="featured" />
          <label htmlFor="featured" className="text-sm font-medium text-black">Öne Çıkan Paket</label>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-black mb-4">SEO</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-black mb-2">SEO Title</label>
              <Input name="seoTitle" />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-2">SEO Description</label>
              <Textarea name="seoDescription" rows={3} />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" name="inStock" id="inStock" defaultChecked />
              <label htmlFor="inStock" className="text-sm font-medium text-black">Stokta Var</label>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={loading}>
            {loading ? 'Kaydediliyor...' : 'Kaydet'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            İptal
          </Button>
        </div>
      </form>
    </div>
  )
}
