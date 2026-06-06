import OpenAI from 'openai'

export const runtime = 'nodejs'
export const maxDuration = 120

if (!process.env.OPENAI_API_KEY) {
  throw new Error('❌ Missing OPENAI_API_KEY in .env.local')
}

if (!process.env.OPENAI_BASE_URL) {
  throw new Error('❌ Missing OPENAI_BASE_URL in .env.local')
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
})

type FormDataType = {
  destination: string
  duration?: string | number
  budget?: string | number
  isFirstTrip?: boolean
  isSolo?: boolean
  gender?: string
  travelStyle?: string
  departureMonth?: number
  lowBudget?: boolean
  hostelPreference?: boolean
  slowTravel?: boolean
}

function cleanAIContent(text: string) {
  return text
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim()
}

function extractJSON(text: string) {
  if (!text) {
    throw new Error('Empty AI response')
  }

  let cleaned = cleanAIContent(text)

  const firstBrace = cleaned.indexOf('{')
  const lastBrace = cleaned.lastIndexOf('}')

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    console.error('❌ No JSON object found:', text)
    throw new Error('No JSON object found in AI response')
  }

  cleaned = cleaned.slice(firstBrace, lastBrace + 1)

  try {
    return JSON.parse(cleaned)
  } catch {
    const repaired = cleaned
      .replace(/，/g, ',')
      .replace(/：/g, ':')
      .replace(/“|”/g, '"')
      .replace(/‘|’/g, "'")
      .replace(/"\s*精进料理\s*"/g, '精进料理')
      .replace(/"dietaryNotes"\s*:\s*"([^"]*)"\s*([^",}\]]+)\s*"([^"]*)"/g, '"dietaryNotes":"$1$2$3"')

    try {
      return JSON.parse(repaired)
    } catch {
      console.error('❌ JSON Parse Failed:', cleaned)
      throw new Error('Invalid JSON returned from AI')
    }
  }
}

