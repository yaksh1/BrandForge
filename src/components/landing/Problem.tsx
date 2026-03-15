"use client";

export default function Problem() {
  return (
    <section className="py-24 md:py-32" style={{ background: "#FFFBF5" }}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="label-gold mb-5">The problem</div>
          <h2
            className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight"
            style={{ color: "#1B4332" }}
          >
            Logo generators give you assets.
            <br />
            You need a system.
          </h2>
          <p
            className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#4A5568" }}
          >
            Founders waste 4–8 hours on brand decisions they&apos;re unqualified to make.
            Developers copy-paste hex codes with no system. The market has logo makers
            and color extractors — but nothing that delivers the strategic layer.
          </p>
        </div>

        {/* Three columns */}
        <div className="grid md:grid-cols-3 gap-6 reveal">
          {/* Logo Makers */}
          <BucketCard
            label="Logo Makers"
            tools="Looka, Brandmark, Logome.ai"
            items={[
              "Generates logos & asset kits",
              "Template-based, not AI strategy",
              "No voice, no copy, no CSS tokens",
              "$20–80/mo for brand kits",
            ]}
            missing
          />

          {/* Brand Extractors */}
          <BucketCard
            label="Brand Extractors"
            tools="Zoviz, BrandFast, Relevance AI"
            items={[
              "Extracts colors/fonts from sites",
              "Output: logo assets, social templates",
              "No voice, no principles, no CSS",
              "No screenshot input mode",
            ]}
            missing
          />

          {/* BrandForge */}
          <div
            className="rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden"
            style={{
              background: "#1B4332",
              border: "1px solid rgba(201,168,76,0.25)",
              boxShadow: "0 16px 48px rgba(27,67,50,0.25)",
            }}
          >
            {/* Top */}
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(201,168,76,0.2)" }}
              >
                <span style={{ color: "#C9A84C" }}>⚡</span>
              </div>
              <div>
                <div className="font-semibold text-base" style={{ color: "#FFFBF5" }}>
                  BrandForge
                </div>
                <div className="text-xs" style={{ color: "rgba(255,251,245,0.55)" }}>
                  The missing product
                </div>
              </div>
            </div>

            <div
              className="h-px"
              style={{ background: "rgba(255,251,245,0.08)" }}
            />

            <div className="flex flex-col gap-2.5">
              {[
                "Full brand voice & copy",
                "CSS variables, ready to ship",
                "3 modes: Generate, URL, Screenshot",
                "Design principles + tone dimensions",
                "Complete in under 60 seconds",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm">
                  <span className="flex-shrink-0 mt-0.5" style={{ color: "#C9A84C" }}>✓</span>
                  <span style={{ color: "rgba(255,251,245,0.85)" }}>{item}</span>
                </div>
              ))}
            </div>

            <div
              className="mt-auto pt-3 border-t"
              style={{ borderColor: "rgba(255,251,245,0.08)" }}
            >
              <a
                href="#modes"
                className="text-sm font-semibold transition-colors duration-200"
                style={{ color: "#C9A84C" }}
              >
                See how it works →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BucketCard({
  label,
  tools,
  items,
  missing,
}: {
  label: string;
  tools: string;
  items: string[];
  missing?: boolean;
}) {
  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4"
      style={{
        background: "#F5EFE6",
        border: "1px solid rgba(27,67,50,0.08)",
      }}
    >
      <div>
        <div className="font-semibold text-base mb-1" style={{ color: "#1B4332" }}>
          {label}
        </div>
        <div className="text-xs" style={{ color: "#9CA3AF" }}>
          {tools}
        </div>
      </div>

      <div
        className="h-px"
        style={{ background: "rgba(27,67,50,0.08)" }}
      />

      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-2.5 text-sm">
            <span className="flex-shrink-0 mt-0.5" style={{ color: "#D1D5DB" }}>✕</span>
            <span style={{ color: "#4A5568" }}>{item}</span>
          </div>
        ))}
      </div>

      {missing && (
        <div
          className="mt-auto pt-3 border-t text-xs italic"
          style={{
            borderColor: "rgba(27,67,50,0.08)",
            color: "#9CA3AF",
          }}
        >
          Strategic layer missing entirely
        </div>
      )}
    </div>
  );
}
