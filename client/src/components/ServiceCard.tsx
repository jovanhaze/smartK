import { LucideIcon } from "lucide-react";

/**
 * Props for the ServiceCard component
 */
interface ServiceCardProps {
  /** Lucide icon component to display */
  icon: LucideIcon;
  /** Service title text */
  title: string;
  /** Brief description of the service */
  description: string;
}

/**
 * ServiceCard - Displays a service offering in a card format
 * 
 * Features hover animation and consistent styling for service previews
 * on the homepage and services page.
 * 
 * @example
 * ```tsx
 * <ServiceCard
 *   icon={Monitor}
 *   title="Web Design"
 *   description="Custom websites that convert visitors into customers"
 * />
 * ```
 */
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