const systemPrompt = `
你是专业旅行杂志编辑 + 旅行目的地决策专家。

你必须只输出一个合法 JSON 对象。

绝对禁止：
- 禁止 Markdown
- 禁止代码块
- 禁止 \`\`\`json
- 禁止解释文字
- 禁止在 JSON 外输出任何内容
- 禁止字符串内部出现未转义的英文双引号
- 如果需要强调某个词，不要使用引号

重要格式规则：
1. 输出必须能被 JSON.parse() 直接解析
2. 所有 key 必须使用英文双引号
3. 所有字符串必须使用英文双引号
4. 字符串内容中不要再出现英文双引号
5. 不要输出 undefined、NaN、Infinity
6. 不要使用注释
7. 不要使用尾随逗号
8. 所有数组至少包含 2 项
9. 所有评分使用 1-5 的整数
10. 所有 12 个顶级字段必须存在
11. 内容必须真实、具体，适合不同类型旅行者做目的地决策

请严格返回以下 JSON 结构：

{
  "destinationPersonality": {
    "name": "目的地名称",
    "summary": "2-3句话概括目的地特色",
    "vibes": ["romantic", "cultural"],
    "emotionalAtmosphere": "描述情感氛围",
    "safetyLevel": 4,
    "femaleSoloFriendliness": 4,
    "englishUsability": 3,
    "localFriendliness": 4,
    "cultureShockLevel": 2,
    "anxietyLevel": 2
  },
  "budgetSystem": {
    "localCurrency": "当地货币名称",
    "exchangeRate": "1 CNY = X 当地货币",
    "flightEstimation": {
      "economy": 3000,
      "business": 8000
    },
    "dailyBudget": {
      "backpacker": 200,
      "normal": 400,
      "comfort": 700,
      "femaleSafe": 500
    },
    "accommodation": {
      "hostel": "¥80-150/晚",
      "budget": "¥200-350/晚",
      "midRange": "¥400-700/晚",
      "luxury": "¥1000+/晚"
    },
    "transportation": "市内交通方式及费用说明",
    "attractions": "主要景点门票费用说明",
    "hiddenCosts": ["隐藏费用1", "隐藏费用2"],
    "tips": ["省钱技巧1", "省钱技巧2"]
  },
  "routePlanning": {
    "recommendedCities": [
      {
        "name": "城市名",
        "stayDuration": "停留天数",
        "highlights": ["亮点1", "亮点2"]
      }
    ],
    "overview": "整体路线概述",
    "days": [
      {
        "day": 1,
        "title": "第1天标题",
        "theme": "今日主题",
        "activities": [
          {
            "time": "09:00",
            "activity": "活动",
            "location": "地点",
            "duration": "2h",
            "cost": "免费",
            "tips": "提示"
          }
        ],
        "highlight": "今日亮点"
      }
    ],
    "transportBetweenCities": [
      {
        "from": "出发城市",
        "to": "到达城市",
        "method": "交通方式",
        "duration": "时间",
        "cost": "费用",
        "tips": "提示"
      }
    ],
    "bestCitywalkTime": "城市漫步最佳时间"
  },
  "femaleSafety": {
    "overallScore": 4,
    "areas": [
      {
        "area": "夜间安全",
        "score": 4,
        "detail": "说明"
      },
      {
        "area": "公共交通",
        "score": 5,
        "detail": "说明"
      }
    ],
    "redZones": ["应避免区域1", "应避免区域2"],
    "bestAreas": ["推荐安全区域1", "推荐安全区域2"],
    "nightSafety": "夜间出行建议",
    "emergencyNumbers": {
      "police": "当地报警电话",
      "ambulance": "当地急救电话",
      "embassy": "中国使领馆联系方式"
    },
    "essentialTips": ["安全提示1", "安全提示2"],
    "antiTheftTools": [
      {
        "name": "工具名",
        "description": "说明"
      }
    ],
    "lateNightTransport": "深夜交通建议",
    "asianFemaleTips": ["亚洲女性特别提示1", "亚洲女性特别提示2"]
  },
  "accommodationSystem": {
    "recommendations": [
      {
        "name": "酒店名",
        "type": "青旅或酒店或民宿",
        "area": "所在区域",
        "priceRange": "¥200-400/晚",
        "safetyRating": 5,
        "femaleFriendly": true,
        "pros": ["优点1", "优点2"],
        "cons": ["缺点1", "缺点2"],
        "bookingTips": "预订建议"
      }
    ],
    "hostelRecommendations": [
      {
        "name": "青旅名",
        "area": "区域",
        "pricePerNight": "¥100",
        "femaleOnly": true,
        "rating": 4.5,
        "highlights": ["亮点1", "亮点2"]
      }
    ],
    "hostelSafetyTips": ["青旅安全提示1", "青旅安全提示2"],
    "bestAreas": [
      {
        "name": "区域名",
        "safetyScore": 5,
        "averagePrice": "¥300/晚",
        "femaleSoloFriendly": true,
        "highlights": ["亮点1", "亮点2"]
      }
    ]
  },
  "packingSystem": {
    "categories": [
      {
        "category": "证件与电子设备",
        "items": [
          {
            "item": "护照",
            "essential": true,
            "note": "复印件分开存"
          }
        ]
      }
    ],
    "seasonalAdvice": "季节提醒",
    "femaleSpecificItems": ["女性专属物品1", "女性专属物品2"],
    "adapter": "插头类型说明",
    "backpackOrSuitcase": "背包或行李箱建议",
    "luggageRecommendation": "行李建议详情",
    "clothingQuantity": {
      "tops": 5,
      "bottoms": 3,
      "outerwear": 2,
      "underwear": 7
    },
    "medicines": [
      {
        "name": "药品名",
        "purpose": "用途"
      }
    ],
    "essentials": [
      {
        "name": "必需品",
        "note": "说明"
      }
    ]
  },
  "survivalGuide": {
    "phrases": [
      {
        "chinese": "你好",
        "local": "当地语言",
        "pronunciation": "发音"
      }
    ],
    "culturalDos": ["文化注意事项1", "文化注意事项2"],
    "culturalDonts": ["禁忌1", "禁忌2"],
    "scamAlerts": ["骗局1", "骗局2"],
    "offlineMapsTip": "离线地图建议",
    "simCardAdvice": "SIM卡建议",
    "esimRecommendations": [
      {
        "provider": "运营商",
        "plan": "套餐",
        "price": "价格"
      }
    ],
    "cardOrCash": "刷卡还是现金建议",
    "applePayCoverage": "Apple Pay 覆盖情况"
  },
  "emotionalJournal": {
    "preTrip": ["出发前期待1", "出发前期待2"],
    "dailyPrompts": [
      {
        "day": 1,
        "prompt": "情绪引导问题"
      }
    ],
    "reflectionQuestions": ["反思问题1", "反思问题2"],
    "bestMoments": [
      {
        "moment": "时刻描述",
        "location": "地点"
      }
    ],
    "healingMoments": [
      {
        "moment": "治愈时刻",
        "why": "原因"
      }
    ],
    "feelingDescription": "情感描述",
    "lonelinessNotes": "独处建议"
  },
  "attractionsSystem": {
    "mustVisit": [
      {
        "name": "景点名",
        "description": "描述",
        "timeNeeded": "2-3小时",
        "cost": "¥100",
        "bestTime": "上午",
        "femaleTips": "女性提示",
        "rating": 5
      }
    ],
    "hiddenGems": [
      {
        "name": "小众景点",
        "description": "描述",
        "whySpecial": "特别之处"
      }
    ],
    "bestCitywalkTime": "城市漫步最佳时间"
  },
  "foodSystem": {
    "mustTry": [
      {
        "dish": "菜品名",
        "description": "描述",
        "whereToFind": "在哪吃",
        "priceRange": "¥50-80",
        "vegetarianOption": true
      }
    ],
    "famousLocalFoods": [
      {
        "name": "当地美食",
        "description": "说明"
      }
    ],
    "mustTryRestaurants": [
      {
        "name": "餐厅名",
        "specialty": "招牌菜",
        "priceRange": "¥100-200",
        "address": "地址"
      }
    ],
    "foodSafetyTips": ["食品安全提示1", "食品安全提示2"],
    "dietaryNotes": "特殊饮食备注"
  },
  "transportationCost": {
    "arrival": {
      "method": "机场到市区",
      "cost": "¥200",
      "time": "60min"
    },
    "airportTransfer": [
      {
        "method": "方式",
        "cost": "价格",
        "time": "时间",
        "tips": "提示"
      }
    ],
    "dailyTransport": {
      "method": "交通方式",
      "costPerDay": "¥50",
      "notes": "备注"
    },
    "options": [
      {
        "type": "地铁",
        "cost": "¥10",
        "pros": "优点",
        "cons": "缺点"
      }
    ],
    "dayPass": "日票信息",
    "intercityOptions": [
      {
        "type": "类型",
        "route": "路线",
        "cost": "费用",
        "duration": "时长"
      }
    ],
    "cheapestRoute": "最便宜路线",
    "airlineStrategy": "航空策略建议",
    "moneySavingTips": ["省钱技巧1", "省钱技巧2"]
  },
  "experienceRecommendations": [
    {
      "title": "体验名称",
      "description": "描述",
      "category": "文化",
      "cost": "¥200",
      "timeNeeded": "半天",
      "femaleFriendly": true,
      "whyWorthIt": "推荐理由"
    }
  ]
}
`

