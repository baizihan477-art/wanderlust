export function isPlainObject(value: unknown): value is Record<string, any> {
    return !!value && typeof value === "object" && !Array.isArray(value)
  }
  
  export function safeText(value: unknown, fallback: string): string {
    if (typeof value === "string" && value.trim()) return value.trim()
    if (typeof value === "number") return String(value)
    return fallback
  }
  
  export function safeArray<T = any>(value: unknown, fallback: T[]): T[] {
    if (Array.isArray(value) && value.length > 0) {
      return value.filter(Boolean) as T[]
    }
    return fallback
  }
  
  export function safeObject<T extends Record<string, any>>(
    value: unknown,
    fallback: T
  ): T {
    if (isPlainObject(value)) {
      return { ...fallback, ...value } as T
    }
    return fallback
  }
  
  export const fallbackRoutePlan = {
    routePlanning: {
      title: "智能路线规划",
      subtitle: "最优行程安排",
      recommendedCities: [
        {
          city: "目的地核心城区",
          days: 3,
          highlights: ["城市地标", "本地街区", "经典景点"],
        },
      ],
      bestRoute:
        "建议以住宿区域为中心，按照“近距离景点集中游览”的方式安排路线，减少来回折返。",
      intercityTransport:
        "优先选择公共交通、正规铁路或官方机场交通，避免临时黑车和不明包车。",
      safestRoute:
        "白天游览人流较多的核心景点，夜间尽量选择地铁、正规出租车或网约车返回住宿地。",
      cheapestRoute:
        "优先使用一日通票、地铁套票或步行串联相邻景点，减少单次交通支出。",
      reason:
        "这样的路线兼顾安全、效率和预算，适合第一次到访或希望降低不确定性的旅行者。",
    },
  }
  
  export const fallbackSafetyGuide = {
    femaleSafety: {
      title: "安全指南",
      subtitle: "区域、夜间和应急信息",
      overallRating: "基于旅行者视角的综合评估",
      nightSafety:
        "夜间建议选择主路、商业区和人流较多的区域活动，避免偏僻小巷。",
      lateNightTransport:
        "深夜优先选择正规出租车、网约车或仍在运营的公共交通。",
      commonScams: [
        "警惕陌生人主动搭讪后引导消费。",
        "避免进入没有明码标价的酒吧、餐厅或娱乐场所。",
        "遇到过分热情的换汇、带路或购物推荐要保持距离。",
      ],
      antiTheftTips: [
        "在人多区域把包放在身前。",
        "重要证件和现金分开放置。",
        "不要把手机、钱包随手放在桌边或外套口袋。",
      ],
      accommodationTips: [
        "优先选择评分高、评价多、交通便利的住宿。",
        "建议选择有前台、门禁和良好照明的住宿。",
        "入住后确认门锁、逃生通道和周边夜间环境。",
      ],
      asianFemaleTips:
        "保持低调，避免深夜单独前往酒吧街、偏僻街区或陌生人推荐的场所。",
      emergencyContacts: {
        police: "当地报警电话请提前查询并保存",
        ambulance: "当地急救电话请提前查询并保存",
        embassy: "中国使领馆联系方式请提前保存",
      },
    },
  }
  
  export const fallbackLifestyle = {
    accommodationSystem: {
      title: "住宿推荐",
      subtitle: "找到你的归属地",
      soloAreas: [
        {
          name: "市中心或主要交通枢纽附近",
          reason: "交通便利、夜间更容易打车或乘坐公共交通，适合多数旅行者。",
          tags: ["交通方便", "安全优先", "新手友好"],
        },
        {
          name: "商业区附近",
          reason: "餐厅、便利店和公共设施更集中，晚上返回住宿更安心。",
          tags: ["生活便利", "夜间安全", "适合新手"],
        },
      ],
      hostelTypes: [
        {
          type: "评价高的青旅或胶囊旅馆",
          socialLevel: "中等",
          introvertFriendly: "是",
          locker: "建议选择有储物柜的住宿",
        },
      ],
    },
  
    packingSystem: {
      title: "行李清单",
      subtitle: "轻装但不慌张",
      seasonAdvice: "根据出发季节准备衣物，建议携带薄外套和舒适步行鞋。",
      documentsAndElectronics: [
        "护照｜原件和复印件分开放。",
        "充电宝｜长时间外出必备。",
        "转换插头｜提前确认当地插头类型。",
      ],
      mustBring: [
        "护照",
        "银行卡与少量现金",
        "手机充电器",
        "常用药品",
        "舒适步行鞋",
      ],
      femaleSoloItems: ["防晒", "卫生用品", "便携纸巾", "小型急救用品"],
      medicine: ["肠胃药", "止痛药", "创可贴"],
      plugAdapter: "请提前查询目的地插头类型，必要时携带转换插头。",
      luggageAdvice: "城市旅行建议选择小行李箱或轻便背包。",
    },
  
    survivalGuide: {
      title: "当地生存指南",
      subtitle: "融入当地的实用技巧",
      payment: {
        applePay: "大型商场、便利店和交通场景通常较容易使用移动支付。",
        cashVsCard: "建议准备少量现金，小店、市场或交通充值可能会用到。",
      },
      internet: {
        recommendation: "短途建议使用 eSIM 或当地流量卡。",
        estimatedPrice: "通常约 ¥50–100，视目的地和天数而定。",
      },
      transportAndMaps:
        "提前下载 Google Maps 离线区域，收藏酒店、景点和餐厅地址。",
      cultureTips: {
        usefulPhrases: ["你好", "谢谢", "请问多少钱", "请帮我叫出租车"],
        do: ["公共场合保持安静", "排队遵守秩序", "提前确认营业时间"],
        avoid: ["深夜独自去偏僻区域", "轻信陌生人带路", "随意接受陌生饮品"],
        scams: ["高价菜单陷阱", "酒吧拉客", "不明换汇"],
      },
    },
  
    emotionalJournal: {
      title: "情感旅行日记",
      subtitle: "用心感受每一刻",
      quote: "这趟旅行适合慢慢确认自己的节奏。",
      bestMoment: "傍晚散步，观察城市灯光慢慢亮起来的时刻。",
      soloTime: "独处不是孤独，而是把注意力还给自己。",
      healingMoment: "一个人吃到喜欢的食物，或者在安全街区慢慢走路。",
      quietPlace: "选择一间安静咖啡馆、公园长椅或美术馆角落，给自己留一点空白时间。",
    },
  
    attractionsSystem: {
      title: "景点攻略",
      subtitle: "必去打卡地与宝藏秘境",
      popularAttractions: [
        {
          name: "城市经典地标",
          reason: "适合第一次到访，能快速建立对目的地的整体印象。",
          tips: "建议上午或傍晚前往，避开最拥挤时段。",
        },
        {
          name: "代表性寺庙 / 教堂 / 历史建筑",
          reason: "适合了解当地文化与城市记忆。",
          tips: "注意穿着和拍照礼仪。",
        },
        {
          name: "观景台或滨水区域",
          reason: "适合看日落、夜景和城市天际线。",
          tips: "夜间返回时提前规划交通。",
        },
      ],
      hiddenGems: [
        {
          name: "本地生活街区",
          description: "游客较少，更适合慢慢散步和观察当地生活。",
          reason: "能避开人群，体验更真实的城市气质。",
        },
      ],
    },
  
    foodSystem: {
      title: "美食地图",
      subtitle: "舌尖上的旅行体验",
      mustTryFoods: ["当地特色主食", "经典小吃", "甜品或饮品"],
      localSnacks: "适合边走边吃或作为轻食体验，注意选择干净、明码标价的店。",
      restaurants: [
        {
          name: "当地高评分餐厅",
          dish: "当地特色菜",
          price: "¥50–200",
          type: "本地餐厅",
        },
      ],
      streetFoodTips: [
        "优先选择排队较多、翻台快的小店。",
        "确认价格后再点单。",
        "肠胃敏感时避免生冷食物。",
      ],
    },
  
    transportationCost: {
      title: "交通费用",
      subtitle: "精打细算的出行方案",
      cityTransport: {
        singleTicket: "根据城市距离计费，建议提前查询。",
        dayPass: "如行程密集，可考虑购买一日通票。",
        weeklyPass: "停留时间较长时可比较周票或多日票是否划算。",
      },
      airportTransport: "优先选择机场快线、机场巴士或官方铁路。",
      intercityTransport: "跨城优先选择铁路、长途巴士或正规航空。",
      savingTips: [
        "把相近景点安排在同一天。",
        "提前购买交通通票或套票。",
        "避开高峰期打车。",
      ],
    },
  
    experienceRecommendations: {
      title: "体验推荐",
      subtitle: "不可错过的特色活动",
      cityExperiences: [
        "选择一个安全街区慢慢散步。",
        "安排一次当地咖啡馆或书店独处时间。",
        "体验当地市场、展览或夜景路线。",
      ],
    },
  }
  
  export function normalizeRoutePlan(raw: any) {
    const source = raw?.routePlanning ?? raw ?? {}
  
    return {
      ...fallbackRoutePlan,
      routePlanning: {
        ...fallbackRoutePlan.routePlanning,
        ...source,
        recommendedCities: safeArray(
          source.recommendedCities ?? source.cities,
          fallbackRoutePlan.routePlanning.recommendedCities
        ),
        bestRoute: safeText(
          source.bestRoute ?? source.optimalRoute ?? source.route,
          fallbackRoutePlan.routePlanning.bestRoute
        ),
        intercityTransport: safeText(
          source.intercityTransport ?? source.transport,
          fallbackRoutePlan.routePlanning.intercityTransport
        ),
        safestRoute: safeText(
          source.safestRoute ?? source.safeRoute,
          fallbackRoutePlan.routePlanning.safestRoute
        ),
        cheapestRoute: safeText(
          source.cheapestRoute ?? source.budgetRoute,
          fallbackRoutePlan.routePlanning.cheapestRoute
        ),
        reason: safeText(
          source.reason ?? source.whyRecommended,
          fallbackRoutePlan.routePlanning.reason
        ),
      },
    }
  }
  
  export function normalizeSafetyGuide(raw: any) {
    const source = raw?.femaleSafety ?? raw ?? {}
  
    return {
      femaleSafety: {
        ...fallbackSafetyGuide.femaleSafety,
        ...source,
        commonScams: safeArray(
          source.commonScams ?? source.scams,
          fallbackSafetyGuide.femaleSafety.commonScams
        ),
        antiTheftTips: safeArray(
          source.antiTheftTips ?? source.theftTips,
          fallbackSafetyGuide.femaleSafety.antiTheftTips
        ),
        accommodationTips: safeArray(
          source.accommodationTips ?? source.hotelSafetyTips,
          fallbackSafetyGuide.femaleSafety.accommodationTips
        ),
        emergencyContacts: safeObject(
          source.emergencyContacts,
          fallbackSafetyGuide.femaleSafety.emergencyContacts
        ),
      },
    }
  }
  
  export function normalizeLifestyle(raw: any) {
    const source = isPlainObject(raw) ? raw : {}
  
    return {
      accommodationSystem: {
        ...fallbackLifestyle.accommodationSystem,
        ...(source.accommodationSystem ?? {}),
        soloAreas: safeArray(
          source.accommodationSystem?.soloAreas ??
            source.accommodationSystem?.recommendedAreas,
          fallbackLifestyle.accommodationSystem.soloAreas
        ),
        hostelTypes: safeArray(
          source.accommodationSystem?.hostelTypes ??
            source.accommodationSystem?.hostelRecommendations,
          fallbackLifestyle.accommodationSystem.hostelTypes
        ),
      },
  
      packingSystem: {
        ...fallbackLifestyle.packingSystem,
        ...(source.packingSystem ?? {}),
        documentsAndElectronics: safeArray(
          source.packingSystem?.documentsAndElectronics,
          fallbackLifestyle.packingSystem.documentsAndElectronics
        ),
        mustBring: safeArray(
          source.packingSystem?.mustBring ?? source.packingSystem?.essentials,
          fallbackLifestyle.packingSystem.mustBring
        ),
        femaleSoloItems: safeArray(
          source.packingSystem?.femaleSoloItems,
          fallbackLifestyle.packingSystem.femaleSoloItems
        ),
        medicine: safeArray(
          source.packingSystem?.medicine,
          fallbackLifestyle.packingSystem.medicine
        ),
      },
  
      survivalGuide: {
        ...fallbackLifestyle.survivalGuide,
        ...(source.survivalGuide ?? {}),
        payment: safeObject(
          source.survivalGuide?.payment,
          fallbackLifestyle.survivalGuide.payment
        ),
        internet: safeObject(
          source.survivalGuide?.internet,
          fallbackLifestyle.survivalGuide.internet
        ),
        cultureTips: {
          ...fallbackLifestyle.survivalGuide.cultureTips,
          ...(source.survivalGuide?.cultureTips ?? {}),
          usefulPhrases: safeArray(
            source.survivalGuide?.cultureTips?.usefulPhrases,
            fallbackLifestyle.survivalGuide.cultureTips.usefulPhrases
          ),
          do: safeArray(
            source.survivalGuide?.cultureTips?.do,
            fallbackLifestyle.survivalGuide.cultureTips.do
          ),
          avoid: safeArray(
            source.survivalGuide?.cultureTips?.avoid,
            fallbackLifestyle.survivalGuide.cultureTips.avoid
          ),
          scams: safeArray(
            source.survivalGuide?.cultureTips?.scams,
            fallbackLifestyle.survivalGuide.cultureTips.scams
          ),
        },
      },
  
      emotionalJournal: {
        ...fallbackLifestyle.emotionalJournal,
        ...(source.emotionalJournal ?? {}),
        quote: safeText(
          source.emotionalJournal?.quote,
          fallbackLifestyle.emotionalJournal.quote
        ),
        bestMoment: safeText(
          source.emotionalJournal?.bestMoment,
          fallbackLifestyle.emotionalJournal.bestMoment
        ),
        soloTime: safeText(
          source.emotionalJournal?.soloTime,
          fallbackLifestyle.emotionalJournal.soloTime
        ),
        healingMoment: safeText(
          source.emotionalJournal?.healingMoment,
          fallbackLifestyle.emotionalJournal.healingMoment
        ),
        quietPlace: safeText(
          source.emotionalJournal?.quietPlace,
          fallbackLifestyle.emotionalJournal.quietPlace
        ),
      },
  
      attractionsSystem: {
        ...fallbackLifestyle.attractionsSystem,
        ...(source.attractionsSystem ?? {}),
        popularAttractions: safeArray(
          source.attractionsSystem?.popularAttractions ??
            source.attractionsSystem?.topAttractions,
          fallbackLifestyle.attractionsSystem.popularAttractions
        ),
        hiddenGems: safeArray(
          source.attractionsSystem?.hiddenGems,
          fallbackLifestyle.attractionsSystem.hiddenGems
        ),
      },
  
      foodSystem: {
        ...fallbackLifestyle.foodSystem,
        ...(source.foodSystem ?? {}),
        mustTryFoods: safeArray(
          source.foodSystem?.mustTryFoods,
          fallbackLifestyle.foodSystem.mustTryFoods
        ),
        restaurants: safeArray(
          source.foodSystem?.restaurants ?? source.foodSystem?.recommendedRestaurants,
          fallbackLifestyle.foodSystem.restaurants
        ),
        streetFoodTips: safeArray(
          source.foodSystem?.streetFoodTips,
          fallbackLifestyle.foodSystem.streetFoodTips
        ),
      },
  
      transportationCost: {
        ...fallbackLifestyle.transportationCost,
        ...(source.transportationCost ?? {}),
        cityTransport: safeObject(
          source.transportationCost?.cityTransport,
          fallbackLifestyle.transportationCost.cityTransport
        ),
        savingTips: safeArray(
          source.transportationCost?.savingTips,
          fallbackLifestyle.transportationCost.savingTips
        ),
      },
  
      experienceRecommendations: {
        ...fallbackLifestyle.experienceRecommendations,
        ...(source.experienceRecommendations ?? {}),
        cityExperiences: safeArray(
          source.experienceRecommendations?.cityExperiences,
          fallbackLifestyle.experienceRecommendations.cityExperiences
        ),
      },
    }
  }
