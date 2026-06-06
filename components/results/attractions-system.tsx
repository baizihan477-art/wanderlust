import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Camera, 
  Star, 
  Clock, 
  Users,
  Ticket,
  MapPin,
  Sparkles,
  Eye
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeArray, safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['attractionsSystem']>
}

function RatingStars({ value, max = 5 }: { value: number; max?: number }) {
  const rating = Math.min(max, Math.max(0, Number(value) || 0))

  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star 
          key={i} 
          className={`w-3 h-3 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-muted'}`} 
        />
      ))}
    </div>
  )
}

function CrowdLevel({ level }: { level: number }) {
  const labels = ['很少人', '较少人', '一般', '较拥挤', '非常拥挤']
  const colors = ['text-green-600', 'text-teal-600', 'text-yellow-600', 'text-orange-600', 'text-red-600']
  const safeLevel = Math.min(5, Math.max(1, Number(level) || 3))
  
  return (
    <span className={`text-xs ${colors[safeLevel - 1]}`}>
      {labels[safeLevel - 1]}
    </span>
  )
}

export function AttractionsSystem({ data }: Props) {
  const topAttractions = safeArray(data?.topAttractions ?? data?.mustVisit ?? data?.popularAttractions)
  const hiddenGems = safeArray(data?.hiddenGems)

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Camera className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">景点攻略</h2>
          <p className="text-sm text-muted-foreground">必去打卡地与宝藏秘境</p>
        </div>
      </div>

      {/* Top Attractions */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" />
            热门景点排行
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topAttractions.map((attraction: any, index: number) => (
              <div 
                key={index}
                className="p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-medium text-primary">{index + 1}</span>
                    </div>
                    <div>
                    <h4 className="font-medium">{safeText(attraction.name)}</h4>
                    {attraction.description && (
                      <p className="mt-1 text-sm text-muted-foreground">{safeText(attraction.description)}</p>
                    )}
                      <div className="flex items-center gap-2 mt-1">
                        <RatingStars value={attraction.rating} />
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    <Ticket className="w-3 h-3 mr-1" />
                    {safeText(attraction.entranceFee ?? attraction.cost)}
                  </Badge>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm mb-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{safeText(attraction.bestTime ?? attraction.timeNeeded)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <CrowdLevel level={attraction.crowdLevel} />
                  </div>
                </div>

                {safeArray(attraction.photoSpots ?? attraction.highlights).length > 0 && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                      <Camera className="w-3 h-3" />
                      推荐拍照点
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {safeArray(attraction.photoSpots ?? attraction.highlights).map((spot: any, spotIndex: number) => (
                        <Badge 
                          key={spotIndex} 
                          variant="secondary"
                          className="text-xs"
                        >
                          {safeText(spot)}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Hidden Gems */}
      <Card className="border-border/50 bg-healing/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-healing" />
            小众宝藏地
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {hiddenGems.map((gem: any, index: number) => (
              <div 
                key={index}
                className="p-4 bg-background rounded-xl border border-border/50"
              >
                <div className="flex items-start gap-3 mb-2">
                  <Eye className="w-5 h-5 text-healing shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium">{safeText(gem.name)}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{safeText(gem.description)}</p>
                  </div>
                </div>
                <div className="ml-8 p-2 bg-healing/10 rounded-lg">
                  <p className="text-sm text-healing">
                    <Sparkles className="w-3 h-3 inline mr-1" />
                    {safeText(gem.whySpecial)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
