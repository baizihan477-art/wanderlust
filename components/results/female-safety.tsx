import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  Shield, 
  AlertTriangle, 
  MapPin, 
  Moon, 
  Phone, 
  Eye,
  Lock,
  Car,
  User,
  CheckCircle
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeArray, safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['femaleSafety']>
}

function SafetyRating({ rating }: { rating: number }) {
  const labels = ['非常危险', '较危险', '一般', '较安全', '非常安全']
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-teal-500', 'bg-green-500']
  const safeRating = Math.min(5, Math.max(1, Number.isFinite(rating) ? rating : 3))
  
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i}
            className={`w-8 h-2 rounded-full ${i <= safeRating ? colors[safeRating - 1] : 'bg-muted'}`}
          />
        ))}
      </div>
      <span className="text-sm font-medium">{labels[safeRating - 1]}</span>
    </div>
  )
}

export function FemaleSafety({ data }: Props) {
  const overallRating = Number(
    data?.overallSafetyRating ?? data?.overallScore ?? data?.safetyLevel ?? 3
  )
  const unsafeDistricts = safeArray(data?.unsafeDistricts ?? data?.redZones).map((item: any) =>
    typeof item === 'string'
      ? { name: item, reason: '建议提前了解该区域的夜间环境和常见风险。', avoidTime: '夜间' }
      : item
  )
  const scamAlerts = safeArray(data?.scamAlerts ?? data?.commonScams ?? data?.scams)
  const pickpocketRisks = safeArray(
    data?.pickpocketRisks ?? data?.antiTheftTips ?? data?.antiTheftTools
  )
  const hostelSafetyTips = safeArray(
    data?.hostelSafetyTips ?? data?.accommodationTips ?? data?.essentialTips
  )
  const emergencyNumbers = data?.emergencyNumbers ?? data?.emergencyContacts ?? {}

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-safe/10 flex items-center justify-center">
          <Shield className="w-5 h-5 text-safe" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">安全指南</h2>
          <p className="text-sm text-muted-foreground">区域、夜间和应急信息</p>
        </div>
      </div>

      {/* Overall Safety Rating */}
      <Card className="border-border/50">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-medium mb-1">整体安全评级</h3>
              <p className="text-sm text-muted-foreground">基于旅行者视角的综合评估</p>
            </div>
            <SafetyRating rating={overallRating} />
          </div>
        </CardContent>
      </Card>

      {/* Unsafe Districts */}
      {unsafeDistricts.length > 0 && (
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="w-4 h-4 text-destructive" />
              需要注意的区域
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {unsafeDistricts.map((district: any, index: number) => (
              <Alert key={index} variant="destructive" className="bg-destructive/5 border-destructive/20">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="text-sm font-medium">{safeText(district.name)}</AlertTitle>
                <AlertDescription className="text-sm">
                  <p>{safeText(district.reason)}</p>
                  <p className="mt-1 text-muted-foreground">
                    建议避开时间：{safeText(district.avoidTime)}
                  </p>
                </AlertDescription>
              </Alert>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Night Safety & Transport */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Moon className="w-4 h-4 text-primary" />
              夜间安全
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(data.nightSafety)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Car className="w-4 h-4 text-primary" />
              深夜交通
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {safeText(data.lateNightTransport)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Scam & Pickpocket Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Eye className="w-4 h-4 text-warning" />
              常见骗局
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {scamAlerts.map((scam: any, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{safeText(scam)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lock className="w-4 h-4 text-warning" />
              防盗提醒
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {pickpocketRisks.map((risk: any, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{safeText(risk)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Hostel Safety Tips */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Lock className="w-4 h-4 text-safe" />
            住宿安全贴士
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {hostelSafetyTips.map((tip: any, index: number) => (
              <li key={index} className="flex items-start gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-safe shrink-0 mt-0.5" />
                <span className="text-muted-foreground">{safeText(tip)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Asian Female Tips */}
      {(data.asianFemaleTips ?? []).length > 0 && (
        <Card className="border-border/50 bg-healing/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <User className="w-4 h-4 text-healing" />
              特别提醒
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {(data.asianFemaleTips ?? []).map((tip: any, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-healing shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{safeText(tip)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Emergency Numbers */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Phone className="w-4 h-4 text-destructive" />
            紧急联系方式
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">报警电话</p>
                <p className="font-medium">{safeText(emergencyNumbers?.police)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">急救电话</p>
                <p className="font-medium">{safeText(emergencyNumbers?.ambulance)}</p>
              </div>
            </div>
            {emergencyNumbers?.embassy && (
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">中国大使馆</p>
                  <p className="font-medium">{safeText(emergencyNumbers?.embassy)}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