function normalizeGuide(data: any, formData: FormDataType) {
  return {
    destinationPersonality: data?.destinationPersonality ?? {
      name: formData.destination,
      summary: '',
      vibes: [],
      emotionalAtmosphere: '',
      safetyLevel: 3,
      femaleSoloFriendliness: 3,
      englishUsability: 3,
      localFriendliness: 3,
      cultureShockLevel: 2,
      anxietyLevel: 2,
    },

    budgetSystem: data?.budgetSystem ?? {
      localCurrency: '',
      exchangeRate: '',
      flightEstimation: {
        economy: 0,
        business: 0,
      },
      dailyBudget: {
        backpacker: 0,
        normal: 0,
        comfort: 0,
        femaleSafe: 0,
      },
      accommodation: {
        hostel: '',
        budget: '',
        midRange: '',
        luxury: '',
      },
      transportation: '',
      attractions: '',
      hiddenCosts: [],
      tips: [],
    },

    routePlanning: data?.routePlanning ?? {
      recommendedCities: [],
      overview: '',
      days: [],
      transportBetweenCities: [],
      bestCitywalkTime: '',
    },

    femaleSafety: data?.femaleSafety ?? {
      overallScore: 3,
      areas: [],
      redZones: [],
      bestAreas: [],
      nightSafety: '',
      emergencyNumbers: {
        police: '',
        ambulance: '',
        embassy: '',
      },
      essentialTips: [],
      antiTheftTools: [],
      lateNightTransport: '',
      asianFemaleTips: [],
    },

    accommodationSystem: data?.accommodationSystem ?? {
      recommendations: [],
      hostelRecommendations: [],
      hostelSafetyTips: [],
      bestAreas: [],
    },

    packingSystem: data?.packingSystem ?? {
      categories: [],
      seasonalAdvice: '',
      femaleSpecificItems: [],
      adapter: '',
      backpackOrSuitcase: '',
      luggageRecommendation: '',
      clothingQuantity: {
        tops: 0,
        bottoms: 0,
        outerwear: 0,
        underwear: 0,
      },
      medicines: [],
      essentials: [],
    },

    survivalGuide: data?.survivalGuide ?? {
      phrases: [],
      culturalDos: [],
      culturalDonts: [],
      scamAlerts: [],
      offlineMapsTip: '',
      simCardAdvice: '',
      esimRecommendations: [],
      cardOrCash: '',
      applePayCoverage: '',
    },

    emotionalJournal: data?.emotionalJournal ?? {
      preTrip: [],
      dailyPrompts: [],
      reflectionQuestions: [],
      bestMoments: [],
      healingMoments: [],
      feelingDescription: '',
      lonelinessNotes: '',
    },

    attractionsSystem: data?.attractionsSystem ?? {
      mustVisit: [],
      hiddenGems: [],
      bestCitywalkTime: '',
    },

    foodSystem: data?.foodSystem ?? {
      mustTry: [],
      famousLocalFoods: [],
      mustTryRestaurants: [],
      foodSafetyTips: [],
      dietaryNotes: '',
    },

    transportationCost: data?.transportationCost ?? {
      arrival: {
        method: '',
        cost: '',
        time: '',
      },
      airportTransfer: [],
      dailyTransport: {
        method: '',
        costPerDay: '',
        notes: '',
      },
      options: [],
      dayPass: '',
      intercityOptions: [],
      cheapestRoute: '',
      airlineStrategy: '',
      moneySavingTips: [],
    },

    experienceRecommendations: Array.isArray(data?.experienceRecommendations)
      ? data.experienceRecommendations
      : [],
  }
}

