"use client";

import { useState, useEffect, useRef } from "react";

const BRANDS = [
  {
    name: "Invoxa",
    emoji: "🧾",
    tagline: "Invoicing SaaS",
    vibe: "Warm & Clean",
    primary: "#B8622A",
    accent: "#4A7C6E",
    bg: "#F5F1EA",
    bgDark: "#1A1612",
    font: "Lora",
    bodyFont: "DM Sans",
    palette: ["#B8622A", "#8C4A1E", "#4A7C6E", "#F5F1EA", "#1C1A17", "#9E9080"],
    voice: ["Calm and reassuring", "Clear, no jargon", "Warmly professional"],
    notVoice: ["Fintech cold", "Overly casual", "Fake urgency"],
    headline: "Send invoices.\nGet paid, effortlessly.",
    taglineText: "Billing that respects your time.",
    css: `--color-primary: #B8622A;\n--color-accent:  #4A7C6E;\n--font-display: 'Lora';\n--font-body:    'DM Sans';`,
  },
  {
    name: "Pulseboard",
    emoji: "📊",
    tagline: "Analytics Dashboard",
    vibe: "Technical & Precise",
    primary: "#3B5BDB",
    accent: "#0C9E6E",
    bg: "#F5F6FF",
    bgDark: "#0d1117",
    font: "Outfit",
    bodyFont: "DM Sans",
    palette: ["#3B5BDB", "#2645C2", "#0C9E6E", "#F5F6FF", "#13151A", "#8896C8"],
    voice: ["Clarity-first", "Founder-empathetic", "Signal over noise"],
    notVoice: ["Enterprise cold", "Vanity-metric-first", "Growth-hacker hype"],
    headline: "Your SaaS metrics,\nalways one glance away.",
    taglineText: "One dashboard. Every number that matters.",
    css: `--color-primary: #3B5BDB;\n--color-accent:  #0C9E6E;\n--font-display: 'Outfit';\n--font-body:    'DM Sans';`,
  },
  {
    name: "Flowdesk",
    emoji: "💬",
    tagline: "Support Helpdesk",
    vibe: "Warm & Minimal",
    primary: "#1B4332",
    accent: "#C9A84C",
    bg: "#FFFBF5",
    bgDark: "#111",
    font: "Cormorant Garamond",
    bodyFont: "DM Sans",
    palette: ["#1B4332", "#2D6A4F", "#C9A84C", "#FFFBF5", "#1A1A1A", "#9CA3AF"],
    voice: ["Warmly efficient", "Calm and responsive", "Quietly expert"],
    notVoice: ["Cold or robotic", "Enterprise cold", "Ticket-focused only"],
    headline: "Close every ticket.\nKeep every customer.",
    taglineText: "Support that scales without burning out.",
    css: `--color-primary: #1B4332;\n--color-accent:  #C9A84C;\n--font-display: 'Cormorant Garamond';\n--font-body:    'DM Sans';`,
  },
];

