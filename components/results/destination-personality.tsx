import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Globe, Shield, MessageCircle, Users, Heart, Zap, Sparkles } from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeText, safeArray } from '@/lib/to-text'

interface Props {
  data?: Partial<NonNullable<TravelGuide['destinationPersonality']>>
}

const vibeLabels: Record<string, string> = {
  romantic: '浪漫',
  artistic: '艺术',
  chaotic: '混乱',
  healing: '治愈',
  adventurous: '冒险',
  cultural: '文化',
  modern: '现代',
  historic: '历史',
}

const vibeColors: Record<string, string> = {
  romantic: 'bg-pink-100 text-pink-700 border-pink-200',
  artistic: 'bg-amber-100 text-amber-700 border-amber-200',
  chaotic: 'bg-orange-100 text-orange-700 border-orange-200',
  healing: 'bg-teal-100 text-teal-700 border-teal-200',
  adventurous: 'bg-red-100 text-red-700 border-red-200',
  cultural: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  modern: 'bg-slate-100 text-slate-700 border-slate-200',
  historic: 'bg-stone-100 text-stone-700 border-stone-200',
}

function safeNumber(value: unknown, fallback = 3) {
  const num = Number(value)

  if (Number.isFinite(num)) {
    return Math.min(5, Math.max(0, num))
  }

  return fallback
}

function RatingBar({
  label,
  value,
  icon: Icon,
  color = 'primary',
}: {
  label: string
  value?: number
  icon: React.ElementType
  color?: 'primary' | 'safe' | 'warning' | 'healing'
}) {
  const safeValue = safeNumber(value)
  const percentage = (safeValue / 5) * 100

  const colorClasses = {
    primary: 'bg-primary',
    safe: 'bg-safe',
    warning: 'bg-warning',
    healing: 'bg-healing',
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm">
          <Icon className="w-4 h-4 text-muted-foreground" />
          <span>{label}</span>
        </div>
        <span className="text-sm font-medium">{safeValue}/5</span>
      </div>

      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full ${colorClasses[color]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export function DestinationPersonality({ data }: Props) {
  const safeData = data ?? {}

  const name = safeText((safeData as any).name) || '这个目的地'
  const summary =
    safeText((safeData as any).summary) ||
    '这里适合慢慢了解，不必把旅行安排得太满。先熟悉城市节奏，再选择真正让你有感受的体验。'

    const vibes = Array.isArray((safeData as any).vibes)
    ? (safeData as any).vibes
    : ['healing', 'cultural', 'modern']

  const emotionalAtmosphere =
    safeText((safeData as any).emotionalAtmosphere) ||
    '适合想要一点安全感、也想重新出发的人。旅行不是完成任务，而是给自己一个和世界重新连接的机会。'

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Globe className="w-5 h-5 text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-serif font-medium">目的地性格</h2>
          <p className="text-sm text-muted-foreground">了解这个地方的灵魂</p>
        </div>
      </div>

      <Card className="border-border/50 overflow-hidden">
        <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5 pb-8">
          <div className="text-center">
            <CardTitle className="text-2xl font-serif mb-2">
              {name}
            </CardTitle>

            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {summary}
            </p>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="mb-8">
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              目的地氛围
            </h3>

            <div className="flex flex-wrap gap-2">
            {vibes.map((vibe: any, index: number) => {
                const vibeText = safeText(vibe)
                const label = vibeLabels[vibeText] || vibeText || '未知氛围'

                return (
                  <Badge
                    key={`${vibeText}-${index}`}
                    variant="outline"
                    className={`px-3 py-1 ${vibeColors[vibeText] || 'bg-muted'}`}
                  >
                    {label}
                  </Badge>
                )
              })}
            </div>
          </div>

          <div className="mb-8 p-4 bg-muted/50 rounded-xl">
            <h3 className="text-sm font-medium mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4 text-healing" />
              情感氛围
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              {emotionalAtmosphere}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <RatingBar
                label="整体安全指数"
                value={(safeData as any).safetyLevel}
                icon={Shield}
                color="safe"
              />

              <RatingBar
                label="旅行适配度"
                value={(safeData as any).femaleSoloFriendliness}
                icon={Heart}
                color="healing"
              />

              <RatingBar
                label="英语普及度"
                value={(safeData as any).englishUsability}
                icon={MessageCircle}
                color="primary"
              />
            </div>

            <div className="space-y-4">
              <RatingBar
                label="当地人友好度"
                value={(safeData as any).localFriendliness}
                icon={Users}
                color="healing"
              />

              <RatingBar
                label="文化冲击指数"
                value={(safeData as any).cultureShockLevel}
                icon={Zap}
                color="warning"
              />

              <RatingBar
                label="焦虑指数"
                value={(safeData as any).anxietyLevel}
                icon={Heart}
                color="warning"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
