import { Monitor, Code2, Cpu } from "lucide-react";
import ServiceCard from "./ServiceCard";

export default function ServicesPreview() {
  const services = [
    {
      icon: Monitor,
      title: "Web Design",
      description: "Custom websites that convert visitors into customers"
    },
    {
      icon: Code2,
      title: "Website Fixes",
      description: "Quick solutions for broken sites and technical issues"
    },
    {
      icon: Cpu,
      title: "Automation",
      description: "AI-powered workflows that save time and reduce costs"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="font-heading font-bold text-4xl text-center text-foreground mb-16">
          What We Do Best
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
