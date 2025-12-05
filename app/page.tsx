import { LandingNav } from "@/components/landing/landing-nav"
import { HeroSection } from "@/components/landing/hero-section"
import { LogoCloud } from "@/components/landing/logo-cloud"
import { FeaturesSection } from "@/components/landing/features-section"
import { ProductShowcase } from "@/components/landing/product-showcase"
import { PricingSection } from "@/components/landing/pricing-section"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <LandingNav />
      <HeroSection />
      <LogoCloud />
      <FeaturesSection />
      <ProductShowcase />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  )
}
