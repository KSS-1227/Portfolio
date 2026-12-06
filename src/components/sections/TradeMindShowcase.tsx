"use client";

import { useState, useRef, useEffect } from "react";
import {
  TrendingUp,
  Activity,
  Layers,
  Cpu,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Sliders,
  Database,
  ArrowUpRight,
} from "lucide-react";

const TICKER_PROFILES = {
  NVDA: {
    price: "$138.40",
    change: "+3.42%",
    rsi: "64.2",
    sentiment: "Bullish",
    signal: "MOMENTUM BREAKOUT",
    points: [18, 22, 20, 27, 25, 34, 31, 42, 46, 44, 53, 58],
  },
  AAPL: {
    price: "$229.15",
    change: "+1.18%",
    rsi: "57.8",
    sentiment: "Accumulation",
    signal: "EMA SUPPORT BOUNCE",
    points: [32, 30, 34, 33, 38, 36, 40, 39, 43, 45, 44, 49],
  },
  SPY: {
    price: "$598.80",
    change: "+0.84%",
    rsi: "59.5",
    sentiment: "Risk-On",
    signal: "TREND CONTINUATION",
    points: [26, 28, 27, 30, 32, 31, 35, 37, 36, 41, 43, 46],
  },
} as const;

type TickerKey = keyof typeof TICKER_PROFILES;

