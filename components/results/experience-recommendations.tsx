import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Star, 
  Clock, 
  MapPin,
  Ticket,
  Sunset,
  Palette,
  Music,
  Mountain,
  Utensils,
  Brush,
  Lightbulb,
  ExternalLink
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['experienceRecommendations']>
}

const categoryIcons: Record<string, React.ElementType> = {
  sunset: Sunset,
  cultural: Palette,
  workshop: Brush,
  nightlife: Music,
  nature: Mountain,
  food: Utensils,
  art: Palette,
}

const categoryLabels: Record<string, string> = {
  sunset: '日落',
  cultural: '文化',
  workshop: '工作坊',
  nightlife: '夜生活',
  nature: '自然',
  food: '美食',
  art: '艺术',
}

const categoryColors: Record<string, string> = {
  sunset: 'bg-orange-100 text-orange-700 border-orange-200',
  cultural: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  workshop: 'bg-amber-100 text-amber-700 border-amber-200',
  nightlife: 'bg-purple-100 text-purple-700 border-purple-200',
  nature: 'bg-green-100 text-green-700 border-green-200',
  food: 'bg-red-100 text-red-700 border-red-200',
  art: 'bg-pink-100 text-pink-700 border-pink-200',
}

export function ExperienceRecommendations({ data }: Props) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
          <Star className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">体验推荐</h2>
          <p className="text-sm text-muted-foreground">不可错过的特色活动</p>
        </div>
      </div>

      {/* Experience Cards */}
      <div className="space-y-4">
        {data.map((experience: any, index: number) => {
          const Icon = categoryIcons[experience.category] || Star
          const title = experience.name ?? experience.title
          const price = experience.priceRange ?? experience.cost
          const duration = experience.duration ?? experience.timeNeeded
          const location = experience.location ?? experience.where
          return (
            <Card key={index} className="border-border/50 overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-foreground/70" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{safeText(title)}</CardTitle>
                      <Badge 
                        variant="outline" 
                        className={`mt-1 ${categoryColors[experience.category] || 'bg-muted'}`}
                      >
                        {categoryLabels[experience.category] || experience.category}
                      </Badge>
                    </div>
                  </div>
                  <Badge variant="secondary">{safeText(price)}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{safeText(experience.description)}</p>
                
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{safeText(duration)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{safeText(location)}</span>
                  </div>
                </div>

                {(experience.bookingPlatform || experience.reservationTips || experience.ticketStrategy) && (
                  <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                    {experience.bookingPlatform && (
                      <div className="flex items-center gap-2 text-sm">
                        <ExternalLink className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">预订平台：</span>
                        <span className="font-medium">{safeText(experience.bookingPlatform)}</span>
                      </div>
                    )}
                    {experience.reservationTips && (
                      <div className="flex items-start gap-2 text-sm">
                        <Lightbulb className="w-4 h-4 text-safe shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{safeText(experience.reservationTips)}</span>
                      </div>
                    )}
                    {experience.ticketStrategy && (
                      <div className="flex items-start gap-2 text-sm">
                        <Ticket className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{safeText(experience.ticketStrategy)}</span>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
