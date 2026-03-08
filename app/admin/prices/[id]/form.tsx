'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export function FiyatDuzenForm({ price }: { price: any }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      ...price,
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
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        router.push('/admin/prices')
        router.refresh()
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm('Bu fiyat paketini silmek istediğinizden emin misiniz?')) return

    setLoading(true)
    try {
      const response = await fetch(`/api/admin/prices?id=${price.id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        router.push('/admin/prices')
        router.refresh()
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-black mb-8">Fiyat Paketi Düzenle</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-black mb-2">Paket Adı *</label>
          <Input name="name" defaultValue={price.name} required />
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">Açıklama *</label>
          <Textarea name="description" defaultValue={price.description} required rows={3} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">Fiyat (₺) *</label>
            <Input name="price" type="number" defaultValue={price.price} required />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">Periyot</label>
            <Input name="period" defaultValue={price.period} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-black mb-2">Özellikler</label>
          <Textarea name="features" defaultValue={price.features?.join('\n')} rows={6} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">CTA Metni</label>
            <Input name="ctaText" defaultValue={price.cta?.text} />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-2">CTA Linki</label>
            <Input name="ctaLink" defaultValue={price.cta?.link} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="featured" id="featured" defaultChecked={price.featured} />
          <label htmlFor="featured" className="text-sm font-medium text-black">Öne Çıkan Paket</label>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-black mb-4">SEO</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-black mb-2">SEO Title</label>
              <Input name="seoTitle" defaultValue={price.seo?.title} />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-2">SEO Description</label>
              <Textarea name="seoDescription" defaultValue={price.seo?.description} rows={3} />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" name="inStock" id="inStock" defaultChecked={price.seo?.inStock} />
              <label htmlFor="inStock" className="text-sm font-medium text-black">Stokta Var</label>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={loading}>
            {loading ? 'Güncelleniyor...' : 'Güncelle'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            İptal
          </Button>
          <Button type="button" variant="outline" onClick={handleDelete} disabled={loading} className="ml-auto bg-red-50 text-red-600 hover:bg-red-100">
            Sil
          </Button>
        </div>
      </form>
    </div>
  )
}