export default function TradeMindShowcase() {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "outcomes">("overview");
  const [activeTicker, setActiveTicker] = useState<TickerKey>("NVDA");
  const [tickPhase, setTickPhase] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickPhase((p) => (p + 1) % 100);
    }, 120);
    return () => clearInterval(timer);
  }, []);

  const ticker = TICKER_PROFILES[activeTicker];
  const chartCoords = ticker.points.map((val, idx) => {
    const x = 16 + (idx / (ticker.points.length - 1)) * 428;
    const wave = Math.sin((tickPhase * 0.12) + idx * 0.6) * 2.2;
    const y = 94 - (val / 65) * 74 + wave;
    return { x, y };
  });
  const polylinePath = chartCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `M 16,96 L ${chartCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" L ")} L 444,96 Z`;
  const activePoint = chartCoords[Math.floor((tickPhase / 100) * chartCoords.length) % chartCoords.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 12, y: -y * 12 });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <section
      id="trademind"
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent z-10"
    >
      {/* Editorial Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E6DF]/10 pb-8 mb-16">
        <div>
          <div className="editorial-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span>01 // Flagship Product</span>
          </div>

          <h2 className="section-title-editorial text-gradient-warm">
            TradeMind <span className="font-serif italic font-normal text-[#D6C7B2]">Intelligence</span>
          </h2>

          <p className="mt-3 max-w-xl text-base sm:text-lg text-[#8E8D8A] font-light leading-relaxed">
            Trading intelligence and market analysis platform unifying live price action, technical signals, and sentiment synthesis.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#161618] border border-[#E8E6DF]/10 self-start md:self-end">
          {(["overview", "architecture", "outcomes"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? "bg-[#E8E6DF] text-[#0F0F10] font-semibold shadow-sm"
                  : "text-[#8E8D8A] hover:text-[#E8E6DF]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Flagship Interactive Stage (Lusion-inspired Tactile Object) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column: Product Console with 3D Depth Movement */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-8 rounded-3xl glass-editorial p-6 sm:p-10 relative overflow-hidden transition-transform duration-300 ease-out"
          style={{
            transform: `perspective(1000px) rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
            boxShadow: isHovered
              ? "0 30px 60px -20px rgba(0, 0, 0, 0.8), 0 0 40px -10px rgba(200, 125, 85, 0.15)"
              : "0 20px 40px -15px rgba(0, 0, 0, 0.6)",
          }}
        >
          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_100%_0%,rgba(200,125,85,0.08),transparent_70%)] pointer-events-none" />

          {/* Console Header */}
          <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-5 mb-8">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-[#C87D55] animate-pulse" />
              <span className="font-mono text-xs text-[#E8E6DF] font-semibold tracking-wider">
                TRADEMIND // PRODUCTION ENGINE
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[#8E8D8A]">
              <span>LATENCY: &lt; 350ms</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline text-[#7D9D8B]">SIGNALS: LIVE</span>
            </div>
          </div>

          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Telemetry Stream Simulation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#0F0F10]/60 border border-[#E8E6DF]/05">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E8D8A] block">
                    Market Telemetry
                  </span>
                  <span className="text-2xl font-serif text-[#E8E6DF] mt-1 block">
                    Real-Time Feed
                  </span>
                  <span className="text-[11px] text-[#7D9D8B] flex items-center gap-1 mt-1 font-mono">
                    <TrendingUp className="h-3 w-3" /> OHLCV &amp; Momentum
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#0F0F10]/60 border border-[#E8E6DF]/05">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E8D8A] block">
                    Signal Scoring
                  </span>
                  <span className="text-2xl font-serif text-[#E8E6DF] mt-1 block">
                    Multi-Factor
                  </span>
                  <span className="text-[11px] text-[#D6C7B2] mt-1 block font-mono">
                    Technical + Sentiment
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#0F0F10]/60 border border-[#E8E6DF]/05">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E8D8A] block">
                    Execution Engine
                  </span>
                  <span className="text-2xl font-serif text-[#E8E6DF] mt-1 block">
                    FastAPI Async
                  </span>
                  <span className="text-[11px] text-[#8E8D8A] mt-1 block font-mono">
                    Streaming Updates
                  </span>
                </div>
              </div>

              {/* Live Animated Equity Signal Chart */}
              <div className="rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-5 font-mono text-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E6DF]/05 pb-3">
                  <div className="flex items-center gap-2">
                    {(Object.keys(TICKER_PROFILES) as TickerKey[]).map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => setActiveTicker(sym)}
                        className={`px-3 py-1 rounded-full text-[11px] transition-all ${
                          activeTicker === sym
                            ? "bg-[#C87D55] text-[#0F0F10] font-bold"
                            : "bg-[#161618] text-[#8E8D8A] hover:text-[#E8E6DF] border border-[#E8E6DF]/10"
                        }`}
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#F5F5F7] font-bold">{ticker.price}</span>
                    <span className="text-[#7D9D8B]">{ticker.change}</span>
                    <span className="text-[#C87D55] hidden sm:inline">• {ticker.signal}</span>
                  </div>
                </div>

                {/* Animated SVG Market Waveform + Signal Pulse */}
                <div className="relative h-28 w-full overflow-hidden rounded-xl bg-[#161618]/50 border border-[#E8E6DF]/05">
                  <svg className="w-full h-full" viewBox="0 0 460 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="trademindArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C87D55" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#C87D55" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Subtle horizontal grid */}
                    <line x1="0" y1="30" x2="460" y2="30" stroke="rgba(232,230,223,0.05)" strokeDasharray="3 3" />
                    <line x1="0" y1="65" x2="460" y2="65" stroke="rgba(232,230,223,0.05)" strokeDasharray="3 3" />

                    {/* Area fill & price line */}
                    <path d={areaPath} fill="url(#trademindArea)" />
                    <polyline
                      fill="none"
                      stroke="#C87D55"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={polylinePath}
                    />

                    {/* Traveling signal scan node */}
                    <circle cx={activePoint.x} cy={activePoint.y} r="7" fill="#C87D55" fillOpacity="0.22" />
                    <circle cx={activePoint.x} cy={activePoint.y} r="3" fill="#F5F5F7" />
                  </svg>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-[#161618] text-[#8E8D8A] border border-[#E8E6DF]/05">
                      RSI: {ticker.rsi}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#161618] text-[#8E8D8A] border border-[#E8E6DF]/05">
                      Sentiment: {ticker.sentiment}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[rgba(200,125,85,0.12)] text-[#C87D55]">
                      ATR Risk Guarded
                    </span>
                  </div>
                  <span className="text-[#7D9D8B]">LIVE TELEMETRY</span>
                </div>
              </div>

              <p className="text-sm text-[#8E8D8A] font-light leading-relaxed">
                TradeMind gives traders a structured, noise-free workspace combining quantitative technical indicators, sentiment scoring, and clear risk-reward framing.
              </p>
            </div>
          )}

          {activeTab === "architecture" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <h4 className="font-serif text-lg text-[#E8E6DF]">
                Quantitative Indicators &amp; Contextual Market Reasoning
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08">
                  <span className="text-[#C87D55] block mb-1">01. STREAM</span>
                  <p className="text-[#8E8D8A]">Live price feeds, volume spikes &amp; news tickers</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08">
                  <span className="text-[#C87D55] block mb-1">02. COMPUTE</span>
                  <p className="text-[#8E8D8A]">RSI, MACD, EMA, and ATR volatility metrics</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08">
                  <span className="text-[#C87D55] block mb-1">03. SCORE</span>
                  <p className="text-[#8E8D8A]">Multi-factor technical + sentiment ranking</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/08">
                  <span className="text-[#C87D55] block mb-1">04. PROTECT</span>
                  <p className="text-[#8E8D8A]">Risk-reward sizing and drawdown guardrails</p>
                </div>
              </div>
              <p className="text-xs font-mono text-[#8E8D8A] leading-relaxed">
                Backend built on Python FastAPI with async market workers, streaming real-time signals and portfolio telemetry to an interactive React dashboard.
              </p>
            </div>
          )}

          {activeTab === "outcomes" && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08">
                  <span className="text-3xl font-serif text-[#C87D55]">Real-Time</span>
                  <h5 className="text-sm font-semibold text-[#E8E6DF] mt-1">
                    Unified Market View
                  </h5>
                  <p className="text-xs text-[#8E8D8A] mt-1 font-light">
                    Consolidates price action, technical setups, and news sentiment into one fast decision interface.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08">
                  <span className="text-3xl font-serif text-[#7D9D8B]">100%</span>
                  <h5 className="text-sm font-semibold text-[#E8E6DF] mt-1">
                    Indicator-Anchored Signals
                  </h5>
                  <p className="text-xs text-[#8E8D8A] mt-1 font-light">
                    Every market summary is backed by deterministic OHLCV indicator calculations and risk bounds.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Key Takeaways & Technical Rigor */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="rounded-3xl glass-editorial p-6 sm:p-8 space-y-6">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C87D55] block">
              Engineering Highlights
            </span>

            <div className="space-y-4 text-xs font-light text-[#D6C7B2] leading-relaxed">
              <div className="flex gap-3">
                <span className="font-mono text-[#C87D55] font-bold">01</span>
                <p>
                  Engineered technical + sentiment scoring pipelines that cross-check price momentum against news context.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-mono text-[#C87D55] font-bold">02</span>
                <p>
                  Custom FastAPI async worker cluster streaming live market telemetry and setup alerts.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-mono text-[#C87D55] font-bold">03</span>
                <p>
                  Interactive watchlist and risk-reward workspace designed for fast trader decision making.
                </p>
              </div>
            </div>

            <div className="border-t border-[#E8E6DF]/10 pt-4 flex flex-wrap gap-2">
              {["Python", "FastAPI", "React", "Market Data", "Technical Analysis", "LLMs"].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-[#0F0F10] text-[10px] font-mono text-[#8E8D8A] border border-[#E8E6DF]/08"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTA */}
          <div className="p-6 rounded-3xl bg-[#161618] border border-[#E8E6DF]/10 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-[#8E8D8A] block">STATUS</span>
              <span className="text-sm font-serif text-[#E8E6DF] block mt-0.5">
                Production Tested
              </span>
            </div>
            <a
              href="https://github.com/KSS-1227/TradeMind"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8E6DF] text-[#0F0F10] text-xs font-mono font-medium hover:bg-[#F5F5F7] transition-all"
            >
              <span>Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
