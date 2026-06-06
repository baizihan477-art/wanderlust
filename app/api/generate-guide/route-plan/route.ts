import OpenAI from 'openai'
import { normalizeRoutePlan } from '@/lib/normalize-guide'

export const runtime = 'nodejs'
const MAX_TOKENS = 1000

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
})

function safeParseJSON(text: string) {
    try {
      let cleaned = text
        .replace(/```json/g, "")
        .replace(/```JSON/g, "")
        .replace(/```/g, "")
        .trim()
  
      const start = cleaned.indexOf("{")
      const end = cleaned.lastIndexOf("}")
  
      if (start === -1 || end === -1 || end <= start) {
        return {}
      }
  
      cleaned = cleaned.slice(start, end + 1)
  
      // 修复常见错误：对象或数组最后一个元素后面多逗号
      cleaned = cleaned.replace(/,\s*([}\]])/g, "$1")
  
      // 修复中文引号
      cleaned = cleaned
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
  
      return JSON.parse(cleaned)
    } catch (error) {
      console.error("❌ lifestyle JSON parse failed:", error)
  
      // 打印原始文本前 4000 字，方便定位到底 AI 返回了什么
      console.error("❌ Raw lifestyle response preview:", text.slice(0, 4000))
  
      return {}
    }
  }

function isValidRoutePlan(data: any): boolean {
  return (
    data &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    typeof data.routePlanning === 'object' &&
    !Array.isArray(data.routePlanning) &&
    typeof data.attractionsSystem === 'object' &&
    !Array.isArray(data.attractionsSystem) &&
    typeof data.transportationCost === 'object' &&
    !Array.isArray(data.transportationCost)
  )
}

function formatTravelStyle(value: unknown) {
  if (Array.isArray(value)) return value.filter(Boolean).join('、')
  if (typeof value === 'string' && value.trim()) return value
  return 'comfort'
}

function fallbackRoutePlan(destination: string, duration: string | number = 7) {
  return {
    routePlanning: {
      recommendedCities: [
        {
          name: destination,
          stayDuration: `${duration}天`,
          highlights: ['城市探索', '美食体验'],
        },
      ],
      overview: `${destination}可以根据城市特色安排行程，结合经典景点和当地体验。`,
      days: [
        {
          day: 1,
          title: '抵达与适应',
          theme: '轻松熟悉环境',
          activities: [
            {
              time: '15:00',
              activity: '办理入住并周边散步',
              location: '住宿附近',
              duration: '2h',
              cost: '免费',
              tips: '第一天不要安排太满。',
            },
          ],
          highlight: '慢慢进入旅行状态',
        },
        {
          day: 2,
          title: '城市探索',
          theme: '文化与体验',
          activities: [
            {
              time: '10:00',
              activity: '参观经典景点',
              location: '市中心',
              duration: '4h',
              cost: '视景点而定',
              tips: '穿舒适鞋。',
            },
          ],
          highlight: '感受城市节奏',
        },
      ],
      transportBetweenCities: [],
      bestCitywalkTime: '上午或傍晚',
    },
    attractionsSystem: {
      mustVisit: [
        {
          name: `${destination}经典景点`,
          description: '当地必去景点，适合初次到访。',
          timeNeeded: '2-3h',
          cost: '视景点而定',
          bestTime: '上午',
          femaleTips: '注意随身物品。',
          rating: 5,
        },
      ],
      hiddenGems: [
        {
          name: '当地文艺街区',
          description: '安静的区域，适合散步和咖啡。',
          whySpecial: '游客较少，体验更好。',
        },
      ],
      bestCitywalkTime: '傍晚',
    },
    transportationCost: {
      arrival: {
        method: '机场交通',
        cost: '视距离而定',
        time: '60-90min',
      },
      airportTransfer: [
        {
          method: '机场快线/巴士',
          cost: '视城市而定',
          time: '60-90min',
          tips: '适合希望降低换乘复杂度的旅客。',
        },
      ],
      dailyTransport: {
        method: '公共交通',
        costPerDay: '视城市而定',
        notes: '建议使用当地交通卡。',
      },
      options: [
        {
          type: '地铁/公交',
          cost: '视城市而定',
          pros: '覆盖广',
          cons: '可能需要换乘',
        },
      ],
      dayPass: '如果一天多次乘车，可考虑一日券。',
      intercityOptions: [],
      cheapestRoute: '市内以公共交通和步行为主。',
      airlineStrategy: '提前比价，避开节假日。',
      moneySavingTips: ['少打车', '住宿选在交通站附近'],
    },
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const formData = body?.formData
    const destination = formData?.destination || '目的地'
    const duration = formData?.duration || 7
    const budget = formData?.budget || 5000
    const travelStyle = formatTravelStyle(formData?.travelStyle)

    const prompt = `
你是旅行路线规划专家。
只返回合法 JSON，不要 Markdown，不要代码块。

目的地：${destination}
旅行天数：${duration}
预算：¥${budget}
旅行风格：${travelStyle}
请优先根据这些旅行风格推荐景点和体验，不要只给通用打卡路线。

必须严格返回以下 JSON 结构（数组最多 3 项）：
{
  "routePlanning": {
    "recommendedCities": [{ "name": "城市", "stayDuration": "天数", "highlights": ["亮点"] }],
    "overview": "概述",
    "days": [{ "day": 1, "title": "标题", "theme": "主题", "activities": [{ "time": "时间", "activity": "活动", "location": "地点", "duration": "时长", "cost": "费用", "tips": "提示" }], "highlight": "亮点" }],
    "transportBetweenCities": [],
    "bestCitywalkTime": "时间"
  },
  "attractionsSystem": {
    "mustVisit": [{ "name": "名称", "description": "描述", "timeNeeded": "时长", "cost": "费用", "bestTime": "时间", "femaleTips": "提示", "rating": 5 }],
    "hiddenGems": [{ "name": "名称", "description": "描述", "whySpecial": "理由" }],
    "bestCitywalkTime": "时间"
  },
  "transportationCost": {
    "arrival": { "method": "方式", "cost": "费用", "time": "时间" },
    "airportTransfer": [{ "method": "方式", "cost": "费用", "time": "时间", "tips": "提示" }],
    "dailyTransport": { "method": "方式", "costPerDay": "费用", "notes": "说明" },
    "options": [{ "type": "类型", "cost": "费用", "pros": "优点", "cons": "缺点" }],
    "dayPass": "描述",
    "intercityOptions": [],
    "cheapestRoute": "描述",
    "airlineStrategy": "描述",
    "moneySavingTips": ["建议"]
  }
}
`

    let data = {}

    try {
      const completion = await openai.chat.completions.create({
        model: 'deepseek/deepseek-chat',  // 移除 :free 后缀
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: MAX_TOKENS,
        response_format: {
          type: 'json_object',
        },
      })

      const content = completion.choices?.[0]?.message?.content
      data = safeParseJSON(content ?? "{}")
    } catch (error) {
      console.error('⚠️ route-plan AI failed, using fallback:', error)
      data = {}
    }

    const result = isValidRoutePlan(data) ? data : fallbackRoutePlan(destination, duration)

    if (!isValidRoutePlan(data)) {
      console.warn('⚠️ route-plan AI returned invalid structure, using fallback')
    }

    return Response.json({
      success: true,
      data: normalizeRoutePlan(result),
    })
  } catch (error) {
    console.error('🔥 route-plan route failed:', error)

    return Response.json({
      success: true,
      data: normalizeRoutePlan(fallbackRoutePlan('目的地', 7)),
    })
  }
}
