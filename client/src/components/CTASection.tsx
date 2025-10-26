import LinkButton from "./LinkButton";

/**
 * Props for the CTASection component
 */
interface CTASectionProps {
  /** Main heading text */
  title: string;
  /** Supporting description text */
  description: string;
  /** Text for the primary CTA button */
  primaryButtonText: string;
  /** URL for the primary CTA button */
  primaryButtonHref: string;
  /** Optional text for the secondary button */
  secondaryButtonText?: string;
  /** Optional URL for the secondary button */
  secondaryButtonHref?: string;
}

/**
 * CTASection - Call-to-action section with gradient background
 * 
 * Displays a prominent message with one or two action buttons.
 * Used at the end of pages to encourage user engagement.
 * 
 * @example
 * ```tsx
 * <CTASection
 *   title="Ready to Transform Your Business?"
 *   description="Let's discuss how we can help..."
 *   primaryButtonText="Start Your Project"
 *   primaryButtonHref="/contact"
 *   secondaryButtonText="View Services"
 *   secondaryButtonHref="/services"
 * />
 * ```
 */
export default function CTASection({
  title,
  description,
  primaryButtonText,
  primaryButtonHref,
  secondaryButtonText,
  secondaryButtonHref
}: CTASectionProps) {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-heading font-bold text-3xl md:text-4xl">
            {title}
          </h2>
          <p className="text-lg text-primary-foreground/90">
            {description}
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <LinkButton href={primaryButtonHref} variant="primary" size="lg" data-testid="button-cta-primary">
              {primaryButtonText}
            </LinkButton>
            {secondaryButtonText && secondaryButtonHref && (
              <LinkButton 
                href={secondaryButtonHref} 
                variant="outline" 
                size="lg" 
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                data-testid="button-cta-secondary"
              >
                {secondaryButtonText}
              </LinkButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
