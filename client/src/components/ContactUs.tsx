import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, MessageCircle, Share2, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

/**
 * CommunicationNetwork - Animated communication-themed network
 */
function CommunicationNetwork() {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center">
      <div className="network-container">
        {/* Communication icons as nodes */}
        <div className="comm-node gold" style={{ top: '20%', left: '50%', animationDelay: '0s' }}>
          <Mail size={20} />
        </div>
        <div className="comm-node blue" style={{ top: '45%', left: '25%', animationDelay: '0.5s' }}>
          <MessageCircle size={20} />
        </div>
        <div className="comm-node gold" style={{ top: '70%', left: '50%', animationDelay: '1s' }}>
          <TrendingUp size={20} />
        </div>
        <div className="comm-node blue" style={{ top: '45%', left: '75%', animationDelay: '1.5s' }}>
          <Share2 size={20} />
        </div>

        {/* Connecting lines */}
        <svg className="connection-network" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
          <line className="network-line" x1="200" y1="80" x2="100" y2="180" />
          <line className="network-line" x1="200" y1="80" x2="300" y2="180" />
          <line className="network-line" x1="100" y1="180" x2="200" y2="280" />
          <line className="network-line" x1="300" y1="180" x2="200" y2="280" />
          <line className="network-line" x1="100" y1="180" x2="300" y2="180" />
        </svg>

        {/* Label */}
        <div className="network-label">Chat</div>
      </div>

      <style>{`
        .network-container {
          position: relative;
          width: 100%;
          height: 100%;
          max-width: 400px;
        }

        .comm-node {
          position: absolute;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          animation: nodeFloat 6s ease-in-out infinite;
          z-index: 2;
        }

        .comm-node.gold {
          background: hsl(var(--sidebar-primary));
          border: 2px solid hsl(var(--sidebar-primary) / 0.3);
          box-shadow: 0 0 20px hsl(var(--sidebar-primary) / 0.6), 0 0 30px hsl(var(--sidebar-primary) / 0.3);
          color: hsl(var(--card-foreground));
        }

        .comm-node.blue {
          background: hsl(var(--primary));
          border: 2px solid hsl(var(--primary) / 0.3);
          box-shadow: 0 0 20px hsl(var(--primary) / 0.5), 0 0 30px hsl(var(--primary) / 0.2);
          color: hsl(var(--card-foreground));
        }

        @keyframes nodeFloat {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0px);
          }
          50% {
            transform: translate(-50%, -50%) translateY(-15px);
          }
        }

        .connection-network {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .network-line {
          stroke: hsl(var(--sidebar-primary) / 0.45);
          stroke-width: 2;
          animation: linePulse 4s ease-in-out infinite;
        }

        @keyframes linePulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.85;
          }
        }

        .network-label {
          position: absolute;
          bottom: 10%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 1.125rem;
          color: hsl(var(--muted-foreground));
          z-index: 3;
        }

        /* Rotating container effect */
        .network-container {
          animation: slowSpin 80s linear infinite;
        }

        @keyframes slowSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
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

          {/* Right Column - Animated Communication Network */}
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
            <CommunicationNetwork />
          </motion.div>
        </div>
      </div>

    </section>
  );
}
