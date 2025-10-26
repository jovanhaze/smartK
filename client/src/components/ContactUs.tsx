import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

/**
 * SmartKlixSphere - Premium 3D network sphere visualization
 * 
 * Features a sophisticated sphere of interconnected nodes with ambient glow effects.
 * Gold and navy color palette with slow, elegant animations.
 */
function SmartKlixSphere() {
  return (
    <div className="relative w-full h-[500px] flex items-center justify-center">
      <div className="sphere-container">
        <svg className="sphere-svg" viewBox="0 0 500 500" preserveAspectRatio="xMidYMid meet">
          <defs>
            {/* Gold glow filter */}
            <filter id="goldGlow">
              <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            
            {/* Navy glow filter */}
            <filter id="navyGlow">
              <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>

            {/* Animated gradient for glow pulse */}
            <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className="pulse-stop-1">
                <animate attributeName="stop-color" values="#F4C430;#0D1B2A;#F4C430" dur="6s" repeatCount="indefinite" />
              </stop>
              <stop offset="100%" className="pulse-stop-2">
                <animate attributeName="stop-color" values="#0D1B2A;#F4C430;#0D1B2A" dur="6s" repeatCount="indefinite" />
              </stop>
            </linearGradient>
          </defs>

          {/* Connection lines - creating sphere effect */}
          <g className="connection-lines">
            {/* Horizontal rings */}
            <ellipse className="orbit-ring ring-1" cx="250" cy="250" rx="180" ry="60" />
            <ellipse className="orbit-ring ring-2" cx="250" cy="250" rx="180" ry="120" />
            <ellipse className="orbit-ring ring-3" cx="250" cy="250" rx="180" ry="180" />
            
            {/* Vertical rings */}
            <ellipse className="orbit-ring ring-4" cx="250" cy="250" rx="60" ry="180" />
            <ellipse className="orbit-ring ring-5" cx="250" cy="250" rx="120" ry="180" />
            
            {/* Diagonal connection lines */}
            <line className="connect-line line-1" x1="250" y1="70" x2="130" y2="190" />
            <line className="connect-line line-2" x1="250" y1="70" x2="370" y2="190" />
            <line className="connect-line line-3" x1="130" y1="310" x2="250" y2="430" />
            <line className="connect-line line-4" x1="370" y1="310" x2="250" y2="430" />
            <line className="connect-line line-5" x1="70" y1="250" x2="190" y2="250" />
            <line className="connect-line line-6" x1="310" y1="250" x2="430" y2="250" />
          </g>

          {/* Nodes */}
          <g className="sphere-nodes">
            {/* Top node - gold */}
            <circle className="sphere-node node-gold node-1" cx="250" cy="70" r="14" filter="url(#goldGlow)" />
            
            {/* Upper ring - alternating */}
            <circle className="sphere-node node-navy node-2" cx="130" cy="130" r="10" filter="url(#navyGlow)" />
            <circle className="sphere-node node-gold node-3" cx="370" cy="130" r="10" filter="url(#goldGlow)" />
            
            {/* Middle ring - gold emphasis */}
            <circle className="sphere-node node-gold node-4" cx="70" cy="250" r="12" filter="url(#goldGlow)" />
            <circle className="sphere-node node-navy node-5" cx="250" cy="250" r="16" filter="url(#navyGlow)" />
            <circle className="sphere-node node-gold node-6" cx="430" cy="250" r="12" filter="url(#goldGlow)" />
            
            {/* Lower ring - alternating */}
            <circle className="sphere-node node-navy node-7" cx="130" cy="370" r="10" filter="url(#navyGlow)" />
            <circle className="sphere-node node-gold node-8" cx="370" cy="370" r="10" filter="url(#goldGlow)" />
            
            {/* Bottom node - gold */}
            <circle className="sphere-node node-gold node-9" cx="250" cy="430" r="14" filter="url(#goldGlow)" />
          </g>
        </svg>
      </div>

      <style>{`
        .sphere-container {
          position: relative;
          width: 100%;
          height: 100%;
          max-width: 500px;
          animation: sphereRotate 8s ease-in-out infinite;
        }

        .sphere-svg {
          width: 100%;
          height: 100%;
        }

        @keyframes sphereRotate {
          0%, 100% {
            transform: rotateY(0deg) rotateX(5deg);
          }
          50% {
            transform: rotateY(10deg) rotateX(-5deg);
          }
        }

        /* Orbit rings */
        .orbit-ring {
          fill: none;
          stroke: hsl(var(--sidebar-primary) / 0.15);
          stroke-width: 1.5;
        }

        .ring-1 { animation: ringPulse 6s ease-in-out infinite; }
        .ring-2 { animation: ringPulse 6s ease-in-out infinite 1s; }
        .ring-3 { animation: ringPulse 6s ease-in-out infinite 2s; }
        .ring-4 { animation: ringPulse 6s ease-in-out infinite 3s; }
        .ring-5 { animation: ringPulse 6s ease-in-out infinite 4s; }

        @keyframes ringPulse {
          0%, 100% {
            opacity: 0.3;
            stroke-width: 1.5;
          }
          50% {
            opacity: 0.7;
            stroke-width: 2;
          }
        }

        /* Connection lines */
        .connect-line {
          stroke: hsl(var(--sidebar-primary) / 0.4);
          stroke-width: 2;
          stroke-linecap: round;
        }

        .line-1 { animation: lineGlow 7s ease-in-out infinite; }
        .line-2 { animation: lineGlow 7s ease-in-out infinite 1s; }
        .line-3 { animation: lineGlow 7s ease-in-out infinite 2s; }
        .line-4 { animation: lineGlow 7s ease-in-out infinite 3s; }
        .line-5 { animation: lineGlow 7s ease-in-out infinite 4s; }
        .line-6 { animation: lineGlow 7s ease-in-out infinite 5s; }

        @keyframes lineGlow {
          0%, 100% {
            opacity: 0.3;
            stroke: hsl(var(--sidebar-primary) / 0.3);
          }
          50% {
            opacity: 0.8;
            stroke: hsl(var(--sidebar-primary) / 0.8);
          }
        }

        /* Sphere nodes */
        .sphere-node {
          transition: all 0.3s ease;
        }

        .node-gold {
          fill: hsl(45 93% 58%);
          stroke: hsl(45 93% 68%);
          stroke-width: 2;
        }

        .node-navy {
          fill: hsl(210 60% 15%);
          stroke: hsl(210 60% 25%);
          stroke-width: 2;
        }

        /* Pulsing animation for nodes */
        .node-1 { animation: nodePulse 6s ease-in-out infinite; }
        .node-2 { animation: nodePulse 6s ease-in-out infinite 0.5s; }
        .node-3 { animation: nodePulse 6s ease-in-out infinite 1s; }
        .node-4 { animation: nodePulse 6s ease-in-out infinite 1.5s; }
        .node-5 { animation: nodePulse 6s ease-in-out infinite 2s; }
        .node-6 { animation: nodePulse 6s ease-in-out infinite 2.5s; }
        .node-7 { animation: nodePulse 6s ease-in-out infinite 3s; }
        .node-8 { animation: nodePulse 6s ease-in-out infinite 3.5s; }
        .node-9 { animation: nodePulse 6s ease-in-out infinite 4s; }

        @keyframes nodePulse {
          0%, 100% {
            opacity: 0.7;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }
      `}</style>
    </div>
  );
}

