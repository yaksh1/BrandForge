import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BrandForge — Complete Brand System in 60 Seconds",
  description:
    "Generate a complete brand system — colors, fonts, voice, copy, and CSS variables — from a product description, URL, or screenshot. Built for SaaS founders.",
  keywords: ["AI brand generator", "brand system", "CSS tokens", "SaaS branding", "brand kit"],
  openGraph: {
    title: "BrandForge — Complete Brand System in 60 Seconds",
    description:
      "The only tool that generates colors, fonts, voice, copy, and CSS variables from a product description, URL, or screenshot.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
