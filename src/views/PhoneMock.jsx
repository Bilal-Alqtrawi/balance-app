import { ChartArea, Goal, Home, Plus, Settings } from "lucide-react";
import { memo } from "react";

const PhoneMock = memo(() => {
  const transactions = [
    {
      icon: "🛒",
      name: "تسوق",
      cat: "كماليات",
      amount: "-120",
      color: "text-red-400",
    },
    {
      icon: "💰",
      name: "راتب",
      cat: "دخل",
      amount: "+5,200",
      color: "text-emerald-400",
    },
    {
      icon: "🍕",
      name: "طعام",
      cat: "احتياجات",
      amount: "-45",
      color: "text-red-400",
    },
  ];

  return (
    <div
      className="phone-frame relative w-full max-w-75 mx-auto overflow-hidden"
      style={{ aspectRatio: "9/18" }}
    >
      {/* Status bar */}
      <div
        className="flex justify-between items-center px-5 py-3"
        style={{ background: "rgba(0,0,0,0.2)" }}
      >
        <span className="text-white text-xs font-semibold">9:41</span>
        <div className="w-20 h-4 rounded-full bg-black mx-auto" />
        <div className="flex gap-1 items-center">
          <svg width="14" height="10" viewBox="0 0 14 10" fill="white">
            <rect x="0" y="6" width="2" height="4" rx="1" />
            <rect x="3" y="4" width="2" height="6" rx="1" />
            <rect x="6" y="2" width="2" height="8" rx="1" />
            <rect x="9" y="0" width="2" height="10" rx="1" />
          </svg>
          <svg width="12" height="10" viewBox="0 0 12 10" fill="white">
            <path d="M6 2C7.8 2 9.4 2.8 10.5 4L12 2.5C10.5 1 8.4 0 6 0S1.5 1 0 2.5L1.5 4C2.6 2.8 4.2 2 6 2z" />
            <path d="M6 5c.8 0 1.5.3 2 .8L9.5 4.3C8.5 3.5 7.3 3 6 3s-2.5.5-3.5 1.3L4 5.8C4.5 5.3 5.2 5 6 5z" />
            <circle cx="6" cy="8" r="1.5" />
          </svg>
          <svg width="20" height="10" viewBox="0 0 20 10" fill="white">
            <rect
              x="0"
              y="1"
              width="16"
              height="8"
              rx="2"
              stroke="white"
              strokeWidth="1"
              fill="none"
            />
            <rect x="1.5" y="2.5" width="10" height="5" rx="1" fill="white" />
            <rect
              x="17"
              y="3"
              width="2"
              height="4"
              rx="1"
              fill="white"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>

      {/* App content */}
      <div
        className="h-full overflow-hidden"
        style={{
          background: "linear-gradient(180deg,#0d1a10 0%,#0a1c14 100%)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-white/60 text-xs">مرحباً، أحمد 👋</p>
            <p className="text-white font-bold text-sm">لوحة التحكم</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
            أ
          </div>
        </div>

        {/* Balance card */}
        <div
          className="mx-3 mb-3 p-4 rounded-2xl"
          style={{ background: "linear-gradient(135deg,#0d9b6e,#059669)" }}
        >
          <p className="text-white/70 text-xs mb-1">الرصيد الإجمالي</p>
          <p className="text-white text-2xl font-black mb-3">12,450 ر.س</p>
          <div className="flex gap-2">
            <div className="flex-1 bg-white/10 rounded-xl p-2 text-center">
              <p className="text-white/60 text-xs">دخل</p>
              <p className="text-white font-bold text-sm">+5,200</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-xl p-2 text-center">
              <p className="text-white/60 text-xs">مصروف</p>
              <p className="text-red-300 font-bold text-sm">-1,840</p>
            </div>
          </div>
        </div>

        {/* Saving goal */}
        <div
          className="mx-3 mb-3 p-3 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/70 text-xs">🎯 هدف السيارة</span>
            <span className="text-emerald-400 text-xs font-bold">72%</span>
          </div>
          <div
            className="h-2 rounded-full"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <div
              className="h-2 rounded-full w-[72%]"
              style={{ background: "linear-gradient(90deg,#0d9b6e,#34d399)" }}
            />
          </div>
          <p className="text-white/50 text-xs mt-1">28,800 / 40,000 ر.س</p>
        </div>

        {/* Transactions */}
        <div className="mx-3">
          <p className="text-white/50 text-xs mb-2 font-semibold">
            آخر المعاملات
          </p>
          {transactions.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-2 py-2"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
                style={{ background: "rgba(255,255,255,0.07)" }}
              >
                {t.icon}
              </div>
              <div className="flex-1">
                <p className="text-white text-xs font-semibold">{t.name}</p>
                <p className="text-white/40 text-xs">{t.cat}</p>
              </div>
              <span className={`text-xs font-bold ${t.color}`}>{t.amount}</span>
            </div>
          ))}
        </div>

        {/* Bottom nav */}
        <div
          className="absolute bottom-0 left-0 right-0 flex justify-around py-3 px-4"
          style={{
            background: "rgba(0,0,0,0.4)",
            backdropFilter: "blur(10px)",
          }}
        >
          {[Home, ChartArea, Plus, Goal, Settings].map((Icon, i) => (
            <button
              key={i}
              className={`text-lg ${i === 0 ? "text-emerald-400" : "opacity-40 text-mauve-500"}`}
              aria-label={`Navigation ${i}`}
            >
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});

PhoneMock.displayName = "PhoneMock";

export default PhoneMock;
