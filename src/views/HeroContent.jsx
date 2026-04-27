import { memo } from "react";

const CTAButtons = memo(() => (
  <div className="flex flex-col sm:flex-row gap-3">
    <button className="btn-primary text-base px-8 py-4">
      ابدأ مجاناً الآن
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
          strokeLinejoin="round"
        />
      </svg>
    </button>
    <button className="btn-secondary text-base px-8 py-4">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 6.5l5 2.5-5 2.5V6.5z" fill="currentColor" />
      </svg>
      شاهد العرض التوضيحي
    </button>
  </div>
));

CTAButtons.displayName = "CTAButtons";

const TrustSignals = memo(() => (
  <div
    className="flex items-center gap-4 text-sm"
    style={{ color: "var(--text-muted)" }}
  >
    {["✓ بدون بطاقة ائتمان", "✓ إعداد في دقيقتين", "✓ خصوصية تامة"].map((t) => (
      <span
        key={t}
        style={{
          color: "var(--tharwa-green-light)",
          fontWeight: 600,
        }}
      >
        {t}
      </span>
    ))}
  </div>
));

TrustSignals.displayName = "TrustSignals";

const HeroHeadline = memo(() => (
  <div>
    <h1
      className="heading-display mb-4"
      style={{ color: "var(--text-primary)" }}
    >
      لا تسجّل مصاريفك فقط…
      <br />
      <span className="gradient-text">ابنِ مستقبلك</span>
    </h1>
    <p
      className="text-lg leading-relaxed max-w-lg"
      style={{ color: "var(--text-secondary)" }}
    >
      تطبيق <strong style={{ color: "var(--tharwa-green-light)" }}>ثروة</strong>{" "}
      يحوّلك من مستهلك عشوائي إلى مستثمر واعٍ. تتبّع مصاريفك، حقق أهدافك، وأدر
      ديونك — كل شيء في مكان واحد.
    </p>
  </div>
));

HeroHeadline.displayName = "HeroHeadline";

export { CTAButtons, TrustSignals, HeroHeadline };
