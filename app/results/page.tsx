'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Sparkles,
  Shield,
  MapPin,
  Wallet,
  Route,
  Home,
  Briefcase,
  Book,
  Utensils,
  Train,
  Plane,
  Heart,
  Camera,
  Star,
  AlertTriangle,
  Globe,
  Loader2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

import { DestinationPersonality } from '@/components/results/destination-personality'
import { BudgetSystem } from '@/components/results/budget-system'
import { RoutePlanning } from '@/components/results/route-planning'
import { FemaleSafety } from '@/components/results/female-safety'
import { AccommodationSystem } from '@/components/results/accommodation-system'
import { PackingSystem } from '@/components/results/packing-system'
import { SurvivalGuide } from '@/components/results/survival-guide'
import { EmotionalJournal } from '@/components/results/emotional-journal'
import { AttractionsSystem } from '@/components/results/attractions-system'
import { FoodSystem } from '@/components/results/food-system'
import { TransportationCost } from '@/components/results/transportation-cost'
import { FlightRadar } from '@/components/results/flight-radar'
import { ExperienceRecommendations } from '@/components/results/experience-recommendations'
import { ResultErrorBoundary } from '@/components/results/result-error-boundary'
import { ResultSkeleton } from '@/components/results/result-skeleton'
import { DecisionDashboard } from '@/components/results/decision-dashboard'

import type { TravelGuide } from '@/types/travel'

