"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

// Lazy-load the Remotion player to avoid SSR issues
const Player = dynamic(
  () => import("@remotion/player").then((m) => m.Player),
  { ssr: false }
);

// Lazy-load the composition
const BrandDemoLazy = dynamic(
  () => import("../../remotion/BrandDemo").then((m) => m.BrandDemo),
  { ssr: false }
);

export default function AnimatedDemo() {
  return (
    <section className="py-16 md:py-24 overflow-hidden" style={{ background: "#F5EFE6" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-10 reveal">
          <div className="label-gold mb-3">Live preview</div>
          <h2
            className="font-display text-3xl md:text-5xl font-semibold"
            style={{ color: "#1B4332" }}
          >
            Watch it generate.
          </h2>
          <p className="text-base mt-3 max-w-lg mx-auto" style={{ color: "#4A5568" }}>
            From input form to complete brand output — in under 5 seconds.
          </p>
        </div>

        <div
          className="reveal rounded-2xl overflow-hidden mx-auto"
          style={{
            boxShadow: "0 24px 80px rgba(27,67,50,0.14)",
            border: "1px solid rgba(27,67,50,0.10)",
            maxWidth: "720px",
          }}
        >
          <Suspense
            fallback={
              <div
                className="flex items-center justify-center"
                style={{ height: "400px", background: "#1B4332", color: "rgba(255,251,245,0.4)", fontSize: "14px" }}
              >
                Loading demo...
              </div>
            }
          >
            <Player
              component={BrandDemoLazy as React.ComponentType<Record<string, unknown>>}
              durationInFrames={150}
              compositionWidth={900}
              compositionHeight={500}
              fps={30}
              style={{ width: "100%", borderRadius: "1rem" }}
              controls
              loop
              autoPlay
            />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
