import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";
import USPGrid from "@/components/USPGrid";
import WhyChooseSmartKlix from "@/components/WhyChooseSmartKlix";
import HowSmartKlixWorks from "@/components/HowSmartKlixWorks";
import FreeConsultation from "@/components/FreeConsultation";
import ContactUs from "@/components/ContactUs";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ServicesPreview />
      <USPGrid />
      <WhyChooseSmartKlix />
      <HowSmartKlixWorks />
      <FreeConsultation />
      <ContactUs />
      <FAQAccordion />
      <CTASection
        title="Ready to Transform Your Business?"
        description="Let's discuss how we can help you achieve your business goals. Get started with a free consultation today."
        primaryButtonText="Start Your Project"
        primaryButtonHref="/contact"
        secondaryButtonText="View Our Services"
        secondaryButtonHref="/services"
      />
      <Footer />
    </div>
  );
}
