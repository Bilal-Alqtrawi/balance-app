"use client";

import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    id: "expenses",
    title: "تتبع المصروفات",
    subtitle: "اعرف أين تذهب كل ريال",
    description:
      "سجّل دخلك ومصروفاتك اليومية بضغطة واحدة، وصنّفها تلقائياً بين احتياجات أساسية وكماليات. افهم نمط إنفاقك بوضوح تام.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 4C8.5 4 4 8.5 4 14s4.5 10 10 10 10-4.5 10-10S19.5 4 14 4z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M14 9v5l3 3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M10 4.5C8 5.5 6.5 7 5.5 9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
    color: "#0d9b6e",
    benefits: [
      "تصنيف ذكي تلقائي للمصروفات",
      "رسوم بيانية توضيحية شهرية",
      "تنبيهات عند تجاوز الميزانية",
      "مقارنة الأشهر السابقة",
    ],
    mockup: (
      <div className="space-y-3">
        {[
          {
            icon: "🛒",
            name: "تسوق",
            cat: "كماليات",
            amount: "-320",
            pct: 65,
            color: "#ef4444",
          },
          {
            icon: "🏠",
            name: "إيجار",
            cat: "احتياجات",
            amount: "-1,200",
            pct: 100,
            color: "#0d9b6e",
          },
          {
            icon: "🍕",
            name: "طعام",
            cat: "احتياجات",
            amount: "-450",
            pct: 80,
            color: "#0d9b6e",
          },
          {
            icon: "🎮",
            name: "ترفيه",
            cat: "كماليات",
            amount: "-200",
            pct: 40,
            color: "#f59e0b",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: "var(--border)", opacity: 0.8 + i * 0.05 }}
          >
            <span className="text-xl w-8">{item.icon}</span>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span
                  className="text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.name}
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: item.color }}
                >
                  {item.amount} ر.س
                </span>
              </div>
              <div
                className="h-1.5 rounded-full"
                style={{ background: "var(--border)" }}
              >
                <div
                  className="h-1.5 rounded-full transition-all duration-1000"
                  style={{ width: `${item.pct}%`, background: item.color }}
                />
              </div>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {item.cat}
              </span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "savings",
    title: "أهداف الادخار",
    subtitle: "خطط، ادّخر، حقّق",
    description:
      "ضع أهدافاً مالية واقعية مثل شراء سيارة أو رحلة أو منزل، وتابع تقدمك خطوة بخطوة مع نظام تجميد الأموال لضمان الالتزام.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 4l2 6h6l-5 3.5 2 6L14 16l-5 3.5 2-6L6 10h6l2-6z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
    color: "#8b5cf6",
    benefits: [
      "أهداف مالية قابلة للتتبع",
      "نظام تجميد الأموال 🔒",
      "تحفيز ومكافآت عند الإنجاز",
      "تقسيم ذكي للمدخرات الشهرية",
    ],
    mockup: (
      <div className="space-y-4">
        {[
          {
            name: "سيارة جديدة 🚗",
            current: 28800,
            target: 40000,
            color: "#0d9b6e",
          },
          {
            name: "رحلة أوروبا ✈️",
            current: 5200,
            target: 12000,
            color: "#8b5cf6",
          },
          {
            name: "صندوق الطوارئ 🛡️",
            current: 9000,
            target: 10000,
            color: "#f59e0b",
          },
        ].map((goal, i) => (
          <div
            key={i}
            className="p-3 rounded-xl"
            style={{ background: "var(--border)" }}
          >
            <div className="flex justify-between items-center mb-2">
              <span
                className="text-sm font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {goal.name}
              </span>
              <span
                className="text-xs font-semibold"
                style={{ color: goal.color }}
              >
                {Math.round((goal.current / goal.target) * 100)}%
              </span>
            </div>
            <div
              className="h-2 rounded-full mb-1"
              style={{ background: "rgba(0,0,0,0.1)" }}
            >
              <div
                className="h-2 rounded-full"
                style={{
                  width: `${(goal.current / goal.target) * 100}%`,
                  background: goal.color,
                }}
              />
            </div>
            <div
              className="flex justify-between text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              <span>{goal.current.toLocaleString()} ر.س</span>
              <span>{goal.target.toLocaleString()} ر.س</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "debt",
    title: "إدارة الديون",
    subtitle: "حرر نفسك من الديون",
    description:
      "نظّم جميع ديونك في مكان واحد مع خطط سداد ذكية وتنبيهات قبل المواعيد. اتبع أسلوب كرة الثلج أو الانهيار الجليدي للتخلص منها.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M5 14l6 6L23 8"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    color: "#f59e0b",
    benefits: [
      "سجل منظم لجميع الديون",
      "خطط سداد ذكية ومرنة",
      "تنبيهات قبل 3 أيام من الاستحقاق",
      "حساب إجمالي الفوائد المدفوعة",
    ],
    mockup: (
      <div className="space-y-3">
        {[
          {
            name: "قرض السيارة",
            amount: 15000,
            monthly: 800,
            remaining: 18,
            color: "#f59e0b",
          },
          {
            name: "بطاقة ائتمان",
            amount: 3200,
            monthly: 400,
            remaining: 8,
            color: "#ef4444",
          },
          {
            name: "قرض شخصي",
            amount: 8000,
            monthly: 600,
            remaining: 14,
            color: "#0d9b6e",
          },
        ].map((debt, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: "var(--border)" }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: `${debt.color}20` }}
            >
              💳
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {debt.name}
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: debt.color }}
                >
                  {debt.amount.toLocaleString()} ر.س
                </span>
              </div>
              <div
                className="flex justify-between text-xs mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                <span>قسط {debt.monthly} ر.س/شهر</span>
                <span>⏱ {debt.remaining} شهر</span>
              </div>
            </div>
          </div>
        ))}
        <div
          className="p-3 rounded-xl text-center"
          style={{
            background: "rgba(13,155,110,0.1)",
            border: "1px solid rgba(13,155,110,0.2)",
          }}
        >
          <p
            className="text-xs font-semibold"
            style={{ color: "var(--tharwa-green-light)" }}
          >
            🎉 ستكون خالياً من الديون في أبريل 2027
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "insights",
    title: "تحليلات ذكية",
    subtitle: "اتخذ قرارات مالية أذكى",
    description:
      "احصل على نصائح مخصصة مبنية على بيانات إنفاقك الفعلية. يكتشف التطبيق أنماط إنفاقك ويقترح طرقاً حقيقية للتوفير.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M4 20l5-6 5 3 5-8 5 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="8" r="2" fill="currentColor" />
      </svg>
    ),
    color: "#06b6d4",
    benefits: [
      "تحليل نمط الإنفاق الأسبوعي",
      "نصائح AI مخصصة لك",
      "تقارير PDF شهرية",
      "مقارنة مع متوسط فئتك العمرية",
    ],
    mockup: (
      <div className="space-y-3">
        {[
          {
            text: "⚠️ أنفقت 40% أكثر من الشهر الماضي على الطعام",
            type: "warning",
            color: "#f59e0b",
          },
          {
            text: "✅ وفّرت 320 ر.س هذا الأسبوع، استمر!",
            type: "success",
            color: "#0d9b6e",
          },
          {
            text: "💡 إلغاء اشتراك Netflix يوفر 120 ر.س شهرياً",
            type: "tip",
            color: "#06b6d4",
          },
          {
            text: "🎯 بهذا الادخار ستصل لهدفك في أغسطس 2025",
            type: "goal",
            color: "#8b5cf6",
          },
        ].map((insight, i) => (
          <div
            key={i}
            className="p-3 rounded-xl text-sm"
            style={{
              background: `${insight.color}10`,
              border: `1px solid ${insight.color}25`,
              color: "var(--text-secondary)",
            }}
          >
            {insight.text}
          </div>
        ))}
      </div>
    ),
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const feature = FEATURES[active];

  return (
    <section id="features" ref={ref} className="section-spacing relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className={`section-label justify-center ${visible ? "animate-fadeUp" : "opacity-0"}`}
          >
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
            المميزات الأساسية
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
          </div>
          <h2
            className={`heading-xl gradient-text mb-4 ${visible ? "animate-fadeUp delay-100" : "opacity-0"}`}
          >
            كل ما تحتاجه للحرية المالية
          </h2>
          <p
            className={`text-lg max-w-2xl mx-auto ${visible ? "animate-fadeUp delay-200" : "opacity-0"}`}
            style={{ color: "var(--text-secondary)" }}
          >
            أربعة أعمدة أساسية تغطي كل جوانب حياتك المالية — من التتبع اليومي
            إلى التحليل الذكي
          </p>
        </div>

        {/* Tab Buttons */}
        <div
          className={`flex flex-wrap gap-2 justify-center mb-12 ${visible ? "animate-fadeUp delay-300" : "opacity-0"}`}
        >
          {FEATURES.map((f, i) => (
            <button
              key={f.id}
              onClick={() => setActive(i)}
              className="px-5 py-2.5 rounded-full text-sm font-700 transition-all duration-300"
              style={{
                fontWeight: 700,
                background: active === i ? f.color : "var(--bg-card)",
                color: active === i ? "#fff" : "var(--text-secondary)",
                border:
                  active === i
                    ? `2px solid ${f.color}`
                    : "2px solid var(--border)",
                boxShadow: active === i ? `0 4px 16px ${f.color}40` : "none",
                transform: active === i ? "translateY(-2px)" : "none",
              }}
            >
              {f.title}
            </button>
          ))}
        </div>

        {/* Main content */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${visible ? "animate-scaleIn delay-200" : "opacity-0"}`}
        >
          {/* Left - Feature info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${feature.color}15`,
                  color: feature.color,
                  border: `2px solid ${feature.color}30`,
                }}
              >
                {feature.icon}
              </div>
              <div>
                <p
                  className="text-xs font-bold tracking-widest uppercase mb-1"
                  style={{ color: feature.color }}
                >
                  {feature.subtitle}
                </p>
                <h3
                  className="heading-md"
                  style={{ color: "var(--text-primary)" }}
                >
                  {feature.title}
                </h3>
              </div>
            </div>

            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {feature.description}
            </p>

            <div className="space-y-1">
              {feature.benefits.map((b, i) => (
                <div key={i} className="check-item">
                  <div
                    className="check-icon"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}, ${feature.color}cc)`,
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M2 5l2.5 2.5L8 3"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <button
              className="btn-primary"
              style={{
                background: `linear-gradient(135deg, ${feature.color}, ${feature.color}cc)`,
              }}
            >
              جرّبه مجاناً
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                style={{ transform: "rotate(180deg)" }}
              >
                <path
                  d="M6 12l4-4-4-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Right - Mockup */}
          <div
            className="glass-card p-6 rounded-2xl shadow-card-lg"
            style={{ minHeight: "320px" }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span
                className="text-xs font-semibold mr-2"
                style={{ color: "var(--text-muted)" }}
              >
                ثروة — {feature.title}
              </span>
            </div>
            {feature.mockup}
          </div>
        </div>
      </div>
    </section>
  );
}
