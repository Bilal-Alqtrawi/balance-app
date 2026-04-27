"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";

const NAV_ITEMS = [
  { label: "المميزات", href: "#features" },
  { label: "كيف يعمل", href: "#how-it-works" },
  { label: "الأسعار", href: "#pricing" },
  { label: "آراء العملاء", href: "#testimonials" },
  { label: "مركز المساعدة", href: "/help" },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tharwa-theme") || "dark";
    setTimeout(() => setTheme(saved), 20);

    document.documentElement.setAttribute("data-theme", saved);

    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = ["features", "how-it-works", "pricing", "testimonials"];
      let current = "";

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("tharwa-theme", next);
  }, [theme]);

  // ✅ الحل النهائي للسكرول
  const handleNavClick = (e, href) => {
    e.preventDefault();

    // لو داخل صفحة ثانية → روح للـ homepage أول
    if (href.startsWith("#") && pathname !== "/") {
      router.push("/" + href);
      return;
    }

    if (href.startsWith("#")) {
      const id = href.replace("#", "");
      const el = document.getElementById(id);

      if (!el) return;

      const offset = 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;

      // 🔥 حل المشكلة (إجبار إعادة التوجيه حتى لو نفس السكشن)
      window.history.replaceState(null, "", href);

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    } else {
      router.push(href);
    }

    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 backdrop-blur-sm transition-all duration-500 ${
        scrolled ? "nav-scrolled shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();

              if (pathname !== "/") {
                router.push("/");
                return;
              }

              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3"
          >
            <Image
              src="/logo-removebg-preview.png"
              alt="ثروة"
              width={100}
              height={100}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href.startsWith("#") &&
                activeSection === item.href.replace("#", "");

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--border)"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="theme-toggle">
              <Sun size={14} />
              <Moon size={14} className="absolute" />
            </button>

            <div className="hidden md:block">
              <button className="btn-secondary py-2 px-6 text-sm">
                تحميل التطبيق
              </button>
            </div>

            <button
              className="md:hidden p-3 rounded-xl"
              style={{
                background: "var(--border)",
                color: "var(--text-secondary)",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden glass rounded-2xl p-4 mt-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="block px-5 py-4 rounded-xl text-sm font-medium hover:bg-(--border)"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
