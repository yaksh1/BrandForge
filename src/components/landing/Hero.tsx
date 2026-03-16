"use client";

import { useEffect, useRef, useState } from "react";
import { BrandOutputPreview } from "./BrandOutputPreview";

const ROTATING_WORDS = ["founders", "makers", "builders", "developers"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);

  // Entrance animation
  useEffect(() => {
    const t = setTimeout(() => setHasEntered(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Word rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
        setVisible(true);
      }, 300);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
      style={{ background: "#FFFBF5" }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(27,67,50,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/4 -left-24 w-96 h-96 rounded-full pointer-events-none opacity-20 animate-float"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.3) 0%, transparent 70%)",
          animationDelay: "0s",
        }}
      />
      <div
        className="absolute bottom-1/4 -right-24 w-80 h-80 rounded-full pointer-events-none opacity-15 animate-float"
        style={{
          background:
            "radial-gradient(circle, rgba(27,67,50,0.25) 0%, transparent 70%)",
          animationDelay: "2s",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-3 mb-8"
            style={{
              opacity: hasEntered ? 1 : 0,
              transform: hasEntered ? "translateY(0)" : "translateY(16px)",
              transition: "all 0.7s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            <span style={{ display: "block", width: "2rem", height: "1px", background: "#C9A84C", opacity: 0.7 }} />
            <span className="label-gold" style={{ fontSize: "0.7rem" }}>AI Brand Generation</span>
            <span style={{ display: "block", width: "2rem", height: "1px", background: "#C9A84C", opacity: 0.7 }} />
          </div>

          {/* Headline */}
          <h1
            className="font-display font-semibold text-center mb-6"
            style={{
              fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
              lineHeight: 1.05,
              opacity: hasEntered ? 1 : 0,
              transform: hasEntered ? "translateY(0)" : "translateY(24px)",
              transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s",
            }}
          >
            Your brand system,
            <br />
            <em style={{ color: "#40916C", fontStyle: "italic", fontWeight: 400 }}>
              beautifully done.
            </em>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{
              color: "#4A5568",
              opacity: hasEntered ? 1 : 0,
              transform: hasEntered ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s",
            }}
          >
            Colors, fonts, voice, copy & CSS variables — generated for SaaS{" "}
            <span
              className="font-semibold transition-all duration-300 inline-block"
              style={{
                color: "#1B4332",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(8px)",
              }}
            >
              {ROTATING_WORDS[wordIndex]}
            </span>{" "}
            in three ways: from a description, URL, or screenshot.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
            style={{
              opacity: hasEntered ? 1 : 0,
              transform: hasEntered ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s",
            }}
          >
            <HeroButton primary href="#modes">
              Generate your brand
              <ArrowRight />
            </HeroButton>
            <HeroButton href="/examples.html" target="_blank">
              See example brands
            </HeroButton>
          </div>

          {/* Social proof */}
          <div
            className="flex items-center justify-center gap-6 text-sm"
            style={{
              color: "#9CA3AF",
              opacity: hasEntered ? 1 : 0,
              transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s",
            }}
          >
            <span className="flex items-center gap-1.5">
              <span style={{ color: "#40916C" }}>✓</span> Free — 3 brands/mo
            </span>
            <span className="hidden sm:block w-px h-3" style={{ background: "#E5E7EB" }} />
            <span className="flex items-center gap-1.5">
              <span style={{ color: "#40916C" }}>✓</span> No credit card required
            </span>
            <span className="hidden sm:block w-px h-3" style={{ background: "#E5E7EB" }} />
            <span className="flex items-center gap-1.5">
              <span style={{ color: "#40916C" }}>✓</span> Your API key, stays local
            </span>
          </div>
        </div>

        {/* Hero Visual — Brand Output Preview */}
        <div
          className="w-full"
          style={{
            opacity: hasEntered ? 1 : 0,
            transform: hasEntered ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.4s",
          }}
        >
          <BrandOutputPreview />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float"
        style={{ color: "#9CA3AF" }}
      >
        <span className="label-gold" style={{ fontSize: "0.65rem", color: "#C9A84C" }}>
          Scroll to explore
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="#C9A84C" strokeWidth="1.5" />
          <rect x="7" y="5" width="2" height="6" rx="1" fill="#C9A84C">
            <animate
              attributeName="y"
              values="5;12;5"
              dur="2s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="1;0;1"
              dur="2s"
              repeatCount="indefinite"
            />
          </rect>
        </svg>
      </div>
    </section>
  );
}

function HeroButton({
  children,
  primary,
  href,
  target,
}: {
  children: React.ReactNode;
  primary?: boolean;
  href?: string;
  target?: string;
}) {
  const [hovered, setHovered] = useState(false);

  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "14px 28px",
    borderRadius: "9999px",
    fontSize: "0.9375rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
    textDecoration: "none",
  };

  const primaryStyle: React.CSSProperties = {
    ...base,
    background: "#1B4332",
    color: "#FFFBF5",
    boxShadow: hovered ? "0 8px 32px rgba(27,67,50,0.35)" : "0 2px 8px rgba(27,67,50,0.15)",
    transform: hovered ? "translateY(-2px) scale(1.02)" : "translateY(0) scale(1)",
  };

  const secondaryStyle: React.CSSProperties = {
    ...base,
    background: hovered ? "rgba(27,67,50,0.06)" : "transparent",
    color: "#1B4332",
    border: "1.5px solid rgba(27,67,50,0.2)",
    transform: hovered ? "translateY(-1px)" : "translateY(0)",
  };

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      style={primary ? primaryStyle : secondaryStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </a>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