interface FormData {
  destination: string
  departureCity?: string
  departureDate?: string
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

const navItems = [
  { id: 'personality', label: '目的地性格', icon: Globe },
  { id: 'budget', label: '预算系统', icon: Wallet },
  { id: 'flights', label: '机票雷达', icon: Plane },
  { id: 'route', label: '路线规划', icon: Route },
  { id: 'safety', label: '安全指南', icon: Shield },
  { id: 'accommodation', label: '住宿推荐', icon: Home },
  { id: 'packing', label: '行李清单', icon: Briefcase },
  { id: 'survival', label: '生存指南', icon: Book },
  { id: 'emotional', label: '情感日记', icon: Heart },
  { id: 'attractions', label: '景点攻略', icon: Camera },
  { id: 'food', label: '美食地图', icon: Utensils },
  { id: 'transport', label: '交通费用', icon: Train },
  { id: 'experiences', label: '体验推荐', icon: Star },
]

function createFallbackGuide(data: FormData): Partial<TravelGuide> {
  const destination = data.destination || '目的地'
  const duration = data.duration || 3
  const budget = data.budget || 3000

  return {
    destinationPersonality: {
  name: destination,
  summary: `${destination} 是一座适合慢慢进入状态的城市。它不只是一个打卡地点，更适合用 ${duration} 天时间去理解它的街区、交通、食物和日常生活感。`,

  vibes: ['modern', 'cultural', 'healing'],

  emotionalAtmosphere: `这里适合想要一点安全感、又想重新出发的人。你不需要把每天排得很满，可以留一点时间给咖啡馆、街头散步和临时起意。`,

  safetyLevel: 4,
  femaleSoloFriendliness: 4,
  englishUsability: 3,
  localFriendliness: 4,
  cultureShockLevel: 2,
  anxietyLevel: 2,
},

    budgetSystem: {
      totalBudget: budget,
      currency: 'CNY',
      summary: `按照你的预算，建议优先保证住宿位置和交通便利度，再把体验型消费放在第二优先级。`,
      breakdown: [
        { category: '住宿', amount: Math.round(budget * 0.35), note: '优先选择交通方便、安全评价高的区域' },
        { category: '餐饮', amount: Math.round(budget * 0.25), note: '日常简餐 + 1-2 顿特色餐厅' },
        { category: '交通', amount: Math.round(budget * 0.15), note: '公共交通为主，夜间必要时打车' },
        { category: '门票体验', amount: Math.round(budget * 0.15), note: '选择真正感兴趣的项目' },
        { category: '机动费用', amount: Math.round(budget * 0.1), note: '预留给突发情况' },
      ],
      savingTips: [
        '住宿不要只看价格，要看位置和夜间回程安全。',
        '把景点按区域合并，减少来回交通成本。',
        '提前预约热门项目，避免现场高价。',
      ],
    },

    routePlanning: {
      title: `${duration} 天 ${destination} 舒适路线`,
      summary: '这是一条偏稳妥、不赶路、适合第一次出发的路线。',
      days: Array.from({ length: Number(duration) || 3 }).map((_, index) => ({
        day: index + 1,
        theme: index === 0 ? '抵达与熟悉城市' : index === 1 ? '核心景点与街区体验' : '自由探索与收尾',
        morning: '选择一个核心街区慢慢开始，不安排太满。',
        afternoon: '参观主要景点或博物馆，留出拍照和休息时间。',
        evening: '选择安全、交通便利的区域吃饭，避免太晚独自走偏僻小路。',
        tips: '每天最多安排 2-3 个重点，不要把旅行变成赶场。',
      })),
    },

    femaleSafety: {
      safetyLevel: '中高',
      summary: `${destination} 整体可以规划，但仍建议把住宿区域、夜间交通和证件备份作为重点。`,
      tips: [
        '住宿选择地铁站/公交站附近，避免过于偏僻的街区。',
        '晚上回住处尽量走主路，必要时打车。',
        '护照、现金、银行卡分开放。',
        '把住宿地址和行程发给可信朋友。',
      ],
      emergency: [
        { name: '当地紧急电话', value: '请出发前确认当地报警、急救电话' },
        { name: '住宿前台', value: '保存酒店/青旅前台联系方式' },
      ],
    },

    accommodationSystem: {
      summary: '住宿优先级：安全位置 > 交通便利 > 评分 > 价格。',
      recommendedAreas: [
        { area: '市中心/主站附近', reason: '交通方便，适合第一次来。' },
        { area: '核心商圈附近', reason: '吃饭购物方便，夜间人流较多。' },
        { area: '安静住宅区', reason: '适合慢旅行，但要确认交通。' },
      ],
      avoidAreas: ['过于偏远且夜间交通少的区域', '评分低且评论提到安全问题的住宿'],
      bookingTips: [
        '优先看差评，尤其是安全、卫生、噪音。',
        '不建议为了便宜住到交通不便或夜间环境不确定的区域。',
        '青旅优先选择评价高、有储物柜和门禁的住宿。',
      ],
    },

    packingSystem: {
      summary: '轻装但要保留安全和应急物品。',
      essentials: [
        '护照/身份证件',
        '银行卡与少量现金',
        '充电宝',
        '转换插头',
        '常用药',
        '舒适鞋',
        '手机支架或自拍设备',
      ],
      optional: ['一次性内裤', '折叠袋', '小锁', '雨伞', '便携餐具'],
      safetyItems: ['证件复印件', '紧急联系人纸条', '备用手机卡或离线地图'],
    },

    survivalGuide: {
      summary: '先保证能顺利抵达、付款、联网和求助。',
      languageTips: [
        '请问这里怎么走？',
        '我需要帮助。',
        '可以刷卡吗？',
        '请帮我叫车。',
      ],
      appRecommendations: [
        { name: '地图 App', reason: '提前下载离线地图' },
        { name: '翻译 App', reason: '用于菜单、路牌和沟通' },
        { name: '交通 App', reason: '查询公交、地铁和换乘' },
      ],
      firstDayTips: [
        '第一天不要安排太满。',
        '先熟悉住处周边便利店、车站和回家路线。',
        '晚上早点回住宿，降低不确定性。',
      ],
    },

    emotionalJournal: {
      title: '给第一次出发的你',
      opening: `你选择去 ${destination}，不是为了证明自己多勇敢，而是给自己一个重新感受世界的机会。`,
      prompts: [
        '今天哪个瞬间让我觉得“出来是值得的”？',
        '我在哪个地方感到了安全和放松？',
        '这趟旅行让我更了解自己的哪一面？',
      ],
      closing: '慢一点也没关系，旅行不是任务，是你和世界重新建立连接的方式。',
    },

    attractionsSystem: {
      summary: '景点选择建议少而精，优先选择真正让你有感受的地方。',
      attractions: [
        { name: '城市核心地标', reason: '建立对目的地的第一印象', timeNeeded: '2-3小时' },
        { name: '博物馆/艺术馆', reason: '适合慢慢理解城市气质', timeNeeded: '2小时' },
        { name: '本地街区', reason: '观察真实生活感', timeNeeded: '半天' },
      ],
      tips: ['热门景点提前预约。', '每天不要超过 3 个景点。', '预留咖啡馆/公园休息时间。'],
    },

    foodSystem: {
      summary: '不要只追网红店，也要留一点胃口给路边偶遇。',
      recommendations: [
        { type: '早餐', suggestion: '选择住处附近高评分小店，节省时间。' },
        { type: '午餐', suggestion: '安排在景点附近，但避开正核心游客街。' },
        { type: '晚餐', suggestion: '选择回程方便、安全的区域。' },
      ],
      tips: ['独自吃饭可以选吧台位。', '热门餐厅提前预约。', '保留一顿预算给当地特色餐。'],
    },

    transportationCost: {
      summary: '公共交通为主，夜间和行李多时适当打车。',
      options: [
        { type: '公共交通', cost: '低', bestFor: '白天市区移动' },
        { type: '步行', cost: '免费', bestFor: '核心街区探索' },
        { type: '打车', cost: '较高', bestFor: '夜间、安全不确定、赶时间' },
      ],
      tips: ['提前查好机场/车站到住宿路线。', '第一天抵达不要选择太复杂的换乘。'],
    },

    experienceRecommendations: [
      {
        title: '城市散步',
        reason: '最容易感受到目的地真实气质。',
        suitableFor: '喜欢拍照、观察生活的人',
      },
      {
        title: '本地市场/超市',
        reason: '低成本了解当地饮食和生活方式。',
        suitableFor: '预算有限但想体验生活感的人',
      },
      {
        title: '咖啡馆独处时间',
        reason: '给旅程留一点缓冲和情绪记忆。',
        suitableFor: '第一次去这类目的地或喜欢慢旅行的人',
      },
    ],
  }
}

function pickPayload(json: any) {
  return json?.data ?? json?.guide ?? json?.result ?? json ?? {}
}

function isEmptyObject(value: unknown) {
  return (
    !value ||
    typeof value !== 'object' ||
    Object.keys(value as Record<string, unknown>).length === 0
  )
}

function normalizeExperiences(value: unknown) {
  if (Array.isArray(value)) return value

  const source = value as any
  const list = source?.cityExperiences ?? source?.recommendations ?? source?.items

  if (Array.isArray(list)) {
    return list.map((item: any) =>
      typeof item === 'string'
        ? {
            title: item,
            description: '根据你的旅行风格推荐的体验。',
            category: 'cultural',
            timeNeeded: '半天',
            cost: '视项目而定',
          }
        : item
    )
  }

  return []
}

export default function ResultsPage() {
  const router = useRouter()

  const [formData, setFormData] = useState<FormData | null>(null)
  const [guide, setGuide] = useState<Partial<TravelGuide> | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState('personality')

  useEffect(() => {
    const storedData = sessionStorage.getItem('travelFormData')

    if (!storedData) {
      router.push('/')
      return
    }

    try {
      const parsedData = JSON.parse(storedData) as FormData
      setFormData(parsedData)
      generateGuide(parsedData)
    } catch (err) {
      console.error('Failed to parse travelFormData:', err)
      sessionStorage.removeItem('travelFormData')
      router.push('/')
    }
  }, [router])

  const generateGuide = async (data: FormData) => {
    setIsLoading(true)
    setError(null)

    const fallbackGuide = createFallbackGuide(data)
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 180000)

    try {
      const makeRequest = (url: string) =>
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ formData: data }),
          signal: controller.signal,
        })

      const responses = await Promise.allSettled([
        makeRequest('/api/generate-guide/core'),
        makeRequest('/api/flight-radar'),
        makeRequest('/api/generate-guide/route-plan'),
        makeRequest('/api/generate-guide/lifestyle'),
      ])

      const jsonResults = await Promise.all(
        responses.map(async (item) => {
          if (item.status !== 'fulfilled') return {}

          try {
            const json = await item.value.json()
            return item.value.ok ? pickPayload(json) : {}
          } catch {
            return {}
          }
        })
      )

      const finalGuide: Partial<TravelGuide> = {
        ...fallbackGuide,
        ...jsonResults[0],
        ...jsonResults[1],
        ...jsonResults[2],
        ...jsonResults[3],
      }

      console.log('raw responses:', responses)
      console.log('json results:', jsonResults)
      console.log('final guide:', finalGuide)

      if (isEmptyObject(finalGuide)) {
        setGuide(fallbackGuide)
        setError('AI 返回为空，已显示基础版旅行指南')
      } else {
        setGuide(finalGuide)
      }
    } catch (err) {
      console.error(err)

      setGuide(fallbackGuide)

      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('AI 生成超时，已显示基础版旅行指南')
      } else {
        setError('AI 暂时不可用，已显示基础版旅行指南')
      }
    } finally {
      clearTimeout(timeoutId)
      setIsLoading(false)
    }
  }

  const scrollToSection = (id: string) => {
    setActiveSection(id)

    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  if (!formData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  if (isLoading) {
    return <ResultSkeleton />
  }

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>

              <div>
                <h1 className="text-lg font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  {formData.destination}
                </h1>

                <p className="text-sm text-muted-foreground">
                  {formData.duration}天 · {formData.departureDate || `${formData.departureMonth}月出发`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden lg:block w-64 shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-border/50 bg-muted/20">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </aside>

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {error && (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-3 text-sm text-amber-700">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <ResultErrorBoundary>
              <DecisionDashboard formData={formData} guide={guide} />
            </ResultErrorBoundary>

            <section id="personality" className="scroll-mt-20">
              <ResultErrorBoundary>
                <DestinationPersonality data={guide?.destinationPersonality} />
              </ResultErrorBoundary>
            </section>

            <section id="budget" className="scroll-mt-20">
              <ResultErrorBoundary>
                <BudgetSystem data={guide?.budgetSystem} />
              </ResultErrorBoundary>
            </section>

            <section id="flights" className="scroll-mt-20">
              <ResultErrorBoundary>
                <FlightRadar data={(guide as any)?.flightRadar ?? (guide as any)?.flightRadarData} />
              </ResultErrorBoundary>
            </section>

            <section id="route" className="scroll-mt-20">
              <ResultErrorBoundary>
                <RoutePlanning data={guide?.routePlanning} />
              </ResultErrorBoundary>
            </section>

            <section id="safety" className="scroll-mt-20">
              <ResultErrorBoundary>
                <FemaleSafety data={guide?.femaleSafety} />
              </ResultErrorBoundary>
            </section>

            <section id="accommodation" className="scroll-mt-20">
              <ResultErrorBoundary>
                <AccommodationSystem data={guide?.accommodationSystem} />
              </ResultErrorBoundary>
            </section>

            <section id="packing" className="scroll-mt-20">
              <ResultErrorBoundary>
                <PackingSystem data={guide?.packingSystem} />
              </ResultErrorBoundary>
            </section>

            <section id="survival" className="scroll-mt-20">
              <ResultErrorBoundary>
                <SurvivalGuide data={guide?.survivalGuide} />
              </ResultErrorBoundary>
            </section>

            <section id="emotional" className="scroll-mt-20">
              <ResultErrorBoundary>
                <EmotionalJournal data={guide?.emotionalJournal} />
              </ResultErrorBoundary>
            </section>

            <section id="attractions" className="scroll-mt-20">
              <ResultErrorBoundary>
                <AttractionsSystem data={guide?.attractionsSystem} />
              </ResultErrorBoundary>
            </section>

            <section id="food" className="scroll-mt-20">
              <ResultErrorBoundary>
                <FoodSystem data={guide?.foodSystem} />
              </ResultErrorBoundary>
            </section>

            <section id="transport" className="scroll-mt-20">
              <ResultErrorBoundary>
                <TransportationCost data={guide?.transportationCost} />
              </ResultErrorBoundary>
            </section>

            <section id="experiences" className="scroll-mt-20">
              <ResultErrorBoundary>
                <ExperienceRecommendations
                  data={normalizeExperiences(guide?.experienceRecommendations)}
                />
              </ResultErrorBoundary>
            </section>

            <div className="text-center py-12 border-t border-border/50">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 text-green-600 rounded-full text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                旅行指南已生成完成
              </div>

              <p className="text-muted-foreground max-w-md mx-auto">
                祝你在 {formData.destination} 有一段美好的旅程！记得保存这份指南，随时查看。
              </p>
            </div>
          </div>
        </main>
      </div>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border/50 z-50">
        <div className="flex overflow-x-auto gap-1 p-2 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-xs whitespace-nowrap transition-colors ${
                  activeSection === item.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
