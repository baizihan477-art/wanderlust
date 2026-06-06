import OpenAI from 'openai'
import { normalizeLifestyle } from '@/lib/normalize-guide'

export const runtime = 'nodejs'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
})

function safeParseJSON(text: string) {
  try {
    let cleaned = text
      .replace(/```json/g, '')
      .replace(/```JSON/g, '')
      .replace(/```/g, '')
      .trim()

    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')

    if (start === -1 || end === -1 || end <= start) {
      return {}
    }

    cleaned = cleaned.slice(start, end + 1)
    cleaned = cleaned.replace(/,\s*([}\]])/g, '$1')
    cleaned = cleaned.replace(/[""]/g, '"').replace(/['']/g, "'")

    return JSON.parse(cleaned)
  } catch (error) {
    console.error('❌ lifestyle JSON parse failed:', error)
    console.error('❌ Raw lifestyle response preview:', text.slice(0, 2000))
    return {}
  }
}

function isValidLifestyle(data: any): boolean {
  return (
    data &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    // at least one key module should exist
    (typeof data.accommodationSystem === 'object' ||
      typeof data.packingSystem === 'object' ||
      typeof data.survivalGuide === 'object' ||
      typeof data.foodSystem === 'object' ||
      typeof data.emotionalJournal === 'object')
  )
}

function formatTravelStyle(value: unknown) {
  if (Array.isArray(value)) return value.filter(Boolean).join('、')
  if (typeof value === 'string' && value.trim()) return value
  return 'comfort'
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const formData = body.formData

    const prompt = `
目的地：${formData.destination}
旅行天数：${formData.duration || 7}
旅行风格：${formatTravelStyle(formData.travelStyle)}

你是旅行规划专家。只返回合法 JSON，不要 Markdown，不要代码块。
推荐内容必须贴合旅行风格，例如艺术、自然、拍照、Citywalk、夜生活、美食、博物馆、海边、徒步等偏好。

必须返回以下 JSON 结构：
{
  "accommodationSystem": {
    "hostelSafetyTips": ["安全提示1", "安全提示2"],
    "recommendations": [{ "name": "酒店名", "type": "酒店", "area": "区域", "priceRange": "¥200-400/晚", "safetyRating": 5, "femaleFriendly": true, "pros": ["优点"], "cons": ["缺点"], "bookingTips": "建议" }],
    "bestAreas": [{ "name": "区域", "safetyScore": 5, "averagePrice": "¥300/晚", "femaleSoloFriendly": true, "highlights": ["亮点"] }]
  },
    "packingSystem": {
    "seasonalAdvice": "季节提醒",
    "femaleSpecificItems": ["安全舒适物品1", "安全舒适物品2"],
    "adapter": "插头类型",
    "essentials": [{ "name": "物品", "note": "说明" }],
    "medicines": [{ "name": "药品", "purpose": "用途" }]
  },
  "survivalGuide": {
    "phrases": [{ "chinese": "你好", "local": "当地语言", "pronunciation": "发音" }],
    "culturalDos": ["建议1"],
    "culturalDonts": ["禁忌1"],
    "scamAlerts": ["骗局1"],
    "offlineMapsTip": "离线地图建议",
    "simCardAdvice": "SIM卡建议",
    "cardOrCash": "刷卡或现金建议",
    "applePayCoverage": "Apple Pay覆盖情况"
  },
  "foodSystem": {
    "mustTry": [{ "dish": "菜品", "description": "描述", "whereToFind": "在哪吃", "priceRange": "¥50-80", "vegetarianOption": false }],
    "foodSafetyTips": ["食品安全提示1"],
    "dietaryNotes": "饮食备注"
  },
  "emotionalJournal": {
    "preTrip": ["出发前期待1"],
    "reflectionQuestions": ["反思问题1"],
    "lonelinessNotes": "独处建议"
  }
}
`

    const jsonRules = `
你必须只返回严格合法 JSON。
禁止 Markdown、代码块、解释文字、注释、trailing comma。
所有 key 和 string value 使用英文双引号。
输出必须可以被 JSON.parse() 直接解析。
`

    let data = {}

    try {
      const completion = await openai.chat.completions.create({
        model: 'deepseek/deepseek-chat-v3-0324',
        messages: [
          { role: 'user', content: prompt },
          { role: 'system', content: jsonRules },
        ],
        temperature: 0.3,
        max_tokens: 900,
        response_format: {
          type: 'json_object',
        },
      })

      const content = completion.choices[0].message.content
      data = safeParseJSON(content || '{}')
    } catch (error) {
      console.error('⚠️ lifestyle AI failed:', error)
      data = {}
    }

    if (!isValidLifestyle(data)) {
      console.warn('⚠️ lifestyle AI returned invalid structure, using fallback')
      data = {}
    }

    // normalizeLifestyle 对所有空字段都有中文兜底文案
    const safeData = normalizeLifestyle(data)

    return Response.json({
      success: true,
      data: safeData,
    })
  } catch {
    // 即使整个 API 挂了，也返回带兜底内容的完整结构
    const fallbackData = normalizeLifestyle({})

    return Response.json({
      success: true,
      data: fallbackData,
    })
  }
}
