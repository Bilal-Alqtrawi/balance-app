"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { CTAButtons, HeroHeadline, TrustSignals } from "@/views/HeroContent";
import { FloatingBadgeAI, FloatingBadgeGoal } from "@/views/FloatingBadges";
import { HeroStats, HeroTicker } from "@/views/HeroStats";

const PhoneMock = dynamic(() => import("@/views/PhoneMock"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-linear-to-b from-emerald-900/20 to-emerald-950/20 rounded-3xl" />
  ),
});

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden"
      style={{ background: "var(--hero-gradient)" }}
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-[-5%] w-96 h-96 rounded-full animate-pulseGlow"
          style={{
            background:
              "radial-gradient(circle,rgba(13,155,110,0.25),transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-10 left-[-5%] w-80 h-80 rounded-full animate-pulseGlow delay-300"
          style={{
            background:
              "radial-gradient(circle,rgba(16,185,129,0.15),transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT — Content */}
          <div
            className={`flex flex-col gap-8 ${visible ? "animate-fadeUp" : "opacity-0"} delay-100`}
          >
            <HeroHeadline />
            <CTAButtons />
            <TrustSignals />
            <HeroTicker />
            <HeroStats visible={visible} />
          </div>

          {/* RIGHT — Phone */}
          <div
            className={`relative flex justify-center ${visible ? "animate-slideLeft" : "opacity-0"} delay-200`}
          >
            {/* Glow behind phone */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className="w-72 h-72 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle,rgba(13,155,110,0.3),transparent 70%)",
                  filter: "blur(40px)",
                }}
              />
            </div>

            <FloatingBadgeAI />
            <FloatingBadgeGoal />

            {/* Phone */}
            <div
              className="animate-floatSlow"
              style={{ position: "relative", zIndex: 1 }}
            >
              <PhoneMock />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "60px" }}
        >
          <path
            d="M0,60 C360,20 1080,20 1440,60 L1440,60 L0,60Z"
            fill="var(--bg)"
          />
        </svg>
      </div>
    </section>
  );
}
