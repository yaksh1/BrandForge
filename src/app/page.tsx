import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/landing/Hero";
import Problem from "@/components/landing/Problem";
import Modes from "@/components/landing/Modes";
import SocialProof from "@/components/landing/SocialProof";
import Features from "@/components/landing/Features";
import BrandHub from "@/components/landing/BrandHub";
import AnimatedDemo from "@/components/landing/AnimatedDemo";
import Comparison from "@/components/landing/Comparison";
import Pricing from "@/components/landing/Pricing";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/ui/Footer";
import ScrollRevealProvider from "@/components/landing/ScrollRevealProvider";

export default function Home() {
  return (
    <ScrollRevealProvider>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Modes />
        <SocialProof />
        <Features />
        <BrandHub />
        <AnimatedDemo />
        <Comparison />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </ScrollRevealProvider>
  );
}
