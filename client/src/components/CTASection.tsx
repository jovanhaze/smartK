import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface CTASectionProps {
  title: string;
  description: string;
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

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
            <Link href={primaryButtonHref}>
              <button className="inline-flex items-center justify-center min-h-10 px-8 text-base font-medium rounded-md bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground transition-colors" data-testid="button-cta-primary">
                {primaryButtonText}
              </button>
            </Link>
            {secondaryButtonText && secondaryButtonHref && (
              <Link href={secondaryButtonHref}>
                <button className="inline-flex items-center justify-center min-h-10 px-8 text-base font-medium rounded-md border border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-colors" data-testid="button-cta-secondary">
                  {secondaryButtonText}
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
