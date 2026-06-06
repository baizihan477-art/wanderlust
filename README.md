# Wanderlust

AI Travel Decision System | 出发前读懂一个目的地

Wanderlust is an AI-powered travel decision app that helps travelers quickly understand a destination before they go. Instead of browsing dozens of fragmented posts across social media, users can enter a city or country and receive a structured destination report covering safety, budget, route planning, accommodation, local survival tips, emotional travel experience, and flight readiness.

## Why This Project

Planning an independent trip often means collecting scattered information from Xiaohongshu, Google, TikTok, YouTube, blogs, maps, and booking platforms. This creates anxiety around:

- Whether the destination is worth visiting
- How much the trip will actually cost
- Whether the route is reasonable
- Which areas are safe to stay in
- How to handle transportation, payment, internet, and local customs
- What the destination will actually feel like

Wanderlust turns those questions into a single AI-generated decision report.

## Core Features

- Destination personality and travel fit score
- Budget system with daily spending estimates
- Flight radar module prepared for real-time flight data
- AI route planning based on days, budget, and travel style
- Safety guide for neighborhoods, scams, night transport, and emergency contacts
- Accommodation recommendations by area and travel style
- Packing checklist based on season and destination
- Local survival guide for payment, SIM cards, apps, maps, and phrases
- Emotional travel notes written like a real traveler’s journal
- Multi-select travel style input for personalized recommendations

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Radix UI
- Lucide React
- OpenAI-compatible API via OpenRouter
- Flight API scaffold for Amadeus Flight Offers Search

## AI Workflow

The app splits report generation into multiple API routes:

- `/api/generate-guide/core`
- `/api/generate-guide/route-plan`
- `/api/generate-guide/lifestyle`
- `/api/flight-radar`

This keeps the generation modular and makes the result page easier to extend with real data sources.

## Real-Time Data Plan

The project currently uses AI-generated estimates for most destination information. A flight radar API scaffold is already included. To enable real-time flight data, configure:

```bash
AMADEUS_CLIENT_ID=
AMADEUS_CLIENT_SECRET=
```

Future real-time integrations can include:

- Flight prices: Amadeus, Skyscanner, or Duffel
- Weather: OpenWeather or WeatherAPI
- Exchange rates: ExchangeRate API
- Places and maps: Google Places or Mapbox
- Safety alerts: official government travel advisories

## Environment Variables

Create `.env.local`:

```bash
OPENAI_API_KEY=
OPENAI_BASE_URL=https://openrouter.ai/api/v1

# Optional, for real-time flight radar
AMADEUS_CLIENT_ID=
AMADEUS_CLIENT_SECRET=
```

Do not commit `.env.local`.

## Run Locally

```bash
pnpm install
pnpm dev
```

Open:

```bash
http://localhost:3000
```

## Build

```bash
pnpm build
pnpm exec tsc --noEmit
```

## Product Positioning

Wanderlust is not a traditional travel guide. It is a destination decision system.

It helps users answer:

- Should I go?
- Is it safe?
- How much will it cost?
- How should I arrange the route?
- Where should I stay?
- What should I prepare?
- What will it feel like to be there?

## Portfolio Summary

Wanderlust demonstrates product thinking, AI interaction design, frontend engineering, modular API design, and UX writing for a real user problem: reducing uncertainty before independent travel.

