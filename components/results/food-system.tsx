import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Utensils, 
  Star, 
  MapPin,
  DollarSign,
  Coffee,
  Flame
} from 'lucide-react'
import type { TravelGuide } from '@/types/travel'
import { safeArray, safeText } from '@/lib/to-text'

interface Props {
  data: NonNullable<TravelGuide['foodSystem']>
}

export function FoodSystem({ data }: Props) {
  const famousFoods = safeArray(data?.famousLocalFoods ?? data?.mustTryFoods ?? data?.mustTry).map((food: any) =>
    typeof food === 'string'
      ? { name: food, description: '当地代表性美食，建议结合住宿区域选择高评分店。' }
      : food
  )
  const restaurants = safeArray(data?.mustTryRestaurants ?? data?.restaurants ?? data?.recommendations)
  const streetFood = safeArray(data?.streetFood ?? data?.streetFoodTips ?? data?.localSnacks).map((food: any) =>
    typeof food === 'string'
      ? { name: food, price: '', location: '本地街区' }
      : food
  )

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
          <Utensils className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h2 className="text-xl font-serif font-medium">美食地图</h2>
          <p className="text-sm text-muted-foreground">舌尖上的旅行体验</p>
        </div>
      </div>

      {/* Famous Local Foods */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" />
            必尝当地美食
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {famousFoods.map((food: any, index: number) => (
              <div 
                key={index}
                className="p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="font-medium">{safeText(food.name ?? food.dish)}</h4>
                  <Badge variant="outline" className="shrink-0">
                    {safeText(food.averagePrice ?? food.priceRange)}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{safeText(food.description ?? food.whereToFind)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Must-Try Restaurants */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Coffee className="w-4 h-4 text-primary" />
            必去餐厅推荐
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {restaurants.map((restaurant: any, index: number) => (
              <div 
                key={index}
                className="p-4 bg-muted/50 rounded-xl"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h4 className="font-medium">{safeText(restaurant.name)}</h4>
                    <p className="text-sm text-muted-foreground">{safeText(restaurant.specialty)}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    <DollarSign className="w-3 h-3 mr-0.5" />
                    {safeText(restaurant.priceRange)}
                  </Badge>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  {safeText(restaurant.location ?? restaurant.address ?? restaurant.area)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Street Food */}
      <Card className="border-border/50 bg-warning/5">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Flame className="w-4 h-4 text-warning" />
            街头小吃
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {streetFood.map((food: any, index: number) => (
              <div 
                key={index}
                className="p-3 bg-background rounded-xl border border-border/50"
              >
                <h4 className="font-medium text-sm mb-1">{safeText(food.name)}</h4>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{safeText(food.price)}</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {safeText(food.location)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
