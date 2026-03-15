"use client";

import { useState } from "react";

export default function CTA() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ background: "#1B4332" }}>
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(201,168,76,0.6) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full pointer-events-none opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(64,145,108,0.5) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div className="label-gold mb-6">Start for free</div>
        <h2
          className="font-display text-4xl md:text-6xl font-semibold mb-6 leading-tight"
          style={{ color: "#FFFBF5" }}
        >
          Your brand system,
          <br />
          <span className="italic" style={{ color: "#E2C97E" }}>
            ready in 60 seconds.
          </span>
        </h2>
        <p
          className="text-lg md:text-xl mb-10 leading-relaxed"
          style={{ color: "rgba(255,251,245,0.75)" }}
        >
          3 free generations every month. No credit card. No agency fees.
          <br />
          Just a complete brand system, shipped.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="#"
            className="px-8 py-4 rounded-full font-semibold text-base transition-all duration-300"
            style={{
              background: "#C9A84C",
              color: "#1B4332",
              boxShadow: hovered
                ? "0 8px 32px rgba(201,168,76,0.5)"
                : "0 2px 8px rgba(201,168,76,0.2)",
              transform: hovered ? "translateY(-2px) scale(1.02)" : "translateY(0) scale(1)",
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            Generate your first brand →
          </a>
          <a
            href="#modes"
            className="px-8 py-4 rounded-full font-semibold text-base transition-all duration-200"
            style={{
              background: "rgba(255,251,245,0.08)",
              color: "#FFFBF5",
              border: "1.5px solid rgba(255,251,245,0.15)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,251,245,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,251,245,0.08)";
            }}
          >
            See all 3 modes
          </a>
        </div>

        {/* Trust row */}
        <div
          className="flex flex-wrap items-center justify-center gap-6 text-sm"
          style={{ color: "rgba(255,251,245,0.45)" }}
        >
          {[
            "✓ Free tier — 3 brands/mo",
            "✓ API key stays in your browser",
            "✓ No design software required",
            "✓ Cancel anytime",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
