import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <div className="group bg-card border border-card-border rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:border-sidebar-primary hover-elevate" data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex justify-center mb-6 text-sidebar-primary">
        <Icon className="w-12 h-12" />
      </div>
      <h3 className="font-heading font-semibold text-xl text-card-foreground mb-3">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
