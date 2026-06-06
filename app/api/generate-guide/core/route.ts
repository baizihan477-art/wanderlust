import OpenAI from 'openai'
import { normalizeSafetyGuide } from '@/lib/normalize-guide'

export const runtime = 'nodejs'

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

function isValidStructure(data: any): boolean {
  // 确保 AI 返回的是对象结构而不是数组/字符串
  return (
    data &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    typeof data.destinationPersonality === 'object' &&
    !Array.isArray(data.destinationPersonality) &&
    typeof data.budgetSystem === 'object' &&
    !Array.isArray(data.budgetSystem) &&
    typeof data.femaleSafety === 'object' &&
    !Array.isArray(data.femaleSafety)
  )
}

function formatTravelStyle(value: unknown) {
  if (Array.isArray(value)) return value.filter(Boolean).join('、')
  if (typeof value === 'string' && value.trim()) return value
  return 'comfort'
}

function fallbackCore(destination: string) {
  // 根据目的地动态生成，不再硬编码东京数据
  const isJapan = destination.includes('东京') || destination.includes('大阪') || destination.includes('京都') || destination.includes('日本');
  const isEurope = destination.includes('巴黎') || destination.includes('伦敦') || destination.includes('罗马') || destination.includes('欧洲');
  
  return {
    destinationPersonality: {
      name: destination,
      summary: `${destination}适合作为旅行候选目的地，需要提前比较预算、季节、交通、住宿和安全风险。`,
      vibes: ['文化', '美食'],
      emotionalAtmosphere: '适合探索，保持警惕的同时享受旅行。',
      safetyLevel: 3,
      femaleSoloFriendliness: 3,
      englishUsability: 2,
      localFriendliness: 3,
      cultureShockLevel: 3,
      anxietyLevel: 3,
    },
    budgetSystem: {
      localCurrency: isJapan ? '日元' : isEurope ? '欧元' : '当地货币',
      exchangeRate: isJapan ? '1 CNY ≈ 20 JPY' : isEurope ? '1 CNY ≈ 0.13 EUR' : '请查询实时汇率',
      flightEstimation: {
        economy: isJapan ? 3000 : isEurope ? 5000 : 3000,
        business: isJapan ? 8000 : isEurope ? 15000 : 8000,
      },
      dailyBudget: {
        backpacker: isJapan ? 250 : isEurope ? 400 : 200,
        normal: isJapan ? 450 : isEurope ? 700 : 400,
        comfort: isJapan ? 700 : isEurope ? 1000 : 700,
        femaleSafe: isJapan ? 550 : isEurope ? 800 : 500,
      },
      accommodation: {
        hostel: '¥180-300/晚',
        budget: '¥350-600/晚',
        midRange: '¥700-1200/晚',
        luxury: '¥1500+/晚',
      },
      transportation: '建议使用公共交通，方便且安全。',
      attractions: '景点门票价格各异，建议提前查询。',
      hiddenCosts: ['机场交通', '小费', '行李寄存'],
      tips: ['提前预订', '使用当地交通卡'],
    },
    femaleSafety: {
      overallScore: 3,
      areas: [
        { area: '夜间安全', score: 3, detail: '避免独自走夜路，选择主要街道。' },
        { area: '公共交通', score: 3, detail: '注意随身物品，避免高峰期。' },
      ],
      redZones: ['偏僻区域', '治安较差区域'],
      bestAreas: ['市中心', '游客聚集区'],
      nightSafety: '晚上尽量走主路，避免独自进入小巷。',
      emergencyNumbers: {
        police: isJapan ? '110' : isEurope ? '112' : '110',
        ambulance: isJapan ? '119' : isEurope ? '112' : '120',
        embassy: '中国大使馆',
      },
      essentialTips: ['护照复印件分开放', '保持与家人联系'],
      antiTheftTools: [{ name: '防盗包', description: '人多场所注意防盗。' }],
      lateNightTransport: '末班车后建议使用正规出租车。',
      asianFemaleTips: ['避免独自饮酒', '拒绝陌生搭讪'],
    },
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const formData = body?.formData
    const destination = formData?.destination || '目的地'

    const prompt = `
你是旅行目的地决策专家，擅长帮助不同类型旅行者判断一个目的地是否值得去、适不适合当前预算和偏好。
只返回合法 JSON，不要 Markdown，不要代码块。

目的地：${destination}
旅行天数：${formData?.duration || 7}
预算：¥${formData?.budget || 5000}
旅行风格：${formatTravelStyle(formData?.travelStyle)}

你必须根据目的地生成真实对应内容。
如果目的地是巴黎/法国，货币必须是欧元 EUR，不能出现日元、JPY、日本、东京。
如果目的地是东京/日本，货币才可以是日元 JPY。

必须严格返回以下 JSON 结构（数组最多 2 项）：
{
  "destinationPersonality": {
    "name": "目的地名",
    "summary": "概括",
    "vibes": ["标签1", "标签2"],
    "emotionalAtmosphere": "描述",
    "safetyLevel": 1到5的整数,
    "femaleSoloFriendliness": 1到5的整数,
    "englishUsability": 1到5的整数,
    "localFriendliness": 1到5的整数,
    "cultureShockLevel": 1到5的整数,
    "anxietyLevel": 1到5的整数
  },
  "budgetSystem": {
    "localCurrency": "货币名",
    "exchangeRate": "1 CNY = X",
    "flightEstimation": { "economy": 3000, "business": 8000 },
    "dailyBudget": { "backpacker": 200, "normal": 400, "comfort": 700, "femaleSafe": 500 },
    "accommodation": { "hostel": "价格", "budget": "价格", "midRange": "价格", "luxury": "价格" },
    "transportation": "描述",
    "attractions": "描述",
    "hiddenCosts": ["费用1"],
    "tips": ["技巧1"]
  },
  "femaleSafety": {
    "overallScore": 1到5的整数,
    "areas": [{ "area": "类别", "score": 1到5的整数, "detail": "说明" }],
    "redZones": ["区域"],
    "bestAreas": ["区域"],
    "nightSafety": "描述",
    "emergencyNumbers": { "police": "电话", "ambulance": "电话", "embassy": "使馆" },
    "essentialTips": ["建议"],
    "antiTheftTools": [{ "name": "工具", "description": "说明" }],
    "lateNightTransport": "描述",
    "asianFemaleTips": ["建议"]
  }
}
`

    let data = {}

    try {
      const completion = await openai.chat.completions.create({
        model: 'deepseek/deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 900,
        response_format: {
          type: 'json_object',
        },
      })

      const content = completion.choices?.[0]?.message?.content
      data = safeParseJSON(content ?? "{}")
    } catch (error) {
      console.error('⚠️ core AI failed, using fallback:', error)
      data = {}
    }

    const result = isValidStructure(data) ? data : fallbackCore(destination)

    if (!isValidStructure(data)) {
      console.warn('⚠️ core AI returned invalid structure, using fallback')
    }

    return Response.json({
      success: true,
      data: { ...result, ...normalizeSafetyGuide(result) },
    })
  } catch (error) {
    console.error('🔥 core route failed:', error)

    return Response.json({
      success: true,
      data: { ...fallbackCore('目的地'), ...normalizeSafetyGuide(fallbackCore('目的地')) },
    })
  }
}
