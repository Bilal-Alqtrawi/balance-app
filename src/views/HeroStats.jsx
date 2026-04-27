"use client";
import { Bell } from "lucide-react";
import { memo, useEffect, useState } from "react";

const STATS = [
  { value: "10K+", label: "مستخدم نشط", icon: "👥" },
  { value: "٪٣٢", label: "متوسط الادخار", icon: "📈" },
  { value: "4.9⭐", label: "تقييم المستخدمين", icon: "💫" },
];

const TICKER_ITEMS = [
  "💰 وفّر أحمد 3,500 ر.س هذا الشهر",
  "🎯 فاطمة حققت هدف شراء سيارة في 8 أشهر",
  "📉 محمد قلّل مصاريفه 40% خلال 3 أشهر",
  "🏠 نور ادخرت 50,000 لشراء شقة",
  "💳 علي أغلق آخر دين له بفضل ثروة",
];

const StatCard = memo(({ stat, index, visible }) => (
  <div
    className={`text-center ${visible ? "animate-fadeUp" : "opacity-0"} delay-${(index + 3) * 100}`}
  >
    <div className="text-2xl mb-1">{stat.icon}</div>
    <div className="text-2xl font-black gradient-text-green">{stat.value}</div>
    <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
      {stat.label}
    </div>
  </div>
));

StatCard.displayName = "StatCard";

const LiveTicker = memo(({ tickerIndex }) => (
  <div className="glass rounded-xl p-3 flex items-center gap-3 max-w-md">
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-base"
      style={{ background: "rgba(13,155,110,0.15)" }}
    >
      <Bell />
    </div>
    <div className="flex-1 overflow-hidden">
      <p
        className="text-xs font-semibold mb-0.5"
        style={{ color: "var(--tharwa-green-light)" }}
      >
        آخر الإنجازات
      </p>
      <p
        key={tickerIndex}
        className="text-sm animate-fadeIn"
        style={{ color: "var(--text-secondary)" }}
      >
        {TICKER_ITEMS[tickerIndex]}
      </p>
    </div>
  </div>
));

LiveTicker.displayName = "LiveTicker";

export const HeroStats = memo(({ visible }) => (
  <div
    className="grid grid-cols-3 gap-4 pt-4 border-t"
    style={{ borderColor: "var(--border)" }}
  >
    {STATS.map((stat, i) => (
      <StatCard key={i} stat={stat} index={i} visible={visible} />
    ))}
  </div>
));

HeroStats.displayName = "HeroStats";

export const HeroTicker = memo(() => {
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return <LiveTicker tickerIndex={tickerIndex} />;
});

HeroTicker.displayName = "HeroTicker";
