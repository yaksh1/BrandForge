"use client";

import { useRef, useEffect, useState } from "react";

const ROWS = [
  { feature: "Generate from description",   bf: true,  looka: true,  brandmark: true,  zoviz: false, brandfst: false },
  { feature: "Extract from URL",            bf: true,  looka: false, brandmark: false, zoviz: "partial", brandfst: true },
  { feature: "Extract from screenshot",     bf: true,  looka: false, brandmark: false, zoviz: false, brandfst: false },
  { feature: "Brand voice (is/isn't)",      bf: true,  looka: false, brandmark: false, zoviz: false, brandfst: false },
  { feature: "Tone dimension sliders",      bf: true,  looka: false, brandmark: false, zoviz: false, brandfst: false },
  { feature: "Design principles",           bf: true,  looka: false, brandmark: false, zoviz: false, brandfst: false },
  { feature: "Copy specimens / headlines",  bf: true,  looka: false, brandmark: false, zoviz: false, brandfst: false },
  { feature: "CSS variables export",        bf: true,  looka: false, brandmark: false, zoviz: false, brandfst: false },
  { feature: "Logo / image assets",         bf: false, looka: true,  brandmark: true,  zoviz: true,  brandfst: false },
  { feature: "Startup-friendly price",      bf: true,  looka: false, brandmark: true,  zoviz: true,  brandfst: true  },
];

const COLS = [
  { key: "bf",       label: "BrandForge", highlight: true },
  { key: "looka",    label: "Looka",      highlight: false },
  { key: "brandmark",label: "Brandmark",  highlight: false },
  { key: "zoviz",    label: "Zoviz",      highlight: false },
  { key: "brandfst", label: "BrandFast",  highlight: false },
];

function Cell({ val }: { val: boolean | string }) {
  if (val === "partial") {
    return <span className="text-sm" title="Partial">〜</span>;
  }
  return val ? (
    <span className="text-base" style={{ color: "#40916C" }}>✓</span>
  ) : (
    <span className="text-base" style={{ color: "#D1D5DB" }}>✕</span>
  );
}

export default function Comparison() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32" style={{ background: "#FFFBF5" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12 reveal">
          <div className="label-gold mb-4">The gap nobody filled</div>
          <h2
            className="font-display text-4xl md:text-5xl font-semibold mb-4"
            style={{ color: "#1B4332" }}
          >
            Logo makers vs brand systems.
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#4A5568" }}>
            Every competitor builds the visual kit. Nobody builds the strategic layer developers actually ship.
          </p>
        </div>

        <div
          ref={ref}
          className="rounded-2xl overflow-hidden transition-all duration-700"
          style={{
            border: "1px solid rgba(27,67,50,0.10)",
            boxShadow: "0 8px 40px rgba(27,67,50,0.08)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "#1B4332" }}>
                <th
                  className="text-left px-5 py-4 font-medium"
                  style={{ color: "rgba(255,251,245,0.7)", width: "35%" }}
                >
                  Feature
                </th>
                {COLS.map((col) => (
                  <th
                    key={col.key}
                    className="px-3 py-4 text-center font-semibold text-sm"
                    style={{
                      color: col.highlight ? "#C9A84C" : "rgba(255,251,245,0.7)",
                      background: col.highlight ? "rgba(201,168,76,0.12)" : undefined,
                    }}
                  >
                    {col.label}
                    {col.highlight && (
                      <div
                        className="text-xs font-normal mt-0.5"
                        style={{ color: "rgba(226,201,126,0.7)" }}
                      >
                        ← you&apos;re here
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={i}
                  style={{
                    background:
                      i % 2 === 0 ? "#FFFBF5" : "#F5EFE6",
                    borderBottom: "1px solid rgba(27,67,50,0.05)",
                  }}
                >
                  <td
                    className="px-5 py-3.5 font-medium"
                    style={{ color: "#1A1A1A" }}
                  >
                    {row.feature}
                  </td>
                  {COLS.map((col) => (
                    <td
                      key={col.key}
                      className="px-3 py-3.5 text-center"
                      style={{
                        background: col.highlight
                          ? "rgba(27,67,50,0.03)"
                          : undefined,
                      }}
                    >
                      <Cell val={row[col.key as keyof typeof row] as boolean | string} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Positioning quote */}
        <div className="mt-10 text-center reveal">
          <blockquote
            className="font-display text-2xl md:text-3xl italic max-w-2xl mx-auto"
            style={{ color: "#1B4332" }}
          >
            &ldquo;The brand system your developer needs — not the logo kit you&apos;ll never use.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
