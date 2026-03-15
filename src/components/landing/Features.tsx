"use client";

import { useRef, useEffect, useState } from "react";

const FEATURES = [
  {
    icon: "🎨",
    title: "6-token color palette",
    description:
      "Named semantic tokens with roles — Primary, Hover, Accent, Background, Text, Secondary. CSS variables ready to ship.",
    demo: <PaletteDemo />,
  },
  {
    icon: "✍️",
    title: "Brand voice & tone",
    description:
      "5 'It is' + 5 'It's not' statements. Four tone dimension sliders: warmth, formality, confidence, technical depth.",
    demo: <ToneDemo />,
  },
  {
    icon: "📝",
    title: "Copy specimens",
    description:
      "Hero headline, subheadline, tagline, and eyebrow label. All calibrated to your vibe and category.",
    demo: <CopyDemo />,
  },
  {
    icon: "⚙️",
    title: "CSS variables export",
    description:
      "Complete :root block with kebab-case naming. One click to copy — drop straight into your stylesheet.",
    demo: <CSSDemo />,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32" style={{ background: "#F5EFE6" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <div className="label-gold mb-4">What you get</div>
          <h2
            className="font-display text-4xl md:text-6xl font-semibold mb-4"
            style={{ color: "#1B4332" }}
          >
            Not a logo kit.
            <br />
            <span className="italic">A brand system.</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#4A5568" }}>
            Every generation delivers the strategic layer developers actually ship — the part no competitor has ever built.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {FEATURES.map((f, i) => (
            <FeatureCard key={i} feature={f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  delay,
}: {
  feature: (typeof FEATURES)[0];
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: "#FFFBF5",
        border: "1px solid rgba(27,67,50,0.08)",
        boxShadow: "0 4px 24px rgba(27,67,50,0.06)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      <div className="p-6 flex-1">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: "rgba(27,67,50,0.08)" }}
          >
            {feature.icon}
          </div>
          <h3 className="font-semibold text-base" style={{ color: "#1B4332" }}>
            {feature.title}
          </h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "#4A5568" }}>
          {feature.description}
        </p>
      </div>
      <div
        className="px-6 pb-6"
      >
        {feature.demo}
      </div>
    </div>
  );
}

/* ── Feature Demos ────────────────────────────────── */
function PaletteDemo() {
  const colors = ["#1B4332", "#2D6A4F", "#C9A84C", "#FFFBF5", "#1A1A1A", "#9CA3AF"];
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div className="flex gap-2 mt-3">
      {colors.map((c, i) => (
        <div
          key={i}
          className="flex-1 h-10 rounded-lg cursor-pointer transition-all duration-200"
          style={{
            background: c,
            border: c === "#FFFBF5" ? "1.5px solid rgba(27,67,50,0.15)" : "none",
            transform: hover === i ? "scaleY(1.3)" : "scaleY(1)",
            transformOrigin: "bottom",
            boxShadow: hover === i ? `0 4px 16px ${c}88` : "none",
          }}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
        />
      ))}
    </div>
  );
}

function ToneDemo() {
  const tones = [
    { label: "Warmth",    value: 65 },
    { label: "Formality", value: 55 },
    { label: "Confidence",value: 80 },
    { label: "Technical", value: 45 },
  ];
  return (
    <div className="flex flex-col gap-3 mt-3">
      {tones.map((t) => (
        <div key={t.label}>
          <div className="flex justify-between text-xs mb-1">
            <span style={{ color: "#4A5568" }}>{t.label}</span>
            <span style={{ color: "#C9A84C" }}>{t.value}%</span>
          </div>
          <div className="h-2 rounded-full" style={{ background: "rgba(27,67,50,0.08)" }}>
            <div
              className="h-2 rounded-full transition-all duration-700"
              style={{
                width: `${t.value}%`,
                background: "linear-gradient(90deg, #2D6A4F, #C9A84C)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function CopyDemo() {
  return (
    <div
      className="rounded-xl p-4 mt-3"
      style={{ background: "rgba(27,67,50,0.04)", border: "1px solid rgba(27,67,50,0.08)" }}
    >
      <div className="label-gold mb-2" style={{ fontSize: "0.6rem" }}>Hero section</div>
      <p className="font-display text-xl font-semibold leading-tight mb-1" style={{ color: "#1B4332" }}>
        Ship your brand,
        <br />
        <span className="italic">not just your logo.</span>
      </p>
      <p className="text-xs mt-2" style={{ color: "#4A5568" }}>
        The complete brand system SaaS founders need — without the agency fees.
      </p>
    </div>
  );
}

function CSSDemo() {
  const [copied, setCopied] = useState(false);
  const code = `:root {
  --color-primary: #1B4332;
  --color-accent:  #C9A84C;
  --font-display:  'Cormorant Garamond';
}`;
  return (
    <div className="relative mt-3">
      <pre
        className="rounded-xl p-4 text-xs leading-relaxed overflow-x-auto"
        style={{ background: "#1B4332", color: "#E2C97E", fontFamily: "var(--font-dm-mono, monospace)" }}
      >
        <code>{code}</code>
      </pre>
      <button
        onClick={() => { navigator.clipboard.writeText(code).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
        className="absolute top-2.5 right-2.5 text-xs px-2.5 py-1 rounded-lg transition-all"
        style={{ background: copied ? "rgba(64,145,108,0.9)" : "rgba(255,255,255,0.12)", color: "#FFFBF5" }}
      >
        {copied ? "✓" : "Copy"}
      </button>
    </div>
  );
}
