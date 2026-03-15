"use client";

import { useState, useEffect } from "react";

const PALETTE = [
  { name: "Forest",      hex: "#1B4332", role: "Primary" },
  { name: "Forest L",   hex: "#2D6A4F", role: "Hover" },
  { name: "Gold",        hex: "#C9A84C", role: "Accent" },
  { name: "Cream",       hex: "#FFFBF5", role: "Background" },
  { name: "Charcoal",   hex: "#1A1A1A", role: "Text" },
  { name: "Muted",       hex: "#9CA3AF", role: "Secondary" },
];

const VOICE_IS = [
  "Direct and confident",
  "Developer-friendly",
  "Strategically minimal",
];
const VOICE_ISNT = [
  "Buzzword-heavy",
  "Overly playful",
  "Corporate-generic",
];

const CSS_SNIPPET = `:root {
  --color-primary: #1B4332;
  --color-accent:  #C9A84C;
  --color-bg:      #FFFBF5;
  --font-display:  'Cormorant Garamond';
  --font-body:     'DM Sans';
}`;

export function BrandOutputPreview() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);
  const [hoverSwatch, setHoverSwatch] = useState<number | null>(null);

  const tabs = ["Palette", "Voice", "CSS Export"];

  const handleCopy = () => {
    navigator.clipboard.writeText(CSS_SNIPPET).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="relative mx-auto rounded-2xl overflow-hidden"
      style={{
        maxWidth: "860px",
        background: "#F5EFE6",
        border: "1px solid rgba(27,67,50,0.10)",
        boxShadow: "0 24px 80px rgba(27,67,50,0.12), 0 4px 16px rgba(27,67,50,0.08)",
      }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-3 px-4 py-3 border-b"
        style={{ background: "#FFFBF5", borderColor: "rgba(27,67,50,0.08)" }}
      >
        <div className="flex gap-1.5">
          {["#FF6058", "#FFBD2E", "#28C940"].map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div
          className="flex-1 mx-4 px-3 py-1 rounded-md text-xs"
          style={{
            background: "#F5EFE6",
            color: "#9CA3AF",
            fontFamily: "var(--font-dm-mono, monospace)",
          }}
        >
          brandforge.app/generate
        </div>
        <div
          className="text-xs px-2 py-0.5 rounded-full"
          style={{ background: "rgba(64,145,108,0.12)", color: "#40916C" }}
        >
          ✓ Generated
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="label-gold mb-1">Brand System · Generated</div>
            <h3
              className="font-display text-3xl font-semibold"
              style={{ color: "#1B4332" }}
            >
              Launchpad SaaS
            </h3>
            <p className="text-sm mt-1" style={{ color: "#4A5568" }}>
              Productivity tool for indie makers · Warm &amp; Clean vibe
            </p>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: "#1B4332" }}
          >
            🚀
          </div>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 p-1 rounded-xl mb-6 w-fit"
          style={{ background: "rgba(27,67,50,0.06)" }}
        >
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                background: activeTab === i ? "#1B4332" : "transparent",
                color: activeTab === i ? "#FFFBF5" : "#4A5568",
                boxShadow: activeTab === i ? "0 2px 8px rgba(27,67,50,0.2)" : "none",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ minHeight: "180px" }}>
          {/* Palette */}
          {activeTab === 0 && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {PALETTE.map((swatch, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-2 cursor-pointer group"
                  onMouseEnter={() => setHoverSwatch(i)}
                  onMouseLeave={() => setHoverSwatch(null)}
                  onClick={() => navigator.clipboard.writeText(swatch.hex).catch(() => {})}
                >
                  <div
                    className="w-full aspect-square rounded-xl transition-all duration-300 relative overflow-hidden"
                    style={{
                      background: swatch.hex,
                      border:
                        swatch.hex === "#FFFBF5"
                          ? "1.5px solid rgba(27,67,50,0.15)"
                          : "none",
                      transform: hoverSwatch === i ? "scale(1.08) translateY(-2px)" : "scale(1)",
                      boxShadow:
                        hoverSwatch === i
                          ? `0 8px 24px ${swatch.hex}55`
                          : "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                  >
                    {hoverSwatch === i && (
                      <div
                        className="absolute inset-0 flex items-center justify-center text-xs font-mono rounded-xl"
                        style={{
                          background: "rgba(0,0,0,0.5)",
                          color: "#fff",
                          fontSize: "0.6rem",
                        }}
                      >
                        Copy
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-semibold truncate" style={{ color: "#1A1A1A" }}>
                      {swatch.name}
                    </div>
                    <div
                      className="font-mono"
                      style={{ fontSize: "0.6rem", color: "#9CA3AF" }}
                    >
                      {swatch.hex}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Voice */}
          {activeTab === 1 && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="label-gold mb-3" style={{ fontSize: "0.65rem" }}>
                  It is
                </div>
                <div className="flex flex-col gap-2">
                  {VOICE_IS.map((v, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm"
                      style={{ background: "rgba(64,145,108,0.08)", color: "#1B4332" }}
                    >
                      <span style={{ color: "#40916C" }}>✓</span>
                      {v}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="label-gold mb-3" style={{ fontSize: "0.65rem" }}>
                  It&apos;s not
                </div>
                <div className="flex flex-col gap-2">
                  {VOICE_ISNT.map((v, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm"
                      style={{ background: "rgba(201,168,76,0.08)", color: "#4A5568" }}
                    >
                      <span style={{ color: "#C9A84C" }}>✕</span>
                      {v}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CSS */}
          {activeTab === 2 && (
            <div className="relative">
              <pre
                className="rounded-xl p-4 text-sm leading-relaxed overflow-x-auto"
                style={{
                  background: "#1B4332",
                  color: "#E2C97E",
                  fontFamily: "var(--font-dm-mono, monospace)",
                  fontSize: "0.8rem",
                }}
              >
                <code>{CSS_SNIPPET}</code>
              </pre>
              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200"
                style={{
                  background: copied ? "rgba(64,145,108,0.9)" : "rgba(255,255,255,0.15)",
                  color: "#FFFBF5",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                {copied ? "✓ Copied!" : "Copy"}
              </button>
            </div>
          )}
        </div>

        {/* Footer strip */}
        <div
          className="flex items-center justify-between mt-6 pt-4 border-t"
          style={{ borderColor: "rgba(27,67,50,0.08)" }}
        >
          <div className="flex items-center gap-3">
            {["Cormorant Garamond", "DM Sans"].map((f, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-full"
                style={{ background: "rgba(27,67,50,0.06)", color: "#4A5568" }}
              >
                {f}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: "#9CA3AF" }}>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#40916C" }}
            />
            Generated in 4.2s
          </div>
        </div>
      </div>
    </div>
  );
}
