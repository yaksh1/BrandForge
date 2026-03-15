"use client";

import { useState } from "react";

const MODES = [
  {
    id: "generate",
    icon: "✦",
    label: "Generate",
    tagline: "From a description",
    description:
      "Describe your product, pick a vibe, and let Claude build your complete brand system from scratch.",
    demo: <GenerateDemo />,
    badge: "Most popular",
  },
  {
    id: "extract",
    icon: "⌖",
    label: "Extract URL",
    tagline: "From any website",
    description:
      "Paste a URL you admire — Linear, Stripe, Vercel — and adapt that design language for your product.",
    demo: <ExtractDemo />,
  },
  {
    id: "screenshot",
    icon: "◈",
    label: "Screenshot",
    tagline: "From any image",
    description:
      "Upload a screenshot and Claude Vision reverse-engineers every design decision: colors, fonts, spacing, tone.",
    demo: <ScreenshotDemo />,
    badge: "Claude Vision",
  },
];

export default function Modes() {
  const [active, setActive] = useState(0);

  return (
    <section id="modes" className="py-24 md:py-32" style={{ background: "#FFFBF5" }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="label-gold mb-4">Three ways to build</div>
          <h2
            className="font-display text-4xl md:text-6xl font-semibold mb-4"
            style={{ color: "#1B4332" }}
          >
            Start from anywhere.
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#4A5568" }}>
            One structured output. Same CSS variables, same voice, same kit — regardless of how you start.
          </p>
        </div>

        <div className="reveal">
          {/* Mode tabs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8 justify-center">
            {MODES.map((mode, i) => (
              <ModeTab
                key={mode.id}
                mode={mode}
                active={active === i}
                onClick={() => setActive(i)}
              />
            ))}
          </div>

          {/* Demo panel */}
          <div
            className="rounded-2xl overflow-hidden transition-all duration-500"
            style={{
              background: "#F5EFE6",
              border: "1px solid rgba(27,67,50,0.10)",
              boxShadow: "0 16px 60px rgba(27,67,50,0.10)",
              minHeight: "400px",
            }}
          >
            {/* Panel header */}
            <div
              className="flex items-center gap-4 px-6 py-4 border-b"
              style={{ background: "#FFFBF5", borderColor: "rgba(27,67,50,0.08)" }}
            >
              <div className="flex gap-1.5">
                {["#FF6058", "#FFBD2E", "#28C940"].map((c, i) => (
                  <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span style={{ color: "#C9A84C", fontSize: "1rem" }}>
                  {MODES[active].icon}
                </span>
                <span className="text-sm font-medium" style={{ color: "#1B4332" }}>
                  Mode: {MODES[active].label}
                </span>
              </div>
              <div className="ml-auto">
                <span
                  className="text-xs px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(27,67,50,0.06)", color: "#4A5568" }}
                >
                  {MODES[active].tagline}
                </span>
              </div>
            </div>

            {/* Demo content */}
            <div
              className="p-6 md:p-8"
              key={active}
              style={{
                animation: "fadeIn 0.4s cubic-bezier(0.16,1,0.3,1) both",
              }}
            >
              {MODES[active].demo}
            </div>
          </div>

          {/* Description */}
          <p
            className="text-center mt-6 text-base"
            style={{ color: "#4A5568" }}
          >
            {MODES[active].description}
          </p>
        </div>
      </div>
    </section>
  );
}

function ModeTab({
  mode,
  active,
  onClick,
}: {
  mode: (typeof MODES)[0];
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="relative flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-300 text-left"
      style={{
        background: active ? "#1B4332" : "rgba(27,67,50,0.04)",
        border: `1.5px solid ${active ? "#1B4332" : "rgba(27,67,50,0.10)"}`,
        color: active ? "#FFFBF5" : "#4A5568",
        transform: active ? "scale(1.02)" : "scale(1)",
        boxShadow: active ? "0 4px 20px rgba(27,67,50,0.2)" : "none",
      }}
    >
      <span
        className="text-lg"
        style={{ color: active ? "#C9A84C" : "#40916C" }}
      >
        {mode.icon}
      </span>
      <div>
        <div className="font-semibold text-sm">{mode.label}</div>
        <div
          className="text-xs"
          style={{ color: active ? "rgba(255,251,245,0.7)" : "#9CA3AF" }}
        >
          {mode.tagline}
        </div>
      </div>
      {mode.badge && (
        <span
          className="ml-2 text-xs px-2 py-0.5 rounded-full font-semibold"
          style={{ background: "#C9A84C", color: "#1B4332" }}
        >
          {mode.badge}
        </span>
      )}
    </button>
  );
}

/* ── Generate Demo ────────────────────────────── */
function GenerateDemo() {
  const VIBES = [
    "Warm & Clean",
    "Dark & Premium",
    "Bold & Energetic",
    "Minimal & Serious",
    "Playful & Friendly",
    "Luxury & Refined",
    "Technical & Precise",
    "Organic & Human",
  ];
  const [selectedVibe, setSelectedVibe] = useState(0);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex flex-col gap-5">
        <FormField label="Product name" value="Launchpad" />
        <FormField label="One-line description" value="Project tracker for indie makers" />
        <div>
          <div className="label-gold mb-3" style={{ fontSize: "0.65rem" }}>Vibe direction</div>
          <div className="grid grid-cols-2 gap-2">
            {VIBES.map((vibe, i) => (
              <button
                key={i}
                onClick={() => setSelectedVibe(i)}
                className="px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 text-left"
                style={{
                  background:
                    selectedVibe === i ? "#1B4332" : "rgba(27,67,50,0.05)",
                  color: selectedVibe === i ? "#FFFBF5" : "#4A5568",
                  border: `1px solid ${selectedVibe === i ? "#1B4332" : "rgba(27,67,50,0.10)"}`,
                }}
              >
                {vibe}
              </button>
            ))}
          </div>
        </div>
        <button
          className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300"
          style={{
            background: "#1B4332",
            color: "#FFFBF5",
            boxShadow: "0 4px 16px rgba(27,67,50,0.25)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#2D6A4F";
            (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "#1B4332";
            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
          }}
        >
          ⚡ Generate brand system
        </button>
      </div>
      <OutputHint />
    </div>
  );
}

/* ── Extract Demo ────────────────────────────── */
function ExtractDemo() {
  const EXAMPLES = ["linear.app", "stripe.com", "vercel.com", "resend.com"];
  const [selected, setSelected] = useState(0);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex flex-col gap-5">
        <div>
          <div className="label-gold mb-2" style={{ fontSize: "0.65rem" }}>URL to extract from</div>
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-xl border"
            style={{
              background: "#FFFBF5",
              borderColor: "rgba(27,67,50,0.15)",
            }}
          >
            <span style={{ color: "#40916C" }}>🔗</span>
            <span
              className="text-sm font-mono"
              style={{ color: "#1B4332" }}
            >
              https://{EXAMPLES[selected]}
            </span>
          </div>
          <div className="flex gap-2 mt-2 flex-wrap">
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className="text-xs px-2.5 py-1 rounded-full transition-all duration-200"
                style={{
                  background: selected === i ? "rgba(27,67,50,0.1)" : "transparent",
                  color: selected === i ? "#1B4332" : "#9CA3AF",
                  border: `1px solid ${selected === i ? "rgba(27,67,50,0.2)" : "rgba(0,0,0,0.08)"}`,
                }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
        <FormField label="Adapt this style for..." value="My invoicing SaaS" />
        <FormField label="What do you love about it?" value="Clean, developer-focused" />
        <button
          className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "#1B4332", color: "#FFFBF5" }}
        >
          ⌖ Extract &amp; adapt
        </button>
      </div>
      <OutputHint />
    </div>
  );
}

