import fs from 'fs/promises'
import path from 'path'
import { TeklifAlPageSettings } from './page-settings-form'

export const dynamic = 'force-dynamic'

export default async function TeklifAlPage() {
  const pageSettingsPath = path.join(process.cwd(), 'content', 'page-settings.json')
  const pageSettingsContent = await fs.readFile(pageSettingsPath, 'utf-8')
  const pageSettings = JSON.parse(pageSettingsContent)

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold text-black">Teklif Al Sayfası</h1>
      <TeklifAlPageSettings pageSettings={pageSettings['teklif-al'] || {}} />
    </div>
  )
}
