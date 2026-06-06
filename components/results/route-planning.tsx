import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Route, 
  MapPin, 
  Train, 
  Plane, 
  Bus, 
  Clock,
  DollarSign,
  ArrowRight,
  Lightbulb,
  Shield,
  Star
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeText, safeArray } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['routePlanning']>
}

function TransportIcon({ method }: { method: string }) {
  const lowerMethod = method.toLowerCase()
  if (lowerMethod.includes('飞机') || lowerMethod.includes('航班') || lowerMethod.includes('fly')) {
    return <Plane className="w-4 h-4" />
  }
  if (lowerMethod.includes('火车') || lowerMethod.includes('高铁') || lowerMethod.includes('train')) {
    return <Train className="w-4 h-4" />
  }
  return <Bus className="w-4 h-4" />
}

export function RoutePlanning({ data }: Props) {
  const recommendedCities = safeArray(data?.recommendedCities).map((city: any) => ({
    ...city,
    name: city?.name ?? city?.city,
    stayDuration: city?.stayDuration ?? (city?.days ? `${city.days}天` : ''),
  }))
  const routeSummary = safeText(data?.optimalRoute ?? data?.bestRoute ?? data?.overview)
  const transportationMethods = safeArray(data?.transportationMethods ?? data?.transportBetweenCities)
  const explanation = safeText(data?.routeExplanation ?? data?.reason ?? data?.highlight)

  // 安全检查：如果数据不存在，返回空状态
  if (!data || recommendedCities.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Route className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-medium">智能路线规划</h2>
            <p className="text-sm text-muted-foreground">数据加载中...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Route className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">智能路线规划</h2>
          <p className="text-sm text-muted-foreground">最优行程安排</p>
        </div>
      </div>

      {/* Recommended Cities */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            推荐城市顺序
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendedCities.map((city: any, index: number) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-medium text-primary">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="font-medium">{safeText(city.name)}</h4>
                    <Badge variant="outline" className="shrink-0">
                      <Clock className="w-3 h-3 mr-1" />
                      {safeText(city.stayDuration)}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {safeArray(city.highlights).map((highlight: any, hIndex: number) => (
                      <Badge 
                        key={hIndex} 
                        variant="secondary"
                        className="text-xs"
                      >
                        {safeText(highlight)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Optimal Route */}
      <Card className="border-border/50 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Star className="w-4 h-4 text-primary" />
            最优路线
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">{routeSummary}</p>
        </CardContent>
      </Card>

      {/* Transportation Methods */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Train className="w-4 h-4 text-primary" />
            城际交通方式
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {transportationMethods.map((transport: any, index: number) => (
              <div 
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-medium truncate">{safeText(transport.from)}</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="font-medium truncate">{safeText(transport.to)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <TransportIcon method={safeText(transport.method)} />
                    <span className="text-muted-foreground">{safeText(transport.method)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{safeText(transport.duration)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <span>{safeText(transport.cost)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alternative Routes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50 bg-safe/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="w-4 h-4 text-safe" />
              最安全路线
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(data.safestRoute)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-accent" />
              最省钱路线
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(data.cheapestRoute)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Route Explanation */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            为什么推荐这个路线
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {explanation}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
