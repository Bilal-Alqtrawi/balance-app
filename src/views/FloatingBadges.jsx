import { Bot, Goal } from "lucide-react";
import { memo } from "react";

const FloatingBadgeAI = memo(() => (
  <div className="absolute top-4 -left-4 z-10 glass rounded-2xl px-3 py-2 animate-float shadow-card">
    <div className="flex items-center gap-2">
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
        style={{ background: "rgba(13,155,110,0.2)" }}
      >
        <Bot />
      </div>
      <div>
        <p
          className="text-xs font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          AI Insight
        </p>
        <p className="text-xs" style={{ color: "var(--tharwa-green-light)" }}>
          وفّر 12% أكثر
        </p>
      </div>
    </div>
  </div>
));

FloatingBadgeAI.displayName = "FloatingBadgeAI";

const FloatingBadgeGoal = memo(() => (
  <div className="absolute bottom-16 -right-4 z-10 glass rounded-2xl px-3 py-2 animate-float delay-300 shadow-card">
    <div className="flex items-center gap-2">
      <span className="text-xl">
        <Goal />
      </span>
      <div>
        <p
          className="text-xs font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          هدف الادخار
        </p>
        <div
          className="w-24 h-1.5 rounded-full mt-1"
          style={{ background: "var(--border)" }}
        >
          <div
            className="h-1.5 rounded-full w-[72%]"
            style={{
              background: "linear-gradient(90deg,#0d9b6e,#34d399)",
            }}
          />
        </div>
      </div>
    </div>
  </div>
));

FloatingBadgeGoal.displayName = "FloatingBadgeGoal";

export { FloatingBadgeAI, FloatingBadgeGoal };
