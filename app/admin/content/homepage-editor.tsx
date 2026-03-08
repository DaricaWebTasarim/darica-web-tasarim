'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { TiptapEditor } from '@/components/ui/tiptap-editor'

interface HomepageEditorProps {
  homepageData: any
  pageSettings: any
}

export function HomepageEditor({ homepageData, pageSettings }: HomepageEditorProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  // Hero Section
  const [heroTitle, setHeroTitle] = useState(homepageData?.hero?.title ?? '')
  const [heroSubtitle, setHeroSubtitle] = useState(homepageData?.hero?.subtitle ?? '')
  
  // Services Section
  const [servicesTitle, setServicesTitle] = useState(homepageData?.services?.title ?? '')
  const [servicesSubtitle, setServicesSubtitle] = useState(homepageData?.services?.subtitle ?? '')
  const [servicesDescription, setServicesDescription] = useState(homepageData?.services?.description ?? '')
  
  // Process Section
  const [processTitle, setProcessTitle] = useState(homepageData?.process?.title ?? '')
  const [processSubtitle, setProcessSubtitle] = useState(homepageData?.process?.subtitle ?? '')
  const [processDescription, setProcessDescription] = useState(homepageData?.process?.description ?? '')
  const [processSteps, setProcessSteps] = useState(homepageData?.process?.steps ?? [])
  
  // Features Section
  const [featuresTitle, setFeaturesTitle] = useState(homepageData?.features?.title ?? '')
  const [featuresSubtitle, setFeaturesSubtitle] = useState(homepageData?.features?.subtitle ?? '')
  const [featuresDescription, setFeaturesDescription] = useState(homepageData?.features?.description ?? '')
  const [featuresItems, setFeaturesItems] = useState(homepageData?.features?.items ?? [])
  
  // Pricing Section
  const [pricingTitle, setPricingTitle] = useState(homepageData?.pricing?.title ?? '')
  const [pricingSubtitle, setPricingSubtitle] = useState(homepageData?.pricing?.subtitle ?? '')
  const [pricingDescription, setPricingDescription] = useState(homepageData?.pricing?.description ?? '')
  
  // Technologies Section
  const [technologiesTitle, setTechnologiesTitle] = useState(homepageData?.technologies?.title ?? '')
  const [technologiesSubtitle, setTechnologiesSubtitle] = useState(homepageData?.technologies?.subtitle ?? '')
  const [technologiesDescription, setTechnologiesDescription] = useState(homepageData?.technologies?.description ?? '')
  
  // Reviews Section
  const [reviewsTitle, setReviewsTitle] = useState(homepageData?.reviews?.title ?? '')
  const [reviewsSubtitle, setReviewsSubtitle] = useState(homepageData?.reviews?.subtitle ?? '')
  
  // Regions Section
  const [regionsTitle, setRegionsTitle] = useState(homepageData?.regions?.title ?? '')
  const [regionsSubtitle, setRegionsSubtitle] = useState(homepageData?.regions?.subtitle ?? '')
  const [regionsDescription, setRegionsDescription] = useState(homepageData?.regions?.description ?? '')
  
  // FAQ Section
  const [faqTitle, setFaqTitle] = useState(homepageData?.faq?.title ?? '')
  const [faqSubtitle, setFaqSubtitle] = useState(homepageData?.faq?.subtitle ?? '')
  
  // CTA Section
  const [ctaTitle, setCtaTitle] = useState(homepageData?.cta?.title ?? '')
  const [ctaDescription, setCtaDescription] = useState(homepageData?.cta?.description ?? '')
  const [ctaPrimaryButtonText, setCtaPrimaryButtonText] = useState(homepageData?.cta?.primaryButtonText ?? '')
  
  // SEO Content
  const [seoContent1, setSeoContent1] = useState(homepageData?.seoContent1 ?? '')
  const [seoContent2, setSeoContent2] = useState(homepageData?.seoContent2 ?? '')
  const [seoTitle, setSeoTitle] = useState(homepageData?.seo?.title ?? '')
  const [seoDescription, setSeoDescription] = useState(homepageData?.seo?.description ?? '')
  const [seoKeywords, setSeoKeywords] = useState(
    Array.isArray(homepageData?.seo?.keywords) 
      ? homepageData.seo.keywords.join(', ') 
      : ''
  )

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          homepage: {
            ...homepageData,
            hero: {
              ...homepageData?.hero,
              title: heroTitle,
              subtitle: heroSubtitle,
            },
            services: {
              title: servicesTitle,
              subtitle: servicesSubtitle,
              description: servicesDescription,
            },
            process: {
              ...homepageData?.process,
              title: processTitle,
              subtitle: processSubtitle,
              description: processDescription,
              steps: processSteps,
            },
            features: {
              ...homepageData?.features,
              title: featuresTitle,
              subtitle: featuresSubtitle,
              description: featuresDescription,
              items: featuresItems,
            },
            pricing: {
              title: pricingTitle,
              subtitle: pricingSubtitle,
              description: pricingDescription,
            },
            technologies: {
              title: technologiesTitle,
              subtitle: technologiesSubtitle,
              description: technologiesDescription,
            },
            reviews: {
              title: reviewsTitle,
              subtitle: reviewsSubtitle,
            },
            regions: {
              title: regionsTitle,
              subtitle: regionsSubtitle,
              description: regionsDescription,
            },
            faq: {
              title: faqTitle,
              subtitle: faqSubtitle,
            },
            cta: {
              title: ctaTitle,
              description: ctaDescription,
              primaryButtonText: ctaPrimaryButtonText,
            },
            seoContent1,
            seoContent2,
            seo: {
              title: seoTitle,
              description: seoDescription,
              keywords: seoKeywords.split(',').map((k: string) => k.trim()).filter(Boolean),
            },
          },
        }),
      })

      if (!response.ok) throw new Error('Kaydetme başarısız')

      toast.success('Ana sayfa başarıyla kaydedildi')
      router.refresh()
    } catch (error) {
      toast.error('Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* 1. Hero Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">1. Hero Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              placeholder=""
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* 2. SEO İçerik 1 */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">2. SEO İçerik 1</h2>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-900">SEO İçerik 1</label>
          <TiptapEditor
            content={seoContent1}
            onChange={setSeoContent1}
            placeholder=""
          />
        </div>
      </div>

      {/* 3. Services Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">3. Hizmetler Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={servicesTitle}
              onChange={(e) => setServicesTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={servicesSubtitle}
              onChange={(e) => setServicesSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={servicesDescription}
              onChange={(e) => setServicesDescription(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* 4. Process Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">4. Çalışma Süreci Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={processTitle}
              onChange={(e) => setProcessTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={processSubtitle}
              onChange={(e) => setProcessSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={processDescription}
              onChange={(e) => setProcessDescription(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-4 mt-6">
            <label className="text-sm font-medium text-gray-900">Adımlar</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {processSteps.map((step: any, index: number) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Adım {index + 1}</h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setProcessSteps(processSteps.filter((_: any, i: number) => i !== index))}
                    >
                      Sil
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Başlık</label>
                    <Input
                      value={step.title}
                      onChange={(e) => {
                        const newSteps = [...processSteps]
                        newSteps[index] = { ...step, title: e.target.value }
                        setProcessSteps(newSteps)
                      }}
                      placeholder=""
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Açıklama</label>
                    <Textarea
                      value={step.description}
                      onChange={(e) => {
                        const newSteps = [...processSteps]
                        newSteps[index] = { ...step, description: e.target.value }
                        setProcessSteps(newSteps)
                      }}
                      placeholder=""
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => setProcessSteps([...processSteps, { title: '', description: '' }])}
            >
              + Yeni Adım Ekle
            </Button>
          </div>
        </div>
      </div>

      {/* 5. Features Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">5. Özellikler Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={featuresTitle}
              onChange={(e) => setFeaturesTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={featuresSubtitle}
              onChange={(e) => setFeaturesSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={featuresDescription}
              onChange={(e) => setFeaturesDescription(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-4 mt-6">
            <label className="text-sm font-medium text-gray-900">Özellikler</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuresItems.map((item: any, index: number) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Özellik {index + 1}</h3>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setFeaturesItems(featuresItems.filter((_: any, i: number) => i !== index))}
                    >
                      Sil
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Başlık</label>
                    <Input
                      value={item.title}
                      onChange={(e) => {
                        const newItems = [...featuresItems]
                        newItems[index] = { ...item, title: e.target.value }
                        setFeaturesItems(newItems)
                      }}
                      placeholder=""
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-900">Açıklama</label>
                    <Textarea
                      value={item.description}
                      onChange={(e) => {
                        const newItems = [...featuresItems]
                        newItems[index] = { ...item, description: e.target.value }
                        setFeaturesItems(newItems)
                      }}
                      placeholder=""
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => setFeaturesItems([...featuresItems, { title: '', description: '' }])}
            >
              + Yeni Özellik Ekle
            </Button>
          </div>
        </div>
      </div>

      {/* 6. Pricing Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">6. Fiyatlandırma Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={pricingTitle}
              onChange={(e) => setPricingTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={pricingSubtitle}
              onChange={(e) => setPricingSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={pricingDescription}
              onChange={(e) => setPricingDescription(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* 7. Technologies Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">7. Teknolojiler Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={technologiesTitle}
              onChange={(e) => setTechnologiesTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={technologiesSubtitle}
              onChange={(e) => setTechnologiesSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={technologiesDescription}
              onChange={(e) => setTechnologiesDescription(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* 8. Reviews Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">8. Yorumlar Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={reviewsTitle}
              onChange={(e) => setReviewsTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={reviewsSubtitle}
              onChange={(e) => setReviewsSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* 9. FAQ Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">9. SSS Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={faqTitle}
              onChange={(e) => setFaqTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={faqSubtitle}
              onChange={(e) => setFaqSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* 10. Regions Section */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">10. Hizmet Bölgeleri</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={regionsTitle}
              onChange={(e) => setRegionsTitle(e.target.value)}
              placeholder=""
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Alt Başlık</label>
            <Textarea
              value={regionsSubtitle}
              onChange={(e) => setRegionsSubtitle(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={regionsDescription}
              onChange={(e) => setRegionsDescription(e.target.value)}
              placeholder=""
              rows={2}
            />
          </div>
        </div>
      </div>

      {/* 11. SEO İçerik 2 */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">11. SEO İçerik 2</h2>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-900">SEO İçerik 2</label>
          <TiptapEditor
            content={seoContent2}
            onChange={setSeoContent2}
            placeholder=""
          />
        </div>
      </div>

      {/* 12. CTA Bölümü */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">12. CTA (Harekete Geçirici) Bölümü</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Başlık</label>
            <Input
              value={ctaTitle}
              onChange={(e) => setCtaTitle(e.target.value)}
              placeholder="Projenizi Hayata Geçirelim"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Açıklama</label>
            <Textarea
              value={ctaDescription}
              onChange={(e) => setCtaDescription(e.target.value)}
              placeholder="Ücretsiz danışmanlık için hemen iletişime geçin..."
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Birincil Buton Metni</label>
            <Input
              value={ctaPrimaryButtonText}
              onChange={(e) => setCtaPrimaryButtonText(e.target.value)}
              placeholder="Ücretsiz Teklif Al"
            />
          </div>
        </div>
      </div>

      {/* SEO Metadata */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 mb-6">
        <h2 className="text-xl font-semibold mb-4">SEO Metadata</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">
              SEO Başlık
              <span className="ml-2 text-xs text-gray-500">
                ({seoTitle.length}/60 karakter)
              </span>
            </label>
            <Input
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder=""
              maxLength={60}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">
              SEO Açıklama
              <span className="ml-2 text-xs text-gray-500">
                ({seoDescription.length}/160 karakter)
              </span>
            </label>
            <Textarea
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              placeholder=""
              maxLength={160}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">
              SEO Anahtar Kelimeler
              <span className="ml-2 text-xs text-gray-500">(virgülle ayırın)</span>
            </label>
            <Input
              value={seoKeywords}
              onChange={(e) => setSeoKeywords(e.target.value)}
              placeholder=""
            />
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-50">
        <Button type="submit" disabled={loading} className="shadow-lg">
          {loading ? 'Kaydediliyor...' : 'Kaydet'}
        </Button>
      </div>
    </form>
  )
}
