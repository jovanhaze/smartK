import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import ServiceBlock from "@/components/ServiceBlock";
import ProcessSteps from "@/components/ProcessSteps";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { Monitor, Code2, UserPlus, Cpu, TrendingUp } from "lucide-react";

export default function ServicesPage() {
  //todo: remove mock functionality
  const services = [
    {
      icon: Monitor,
      title: "Turnkey Website Design",
      description: "Custom websites that convert visitors into customers. We build responsive, SEO-optimized sites that represent your brand professionally and drive results.",
      features: [
        "Mobile-first responsive design",
        "SEO optimization included",
        "Content management system",
        "Performance optimization",
        "Brand integration"
      ]
    },
    {
      icon: Code2,
      title: "Website Fixes",
      description: "Quick solutions for broken sites and technical issues. From security problems to performance issues, we diagnose and fix what's wrong fast.",
      features: [
        "Emergency site repairs",
        "Security vulnerability fixes",
        "Performance optimization",
        "Broken functionality repair",
        "Mobile compatibility fixes"
      ]
    },
    {
      icon: UserPlus,
      title: "Business Profile Setup",
      description: "Complete online presence setup across all major platforms. We ensure your business is found everywhere your customers are looking.",
      features: [
        "Google Business Profile optimization",
        "Social media account setup",
        "Directory listings management",
        "Review platform setup",
        "Local SEO optimization"
      ]
    },
    {
      icon: Cpu,
      title: "AI Task Automation",
      description: "AI-powered workflows that save time and reduce costs. We create custom automation solutions that integrate with your existing tools and processes.",
      features: [
        "Custom workflow automation",
        "AI chatbot integration",
        "Email marketing automation",
        "Lead management systems",
        "Social media automation"
      ]
    },
    {
      icon: TrendingUp,
      title: "SEO Subscriptions",
      description: "Ongoing SEO services that improve your search rankings and drive organic traffic. Monthly optimization and reporting to grow your online visibility.",
      features: [
        "Monthly SEO optimization",
        "Keyword research & targeting",
        "Content optimization",
        "Technical SEO audits",
        "Performance reporting"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHeader
        title="What We Offer"
        description="Professional digital solutions designed to help your business launch, automate, and grow in today's competitive market."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 space-y-16">
          {services.map((service, index) => (
            <ServiceBlock key={service.title} {...service} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>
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