/* ── Screenshot Demo ─────────────────────────── */
function ScreenshotDemo() {
  const [dragging, setDragging] = useState(false);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex flex-col gap-5">
        <div>
          <div className="label-gold mb-2" style={{ fontSize: "0.65rem" }}>Upload screenshot</div>
          <div
            className="rounded-xl p-8 flex flex-col items-center justify-center gap-3 transition-all duration-200"
            style={{
              border: `2px dashed ${dragging ? "#40916C" : "rgba(27,67,50,0.2)"}`,
              background: dragging ? "rgba(27,67,50,0.04)" : "#FFFBF5",
              minHeight: "120px",
            }}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
          >
            <span className="text-3xl">📸</span>
            <div className="text-center">
              <div className="text-sm font-medium" style={{ color: "#1B4332" }}>
                Drop screenshot here
              </div>
              <div className="text-xs mt-1" style={{ color: "#9CA3AF" }}>
                PNG, JPG, WebP · max 10MB
              </div>
            </div>
          </div>
        </div>
        <FormField label="What catches your eye?" value="The spacing and card design" />
        <FormField label="Adapt for my product" value="SaaS analytics dashboard" />
        <button
          className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "#1B4332", color: "#FFFBF5" }}
        >
          ◈ Analyze &amp; extract
        </button>
      </div>
      <OutputHint />
    </div>
  );
}

/* ── Shared sub-components ───────────────────── */
function FormField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="label-gold mb-1.5" style={{ fontSize: "0.65rem" }}>{label}</div>
      <div
        className="px-4 py-2.5 rounded-xl border text-sm"
        style={{
          background: "#FFFBF5",
          borderColor: "rgba(27,67,50,0.15)",
          color: "#1A1A1A",
        }}
      >
        {value}
        <span
          className="ml-0.5 inline-block w-0.5 h-4 align-middle"
          style={{
            background: "#1B4332",
            animation: "blink 1s step-end infinite",
          }}
        />
      </div>
    </div>
  );
}

function OutputHint() {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3"
      style={{
        background: "rgba(27,67,50,0.04)",
        border: "1px solid rgba(27,67,50,0.08)",
      }}
    >
      <div className="label-gold" style={{ fontSize: "0.65rem" }}>Output preview</div>
      <div className="flex gap-2 flex-wrap">
        {["6 colors", "2 fonts", "Brand voice", "CSS vars", "Copy specimens", "Principles"].map(
          (tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{ background: "rgba(27,67,50,0.08)", color: "#1B4332" }}
            >
              {tag}
            </span>
          )
        )}
      </div>
      <div
        className="rounded-lg px-3 py-2 font-mono text-xs leading-relaxed"
        style={{ background: "#1B4332", color: "#E2C97E" }}
      >
        <div style={{ color: "#40916C" }}>// Generating brand...</div>
        <div>palette: resolving tokens</div>
        <div>voice: calibrating tone</div>
        <div>css: building :root vars</div>
        <div style={{ color: "#C9A84C" }}>✓ Ready in 4.2s</div>
      </div>
      <p className="text-xs" style={{ color: "#9CA3AF" }}>
        All 3 modes produce identical structured output. Same CSS, same voice, same kit.
      </p>
    </div>
  );
}
