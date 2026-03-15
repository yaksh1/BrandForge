"use client";

export default function Footer() {
  return (
    <footer
      className="py-12 border-t"
      style={{ background: "#1B4332", borderColor: "rgba(255,251,245,0.08)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(201,168,76,0.15)" }}
            >
              <span className="text-xs" style={{ color: "#C9A84C" }}>⚡</span>
            </div>
            <span
              className="font-display text-lg font-semibold"
              style={{ color: "rgba(255,251,245,0.9)" }}
            >
              BrandForge
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm" style={{ color: "rgba(255,251,245,0.5)" }}>
            {["Product", "Pricing", "Blog", "Twitter"].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-200"
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,251,245,0.9)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,251,245,0.5)")}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Legal */}
          <p className="text-xs" style={{ color: "rgba(255,251,245,0.3)" }}>
            © 2026 BrandForge. Built by Yaksh Gandhi.
          </p>
        </div>
      </div>
    </footer>
  );
}
