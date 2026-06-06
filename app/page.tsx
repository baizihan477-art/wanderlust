import { TravelForm } from '@/components/travel-form'
import { Compass, MapPin, Shield, Sparkles, Wallet } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/user-cover-clean.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/6" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/46 via-black/14 to-transparent" />
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          {/* Logo/Brand */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-background/80 border border-border/50 flex items-center justify-center shadow-sm backdrop-blur">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-serif tracking-tight text-white">Wanderlust</span>
            </div>
          </div>

          <div className="max-w-3xl text-center lg:text-left pt-6 pb-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm text-white shadow-sm backdrop-blur-md">
                <Compass className="h-4 w-4 text-white" />
                更好地了解你的目的地
              </div>

              <h1 className="max-w-3xl text-5xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-white mb-6 text-balance drop-shadow-sm">
                <span className="block">读懂目的地</span>
                <span className="block">放心出发</span>
            </h1>

              <p className="max-w-2xl text-lg sm:text-xl text-white/88 leading-relaxed text-pretty drop-shadow-sm">
                不用翻几十篇攻略，输入目的地，就能看清它值不值得去、怎么玩最顺、要花多少钱、哪里要小心。
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                <div className="flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm text-white backdrop-blur-md">
                  <Shield className="w-4 h-4 text-white" />
                  <span>安全评分</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm text-white backdrop-blur-md">
                  <Wallet className="w-4 h-4 text-white" />
                  <span>预算压力</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm text-white backdrop-blur-md">
                  <Compass className="w-4 h-4 text-white" />
                  <span>匹配度</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm text-white backdrop-blur-md">
                  <MapPin className="w-4 h-4 text-white" />
                  <span>住宿区域</span>
                </div>
              </div>
          </div>
        </div>
      </header>

      {/* Form Section */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 -mt-8 relative z-10">
        <div className="bg-card/92 backdrop-blur-xl rounded-3xl border border-border/60 p-6 sm:p-10 shadow-xl shadow-black/5">
          <div className="text-center mb-8">
            <h2 className="text-xl font-medium mb-2">输入目的地，获得完整答案</h2>
            <p className="text-sm text-muted-foreground">不用再翻几十篇攻略，先看清真实情况再做决定</p>
          </div>
          <TravelForm />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Wanderlust - 你的AI旅行决策助手</span>
            </div>
            <div className="text-sm text-muted-foreground">
              帮你判断目的地是否适合当下的预算、节奏和偏好
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
