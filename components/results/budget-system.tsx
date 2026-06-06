import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Wallet, 
  Plane, 
  Hotel, 
  Bus, 
  Ticket, 
  AlertCircle,
  Lightbulb,
  Coins,
  TrendingUp
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['budgetSystem']>
}

export function BudgetSystem({ data }: Props) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Wallet className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">预算系统</h2>
          <p className="text-sm text-muted-foreground">精打细算，花得明白</p>
        </div>
      </div>

      {/* Currency Info */}
      <Card className="border-border/50 bg-muted/30">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Coins className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">当地货币</p>
                <p className="text-sm text-muted-foreground">{safeText(data.localCurrency)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-accent" />
              <div>
                <p className="font-medium">参考汇率</p>
                <p className="text-sm text-muted-foreground">{safeText(data.exchangeRate)}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Flight Estimation */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plane className="w-4 h-4 text-primary" />
            机票预估
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-muted/50 rounded-xl">
              <p className="text-sm text-muted-foreground mb-1">经济舱往返</p>
              <p className="text-2xl font-medium">¥{safeText(data.flightEstimation?.economy)}</p>
            </div>
            {data.flightEstimation?.business && (
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">商务舱往返</p>
                <p className="text-2xl font-medium">¥{safeText(data.flightEstimation?.business)}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Daily Budget Options */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            每日预算参考
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-muted/50 rounded-xl text-center">
              <Badge variant="outline" className="mb-2 bg-green-50 text-green-700 border-green-200">
                穷游版
              </Badge>
              <p className="text-2xl font-medium">¥{safeText(data.dailyBudget?.backpacker)}</p>
              <p className="text-xs text-muted-foreground mt-1">/天</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl text-center">
              <Badge variant="outline" className="mb-2 bg-blue-50 text-blue-700 border-blue-200">
                普通版
              </Badge>
              <p className="text-2xl font-medium">¥{safeText(data.dailyBudget?.normal)}</p>
              <p className="text-xs text-muted-foreground mt-1">/天</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl text-center">
              <Badge variant="outline" className="mb-2 bg-purple-50 text-purple-700 border-purple-200">
                舒适版
              </Badge>
              <p className="text-2xl font-medium">¥{safeText(data.dailyBudget?.comfort)}</p>
              <p className="text-xs text-muted-foreground mt-1">/天</p>
            </div>
            <div className="p-4 bg-safe/10 rounded-xl text-center">
              <Badge variant="outline" className="mb-2 bg-teal-50 text-teal-700 border-teal-200">
                安全舒适版
              </Badge>
              <p className="text-2xl font-medium">¥{safeText(data.dailyBudget?.femaleSafe)}</p>
              <p className="text-xs text-muted-foreground mt-1">/天</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accommodation & Transport */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Hotel className="w-4 h-4 text-primary" />
              住宿价格参考
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="text-sm">青旅床位</span>
              <span className="text-sm font-medium">{safeText(data.accommodation?.hostel)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="text-sm">经济酒店</span>
              <span className="text-sm font-medium">{safeText(data.accommodation?.budget)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border/50">
              <span className="text-sm">中档酒店</span>
              <span className="text-sm font-medium">{safeText(data.accommodation?.midRange)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm">高档酒店</span>
              <span className="text-sm font-medium">{safeText(data.accommodation?.luxury)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Bus className="w-4 h-4 text-primary" />
              交通 & 景点
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">市内交通</p>
              <p className="text-sm">{safeText(data.transportation)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">景点门票</p>
              <p className="text-sm">{safeText(data.attractions)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hidden Costs */}
      <Card className="border-border/50 border-warning/30 bg-warning/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-warning" />
            隐藏费用提醒
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {(data.hiddenCosts ?? []).map((cost: any, index: number) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <AlertCircle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{safeText(cost)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Money Saving Tips */}
      <Card className="border-border/50 bg-safe/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-safe" />
            省钱小贴士
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {(data.tips ?? []).map((tip: any, index: number) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <Lightbulb className="w-4 h-4 text-safe shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{safeText(tip)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