export default function BrandHub() {
  const [active, setActive] = useState(0);
  const [activeTab, setActiveTab] = useState<"palette"|"voice"|"css">("palette");
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const brand = BRANDS[active];

  const switchBrand = (i: number) => {
    if (i === active) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(i);
      setAnimating(false);
    }, 220);
    resetTimer();
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % BRANDS.length);
        setAnimating(false);
      }, 220);
    }, 3800);
  };

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <section className="py-24 md:py-32 overflow-hidden" style={{ background: "#F5EFE6" }}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-2xl mb-16 reveal">
          <div className="label-gold mb-4">Your brand portfolio</div>
          <h2
            className="font-display font-semibold leading-tight mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", color: "#1B4332" }}
          >
            One system per product.
            <br />
            <em className="font-normal" style={{ color: "#40916C" }}>All in one place.</em>
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: "#4A5568" }}>
            Every brand you generate lives in your BrandForge hub — a dedicated system page for each product with colors, voice, CSS tokens, and copy specimens. Ready to share, export, or remix.
          </p>
        </div>

        {/* Browser mockup */}
        <div
          className="reveal rounded-2xl overflow-hidden transition-all duration-700"
          style={{
            border: `1.5px solid ${brand.primary}22`,
            boxShadow: `0 32px 100px ${brand.primary}18, 0 4px 20px rgba(0,0,0,0.08)`,
            background: "#FFFBF5",
            transition: "border-color 0.5s, box-shadow 0.5s",
          }}
        >
          {/* Chrome bar */}
          <div
            className="flex items-center gap-3 px-5 py-3.5 border-b"
            style={{ background: "#FFFBF5", borderColor: "rgba(27,67,50,0.08)" }}
          >
            <div className="flex gap-1.5 flex-shrink-0">
              {["#FF6058","#FFBD2E","#28C940"].map((c,i) => (
                <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
              ))}
            </div>
            {/* Brand tabs */}
            <div className="flex gap-1 ml-4 flex-1 overflow-x-auto">
              {BRANDS.map((b, i) => (
                <button
                  key={i}
                  onClick={() => switchBrand(i)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0"
                  style={{
                    background: active === i ? b.primary : "rgba(27,67,50,0.05)",
                    color: active === i ? "#fff" : "#9CA3AF",
                    boxShadow: active === i ? `0 2px 8px ${b.primary}44` : "none",
                  }}
                >
                  <span>{b.emoji}</span>
                  {b.name}
                </button>
              ))}
            </div>
            <a
              href="/examples.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200"
              style={{
                background: `${brand.primary}12`,
                color: brand.primary,
                border: `1px solid ${brand.primary}22`,
              }}
            >
              Open full ↗
            </a>
          </div>

          {/* Main content */}
          <div className="grid md:grid-cols-[220px_1fr]">

            {/* Sidebar */}
            <div
              className="border-r p-5 flex flex-col gap-3"
              style={{ borderColor: "rgba(27,67,50,0.06)", background: "#F5EFE6" }}
            >
              <div className="label-gold mb-2" style={{ fontSize: "0.6rem" }}>Your brands</div>
              {BRANDS.map((b, i) => (
                <button
                  key={i}
                  onClick={() => switchBrand(i)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group w-full"
                  style={{
                    background: active === i ? "#FFFBF5" : "transparent",
                    border: `1px solid ${active === i ? b.primary+"30" : "transparent"}`,
                    boxShadow: active === i ? `0 2px 12px ${b.primary}15` : "none",
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-base flex-shrink-0 transition-all duration-200"
                    style={{ background: active === i ? b.primary : "rgba(27,67,50,0.08)" }}
                  >
                    {b.emoji}
                  </div>
                  <div>
                    <div className="text-xs font-semibold" style={{ color: active === i ? "#1A1A1A" : "#4A5568" }}>
                      {b.name}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: "#9CA3AF" }}>{b.tagline}</div>
                  </div>
                  {active === i && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: b.primary }} />
                  )}
                </button>
              ))}

              <div
                className="mt-4 pt-4 border-t"
                style={{ borderColor: "rgba(27,67,50,0.08)" }}
              >
                <button
                  className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all duration-200"
                  style={{
                    background: "rgba(27,67,50,0.06)",
                    color: "#4A5568",
                    border: "1px dashed rgba(27,67,50,0.15)",
                  }}
                >
                  <span style={{ color: "#C9A84C" }}>+</span> New brand
                </button>
              </div>
            </div>

            {/* Brand output panel */}
            <div
              className="p-6 md:p-8 min-h-[440px]"
              style={{
                opacity: animating ? 0 : 1,
                transform: animating ? "translateY(8px)" : "translateY(0)",
                transition: "opacity 0.22s ease, transform 0.22s ease",
              }}
            >
              {/* Brand header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="label-gold mb-1" style={{ fontSize: "0.6rem" }}>
                    {brand.vibe} · Generated
                  </div>
                  <h3
                    className="font-display font-semibold text-2xl mb-1"
                    style={{ color: brand.primary }}
                  >
                    {brand.name}
                  </h3>
                  <p className="text-sm" style={{ color: "#4A5568" }}>{brand.tagline}</p>
                </div>
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${brand.primary}15` }}
                >
                  {brand.emoji}
                </div>
              </div>

              {/* Sub-tabs */}
              <div
                className="flex gap-1 p-1 rounded-xl mb-6 w-fit"
                style={{ background: "rgba(27,67,50,0.05)" }}
              >
                {(["palette","voice","css"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all duration-200"
                    style={{
                      background: activeTab === t ? brand.primary : "transparent",
                      color: activeTab === t ? "#fff" : "#4A5568",
                      boxShadow: activeTab === t ? `0 2px 8px ${brand.primary}33` : "none",
                    }}
                  >
                    {t === "palette" ? "Colors" : t === "voice" ? "Voice" : "CSS Export"}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div style={{ minHeight: "200px" }}>

                {/* Palette */}
                {activeTab === "palette" && (
                  <div>
                    <div className="flex gap-2 mb-4">
                      {brand.palette.map((c, i) => (
                        <div key={i} className="flex flex-col gap-1.5 flex-1">
                          <div
                            className="rounded-xl transition-all duration-300"
                            style={{
                              background: c,
                              aspectRatio: "1",
                              border: c === "#F5F1EA" || c === "#F5F6FF" || c === "#FFFBF5"
                                ? "1.5px solid rgba(0,0,0,0.12)" : "none",
                              boxShadow: `0 4px 16px ${c}44`,
                            }}
                          />
                          <div
                            className="font-mono text-center"
                            style={{ fontSize: "0.55rem", color: "#9CA3AF" }}
                          >
                            {c}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Copy specimen */}
                    <div
                      className="rounded-xl p-4 mt-2"
                      style={{ background: `${brand.primary}08`, border: `1px solid ${brand.primary}14` }}
                    >
                      <div className="label-gold mb-2" style={{ fontSize: "0.55rem" }}>Hero copy specimen</div>
                      <p
                        className="font-display font-semibold leading-tight text-lg"
                        style={{ color: brand.primary, whiteSpace: "pre-line" }}
                      >
                        {brand.headline}
                      </p>
                      <p className="text-xs mt-2" style={{ color: "#4A5568" }}>{brand.taglineText}</p>
                    </div>
                  </div>
                )}

                {/* Voice */}
                {activeTab === "voice" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="label-gold mb-3" style={{ fontSize: "0.6rem" }}>It is</div>
                      <div className="flex flex-col gap-2">
                        {brand.voice.map((v) => (
                          <div
                            key={v}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                            style={{ background: `${brand.accent}12`, color: "#1A1A1A" }}
                          >
                            <span style={{ color: brand.accent, flexShrink: 0 }}>✓</span>
                            {v}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="label-gold mb-3" style={{ fontSize: "0.6rem" }}>It&apos;s not</div>
                      <div className="flex flex-col gap-2">
                        {brand.notVoice.map((v) => (
                          <div
                            key={v}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                            style={{ background: "rgba(27,67,50,0.04)", color: "#4A5568" }}
                          >
                            <span style={{ color: "#C9A84C", flexShrink: 0 }}>✕</span>
                            {v}
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Tone bars */}
                    <div className="col-span-2 mt-2">
                      {[
                        { label: "Warmth",     val: active === 0 ? 82 : active === 1 ? 55 : 70 },
                        { label: "Confidence", val: active === 0 ? 65 : active === 1 ? 85 : 72 },
                        { label: "Formality",  val: active === 0 ? 48 : active === 1 ? 60 : 52 },
                      ].map((t) => (
                        <div key={t.label} className="mb-2.5">
                          <div className="flex justify-between text-xs mb-1">
                            <span style={{ color: "#4A5568" }}>{t.label}</span>
                            <span style={{ color: brand.accent }}>{t.val}%</span>
                          </div>
                          <div className="h-1.5 rounded-full" style={{ background: "rgba(27,67,50,0.08)" }}>
                            <div
                              className="h-1.5 rounded-full transition-all duration-700"
                              style={{
                                width: `${t.val}%`,
                                background: `linear-gradient(90deg, ${brand.primary}, ${brand.accent})`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CSS */}
                {activeTab === "css" && (
                  <div>
                    <pre
                      className="rounded-xl p-5 text-xs leading-loose overflow-x-auto"
                      style={{
                        background: brand.primary,
                        color: "#E2C97E",
                        fontFamily: "var(--font-dm-mono, monospace)",
                      }}
                    >
                      <code>{`:root {\n  ${brand.css}\n}`}</code>
                    </pre>
                    <div className="flex gap-2 mt-4 flex-wrap">
                      {[brand.font, brand.bodyFont, "DM Mono"].map((f) => (
                        <span
                          key={f}
                          className="text-xs px-2.5 py-1 rounded-full"
                          style={{ background: `${brand.primary}10`, color: brand.primary }}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-xs" style={{ color: "#9CA3AF" }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#40916C" }} />
                      Export-ready · kebab-case · one click to copy
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <ProgressBar color={brand.primary} active={active} />
        </div>

        {/* Bottom callout */}
        <div className="grid md:grid-cols-3 gap-4 mt-10 reveal">
          {[
            { icon: "📁", title: "Brand history", desc: "Last 50 generations saved. Revisit, compare, or remix any brand." },
            { icon: "🔗", title: "Shareable link", desc: "Send your brand system to a developer or client. No login required." },
            { icon: "⚙️", title: "CSS in one click", desc: "Copy the full :root block. Drop it in your stylesheet. Done." },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 px-5 py-4 rounded-xl"
              style={{ background: "#FFFBF5", border: "1px solid rgba(27,67,50,0.08)" }}
            >
              <span className="text-xl flex-shrink-0">{item.icon}</span>
              <div>
                <div className="text-sm font-semibold mb-0.5" style={{ color: "#1B4332" }}>{item.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: "#4A5568" }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Auto-cycle progress bar */
function ProgressBar({ color, active }: { color: string; active: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setWidth(0);
    const t = setTimeout(() => setWidth(100), 50);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div style={{ height: "2px", background: "rgba(27,67,50,0.06)" }}>
      <div
        style={{
          height: "2px",
          width: `${width}%`,
          background: color,
          transition: width === 0 ? "none" : "width 3.8s linear",
          opacity: 0.6,
        }}
      />
    </div>
  );
}
