import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const codeLines = [
    { indent: 0, color: "text-blue-400", text: "<!DOCTYPE html>" },
    { indent: 0, color: "text-blue-400", text: "<html>" },
    { indent: 1, color: "text-blue-400", text: "<head>" },
    { indent: 2, color: "text-yellow-400", text: '<meta charset="UTF-8">' },
    { indent: 2, color: "text-yellow-400", text: '<title>Smart Klix</title>' },
    { indent: 1, color: "text-blue-400", text: "</head>" },
    { indent: 1, color: "text-blue-400", text: "<body>" },
    { indent: 2, color: "text-yellow-400", text: '<h1>Launch. Grow.</h1>' },
    { indent: 2, color: "text-white/80", text: '<p>AI-powered solutions</p>' },
    { indent: 1, color: "text-blue-400", text: "</body>" },
    { indent: 0, color: "text-blue-400", text: "</html>" },
  ];

  return (
    <section className="relative pt-[140px] pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-background dark:from-slate-950 dark:via-blue-950 dark:to-background -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[600px]">
          <div className="space-y-6">
            <h1 className="font-heading font-bold text-5xl md:text-6xl leading-tight text-foreground fade-in-up">
              Fix. Launch. Grow. Automate.
            </h1>
            <p className="text-xl text-muted-foreground max-w-md fade-in-up animation-delay-200">
              AI-powered websites and automation for growing small businesses.
            </p>
            <div className="flex flex-wrap gap-4 fade-in-up animation-delay-400">
              <Link href="/contact">
                <button className="inline-flex items-center justify-center min-h-10 px-8 text-base font-medium rounded-md bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground border border-sidebar-primary-border transition-colors" data-testid="button-free-audit">
                  Get a Free Audit
                </button>
              </Link>
              <Link href="/services">
                <button className="inline-flex items-center justify-center min-h-10 px-8 text-base font-medium rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors" data-testid="button-see-services">
                  See Services
                </button>
              </Link>
            </div>
          </div>

          <div className="flex justify-center items-center fade-in-up animation-delay-600">
            <div className="relative w-full max-w-[500px]">
              <div className="bg-[#0A1628] rounded-xl shadow-2xl overflow-hidden border border-slate-700/50">
                <div className="bg-slate-800 px-4 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-slate-400 text-sm font-mono">index.html</span>
                </div>
                <div className="p-6 font-mono text-sm space-y-2">
                  {codeLines.map((line, index) => (
                    <div 
                      key={index} 
                      className={`${line.color} leading-relaxed`}
                      style={{ paddingLeft: `${line.indent * 1.5}rem` }}
                    >
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-sidebar-primary/20 to-blue-500/20 rounded-xl blur-xl -z-10 opacity-75" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <ChevronDown 
          className="w-8 h-8 text-sidebar-primary pulse-arrow" 
          data-testid="icon-scroll-indicator"
        />
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseArrow {
          0%, 100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(8px);
            opacity: 0.6;
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .pulse-arrow {
          animation: pulseArrow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
