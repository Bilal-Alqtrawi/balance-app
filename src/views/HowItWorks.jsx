"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    num: "01",
    title: "سجّل حسابك",
    desc: "أنشئ حسابك في أقل من دقيقتين بدون بطاقة ائتمان. فقط اسمك وبريدك وكلمة مرور.",
    icon: "👤",
    color: "#0d9b6e",
  },
  {
    num: "02",
    title: "أضف دخلك ومصاريفك",
    desc: "سجّل أول معاملة مالية. سيصنّفها التطبيق تلقائياً ويبدأ في بناء صورة شاملة لأموالك.",
    icon: "💰",
    color: "#8b5cf6",
  },
  {
    num: "03",
    title: "حدد أهدافك المالية",
    desc: "سواء كان هدفك شراء سيارة، رحلة، أو بناء صندوق طوارئ — ثروة يساعدك على التخطيط والوصول.",
    icon: "🎯",
    color: "#f59e0b",
  },
  {
    num: "04",
    title: "احصل على رؤى ذكية",
    desc: "كل يوم ستتلقى تحليلات مخصصة ونصائح تساعدك على توفير أكثر وإنفاق أذكى.",
    icon: "✨",
    color: "#06b6d4",
  },
];

export default function HowItWorks() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="section-spacing relative overflow-hidden"
    >
      {/* BG */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--bg-2)", opacity: 0.4 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div
            className={`section-label justify-center ${visible ? "animate-fadeUp" : "opacity-0"}`}
          >
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
            كيف يعمل
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
          </div>
          <h2
            className={`heading-xl gradient-text mb-4 ${visible ? "animate-fadeUp delay-100" : "opacity-0"}`}
          >
            ابدأ في 4 خطوات فقط
          </h2>
          <p
            className={`text-lg max-w-xl mx-auto ${visible ? "animate-fadeUp delay-200" : "opacity-0"}`}
            style={{ color: "var(--text-secondary)" }}
          >
            لا تعقيد، لا ضياع. فقط خطوات واضحة نحو حياة مالية أفضل.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(90deg, #0d9b6e22, #0d9b6e, #8b5cf6, #f59e0b, #06b6d422)",
            }}
          />

          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`relative flex flex-col items-center text-center p-6 rounded-2xl glass-card transition-all duration-300 hover:-translate-y-2 ${visible ? `animate-fadeUp delay-${(i + 1) * 100}` : "opacity-0"}`}
              style={{
                boxShadow: visible ? `0 8px 32px ${step.color}15` : "none",
              }}
            >
              {/* Step icon */}
              <div className="relative mb-4">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl"
                  style={{
                    background: `${step.color}15`,
                    border: `2px solid ${step.color}30`,
                  }}
                >
                  {step.icon}
                </div>
                <div
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white"
                  style={{ background: step.color }}
                >
                  {i + 1}
                </div>
              </div>

              <h3
                className="heading-md mb-3 text-lg"
                style={{ color: "var(--text-primary)" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-14 ${visible ? "animate-fadeUp delay-600" : "opacity-0"}`}
        >
          <button className="btn-primary text-base px-10 py-4">
            ابدأ رحلتك المالية الآن
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              style={{ transform: "rotate(180deg)" }}
            >
              <path
                d="M7 13.5L11.5 9 7 4.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
            مجاني تماماً • لا بطاقة ائتمان
          </p>
        </div>
      </div>
    </section>
  );
}
