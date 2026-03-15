"use client";

import { useState } from "react";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Prove the value before you commit.",
    cta: "Start free",
    ctaStyle: "outline",
    features: [
      "3 brand generations / month",
      "Generate mode only",
      "6-color palette + fonts",
      "BrandForge watermark",
      "No saved history",
    ],
    limitations: ["URL Extract mode", "Screenshot mode", "CSS export", "Brand history"],
  },
  {
    name: "Pro",
    price: "$12",
    period: "/mo",
    description: "For founders who are building.",
    cta: "Start Pro",
    ctaStyle: "primary",
    badge: "Most popular",
    features: [
      "Unlimited generations",
      "All 3 modes (Generate, URL, Screenshot)",
      "Full CSS export + design tokens",
      "Brand history (last 50)",
      "No watermark",
      "Regenerate unlimited times",
    ],
    limitations: [],
  },
  {
    name: "Agency",
    price: "$39",
    period: "/mo",
    description: "For studios working with clients.",
    cta: "Start Agency",
    ctaStyle: "outline",
    features: [
      "Everything in Pro",
      "10 client workspaces",
      "Shareable brand output links",
      "White-label CSS var prefix",
      "Priority support",
    ],
    limitations: [],
  },
];

export default function Pricing() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-24 md:py-32" style={{ background: "#F5EFE6" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="label-gold mb-4">Pricing</div>
          <h2
            className="font-display text-4xl md:text-6xl font-semibold mb-4"
            style={{ color: "#1B4332" }}
          >
            Simple. Honest.
            <br />
            <span className="italic">Worth every dollar.</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#4A5568" }}>
            Start free and upgrade when you need more. No hidden fees, no agency markup.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <PricingCard
              key={i}
              plan={plan}
              highlighted={i === 1}
              hovered={hovered === i}
              onHover={() => setHovered(i)}
              onLeave={() => setHovered(null)}
              delay={i * 80}
            />
          ))}
        </div>

        {/* Unit economics note */}
        <p
          className="text-center text-sm mt-10 reveal"
          style={{ color: "#9CA3AF" }}
        >
          API costs ~$0.005/generation. Pro gross margin is ~97%.
          Your Claude API key, stored locally — we never touch it.
        </p>
      </div>
    </section>
  );
}

function PricingCard({
  plan,
  highlighted,
  hovered,
  onHover,
  onLeave,
  delay,
}: {
  plan: (typeof PLANS)[0];
  highlighted: boolean;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  delay: number;
}) {
  return (
    <div
      className="reveal rounded-2xl p-7 flex flex-col relative overflow-hidden cursor-default"
      style={{
        background: highlighted ? "#1B4332" : "#FFFBF5",
        border: `1.5px solid ${highlighted ? "#1B4332" : "rgba(27,67,50,0.10)"}`,
        boxShadow: hovered
          ? highlighted
            ? "0 20px 60px rgba(27,67,50,0.35)"
            : "0 12px 40px rgba(27,67,50,0.12)"
          : highlighted
          ? "0 8px 32px rgba(27,67,50,0.25)"
          : "0 2px 12px rgba(27,67,50,0.06)",
        transform: hovered ? "translateY(-4px) scale(1.01)" : "translateY(0) scale(1)",
        transition: `all 0.35s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Badge */}
      {plan.badge && (
        <div
          className="absolute top-5 right-5 text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ background: "#C9A84C", color: "#1B4332" }}
        >
          {plan.badge}
        </div>
      )}

      {/* Plan name */}
      <div
        className="label-gold mb-2"
        style={{ color: highlighted ? "#C9A84C" : "#C9A84C" }}
      >
        {plan.name}
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-2">
        <span
          className="font-display text-5xl font-semibold"
          style={{ color: highlighted ? "#FFFBF5" : "#1B4332" }}
        >
          {plan.price}
        </span>
        <span className="text-sm" style={{ color: highlighted ? "rgba(255,251,245,0.6)" : "#9CA3AF" }}>
          {plan.period}
        </span>
      </div>

      <p
        className="text-sm mb-6"
        style={{ color: highlighted ? "rgba(255,251,245,0.7)" : "#4A5568" }}
      >
        {plan.description}
      </p>

      {/* CTA */}
      <a
        href="#"
        className="block w-full py-3 rounded-xl text-sm font-semibold text-center transition-all duration-200 mb-6"
        style={
          plan.ctaStyle === "primary"
            ? {
                background: "#C9A84C",
                color: "#1B4332",
                boxShadow: hovered ? "0 4px 16px rgba(201,168,76,0.4)" : "none",
              }
            : highlighted
            ? {
                background: "rgba(255,251,245,0.1)",
                color: "#FFFBF5",
                border: "1.5px solid rgba(255,251,245,0.2)",
              }
            : {
                background: "transparent",
                color: "#1B4332",
                border: "1.5px solid rgba(27,67,50,0.2)",
              }
        }
      >
        {plan.cta} →
      </a>

      {/* Features */}
      <div className="flex flex-col gap-2.5 flex-1">
        {plan.features.map((f) => (
          <div key={f} className="flex items-start gap-2.5 text-sm">
            <span style={{ color: highlighted ? "#C9A84C" : "#40916C", flexShrink: 0 }}>✓</span>
            <span style={{ color: highlighted ? "rgba(255,251,245,0.85)" : "#1A1A1A" }}>{f}</span>
          </div>
        ))}
        {plan.limitations.map((f) => (
          <div key={f} className="flex items-start gap-2.5 text-sm opacity-40">
            <span style={{ flexShrink: 0, color: highlighted ? "#FFFBF5" : "#9CA3AF" }}>✕</span>
            <span style={{ color: highlighted ? "rgba(255,251,245,0.6)" : "#9CA3AF" }}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