/**
 * ContactUs - Contact form section with animated communication network
 * 
 * Features 2-column layout with form and premium animated visualization.
 */
export default function ContactUs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [, setLocation] = useLocation();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 15]);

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocation('/contact');
  };

  return (
    <section 
      ref={sectionRef}
      id="contact-us"
      className="py-20 md:py-[100px] relative overflow-hidden"
      data-testid="section-contact-us"
    >
      <motion.div 
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background to-muted/20"
        style={{ 
          y: parallaxY
        }}
      />
      
      <div className="container mx-auto px-4 max-w-[1200px] relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.22, 0.61, 0.36, 1]
            }}
            className="space-y-6"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.1
              }}
              className="font-heading font-bold text-4xl md:text-5xl text-card-foreground"
            >
              Contact Us
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.2
              }}
              className="space-y-2"
            >
              <p className="text-card-foreground text-xl font-heading font-semibold">
                Let's build something intelligent.
              </p>
              <p className="text-muted-foreground">
                Contact us today to schedule your free consultation.
              </p>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.3
              }}
              onSubmit={handleSubmit}
              className="bg-card rounded-xl p-8 space-y-5 shadow-lg"
            >
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  required
                  data-testid="input-name"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  required
                  data-testid="input-email"
                  placeholder="your@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  data-testid="input-phone"
                  placeholder="(123) 456-7890"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  data-testid="input-message"
                  placeholder="Tell us about your project..."
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                data-testid="button-send-message"
                className="w-full bg-sidebar-primary text-card-foreground font-heading font-semibold"
                size="lg"
              >
                Send Message →
              </Button>
            </motion.form>
          </motion.div>

          {/* Right Column - SmartKlix Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.22, 0.61, 0.36, 1],
              delay: 0.3
            }}
            className="hidden md:block"
          >
            <SmartKlixSphere />
          </motion.div>
        </div>
      </div>

    </section>
  );
}
