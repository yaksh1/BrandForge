"use client";

import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: "<60s",   label: "Average generation time" },
  { value: "3 modes",label: "Generate, URL, Screenshot" },
  { value: "$0.006", label: "Cost per generation" },
];

export default function SocialProof() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28" style={{ background: "#FFFBF5" }}>
      <div className="max-w-4xl mx-auto px-6 text-center" ref={ref}>
        {/* Eyebrow */}
        <div
          className="label-gold mb-8"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          Built for builders
        </div>

        {/* Quote */}
        <blockquote
          className="font-display text-3xl md:text-5xl font-semibold leading-snug mb-14"
          style={{
            color: "#1B4332",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          &ldquo;I pasted Stripe.com and got a brand
          <br className="hidden md:block" />
          &nbsp;for my invoicing tool.&rdquo;
        </blockquote>

        {/* Divider */}
        <div
          className="flex items-center justify-center gap-4 mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.5s 0.25s",
          }}
        >
          <div className="h-px flex-1 max-w-24" style={{ background: "rgba(27,67,50,0.12)" }} />
          <span style={{ color: "#C9A84C", fontSize: "0.75rem" }}>⬥</span>
          <div className="h-px flex-1 max-w-24" style={{ background: "rgba(27,67,50,0.12)" }} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 md:gap-16">
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(16px)",
                transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.1}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.1}s`,
              }}
            >
              <div
                className="font-display text-4xl md:text-5xl font-semibold mb-1"
                style={{ color: "#1B4332" }}
              >
                {stat.value}
              </div>
              <div
                className="text-sm"
                style={{ color: "#9CA3AF" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
