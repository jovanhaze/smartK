import Header from "@/components/Header";
import ServicesHero from "@/components/ServicesHero";
import ServicesOverview from "@/components/ServicesOverview";
import WebDevelopmentSection from "@/components/WebDevelopmentSection";
import AutomationSection from "@/components/AutomationSection";
import BrandServicesSection from "@/components/BrandServicesSection";
import ProcessSteps from "@/components/ProcessSteps";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ServicesHero />
      <ServicesOverview />
      <WebDevelopmentSection />
      <AutomationSection />
      <BrandServicesSection />
      <ProcessSteps />
      <CTASection
        title="Ready to Transform Your Business?"
        description="Let's discuss how we can help you achieve your business goals. Get started with a free consultation today."
        primaryButtonText="Get a Quote"
        primaryButtonHref="/contact"
        secondaryButtonText="Learn More About Us"
        secondaryButtonHref="/about"
      />
      <Footer />
    </div>
  );
}
