import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Book,
  CreditCard,
  Smartphone,
  Wifi,
  Train,
  Ticket,
  CheckCircle,
  AlertTriangle,
  Map,
} from 'lucide-react'
import { safeText, safeArray } from '@/lib/to-text'

interface Props {
  data: any
}

function formatPhrase(item: any) {
  if (!item || typeof item !== 'object') return safeText(item)

  const chinese = safeText(item.chinese)
  const local = safeText(item.local)
  const pronunciation = safeText(item.pronunciation)

  return [chinese, local, pronunciation && `(${pronunciation})`]
    .filter(Boolean)
    .join(' / ')
}

export function SurvivalGuide({ data }: Props) {
  const applePayCoverage = data.applePayCoverage ?? data.payment?.applePay
  const cardOrCash = data.cardOrCash ?? data.payment?.cashVsCard
  const simCardAdvice = data.simCardAdvice ?? data.internet?.recommendation
  const transportAndMaps = data.subwaySystem ?? data.transportAndMaps
  const paymentSystems = safeArray(data.paymentSystems ?? data.payment?.cashVsCard)
  const esimRecommendations = safeArray(data.esimRecommendations)
  const transportationCards = safeArray(data.transportationCards)
  const usefulApps = safeArray(data.usefulApps)
  const culturalDos = safeArray(data.culturalDos ?? data.cultureTips?.do)
  const culturalDonts = safeArray(data.culturalDonts ?? data.cultureTips?.avoid)
  const scamAlerts = safeArray(data.scamAlerts ?? data.cultureTips?.scams)
  const phrases = safeArray(data.phrases ?? data.cultureTips?.usefulPhrases)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Book className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">当地生存指南</h2>
          <p className="text-sm text-muted-foreground">融入当地的实用技巧</p>
        </div>
      </div>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-primary" />
            支付方式
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {paymentSystems.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {paymentSystems.map((payment, index) => (
                <Badge key={index} variant="outline" className="px-3 py-1.5">
                  <CreditCard className="w-3 h-3 mr-1" />
                  {safeText(payment)}
                </Badge>
              ))}
            </div>
          )}

          {applePayCoverage && (
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium mb-1">Apple Pay 覆盖</p>
              <p className="text-sm text-muted-foreground">
                {safeText(applePayCoverage)}
              </p>
            </div>
          )}

          {cardOrCash && (
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm font-medium mb-1">现金 vs 刷卡</p>
              <p className="text-sm text-muted-foreground">
                {safeText(cardOrCash)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Wifi className="w-4 h-4 text-primary" />
            eSIM / 上网推荐
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {simCardAdvice && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(simCardAdvice)}
            </p>
          )}

          {esimRecommendations.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {esimRecommendations.map((item, index) => (
                <Badge key={index} variant="outline" className="px-3 py-1.5">
                  {safeText(item)}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {(transportAndMaps || data.offlineMapsTip) && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Train className="w-4 h-4 text-primary" />
              交通与地图
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {transportAndMaps && (
              <p className="text-muted-foreground leading-relaxed">
                {safeText(transportAndMaps)}
              </p>
            )}

            {data.offlineMapsTip && (
              <div className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg">
                <Map className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  {safeText(data.offlineMapsTip)}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {transportationCards.length > 0 && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Ticket className="w-4 h-4 text-primary" />
              交通卡推荐
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transportationCards.map((card, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h4 className="font-medium">{safeText(card?.name || card)}</h4>
                    {card?.price && <Badge variant="secondary">{safeText(card.price)}</Badge>}
                  </div>
                  {card?.coverage && (
                    <p className="text-sm text-muted-foreground">
                      {safeText(card.coverage)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {usefulApps.length > 0 && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-primary" />
              必备 APP
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {usefulApps.map((app, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{safeText(app?.name || app)}</p>
                    {app?.purpose && (
                      <p className="text-xs text-muted-foreground">
                        {safeText(app.purpose)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {(phrases.length > 0 || culturalDos.length > 0 || culturalDonts.length > 0 || scamAlerts.length > 0) && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              文化与防坑提醒
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {phrases.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">常用短句</p>
                <div className="flex flex-wrap gap-2">
                  {phrases.map((item, index) => (
                    <Badge key={index} variant="outline">
                      {formatPhrase(item)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {culturalDos.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">建议这样做</p>
                <div className="flex flex-wrap gap-2">
                  {culturalDos.map((item, index) => (
                    <Badge key={index} variant="secondary">
                      {safeText(item)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {culturalDonts.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2">尽量避免</p>
                <div className="flex flex-wrap gap-2">
                  {culturalDonts.map((item, index) => (
                    <Badge key={index} variant="outline">
                      {safeText(item)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {scamAlerts.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-2 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  防坑提醒
                </p>
                <div className="flex flex-wrap gap-2">
                  {scamAlerts.map((item, index) => (
                    <Badge key={index} variant="outline">
                      {safeText(item)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
