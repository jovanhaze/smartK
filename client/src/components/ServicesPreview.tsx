import { useEffect, useRef, useState } from "react";
import ServiceCard from "./ServiceCard";
import MonitorIcon from "./icons/MonitorIcon";
import GearIcon from "./icons/GearIcon";
import RocketIcon from "./icons/RocketIcon";

/**
 * ServicesPreview - Showcases core service offerings
 * 
 * Features scroll-triggered animations, gradient background,
 * and staggered card reveals for modern UX.
 */
export default function ServicesPreview() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const services = [
    {
      icon: MonitorIcon,
      title: "Website Development",
      description: "Modern, responsive, conversion-focused websites built to scale with your business.",
      link: "/services#web-development"
    },
    {
      icon: GearIcon,
      title: "Automation & Integrations",
      description: "We connect your systems—CRMs, payments, chatbots, and email—so your business runs automatically.",
      link: "/services#automation"
    },
    {
      icon: RocketIcon,
      title: "Digital Brand Services",
      description: "From naming to launches, we craft your brand identity and digital presence.",
      link: "/services#branding"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      className="py-20 md:py-[100px] relative overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #F9FAFB, #FFFFFF)'
      }}
      data-testid="section-services-preview"
    >
      <div className="container mx-auto px-4 max-w-[1200px]">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
            What We Do
          </h2>
          <div className="flex justify-center mb-6">
            <div 
              className={`h-1 bg-sidebar-primary rounded-full transition-all duration-800 ${
                isVisible ? 'w-12 opacity-100' : 'w-0 opacity-0'
              }`}
              style={{ 
                transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
            />
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto" style={{ letterSpacing: '0.2px' }}>
            From websites to full business automation — SmartKlix helps your brand run on autopilot.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              {...service}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
