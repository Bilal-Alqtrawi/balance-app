"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  FaTwitter as Twitter,
  FaLinkedin as Linkedin,
  FaInstagram as Instagram,
} from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
const FOOTER_LINKS = {
  المنتج: [
    { lable: "المميزات", href: "#features" },
    { lable: "كيف يعمل", href: "#how-it-works" },
    { lable: "الأسعار", href: "#pricing" },
  ],
  الشركة: [
    { lable: "من نحن", href: "/about" },
    { lable: "اتصل بنا", href: "#contact-us" },
  ],
  الدعم: [
    { lable: "مركز المساعدة", href: "/help" },
    { lable: "سياسة الخصوصية", href: "/help#privacy" },
  ],
};

export default function CTAAndFooter() {
  const router = useRouter();
  const pathname = usePathname();

  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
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

  const handleNavClick = (e, href) => {
    e.preventDefault();

    if (href.startsWith("#")) {
      if (pathname !== "/") {
        router.push("/" + href);
        return;
      }

      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (!el) return;

      const offset = 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;

      window.history.replaceState(null, "", href);

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    } else {
      router.push(href);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      console.log("Email submitted:", email);
    }
  };

  return (
    <div ref={ref}>
      {/* ==================== CTA Section ==================== */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 via-transparent to-violet-500/5" />

        {/* Glow Orbs */}
        <div className="absolute top-10 right-10 size-125 rounded-full bg-emerald-500/10 blur-[100px] animate-pulseGlow" />
        <div className="absolute bottom-10 left-10 size-100 rounded-full bg-violet-500/10 blur-[90px] animate-pulseGlow delay-300" />

        <div
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
          id="contact-us"
        >
          <div className={`${visible ? "animate-scaleIn" : "opacity-0"}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-emerald-500/20">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              انضم لأكثر من ١٠,٠٠٠ مستخدم
            </div>

            <h2 className="heading-xl mb-6 leading-tight">
              هل أنت مستعد لتغيير
              <br />
              <span className="gradient-text">حياتك المالية؟</span>
            </h2>

            <p className="text-lg text-(--text-secondary) max-w-2xl mx-auto mb-10">
              كل يوم تنتظر هو يوم تخسر فيه فرصة بناء ثروتك. ابدأ الآن مجاناً وخذ
              الخطوة الأولى نحو الحرية المالية.
            </p>

            {/* Email Capture Form */}
            {!submitted ? (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="أدخل بريدك الإلكتروني"
                    className="flex-1 px-6 py-4 rounded-2xl text-base outline-none transition-all focus:ring-2 focus:ring-emerald-500/50"
                    style={{
                      background: "var(--bg-card)",
                      border: "1.5px solid var(--border-strong)",
                    }}
                    required
                  />
                  <button
                    type="submit"
                    className="btn-primary flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold whitespace-nowrap"
                  >
                    ابدأ مجاناً
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="max-w-md mx-auto p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                <p className="text-emerald-600 dark:text-emerald-400 font-bold text-lg">
                  🎉 تم التسجيل بنجاح!
                </p>
                <p className="text-sm text-(--text-secondary) mt-2">
                  سنرسل لك رابط البدء والنصائح الأولى قريباً
                </p>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 text-xs text-(--text-muted)">
              <span>✓ مجاني 100%</span>
              <span>✓ بدون بطاقة ائتمان</span>
              <span>✓ إعداد في دقيقتين</span>
              <span>✓ يمكنك الإلغاء في أي وقت</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== Footer ==================== */}
      <footer className="relative pt-20 pb-12 bg-(--bg) border-t border-(--border)">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-6">
                <Image
                  src="/logo-removebg-preview.png"
                  alt="ثروة"
                  width={140}
                  height={55}
                  quality={100}
                />
              </Link>

              <p className="text-(--text-secondary) leading-relaxed max-w-sm mb-8">
                مساعدك المالي الذكي نحو الحرية المالية. لا تسجّل مصاريفك فقط —
                ابنِ مستقبلك.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {[
                  { icon: Twitter, label: "Twitter", href: "#" },
                  { icon: Linkedin, label: "LinkedIn", href: "#" },
                  { icon: Instagram, label: "Instagram", href: "#" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-2xl bg-(--bg-card) border border-(--border) flex items-center justify-center hover:border-emerald-500/50 hover:text-emerald-500 transition-all hover:-translate-y-0.5!"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-bold text-sm mb-5 text-(--text-primary)">
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map((link, idx) => (
                    <li key={idx}>
                      <Link
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="text-(--text-muted) hover:text-emerald-400 transition-colors duration-200 text-sm"
                      >
                        {link.lable}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-(--border) flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
            <p className="text-(--text-muted)" dir="ltr">
              © 2026 ثروة — Tharwa. جميع الحقوق محفوظة.
            </p>

            <div className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-medium text-emerald-500">
                قريباً على iOS و Android
              </span>
            </div>

            <p className="text-(--text-muted) text-sm">
              مصنوع بـ ❤️ من فريق ثروة (بلال)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
