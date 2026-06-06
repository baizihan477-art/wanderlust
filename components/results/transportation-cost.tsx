import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Train, 
  Ticket, 
  Clock, 
  Plane,
  Bus,
  Lightbulb,
  CreditCard
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeArray, safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['transportationCost']>
}

export function TransportationCost({ data }: Props) {
  const airportTransfer = safeArray(
    data?.airportTransfer ?? (data?.arrival ? [data.arrival] : [])
  )
  const intercityOptions = safeArray(data?.intercityOptions ?? data?.options)
  const budgetTips = safeArray(data?.budgetTips ?? data?.savingTips ?? data?.moneySavingTips)
  const cityTransport = data?.cityTransport ?? data?.dailyTransport ?? {}

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Train className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">交通费用</h2>
          <p className="text-sm text-muted-foreground">精打细算的出行方案</p>
        </div>
      </div>

      {/* Basic Fares */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Ticket className="w-4 h-4 text-primary" />
            市内交通票价
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-muted/50 rounded-xl text-center">
              <p className="text-sm text-muted-foreground mb-1">地铁单程</p>
              <p className="text-xl font-medium">{safeText(data.subwaySingleRide ?? cityTransport.singleTicket ?? cityTransport.costPerDay)}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl text-center">
              <p className="text-sm text-muted-foreground mb-1">日票</p>
              <p className="text-xl font-medium">{safeText(data.dayPass)}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-xl text-center">
              <p className="text-sm text-muted-foreground mb-1">周票</p>
              <p className="text-xl font-medium">{safeText(data.weekPass ?? cityTransport.weeklyPass)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Airport Transfer */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plane className="w-4 h-4 text-primary" />
            机场交通
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {airportTransfer.map((transfer: any, index: number) => (
              <div 
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    {safeText(transfer.method).includes('地铁') || safeText(transfer.method).includes('轨道') ? (
                      <Train className="w-5 h-5 text-primary" />
                    ) : safeText(transfer.method).includes('巴士') || safeText(transfer.method).includes('大巴') ? (
                      <Bus className="w-5 h-5 text-primary" />
                    ) : (
                      <CreditCard className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <span className="font-medium">{safeText(transfer.method)}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{safeText(transfer.duration ?? transfer.time)}</span>
                  </div>
                  <Badge variant="secondary">{safeText(transfer.price ?? transfer.cost)}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Intercity Options */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Train className="w-4 h-4 text-primary" />
            城际交通
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {intercityOptions.map((option: any, index: number) => (
              <div 
                key={index}
                className="p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{safeText(option.route ?? option.type)}</span>
                  <Badge variant="outline">{safeText(option.method ?? option.type)}</Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {safeText(option.duration)}
                  </span>
                  <span>{safeText(option.price ?? option.cost)}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Budget Tips */}
      <Card className="border-border/50 bg-safe/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-safe" />
            省钱技巧
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {budgetTips.map((tip: any, index: number) => (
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
