import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Home, 
  MapPin, 
  Users, 
  Shield, 
  Star,
  Lock,
  Coffee,
  Check,
  X
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeArray, safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['accommodationSystem']>
}

function RatingStars({ value, max = 5 }: { value: number; max?: number }) {
  const rating = Math.min(max, Math.max(0, Number(value) || 0))

  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star 
          key={i} 
          className={`w-3 h-3 ${i < rating ? 'fill-primary text-primary' : 'text-muted'}`} 
        />
      ))}
    </div>
  )
}

export function AccommodationSystem({ data }: Props) {
  const bestAreas = safeArray(data?.bestAreas ?? data?.soloAreas ?? data?.recommendedAreas).map((area: any) =>
    typeof area === 'string'
      ? { name: area, description: '适合作为住宿候选区域，建议进一步比较交通、价格和夜间环境。' }
      : area
  )
  const hostelRecommendations = safeArray(
    data?.hostelRecommendations ?? data?.hostelTypes ?? data?.recommendations
  ).map((item: any) =>
    typeof item === 'string'
      ? { type: item, tips: '选择评价稳定、有门禁和储物柜的住宿。' }
      : item
  )

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-healing/10 flex items-center justify-center">
          <Home className="w-5 h-5 text-healing" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">住宿推荐</h2>
          <p className="text-sm text-muted-foreground">找到你的归属地</p>
        </div>
      </div>

      {/* Best Areas */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            推荐住宿区域
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {bestAreas.map((area: any, index: number) => (
              <div 
                key={index}
                className="p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="font-medium mb-1">{safeText(area.name)}</h4>
                    <p className="text-sm text-muted-foreground">{safeText(area.description)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">出行便利</span>
                    <RatingStars value={area.soloFriendly ?? area.femaleSoloFriendly ?? area.transportScore ?? 4} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">安全指数</span>
                    <RatingStars value={area.safety ?? area.safetyScore ?? area.safetyRating ?? 4} />
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">性价比</span>
                    <RatingStars value={area.value ?? area.valueScore ?? 3} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Hostel Recommendations */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Coffee className="w-4 h-4 text-primary" />
            青旅类型推荐
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hostelRecommendations.map((hostel: any, index: number) => (
              <div 
                key={index}
                className="p-4 border border-border/50 rounded-xl"
              >
                <h4 className="font-medium mb-3">{safeText(hostel.type ?? hostel.name ?? hostel.area)}</h4>
                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">社交氛围</span>
                    <RatingStars value={hostel.socialAtmosphere ?? hostel.socialLevel ?? hostel.rating ?? 3} />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">内向友好</span>
                    {hostel.introvertFriendly === '是' || hostel.introvertFriendly === true ? (
                      <Badge variant="outline" className="bg-safe/10 text-safe border-safe/30">
                        <Check className="w-3 h-3 mr-1" />
                        是
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-muted">
                        <X className="w-3 h-3 mr-1" />
                        否
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">有储物柜</span>
                    {hostel.hasLocker ?? hostel.locker ? (
                      <Badge variant="outline" className="bg-safe/10 text-safe border-safe/30">
                        <Lock className="w-3 h-3 mr-1" />
                        有
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">
                        <X className="w-3 h-3 mr-1" />
                        无
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded-lg">
                  {safeText(hostel.tips ?? hostel.bookingTips ?? hostel.reason ?? hostel.highlights)}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
