"use client";

import { useEffect, useRef, useState } from "react";

const PLANS = [
  {
    name: "مجاني",
    nameEn: "Free",
    price: { monthly: 0, yearly: 0 },
    description: "ابدأ رحلتك المالية بلا تكلفة",
    color: "#64748b",
    features: [
      { text: "تسجيل حتى 50 معاملة شهرياً", included: true },
      { text: "تصنيف تلقائي للمصروفات", included: true },
      { text: "هدف ادخار واحد", included: true },
      { text: "تقارير أساسية", included: true },
      { text: "تحليلات ذكية متقدمة", included: false },
      { text: "تنبيهات ذكية", included: false },
      { text: "تصدير PDF", included: false },
    ],
    cta: "ابدأ مجاناً",
    popular: false,
  },
  {
    name: "احترافي",
    nameEn: "Pro",
    price: { monthly: 49, yearly: 39 },
    description: "للمتحكمين الحقيقيين بأموالهم",
    color: "#0d9b6e",
    badge: "الأكثر اختياراً",
    features: [
      { text: "معاملات غير محدودة", included: true },
      { text: "تصنيف وتحليل ذكي", included: true },
      { text: "أهداف ادخار غير محدودة", included: true },
      { text: "إدارة ديون متقدمة", included: true },
      { text: "نصائح AI مخصصة", included: true },
      { text: "تقارير PDF شهرية", included: true },
      { text: "نظام تجميد الأموال", included: true },
    ],
    cta: "جرّب 14 يوم مجاناً",
    popular: true,
  },
  {
    name: "عائلي",
    nameEn: "Family",
    price: { monthly: 79, yearly: 63 },
    description: "إدارة مالية لكل العائلة معاً",
    color: "#8b5cf6",
    features: [
      { text: "كل ميزات الاحترافي", included: true },
      { text: "حتى 5 أفراد عائلة", included: true },
      { text: "محفظة عائلية مشتركة", included: true },
      { text: "تقارير مقارنة بين الأفراد", included: true },
      { text: "أهداف عائلية مشتركة", included: true },
      { text: "دعم أولوية على مدار الساعة", included: true },
      { text: "ورش عمل مالية شهرية", included: true },
    ],
    cta: "ابدأ الخطة العائلية",
    popular: false,
  },
];

const FAQS = [
  {
    q: "هل يمكنني تغيير الخطة في أي وقت؟",
    a: "نعم، يمكنك الترقية أو التخفيض في أي وقت. عند الترقية تُفعّل الميزات فوراً، وعند التخفيض يستمر الاشتراك حتى نهاية الفترة الحالية.",
  },
  {
    q: "ماذا يحدث لبياناتي إذا ألغيت الاشتراك؟",
    a: "بياناتك ملكك وتبقى محفوظة لمدة 12 شهراً. يمكنك تصدير كل شيء في أي وقت بصيغة CSV أو PDF.",
  },
  {
    q: "هل التطبيق آمن لبياناتي المالية؟",
    a: "نعم. نستخدم تشفير AES-256 وبروتوكول HTTPS، ولا نشارك بياناتك مع أي طرف ثالث أبداً.",
  },
  {
    q: "هل يوجد فترة تجريبية مجانية؟",
    a: "الخطة الاحترافية تأتي مع تجربة مجانية 14 يوماً بدون الحاجة لبطاقة ائتمان. جرب بلا مخاطرة.",
  },
];

