import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesPreview from "@/components/ServicesPreview";
import USPGrid from "@/components/USPGrid";
import WhyChooseSmartKlix from "@/components/WhyChooseSmartKlix";
import HowSmartKlixWorks from "@/components/HowSmartKlixWorks";
import TeamPreview from "@/components/TeamPreview";
import FAQAccordion from "@/components/FAQAccordion";
import FreeConsultation from "@/components/FreeConsultation";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  //todo: remove mock functionality
  const homeFaqs = [
    {
      question: "How quickly can you build my website?",
      answer: "Most websites are completed within 1-2 weeks, depending on complexity. We'll provide a clear timeline during our initial consultation."
    },
    {
      question: "Do you offer ongoing maintenance?",
      answer: "Yes, we offer monthly maintenance packages that include updates, security monitoring, and performance optimization to keep your site running smoothly."
    },
    {
      question: "Can you help with existing website problems?",
      answer: "Absolutely! We specialize in diagnosing and fixing website issues quickly, from broken functionality to performance problems."
    },
    {
      question: "What makes your automation different?",
      answer: "We create custom AI-powered workflows tailored to your specific business needs, not generic one-size-fits-all solutions. Our automation integrates seamlessly with your existing tools."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ServicesPreview />
      <USPGrid />
      <WhyChooseSmartKlix />
      <HowSmartKlixWorks />
      <TeamPreview />
      <FAQAccordion faqs={homeFaqs} />
      <FreeConsultation />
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
