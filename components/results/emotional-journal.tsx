'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Heart,
  Sun,
  Moon,
  Sparkles,
  MapPin,
  Coffee,
  Wind,
} from 'lucide-react'
import { safeText, safeArray } from '@/lib/to-text'

interface Props {
  data: any
}


export function EmotionalJournal({ data }: Props) {
  const bestMoments = safeArray(data.bestMoments ?? data.bestMoment ?? data.preTrip)
  const healingMoments = safeArray(data.healingMoments ?? data.healingMoment ?? data.reflectionQuestions)
  const quietPlaces = safeArray(data.quietPlaces ?? data.quietPlace)
  const feelingDescription = data.feelingDescription ?? data.quote
  const solitudeNotes = data.lonelinessNotes ?? data.soloTime

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-healing/10 flex items-center justify-center">
          <Heart className="w-5 h-5 text-healing" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">情感旅行日记</h2>
          <p className="text-sm text-muted-foreground">用心感受每一刻</p>
        </div>
      </div>

      {/* Feeling Description */}
      {feelingDescription && (
        <Card className="border-border/50 bg-gradient-to-br from-healing/5 to-accent/5">
          <CardContent className="pt-6">
            <p className="text-lg leading-relaxed text-foreground/90 font-serif italic">
              “{safeText(feelingDescription)}”
            </p>
          </CardContent>
        </Card>
      )}

      {/* Best Moments & Loneliness */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-500" />
              最美时刻
            </CardTitle>
          </CardHeader>

          <CardContent>
            <ul className="space-y-3">
              {bestMoments.map((moment, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    {safeText(moment)}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Moon className="w-4 h-4 text-primary" />
              独处时光
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(solitudeNotes)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Healing Moments */}
      <Card className="border-border/50 bg-healing/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Heart className="w-4 h-4 text-healing" />
            治愈瞬间
          </CardTitle>
        </CardHeader>

        <CardContent>
          <ul className="space-y-3">
            {healingMoments.map((moment, index) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <Heart className="w-4 h-4 text-healing shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  {safeText(moment)}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Best Citywalk Time */}
      {data.bestCitywalkTime && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Wind className="w-4 h-4 text-primary" />
              最佳 Citywalk 时间
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {safeText(data.bestCitywalkTime)}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Quiet Places */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Coffee className="w-4 h-4 text-healing" />
            静谧之所
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            {quietPlaces.map((place, index) => {
              const name =
                typeof place === 'object'
                  ? place.name || place.location || place.moment || `地点 ${index + 1}`
                  : `地点 ${index + 1}`

              const description =
                typeof place === 'object'
                  ? place.description || place.note || place.feeling || ''
                  : place

              return (
                <div key={index} className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-healing shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm mb-1">
                        {safeText(name)}
                      </h4>
                      {description && (
                        <p className="text-sm text-muted-foreground">
                          {safeText(description)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
