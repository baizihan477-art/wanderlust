'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent } from '@/components/ui/card'
import { 
  MapPin, 
  Calendar, 
  Wallet, 
  User, 
  Compass, 
  Sparkles,
  Shield,
  Heart,
  Globe,
  ArrowRight
} from 'lucide-react'

const travelStyles = [
  { value: 'backpacker', label: '省钱优先', description: '预算敏感，愿意住青旅' },
  { value: 'comfort', label: '稳妥舒适', description: '安全、位置和体验平衡' },
  { value: 'luxury', label: '安全品质', description: '愿意为便利和安全加预算' },
  { value: 'adventure', label: '探索挑战', description: '接受更强不确定性' },
  { value: 'cultural', label: '文化深度', description: '博物馆、街区和本地生活' },
  { value: 'healing', label: '治愈放松', description: '低压力、慢节奏、好休息' },
]

const months = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月'
]

export function TravelForm() {
  const router = useRouter()
  const destinationInputRef = useRef<HTMLInputElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [destinationError, setDestinationError] = useState('')
  const [formData, setFormData] = useState({
    destination: '',
    departureCity: '',
    departureDate: '',
    duration: 7,
    budget: 5000,
    isFirstTrip: false,
    isSolo: true,
    gender: 'any',
    travelStyle: ['comfort'],
    departureMonth: new Date().getMonth() + 1,
    lowBudget: false,
    hostelPreference: true,
    slowTravel: true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.destination.trim()) {
      setDestinationError('先输入一个想了解的城市或国家')
      destinationInputRef.current?.focus()
      return
    }
    
    setIsLoading(true)
    
    // Store form data in sessionStorage for the results page
    sessionStorage.setItem('travelFormData', JSON.stringify(formData))
    
    // Navigate to results page
    router.push('/results')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            想评估的目的地
          </Label>
          <div className="relative">
            <Input
              ref={destinationInputRef}
              type="text"
              placeholder="输入一个城市或国家，如：东京、巴黎、泰国..."
              value={formData.destination}
              onChange={(e) => {
                setFormData({ ...formData, destination: e.target.value })
                if (destinationError) setDestinationError('')
              }}
              className={`h-14 text-lg pl-4 pr-12 bg-card transition-all ${
                destinationError
                  ? 'border-destructive focus:border-destructive'
                  : 'border-border/50 focus:border-primary/50'
              }`}
            />
            <Globe className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          </div>
          {destinationError && (
            <p className="text-sm text-destructive">{destinationError}</p>
          )}
        </div>

        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            从哪里出发
          </Label>
          <Input
            type="text"
            placeholder="如：上海、北京、广州..."
            value={formData.departureCity}
            onChange={(e) => setFormData({ ...formData, departureCity: e.target.value })}
            className="h-14 bg-card border-border/50 focus:border-primary/50 transition-all"
          />
        </div>
      </div>

      {/* Duration and Month */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
          计划停留时长
          </Label>
          <div className="space-y-4">
            <Slider
              value={[formData.duration]}
              onValueChange={([value]) => setFormData({ ...formData, duration: value })}
              min={3}
              max={30}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>3天</span>
              <span className="font-medium text-foreground">{formData.duration} 天</span>
              <span>30天</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            出发月份
          </Label>
          <Select
            value={formData.departureMonth.toString()}
            onValueChange={(value) => setFormData({ ...formData, departureMonth: parseInt(value) })}
          >
            <SelectTrigger className="h-12 bg-card border-border/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map((month, index) => (
                <SelectItem key={index} value={(index + 1).toString()}>
                  {month}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <Label className="text-base font-medium flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          预计出发日期
        </Label>
        <Input
          type="date"
          value={formData.departureDate}
          onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
          className="h-12 bg-card border-border/50 focus:border-primary/50 transition-all"
        />
      </div>

      {/* Budget */}
      <div className="space-y-3">
        <Label className="text-base font-medium flex items-center gap-2">
          <Wallet className="w-4 h-4 text-primary" />
          预算（人民币）
        </Label>
        <div className="space-y-4">
          <Slider
            value={[formData.budget]}
            onValueChange={([value]) => setFormData({ ...formData, budget: value })}
            min={1000}
            max={50000}
            step={500}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>¥1,000</span>
            <span className="font-medium text-foreground text-lg">¥{formData.budget.toLocaleString()}</span>
            <span>¥50,000</span>
          </div>
        </div>
      </div>

      {/* Travel Style */}
      <div className="space-y-3">
        <Label className="text-base font-medium flex items-center gap-2">
          <Compass className="w-4 h-4 text-primary" />
          旅行风格
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {travelStyles.map((style) => {
            const selected = formData.travelStyle.includes(style.value)

            return (
            <Card 
              key={style.value}
              className={`cursor-pointer transition-all duration-200 hover:shadow-md active:scale-95 ${
                selected
                  ? 'border-2 border-primary bg-primary/10 shadow-md ring-2 ring-primary/20' 
                  : 'border border-border/50 hover:border-primary/50'
              }`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setFormData({
                  ...formData,
                  travelStyle: selected
                    ? formData.travelStyle.filter((value) => value !== style.value)
                    : [...formData.travelStyle, style.value],
                });
              }}
            >
              <CardContent className="p-4">
                <div className="font-medium">{style.label}</div>
                <div className="text-xs text-muted-foreground mt-1">{style.description}</div>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>

      {/* Personal Info */}
      <div className="space-y-4">
        <Label className="text-base font-medium flex items-center gap-2">
          <User className="w-4 h-4 text-primary" />
          决策偏好
        </Label>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-accent" />
              <div>
                <div className="font-medium">独自出行</div>
                <div className="text-xs text-muted-foreground">优先评估夜间、交通和住宿安全</div>
              </div>
            </div>
            <Switch
              checked={formData.isSolo}
              onCheckedChange={(checked) => setFormData({ ...formData, isSolo: checked })}
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-accent" />
              <div>
                <div className="font-medium">第一次去这类目的地</div>
                <div className="text-xs text-muted-foreground">降低语言、交通和文化适应门槛</div>
              </div>
            </div>
            <Switch
              checked={formData.isFirstTrip}
              onCheckedChange={(checked) => setFormData({ ...formData, isFirstTrip: checked })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            value={formData.gender}
            onValueChange={(value) => setFormData({ ...formData, gender: value })}
          >
            <SelectTrigger className="h-12 bg-card border-border/50">
              <SelectValue placeholder="选择性别" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">不指定</SelectItem>
              <SelectItem value="female">女性</SelectItem>
              <SelectItem value="male">男性</SelectItem>
              <SelectItem value="other">其他</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50">
            <div>
              <div className="font-medium">慢旅行偏好</div>
              <div className="text-xs text-muted-foreground">深度体验而非打卡</div>
            </div>
            <Switch
              checked={formData.slowTravel}
              onCheckedChange={(checked) => setFormData({ ...formData, slowTravel: checked })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50">
            <div>
              <div className="font-medium">预算很紧</div>
              <div className="text-xs text-muted-foreground">检查是否会牺牲安全住宿</div>
            </div>
            <Switch
              checked={formData.lowBudget}
              onCheckedChange={(checked) => setFormData({ ...formData, lowBudget: checked })}
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border/50">
            <div>
              <div className="font-medium">接受青旅</div>
              <div className="text-xs text-muted-foreground">关注储物柜、门禁和社交氛围</div>
            </div>
            <Switch
              checked={formData.hostelPreference}
              onCheckedChange={(checked) => setFormData({ ...formData, hostelPreference: checked })}
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <Button 
        type="submit" 
        size="lg"
        disabled={isLoading}
        className="w-full h-14 text-lg font-medium bg-primary hover:bg-primary/90 transition-all group"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 animate-pulse" />
            AI正在分析...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            生成目的地决策报告
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        )}
      </Button>
    </form>
  )
}