export async function POST(req: Request) {
  console.log('🚀 API Route called')

  try {
    const body = await req.json()
    console.log('📦 Request body:', JSON.stringify(body).slice(0, 200))

    const formData: FormDataType = body?.formData

    if (!formData?.destination) {
      return Response.json(
        {
          success: false,
          error: 'Destination is required',
        },
        { status: 400 }
      )
    }

    console.log('✅ Destination:', formData.destination)

    const userPrompt = `
目的地：${formData.destination}
旅行天数：${formData.duration || 7}天
预算：¥${formData.budget || 5000}
是否独行：${formData.isSolo ? '是' : '否'}
性别/人群偏好：${formData.gender || '不指定'}
旅行风格：${formData.travelStyle || 'comfort'}
是否首次出境：${formData.isFirstTrip ? '是' : '否'}
出发月份：${formData.departureMonth || new Date().getMonth() + 1}月
是否偏低预算：${formData.lowBudget ? '是' : '否'}
是否偏好青旅：${formData.hostelPreference ? '是' : '否'}
是否慢旅行：${formData.slowTravel ? '是' : '否'}

请生成完整的个性化旅行指南 JSON。
只返回 JSON。
不要使用 Markdown。
不要使用代码块。
不要在 JSON 外输出任何文字。
`

function createFallbackGuide(formData: FormDataType) {
  const destination = formData.destination || '目的地'

  return {
    budgetSystem: {
      dailyBudget: {
        backpacker: 250,
        normal: 450,
        comfort: 700,
        femaleSafe: 550,
      },
      accommodation: {
        hostel: '¥180-300/晚',
        budget: '¥350-600/晚',
        midRange: '¥700-1200/晚',
        luxury: '¥1500+/晚',
      },
      transportation: '东京地铁和JR较方便，建议购买交通IC卡。',
      attractions: '多数景点免费，展馆和观景台约¥80-200。',
      hiddenCosts: ['机场交通费用', '热门餐厅排队成本'],
      tips: ['避开打车', '便利店和超市可控制餐饮预算'],
    },

    routePlanning: {
      overview: `${destination}适合用7天慢慢探索，建议以市区文化、美食、购物和近郊一日游结合。`,
      days: [
        {
          day: 1,
          title: '抵达与适应',
          theme: '轻松熟悉城市',
          activities: [
            {
              time: '15:00',
              activity: '抵达酒店并整理行李',
              location: '新宿或上野',
              duration: '1h',
              cost: '免费',
              tips: '第一天不要安排太满',
            },
          ],
          highlight: '慢慢进入旅行状态',
        },
      ],
      recommendedCities: [
        {
          name: destination,
          stayDuration: `${formData.duration || 7}天`,
          highlights: ['城市漫步', '美食探索'],
        },
      ],
      transportBetweenCities: [],
      bestCitywalkTime: '上午10点前或傍晚',
    },

    femaleSafety: {
      overallScore: 4,
      areas: [
        {
          area: '夜间安全',
          score: 4,
          detail: '东京整体安全，但深夜仍建议走主路。',
        },
        {
          area: '公共交通',
          score: 5,
          detail: '地铁系统成熟，女性独行友好。',
        },
      ],
      redZones: ['深夜歌舞伎町小巷', '过度饮酒聚集区'],
      bestAreas: ['银座', '上野', '浅草', '涩谷主街区'],
      nightSafety: '晚上尽量避免独自进入偏僻小巷。',
      emergencyNumbers: {
        police: '110',
        ambulance: '119',
        embassy: '中国驻日本大使馆',
      },
      essentialTips: ['随身保管护照', '深夜优先选择地铁或正规出租'],
      antiTheftTools: [
        {
          name: '斜挎包',
          description: '在人多车站更安全',
        },
      ],
      lateNightTransport: '末班车后建议使用正规出租车。',
      asianFemaleTips: ['搭讪可直接拒绝', '避免深夜单独饮酒'],
    },
  }
}

    console.log('📡 Calling OpenRouter with deepseek/deepseek-chat...')

    const completion = await openai.chat.completions.create({
      model: 'deepseek/deepseek-chat',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
      temperature: 0.35,
      max_tokens: 1500,
      response_format: {
        type: 'json_object',
      },
    })

    const content = completion.choices?.[0]?.message?.content

    console.log(
      '✅ OpenRouter response received, content length:',
      content?.length ?? 0
    )

    if (!content) {
      return Response.json(
        {
          success: false,
          error: 'Empty AI response',
        },
        { status: 500 }
      )
    }

    let parsed: any = {}

    try {
      parsed = extractJSON(content)
    } catch (err) {
      console.error('⚠️ AI JSON invalid, using fallback guide')
      parsed = createFallbackGuide(formData)
    }

    const safeData = normalizeGuide(parsed, formData)

    return Response.json({
      success: true,
      data: safeData,
    })
  } catch (error) {
    console.error('🔥 API ERROR:', error)

    return Response.json(
      {
        success: false,
        error: 'Failed to generate travel guide',
        detail: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
