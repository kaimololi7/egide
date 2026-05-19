import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { TrustBar } from "@/components/landing/TrustBar";
import { LiveMetrics } from "@/components/landing/LiveMetrics";
import { Ecosystem } from "@/components/landing/Ecosystem";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { WhatYouGet } from "@/components/landing/WhatYouGet";
import { Transparency } from "@/components/landing/Transparency";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <LiveMetrics />
        <Ecosystem />
        <HowItWorks />
        <WhatYouGet />
        <Transparency />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
