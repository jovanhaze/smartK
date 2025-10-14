import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface ServiceBlockProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  reverse?: boolean;
}

export default function ServiceBlock({ icon: Icon, title, description, features, reverse }: ServiceBlockProps) {
  return (
    <div className={`grid md:grid-cols-2 gap-12 items-center py-12 ${reverse ? 'md:flex-row-reverse' : ''}`}>
      <div className={`flex justify-center ${reverse ? 'md:order-2' : ''}`}>
        <div className="w-64 h-64 bg-gradient-to-br from-card to-card/50 rounded-2xl flex items-center justify-center">
          <Icon className="w-24 h-24 text-sidebar-primary" />
        </div>
      </div>
      <div className={reverse ? 'md:order-1' : ''}>
        <h2 className="font-heading font-bold text-3xl text-foreground mb-4">{title}</h2>
        <p className="text-lg text-muted-foreground mb-6">{description}</p>
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 bg-sidebar-primary rounded-full mt-2" />
              <span className="text-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Link href="/contact">
          <button className="inline-flex items-center justify-center min-h-9 px-4 py-2 text-sm font-medium rounded-md bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground transition-colors" data-testid={`button-quote-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            Get a Quote
          </button>
        </Link>
      </div>
    </div>
  );
}