function CheckIcon({ included, color }) {
  return (
    <div
      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: included ? `${color}20` : "var(--border)" }}
    >
      {included ? (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M2 5l2 2 4-4"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M3 3l4 4M7 3l-4 4"
            stroke="var(--text-muted)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

export default function Pricing() {
  const [visible, setVisible] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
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
    <section id="pricing" ref={ref} className="section-spacing relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className={`section-label justify-center ${visible ? "animate-fadeUp" : "opacity-0"}`}
          >
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
            الأسعار
            <span
              className="w-4 h-px"
              style={{ background: "var(--tharwa-green-light)" }}
            />
          </div>
          <h2
            className={`heading-xl gradient-text mb-4 ${visible ? "animate-fadeUp delay-100" : "opacity-0"}`}
          >
            خطط بسيطة وشفافة
          </h2>
          <p
            className={`text-lg max-w-xl mx-auto mb-8 ${visible ? "animate-fadeUp delay-200" : "opacity-0"}`}
            style={{ color: "var(--text-secondary)" }}
          >
            ابدأ مجاناً. ارقِّ متى تريد. ألغِ في أي وقت.
          </p>

          {/* Billing toggle */}
          <div
            className={`inline-flex items-center gap-3 ${visible ? "animate-fadeUp delay-300" : "opacity-0"}`}
          >
            <span
              className="text-sm font-semibold"
              style={{
                color: !yearly ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              شهري
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className="w-14 h-7 rounded-full relative transition-all duration-300"
              style={{
                background: yearly
                  ? "var(--tharwa-green)"
                  : "var(--border-strong)",
              }}
            >
              <span
                className="absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all duration-300"
                style={{
                  right: yearly ? "2px" : "auto",
                  left: yearly ? "auto" : "2px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                }}
              />
            </button>
            <div
              className={`text-sm font-semibold ${yearly ? "text-primary" : "text-muted"}`}
            >
              <span className="inline-flex">سنوي</span>
              <span
                className="mr-1 text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(245,158,11,0.15)",
                  color: "#f59e0b",
                }}
              >
                وفّر 20%
              </span>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-16">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card ${plan.popular ? "popular" : ""} flex flex-col relative ${visible ? `animate-fadeUp delay-${(i + 1) * 100}` : "opacity-0"}`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span
                    className="px-4 py-1.5 rounded-full text-xs font-black text-white"
                    style={{
                      background: "linear-gradient(135deg, #0d9b6e, #059669)",
                      boxShadow: "0 4px 12px rgba(13,155,110,0.4)",
                    }}
                  >
                    ⭐ {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: plan.color }}
                  />
                  <h3
                    className="text-lg font-black"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {plan.name}
                  </h3>
                </div>
                <p
                  className="text-sm mb-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="text-4xl font-black"
                    style={{ color: plan.color }}
                  >
                    {plan.price[yearly ? "yearly" : "monthly"] === 0
                      ? "مجاني"
                      : plan.price[yearly ? "yearly" : "monthly"]}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span
                      className="text-base"
                      style={{ color: "var(--text-muted)" }}
                    >
                      ر.س / شهر
                    </span>
                  )}
                </div>
                {yearly && plan.price.monthly > 0 && (
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    يُدفع {plan.price.yearly * 12} ر.س سنوياً
                  </p>
                )}
              </div>

              <div className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f, fi) => (
                  <div key={fi} className="check-item">
                    <CheckIcon included={f.included} color={plan.color} />
                    <span
                      style={{
                        color: f.included
                          ? "var(--text-secondary)"
                          : "var(--text-muted)",
                        textDecoration: f.included ? "none" : "line-through",
                        fontSize: "0.9rem",
                      }}
                    >
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>

              <button
                className="w-full py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:-translate-y-1"
                style={
                  plan.popular
                    ? {
                        background: `linear-gradient(135deg, ${plan.color}, ${plan.color}cc)`,
                        color: "white",
                        boxShadow: `0 4px 16px ${plan.color}40`,
                      }
                    : {
                        background: "transparent",
                        color: plan.color,
                        border: `2px solid ${plan.color}`,
                      }
                }
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div
          className={`max-w-2xl mx-auto ${visible ? "animate-fadeUp delay-500" : "opacity-0"}`}
        >
          <h3
            className="heading-md text-center mb-8"
            style={{ color: "var(--text-primary)" }}
          >
            أسئلة شائعة
          </h3>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className={`glass-card rounded-2xl overflow-hidden ${
                  openFaq === i ? "active" : ""
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 p-5 text-right transition"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm text-primary">
                    {faq.q}
                  </span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className={`transition-all duration-300 ${
                      openFaq === i ? "rotate-45 scale-110" : "rotate-0"
                    }`}
                  >
                    <path
                      d="M9 4v10M4 9h10"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                <div className={`faq-content ${openFaq === i ? "open" : ""}`}>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-secondary transition-all duration-300">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
