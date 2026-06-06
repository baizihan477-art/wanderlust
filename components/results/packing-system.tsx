'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Briefcase, CheckCircle2, Shirt, Pill, Plug, Backpack } from 'lucide-react'
import { safeText } from '@/lib/to-text'

type PackingItem =
  | string
  | {
      item?: string
      name?: string
      note?: string
      purpose?: string
      essential?: boolean
    }

interface PackingCategory {
  category?: string
  title?: string
  items?: PackingItem[]
}

interface PackingSystemData {
  categories?: PackingCategory[]
  seasonalAdvice?: string
  weatherSpecific?: PackingItem[]
  essentials?: PackingItem[]
  optionalItems?: PackingItem[]
  femaleSpecificItems?: PackingItem[]
  adapter?: string
  backpackOrSuitcase?: string
  luggageRecommendation?: string
  clothingQuantity?: Record<string, number | string>
  medicines?: PackingItem[]
}

interface PackingSystemProps {
  data?: PackingSystemData
}

function getItemText(item: PackingItem): string {
  if (typeof item === 'string') return item

  return (
    item.item ||
    item.name ||
    item.note ||
    item.purpose ||
    JSON.stringify(item)
  )
}

function getItemNote(item: PackingItem): string | null {
  if (typeof item === 'string') return null

  return item.note || item.purpose || null
}

function renderBadges(items?: PackingItem[]) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="text-sm text-muted-foreground">暂无数据</p>
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => {
        const text = getItemText(item)
        const note = getItemNote(item)

        return (
          <Badge
            key={`${text}-${index}`}
            variant="outline"
            className="px-3 py-1.5 text-sm"
          >
            {note ? `${text}｜${note}` : text}
          </Badge>
        )
      })}
    </div>
  )
}

export function PackingSystem({ data }: PackingSystemProps) {
  const categories = Array.isArray(data?.categories) ? data.categories : []
  const seasonalAdvice = data?.seasonalAdvice ?? (data as any)?.seasonAdvice

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary" />
          行李清单
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {seasonalAdvice && (
          <div className="rounded-xl border bg-muted/30 p-4">
            <h3 className="font-medium mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              季节建议
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(seasonalAdvice)}
            </p>
          </div>
        )}

        {categories.length > 0 && (
          <div className="space-y-4">
            {categories.map((category, index) => (
              <div key={index} className="rounded-xl border p-4">
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <Shirt className="w-4 h-4 text-primary" />
                  {safeText(category.category || category.title || `分类 ${index + 1}`)}
                </h3>

                {renderBadges(category.items)}
              </div>
            ))}
          </div>
        )}

        <div className="rounded-xl border p-4">
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            必带物品
          </h3>
          {renderBadges(data?.essentials)}
        </div>

        {Array.isArray(data?.femaleSpecificItems) &&
          data.femaleSpecificItems.length > 0 && (
            <div className="rounded-xl border p-4">
              <h3 className="font-medium mb-3">安全与舒适建议携带</h3>
              {renderBadges(data.femaleSpecificItems)}
            </div>
          )}

        {Array.isArray(data?.weatherSpecific) &&
          data.weatherSpecific.length > 0 && (
            <div className="rounded-xl border p-4">
              <h3 className="font-medium mb-3">天气相关物品</h3>
              {renderBadges(data.weatherSpecific)}
            </div>
          )}

        {Array.isArray(data?.optionalItems) &&
          data.optionalItems.length > 0 && (
            <div className="rounded-xl border p-4">
              <h3 className="font-medium mb-3">可选物品</h3>
              {renderBadges(data.optionalItems)}
            </div>
          )}

        {Array.isArray(data?.medicines) && data.medicines.length > 0 && (
          <div className="rounded-xl border p-4">
            <h3 className="font-medium mb-3 flex items-center gap-2">
              <Pill className="w-4 h-4 text-primary" />
              常用药品
            </h3>
            {renderBadges(data.medicines)}
          </div>
        )}

        {(data?.adapter ||
          data?.backpackOrSuitcase ||
          data?.luggageRecommendation) && (
          <div className="grid gap-4 sm:grid-cols-2">
            {data.adapter && (
              <div className="rounded-xl border p-4">
                <h3 className="font-medium mb-2 flex items-center gap-2">
                  <Plug className="w-4 h-4 text-primary" />
                  插头转换
                </h3>
                <p className="text-sm text-muted-foreground">
                  {safeText(data.adapter)}
                </p>
              </div>
            )}

            {(data.backpackOrSuitcase || data.luggageRecommendation) && (
              <div className="rounded-xl border p-4">
                <h3 className="font-medium mb-2 flex items-center gap-2">
                  <Backpack className="w-4 h-4 text-primary" />
                  行李建议
                </h3>
                <p className="text-sm text-muted-foreground">
                  {safeText(data.backpackOrSuitcase || data.luggageRecommendation)}
                </p>
              </div>
            )}
          </div>
        )}

        {data?.clothingQuantity && (
          <div className="rounded-xl border p-4">
            <h3 className="font-medium mb-3">衣物数量建议</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(data.clothingQuantity).map(([key, value]) => (
                <div key={key} className="rounded-lg bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground">{key}</p>
                  <p className="font-medium">{safeText(value)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
