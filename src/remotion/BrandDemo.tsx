import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

/* ─────────────────────────────────────────────────
   BrandDemo — animated sequence showing:
   Frame 0-30:   Input form fills in
   Frame 30-60:  "Generating..." pulse
   Frame 60-120: Brand output cards appear one by one
───────────────────────────────────────────────── */

const FOREST = "#1B4332";
const GOLD   = "#C9A84C";
const CREAM  = "#FFFBF5";

export const BrandDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inputOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const inputSlide   = interpolate(frame, [0, 20], [20, 0], { extrapolateRight: "clamp" });

  const spinnerOpacity = interpolate(frame, [25, 35, 55, 65], [0, 1, 1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: CREAM, fontFamily: "'DM Sans', sans-serif" }}>
      {/* Input phase */}
      <Sequence from={0} durationInFrames={35}>
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 40,
          }}
        >
          <div
            style={{
              opacity: inputOpacity,
              transform: `translateY(${inputSlide}px)`,
              background: "#F5EFE6",
              borderRadius: 16,
              padding: "28px 32px",
              width: "100%",
              maxWidth: 460,
              border: "1px solid rgba(27,67,50,0.10)",
              boxShadow: "0 8px 32px rgba(27,67,50,0.10)",
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: GOLD, marginBottom: 16 }}>
              Generate Mode
            </div>
            <InputRow label="Product" value="Launchpad SaaS" frame={frame} delay={5} />
            <InputRow label="Description" value="Project tracker for indie makers" frame={frame} delay={10} />
            <InputRow label="Vibe" value="Warm & Clean" frame={frame} delay={15} />
            <div style={{ marginTop: 20, background: FOREST, borderRadius: 12, padding: "12px 20px", textAlign: "center", color: CREAM, fontSize: 14, fontWeight: 600 }}>
              ⚡ Generate brand system
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Generating spinner */}
      <Sequence from={28} durationInFrames={40}>
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ opacity: spinnerOpacity, textAlign: "center" }}>
            <SpinnerRing frame={frame} />
            <div style={{ marginTop: 16, fontSize: 14, fontWeight: 500, color: "#4A5568" }}>
              Generating your brand system...
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Output cards */}
      <Sequence from={62}>
        <OutputCards frame={frame} fps={fps} />
      </Sequence>
    </AbsoluteFill>
  );
};

function InputRow({ label, value, frame, delay }: { label: string; value: string; frame: number; delay: number }) {
  const opacity = interpolate(frame, [delay, delay + 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ marginBottom: 12, opacity }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: GOLD, marginBottom: 4 }}>{label}</div>
      <div style={{ background: CREAM, borderRadius: 10, padding: "8px 14px", fontSize: 13, color: "#1A1A1A", border: "1px solid rgba(27,67,50,0.12)" }}>
        {value}
      </div>
    </div>
  );
}

function SpinnerRing({ frame }: { frame: number }) {
  const rotation = frame * 6; // 6 degrees per frame = 1 revolution per second at 60fps
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" style={{ transform: `rotate(${rotation}deg)` }}>
      <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(27,67,50,0.15)" strokeWidth="3" />
      <path d="M 24 4 A 20 20 0 0 1 44 24" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function OutputCards({ frame, fps }: { frame: number; fps: number }) {
  const cards = [
    { label: "Color Palette", content: <PaletteCard />, delay: 0 },
    { label: "Brand Voice",   content: <VoiceCard />,   delay: 8 },
    { label: "CSS Export",    content: <CSSCard />,      delay: 16 },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, width: "100%" }}>
        {cards.map((card, i) => {
          const s = spring({ frame: frame - card.delay, fps, config: { damping: 14, stiffness: 120 } });
          return (
            <div
              key={i}
              style={{
                background: "#FFFBF5",
                borderRadius: 14,
                padding: 20,
                border: "1px solid rgba(27,67,50,0.10)",
                boxShadow: "0 4px 20px rgba(27,67,50,0.08)",
                opacity: s,
                transform: `scale(${0.85 + s * 0.15}) translateY(${(1 - s) * 20}px)`,
              }}
            >
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: GOLD, marginBottom: 12 }}>
                {card.label}
              </div>
              {card.content}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

function PaletteCard() {
  const colors = ["#1B4332", "#2D6A4F", "#C9A84C", "#FFFBF5", "#1A1A1A", "#9CA3AF"];
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {colors.map((c, i) => (
        <div key={i} style={{ flex: 1, aspectRatio: "1", borderRadius: 8, background: c, border: c === "#FFFBF5" ? "1.5px solid rgba(27,67,50,0.15)" : "none" }} />
      ))}
    </div>
  );
}

function VoiceCard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {["Direct & confident", "Developer-friendly"].map((v) => (
        <div key={v} style={{ fontSize: 11, padding: "5px 10px", borderRadius: 8, background: "rgba(64,145,108,0.10)", color: FOREST }}>
          ✓ {v}
        </div>
      ))}
    </div>
  );
}

function CSSCard() {
  return (
    <div style={{ background: FOREST, borderRadius: 10, padding: "10px 12px", fontSize: 9, fontFamily: "monospace", color: "#E2C97E", lineHeight: 1.8 }}>
      <div>:root {"{"}</div>
      <div style={{ paddingLeft: 12, color: "#FFFBF5" }}>--primary: #1B4332;</div>
      <div style={{ paddingLeft: 12, color: "#FFFBF5" }}>--accent:  #C9A84C;</div>
      <div>{"}"}</div>
    </div>
  );
}
