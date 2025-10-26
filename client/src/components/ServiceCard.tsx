import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

/**
 * Animated icon component interface
 */
interface AnimatedIconComponent {
  (props: { isVisible?: boolean; className?: string }): JSX.Element;
}

/**
 * Props for the ServiceCard component
 */
interface ServiceCardProps {
  /** Animated icon component to display */
  icon: AnimatedIconComponent;
  /** Service title text */
  title: string;
  /** Brief description of the service */
  description: string;
  /** Optional link destination */
  link?: string;
  /** Card index for stagger animation */
  index?: number;
  /** Whether section is visible for scroll animations */
  isVisible?: boolean;
}

/**
 * ServiceCard - Displays a service offering in a card format
 * 
 * Features scroll-triggered animations, enhanced hover effects,
 * and "Learn More" link with smooth transitions.
 * 
 * @example
 * ```tsx
 * <ServiceCard
 *   icon={Monitor}
 *   title="Website Development"
 *   description="Modern, responsive websites built to scale"
 *   link="/services#web"
 *   index={0}
 *   isVisible={true}
 * />
 * ```
 */
export default function ServiceCard({ 
  icon: Icon, 
  title, 
  description, 
  link = "#",
  index = 0,
  isVisible = false
}: ServiceCardProps) {
  const animationDelay = index * 150;

  return (
    <div 
      className={`service-card-wrapper ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10'
      }`}
      style={{ 
        '--stagger-delay': `${animationDelay}ms`,
      } as React.CSSProperties}
      data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="service-card group bg-white rounded-2xl p-8 md:p-8 text-center">
        <div className="flex justify-center mb-6 text-sidebar-primary">
          <Icon isVisible={isVisible} className="w-[52px] h-[52px]" />
        </div>
        
        <h3 className="font-heading font-semibold text-xl md:text-2xl text-primary mb-4">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed mb-6" style={{ letterSpacing: '0.2px' }}>
          {description}
        </p>

        <Link 
          href={link}
          className="inline-flex items-center gap-2 text-foreground font-medium transition-all duration-300 hover:text-sidebar-primary group/link"
          data-testid={`link-service-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Learn More
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1.5" />
        </Link>
      </div>

      <style>{`
        .service-card-wrapper {
          transition: 
            opacity 800ms cubic-bezier(0.25, 0.1, 0.25, 1) var(--stagger-delay),
            transform 800ms cubic-bezier(0.25, 0.1, 0.25, 1) var(--stagger-delay);
        }
        
        .service-card {
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
          transition: 
            transform 300ms cubic-bezier(0.25, 0.1, 0.25, 1),
            box-shadow 300ms cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        
        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
        }
      `}</style>
    </div>
  );
}
