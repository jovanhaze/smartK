import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative pt-[140px] pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-card to-background -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[600px]">
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h1 className="font-heading font-bold text-5xl md:text-6xl leading-tight text-foreground">
              Fix. Launch. Grow. Automate.
            </h1>
            <p className="text-xl text-muted-foreground max-w-md">
              AI-powered websites and automation for growing small businesses.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground border-sidebar-primary-border" data-testid="button-free-audit">
                  Get a Free Audit
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" data-testid="button-see-services">
                  See Services
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-[400px] h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80 rounded-2xl animate-float" />
              <div className="absolute inset-5 bg-gradient-to-br from-sidebar-primary/20 to-sidebar-primary/10 rounded-xl" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
