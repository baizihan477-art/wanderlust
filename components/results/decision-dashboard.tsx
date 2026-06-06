import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Hotel,
  Languages,
  MapPin,
  Shield,
  Train,
  Wallet,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { TravelGuide } from '@/types/travel'
import { safeText } from '@/lib/to-text'

interface FormData {
  destination: string
  duration: number
  budget: number
  isFirstTrip: boolean
  isSolo: boolean
  gender: string
  travelStyle: string | string[]
  departureMonth: number
  lowBudget: boolean
  hostelPreference: boolean
  slowTravel: boolean
}

interface Props {
  formData: FormData
  guide?: Partial<TravelGuide> | null
}

function clampScore(value: unknown, fallback = 3) {
  const num = Number(value)

  if (!Number.isFinite(num)) return fallback

  return Math.min(5, Math.max(1, Math.round(num)))
}

function scoreToPercent(score: number) {
  return Math.round((score / 5) * 100)
}

function getDecisionLabel(score: number, blockers: string[]) {
  if (blockers.length > 0 || score < 58) {
    return {
      label: '谨慎考虑',
      tone: 'text-amber-700 bg-amber-500/10 border-amber-500/20',
      summary: '可以去，但需要先解决安全、预算或新手压力里的关键阻碍。',
    }
  }

  if (score >= 78) {
    return {
      label: '很适合',
      tone: 'text-green-700 bg-green-500/10 border-green-500/20',
      summary: '整体匹配度高，适合作为这次旅行的优先选择。',
    }
  }

  return {
    label: '适合',
    tone: 'text-teal-700 bg-teal-500/10 border-teal-500/20',
    summary: '整体可行，建议用更稳的住宿区域和低压力行程来提升体验。',
  }
}

function MetricCard({
  icon: Icon,
  label,
  score,
  helper,
}: {
  icon: React.ElementType
  label: string
  score: number
  helper: string
}) {
  return (
    <Card className="border-border/50">
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
              <Icon className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted-foreground">{helper}</p>
            </div>
          </div>
          <span className="text-lg font-semibold">{score}/5</span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${scoreToPercent(score)}%` }} />
        </div>
      </CardContent>
    </Card>
  )
}

export function DecisionDashboard({ formData, guide }: Props) {
  const personality = guide?.destinationPersonality ?? {}
  const safety = guide?.femaleSafety ?? {}
  const budget = guide?.budgetSystem ?? {}

  const safetyScore = clampScore(
    (safety as any).overallSafetyRating ??
      (safety as any).overallScore ??
      (personality as any).safetyLevel,
    3
  )
  const fitScore = clampScore((personality as any).travelFriendliness ?? (personality as any).femaleSoloFriendliness, safetyScore)
  const languageScore = clampScore((personality as any).englishUsability, 3)
  const anxietyScore = clampScore((personality as any).anxietyLevel, 3)
  const transportScore = clampScore(safetyScore >= 4 ? 4 : 3, 3)

  const budgetPressure =
    formData.budget < 3000 || formData.lowBudget
      ? 3
      : formData.budget >= 8000
        ? 5
        : 4

  const rawScore =
    safetyScore * 18 +
      fitScore * 18 +
      languageScore * 12 +
      transportScore * 12 +
      budgetPressure * 14 +
      (6 - anxietyScore) * 10
  const weightedScore = Math.min(100, Math.max(0, Math.round((rawScore / 420) * 100)))

  const blockers = [
    safetyScore <= 2 ? '安全指数偏低' : '',
    formData.isFirstTrip && languageScore <= 2 ? '首次出境叠加语言压力' : '',
    formData.lowBudget && budgetPressure <= 3 ? '预算过紧会压缩安全住宿选择' : '',
  ].filter(Boolean)

  const decision = getDecisionLabel(weightedScore, blockers)
  const destination = formData.destination || safeText((personality as any).name) || '这个目的地'

  const bestAreas =
    (Array.isArray((safety as any).bestAreas) && (safety as any).bestAreas) ||
    (Array.isArray((guide?.accommodationSystem as any)?.bestAreas) &&
      (guide?.accommodationSystem as any).bestAreas) ||
    []

  return (
    <section className="space-y-6">
      <Card className="overflow-hidden border-border/50">
        <CardHeader className="bg-muted/30">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <Badge variant="outline" className={decision.tone}>
                {decision.label}
              </Badge>
              <CardTitle className="mt-4 text-3xl font-serif font-medium tracking-tight">
                {destination} 旅行决策报告
              </CardTitle>
              <p className="mt-3 text-muted-foreground leading-relaxed">{decision.summary}</p>
            </div>

            <div className="rounded-2xl border border-border/50 bg-background p-5 text-center shadow-sm">
              <p className="text-xs text-muted-foreground">Travel Fit</p>
              <p className="mt-1 text-5xl font-semibold tracking-tight">{weightedScore}</p>
              <p className="text-xs text-muted-foreground">/ 100</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl bg-safe/10 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-safe" />
              <div>
                <p className="font-medium">优先看安全和住宿</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  任何旅行决策里，住宿位置和回程方式都比景点数量更重要。
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-primary/10 p-4">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">建议节奏</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formData.slowTravel ? '慢旅行友好，每天保留缓冲时间。' : '可以提高效率，但不要把夜间交通排太满。'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-amber-500/10 p-4">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-medium">最大阻碍</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {blockers[0] || (anxietyScore >= 4 ? '焦虑感偏高，需要降低行程密度。' : '暂无明显硬阻碍。')}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard icon={Shield} label="旅行安全" score={safetyScore} helper="夜间、区域、骗局风险" />
        <MetricCard icon={Compass} label="偏好匹配" score={fitScore} helper="节奏、风格和行动舒适度" />
        <MetricCard icon={Wallet} label="预算余量" score={budgetPressure} helper={safeText((budget as any).exchangeRate) || '按当前预算估算'} />
        <MetricCard icon={Languages} label="语言压力" score={languageScore} helper="英语或当地沟通可用性" />
        <MetricCard icon={Train} label="交通可控" score={transportScore} helper="公共交通和深夜回程" />
        <MetricCard icon={Hotel} label="住宿安全" score={Math.max(3, Math.min(5, safetyScore))} helper="区域、门禁、交通便利度" />
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <MapPin className="h-4 w-4 text-primary" />
            决策建议
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-sm font-medium">适合你的理由</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {safeText((personality as any).summary) ||
                `${destination} 可以作为候选目的地，但要围绕安全住宿、预算余量和低压力路线来规划。`}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">优先住宿区域</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {bestAreas.length > 0
                ? bestAreas.slice(0, 3).map((area: any) => safeText(area)).join('、')
                : '优先选择市中心、主交通站、夜间人流稳定的区域。'}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">出发前确认</p>
            <p className="mt-2 text-sm text-muted-foreground">
              报警电话、深夜回住处路线、住宿门禁、证件备份和第一天抵达交通。
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
