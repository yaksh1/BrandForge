"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(255,251,245,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(27,67,50,0.08)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(27,67,50,0.06)" : "none",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ background: "#1B4332" }}
          >
            <span className="text-sm" style={{ color: "#C9A84C" }}>⚡</span>
          </div>
          <span
            className="font-display text-xl font-semibold tracking-tight"
            style={{ color: "#1B4332" }}
          >
            BrandForge
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "Modes", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "#4A5568" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1B4332")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#4A5568")}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm font-medium transition-colors duration-200"
            style={{ color: "#4A5568" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#1B4332")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#4A5568")}
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
            style={{
              background: "#1B4332",
              color: "#FFFBF5",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#2D6A4F";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(27,67,50,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "#1B4332";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Start free
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ color: "#1B4332" }}
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "300px" : "0",
          background: "rgba(255,251,245,0.98)",
          borderTop: menuOpen ? "1px solid rgba(27,67,50,0.08)" : "none",
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {["Features", "Modes", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium py-2"
              style={{ color: "#4A5568" }}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#pricing"
            className="px-4 py-2.5 rounded-full text-sm font-semibold text-center mt-2"
            style={{ background: "#1B4332", color: "#FFFBF5" }}
            onClick={() => setMenuOpen(false)}
          >
            Start free
          </a>
        </div>
      </div>
    </header>
  );
}
