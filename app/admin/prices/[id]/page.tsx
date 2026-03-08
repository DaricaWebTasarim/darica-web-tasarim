import { FiyatDuzenForm } from './form'
import fs from 'fs/promises'
import path from 'path'

export const dynamic = 'force-dynamic'

export default async function FiyatDuzenPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const filePath = path.join(process.cwd(), 'content', 'prices.json')
  const fileContent = await fs.readFile(filePath, 'utf-8')
  const prices = JSON.parse(fileContent)
  const price = prices.find((p: any) => p.id === id)

  if (!price) {
    return <div className="p-8">Fiyat paketi bulunamadı</div>
  }

  return <FiyatDuzenForm price={price} />
}

