export const runtime = 'nodejs'

type FormDataType = {
  destination?: string
  departureCity?: string
  departureDate?: string
  duration?: number
  budget?: number
}

const IATA_CODES: Record<string, string> = {
  上海: 'SHA',
  shanghai: 'SHA',
  北京: 'BJS',
  beijing: 'BJS',
  广州: 'CAN',
  guangzhou: 'CAN',
  深圳: 'SZX',
  shenzhen: 'SZX',
  香港: 'HKG',
  hongkong: 'HKG',
  'hong kong': 'HKG',
  东京: 'TYO',
  tokyo: 'TYO',
  大阪: 'OSA',
  osaka: 'OSA',
  首尔: 'SEL',
  seoul: 'SEL',
  新加坡: 'SIN',
  singapore: 'SIN',
  曼谷: 'BKK',
  bangkok: 'BKK',
  巴黎: 'PAR',
  paris: 'PAR',
  伦敦: 'LON',
  london: 'LON',
  罗马: 'ROM',
  rome: 'ROM',
  纽约: 'NYC',
  'new york': 'NYC',
  洛杉矶: 'LAX',
  'los angeles': 'LAX',
}

function normalizeInput(value?: string) {
  return value?.trim().toLowerCase() ?? ''
}

function resolveIata(value?: string) {
  const trimmed = value?.trim()
  if (!trimmed) return ''
  if (/^[a-zA-Z]{3}$/.test(trimmed)) return trimmed.toUpperCase()
  return IATA_CODES[trimmed] ?? IATA_CODES[normalizeInput(trimmed)] ?? ''
}

function addDays(date: Date, days: number) {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function formatDate(date: Date) {
  return date.toISOString().slice(0, 10)
}

function fallbackRadar(formData: FormDataType, reason: string) {
  const departureDate = formData.departureDate || formatDate(addDays(new Date(), 30))

  return {
    provider: 'Amadeus Flight Offers Search',
    live: false,
    status: reason,
    query: {
      origin: formData.departureCity || '未填写',
      destination: formData.destination || '未填写',
      departureDate,
      passengers: 1,
    },
    summary:
      reason === 'not_configured'
        ? '实时航班数据未连接。配置 Amadeus API 后，这里会显示临近出发日期的真实航班价格。'
        : '当前出发地或目的地无法自动识别机场代码。可以输入城市 IATA 代码，例如 SHA、PVG、PAR、TYO。',
    recommendation: '先用预算系统做大致判断；接入实时航班 API 后，再用票价雷达决定是否现在下单。',
    offers: [],
    setup: {
      requiredEnv: ['AMADEUS_CLIENT_ID', 'AMADEUS_CLIENT_SECRET'],
      note: '配置后将请求 Amadeus token，并调用 /v2/shopping/flight-offers。',
    },
  }
}

async function getAmadeusToken() {
  const clientId = process.env.AMADEUS_CLIENT_ID
  const clientSecret = process.env.AMADEUS_CLIENT_SECRET

  if (!clientId || !clientSecret) return null

  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
  })

  const response = await fetch('https://test.api.amadeus.com/v1/security/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })

  if (!response.ok) {
    throw new Error(`Amadeus token failed: ${response.status}`)
  }

  const json = await response.json()
  return json.access_token as string
}

function mapOffer(offer: any) {
  const firstItinerary = offer.itineraries?.[0]
  const segments = firstItinerary?.segments ?? []
  const firstSegment = segments[0]
  const lastSegment = segments[segments.length - 1]

  return {
    id: offer.id,
    price: Number(offer.price?.grandTotal ?? offer.price?.total ?? 0),
    currency: offer.price?.currency ?? 'CNY',
    airline: firstSegment?.carrierCode ?? '未知航司',
    stops: Math.max(segments.length - 1, 0),
    duration: firstItinerary?.duration ?? '',
    departureAt: firstSegment?.departure?.at ?? '',
    arrivalAt: lastSegment?.arrival?.at ?? '',
    from: firstSegment?.departure?.iataCode ?? '',
    to: lastSegment?.arrival?.iataCode ?? '',
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const formData: FormDataType = body?.formData ?? {}
    const originCode = resolveIata(formData.departureCity)
    const destinationCode = resolveIata(formData.destination)
    const departureDate = formData.departureDate || formatDate(addDays(new Date(), 30))

    if (!originCode || !destinationCode) {
      return Response.json({
        success: true,
        data: { flightRadar: fallbackRadar(formData, 'missing_iata_code') },
      })
    }

    const token = await getAmadeusToken()

    if (!token) {
      return Response.json({
        success: true,
        data: { flightRadar: fallbackRadar(formData, 'not_configured') },
      })
    }

    const params = new URLSearchParams({
      originLocationCode: originCode,
      destinationLocationCode: destinationCode,
      departureDate,
      adults: '1',
      currencyCode: 'CNY',
      max: '5',
    })

    const response = await fetch(
      `https://test.api.amadeus.com/v2/shopping/flight-offers?${params.toString()}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    )

    if (!response.ok) {
      throw new Error(`Amadeus flight offers failed: ${response.status}`)
    }

    const json = await response.json()
    const offers = Array.isArray(json.data) ? json.data.map(mapOffer) : []
    const cheapest = offers.reduce((best: any, item: any) => {
      if (!best) return item
      return item.price < best.price ? item : best
    }, null)

    return Response.json({
      success: true,
      data: {
        flightRadar: {
        provider: 'Amadeus Flight Offers Search',
        live: true,
        status: 'connected',
        query: {
          origin: formData.departureCity,
          originCode,
          destination: formData.destination,
          destinationCode,
          departureDate,
          passengers: 1,
        },
        summary: cheapest
          ? `当前最低可见票价约 ${cheapest.currency} ${cheapest.price}，建议结合中转次数和抵达时间判断是否值得下单。`
          : '已连接实时航班 API，但当前条件下暂未返回可展示航班。',
        recommendation: cheapest
          ? cheapest.stops === 0
            ? '直飞价格可见，优先比较起降时间和退改政策。'
            : '最低价包含中转，适合预算优先；如果第一次出境，建议比较更少中转的方案。'
          : '可以尝试更换出发日期、出发城市或目的地机场代码。',
        offers,
        updatedAt: new Date().toISOString(),
      },
      },
    })
  } catch (error) {
    console.error('flight-radar failed:', error)

    return Response.json({
      success: true,
      data: { flightRadar: fallbackRadar({}, 'temporarily_unavailable') },
    })
  }
}
