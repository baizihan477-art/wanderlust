import {
  AlertCircle,
  ArrowRight,
  Clock,
  ExternalLink,
  Plane,
  Radar,
  Sparkles,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { safeArray, safeText } from '@/lib/to-text'

interface Props {
  data: any
}

function formatDateTime(value: unknown) {
  const text = safeText(value)
  if (!text) return '待确认'
  return text.replace('T', ' ').slice(0, 16)
}

function formatDuration(value: unknown) {
  const text = safeText(value)
  return text.replace('PT', '').replace('H', '小时').replace('M', '分') || '待确认'
}

export function FlightRadar({ data }: Props) {
  const offers = safeArray(data?.offers)
  const live = Boolean(data?.live)
  const query = data?.query ?? {}

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Radar className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">机票雷达</h2>
          <p className="text-sm text-muted-foreground">临近出发日期的航班价格判断</p>
        </div>
      </div>

      <Card className="overflow-hidden border-border/50">
        <CardHeader className="bg-gradient-to-br from-primary/10 via-muted/40 to-background">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className={
                    live
                      ? 'border-green-500/20 bg-green-500/10 text-green-700'
                      : 'border-amber-500/20 bg-amber-500/10 text-amber-700'
                  }
                >
                  {live ? '实时票价已连接' : '等待连接实时票价'}
                </Badge>
                <Badge variant="outline">{safeText(data?.provider) || 'Flight API Ready'}</Badge>
              </div>

              <CardTitle className="mt-4 text-2xl font-serif font-medium">
                {safeText(query.origin)} <ArrowRight className="inline h-5 w-5 mx-1" />
                {safeText(query.destination)}
              </CardTitle>

              <p className="mt-2 text-sm text-muted-foreground">
                出发日期：{safeText(query.departureDate) || '待填写'} · 乘客：{safeText(query.passengers) || '1'} 人
              </p>
            </div>

            <div className="rounded-2xl border border-border/50 bg-background/80 p-4 shadow-sm">
              <p className="text-xs text-muted-foreground">当前判断</p>
              <p className="mt-1 text-sm font-medium leading-relaxed">
                {safeText(data?.recommendation) || '填写出发地和日期后，可以用于判断是否值得现在买票。'}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {safeText(data?.summary) ||
              '连接航班 API 后，这里会展示真实票价、航司、中转次数、起降时间和更新时间。'}
          </p>

          {offers.length > 0 ? (
            <div className="mt-5 grid gap-3">
              {offers.map((offer: any, index: number) => (
                <div
                  key={offer.id ?? index}
                  className="rounded-2xl border border-border/50 bg-muted/30 p-4"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background">
                        <Plane className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {safeText(offer.from)} <ArrowRight className="inline h-4 w-4 mx-1" />
                          {safeText(offer.to)}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {safeText(offer.airline)} · {Number(offer.stops) === 0 ? '直飞' : `${offer.stops} 次中转`}
                        </p>
                      </div>
                    </div>

                    <div className="text-left md:text-right">
                      <p className="text-2xl font-semibold">
                        {safeText(offer.currency)} {safeText(offer.price)}
                      </p>
                      <p className="text-xs text-muted-foreground">含税参考价</p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {formatDuration(offer.duration)}
                    </span>
                    <span>起飞：{formatDateTime(offer.departureAt)}</span>
                    <span>抵达：{formatDateTime(offer.arrivalAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-border bg-muted/30 p-5">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <p className="font-medium">还没有实时航班结果</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {data?.status === 'not_configured'
                      ? '配置 AMADEUS_CLIENT_ID 和 AMADEUS_CLIENT_SECRET 后，这里会变成真实票价雷达。'
                      : '请填写出发城市、出发日期，或直接输入 IATA 机场/城市代码。'}
                  </p>
                  {data?.setup && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-xs text-muted-foreground">
                      <ExternalLink className="h-3 w-3" />
                      {safeText(data.setup.note)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {data?.updatedAt && (
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3" />
              更新时间：{formatDateTime(data.updatedAt)}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
