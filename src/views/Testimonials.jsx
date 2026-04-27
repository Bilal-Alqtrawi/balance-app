"use client";

import { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  {
    name: "أحمد الشمري",
    role: "مهندس برمجيات",
    location: "الرياض",
    avatar: "أش",
    avatarColor: "#0d9b6e",
    content:
      "ثروة غيّر طريقة تفكيري بالمال كلياً. بعد 3 أشهر وفّرت 8,000 ريال وسددت بطاقتي الائتمانية. مستحيل أتخيل حياتي بدونه الآن.",
    rating: 5,
    savings: "8,000 ر.س",
    savingsLabel: "وُفِّر خلال 3 أشهر",
  },
  {
    name: "فاطمة العتيبي",
    role: "رائدة أعمال",
    location: "جدة",
    avatar: "فع",
    avatarColor: "#8b5cf6",
    content:
      "كنت أعيش من راتب لراتب رغم دخل جيد. ثروة كشف لي أين يذهب مالي وساعدني أحقق حلم السيارة خلال سنة واحدة فقط!",
    rating: 5,
    savings: "32%",
    savingsLabel: "زيادة في الادخار",
  },
  {
    name: "محمد القحطاني",
    role: "طالب دكتوراه",
    location: "الدمام",
    avatar: "مق",
    avatarColor: "#f59e0b",
    content:
      "كطالب ميزانيتي محدودة، لكن ثروة ساعدني أدير كل ريال بذكاء. وفّرت لرحلة أوروبا في 8 أشهر فقط والحمد لله.",
    rating: 5,
    savings: "12,000 ر.س",
    savingsLabel: "هدف السفر تحقق",
  },
  {
    name: "نورة السلطان",
    role: "معلمة",
    location: "الكويت",
    avatar: "نس",
    avatarColor: "#06b6d4",
    content:
      "جربت 5 تطبيقات قبل ثروة وما أكملت فيها أسبوع. ثروة بسيط، ذكي، وفعلاً يحفّزك. صار لي سنة أستخدمه وما أوقفت.",
    rating: 5,
    savings: "19%",
    savingsLabel: "تقليل المصاريف الكمالية",
  },
  {
    name: "خالد الدوسري",
    role: "رجل أعمال",
    location: "أبوظبي",
    avatar: "خد",
    avatarColor: "#ef4444",
    content:
      "الميزة اللي أحبها أكثر هي تحليلات الذكاء الاصطناعي. تعطيني نصائح مبنية على إنفاقي الفعلي مش كلام عام. هذا الفرق الحقيقي.",
    rating: 5,
    savings: "45,000 ر.س",
    savingsLabel: "وُفِّر خلال سنة",
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill={i < rating ? "#f59e0b" : "none"}
          stroke="#f59e0b"
          strokeWidth="1.2"
        >
          <path d="M7 1.5l1.5 3.5H12L9.5 7.5l1 3.5L7 9.5l-3.5 1.5 1-3.5L2 5h3.5L7 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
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

  useEffect(() => {
    const t = setInterval(
      () => setActive((p) => (p + 1) % TESTIMONIALS.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  const current = TESTIMONIALS[active];

  return (
    <section id="testimonials" ref={ref} className="section-spacing relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className={`section-label justify-center ${visible ? "animate-fadeUp" : "opacity-0"}`}
          >
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
            آراء العملاء
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
          </div>
          <h2
            className={`heading-xl gradient-text mb-4 ${visible ? "animate-fadeUp delay-100" : "opacity-0"}`}
          >
            ماذا يقول مستخدمونا؟
          </h2>
          <p
            className={`text-lg max-w-xl mx-auto ${visible ? "animate-fadeUp delay-200" : "opacity-0"}`}
            style={{ color: "var(--text-secondary)" }}
          >
            +10,000 شخص يثقون بثروة لإدارة أموالهم. هذه قصصهم الحقيقية.
          </p>
        </div>

        {/* Main testimonial */}
        <div
          className={`max-w-3xl mx-auto mb-10 ${visible ? "animate-scaleIn delay-200" : "opacity-0"}`}
        >
          <div className="glass-card p-8 rounded-3xl shadow-card-lg relative overflow-hidden">
            {/* Decorative quote */}
            <div
              className="absolute top-6 left-6 text-8xl font-black leading-none select-none"
              style={{ color: "var(--border)", fontFamily: "Georgia, serif" }}
            >
              "
            </div>

            <div className="relative">
              {/* Stars & meta */}
              <div className="flex items-center gap-3 mb-5">
                <StarRating rating={current.rating} />
                <span
                  className="text-xs font-semibold"
                  style={{ color: "var(--text-muted)" }}
                >
                  تقييم موثق
                </span>
              </div>

              {/* Quote */}
              <p
                className="text-lg leading-relaxed mb-6 font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {current.content}
              </p>

              {/* Author */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm"
                    style={{ background: current.avatarColor }}
                  >
                    {current.avatar}
                  </div>
                  <div>
                    <p
                      className="font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {current.name}
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {current.role} • {current.location}
                    </p>
                  </div>
                </div>
                <div
                  className="text-center px-4 py-2 rounded-xl"
                  style={{
                    background: "rgba(13,155,110,0.1)",
                    border: "1px solid rgba(13,155,110,0.2)",
                  }}
                >
                  <p className="text-xl font-black gradient-text-green">
                    {current.savings}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {current.savingsLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail nav */}
        <div
          className={`flex gap-3 justify-center flex-wrap ${visible ? "animate-fadeUp delay-400" : "opacity-0"}`}
        >
          {TESTIMONIALS.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 text-sm font-semibold"
              style={{
                background:
                  active === i ? `${t.avatarColor}20` : "var(--bg-card)",
                border:
                  active === i
                    ? `1.5px solid ${t.avatarColor}`
                    : "1.5px solid var(--border)",
                color: active === i ? t.avatarColor : "var(--text-muted)",
                transform: active === i ? "scale(1.05)" : "scale(1)",
              }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ background: t.avatarColor }}
              >
                {t.avatar[0]}
              </div>
              {t.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Social proof bar */}
        <div
          className={`mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 ${visible ? "animate-fadeUp delay-500" : "opacity-0"}`}
        >
          {[
            { label: "متوسط التقييم", value: "4.9/5", icon: "⭐" },
            { label: "مستخدم نشط", value: "10,000+", icon: "👥" },
            { label: "متوسط التوفير", value: "٪28 أكثر", icon: "💰" },
            { label: "معاملة مُسجّلة", value: "2مليون+", icon: "📊" },
          ].map((s, i) => (
            <div key={i} className="glass-card p-4 text-center rounded-2xl">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-xl font-black gradient-text-green">
                {s.value}
              </div>
              <div
                className="text-xs mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
