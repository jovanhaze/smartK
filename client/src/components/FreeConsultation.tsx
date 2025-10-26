import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

/**
 * ParticleNetwork - Animated network visualization
 */
function ParticleNetwork() {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center">
      <div className="particle-container">
        {/* Central cluster of nodes */}
        <div className="particle gold" style={{ top: '50%', left: '50%', animationDelay: '0s' }}></div>
        <div className="particle blue" style={{ top: '30%', left: '45%', animationDelay: '0.5s' }}></div>
        <div className="particle gold" style={{ top: '70%', left: '55%', animationDelay: '1s' }}></div>
        <div className="particle blue" style={{ top: '40%', left: '65%', animationDelay: '1.5s' }}></div>
        <div className="particle gold" style={{ top: '60%', left: '35%', animationDelay: '2s' }}></div>
        <div className="particle blue" style={{ top: '25%', left: '60%', animationDelay: '2.5s' }}></div>
        <div className="particle gold" style={{ top: '75%', left: '40%', animationDelay: '3s' }}></div>
        <div className="particle blue" style={{ top: '35%', left: '30%', animationDelay: '3.5s' }}></div>
        <div className="particle gold" style={{ top: '65%', left: '70%', animationDelay: '4s' }}></div>
        <div className="particle blue" style={{ top: '45%', left: '25%', animationDelay: '0.8s' }}></div>
        <div className="particle gold" style={{ top: '55%', left: '75%', animationDelay: '1.3s' }}></div>
        <div className="particle blue" style={{ top: '20%', left: '50%', animationDelay: '1.8s' }}></div>
        <div className="particle gold" style={{ top: '80%', left: '50%', animationDelay: '2.3s' }}></div>
        <div className="particle blue" style={{ top: '50%', left: '20%', animationDelay: '2.8s' }}></div>
        <div className="particle gold" style={{ top: '50%', left: '80%', animationDelay: '3.3s' }}></div>

        {/* Connection lines */}
        <svg className="connection-lines" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet">
          <line className="connection" x1="200" y1="200" x2="180" y2="120" />
          <line className="connection" x1="200" y1="200" x2="220" y2="280" />
          <line className="connection" x1="200" y1="200" x2="260" y2="160" />
          <line className="connection" x1="200" y1="200" x2="140" y2="240" />
          <line className="connection" x1="180" y1="120" x2="240" y2="100" />
          <line className="connection" x1="220" y1="280" x2="160" y2="300" />
          <line className="connection" x1="260" y1="160" x2="280" y2="260" />
          <line className="connection" x1="140" y1="240" x2="120" y2="140" />
          <line className="connection" x1="240" y1="100" x2="300" y2="180" />
          <line className="connection" x1="160" y1="300" x2="100" y2="200" />
          <line className="connection" x1="280" y1="260" x2="320" y2="200" />
          <line className="connection" x1="120" y1="140" x2="80" y2="200" />
        </svg>
      </div>

      <style>{`
        .particle-container {
          position: relative;
          width: 100%;
          height: 100%;
          max-width: 400px;
        }

        .particle {
          position: absolute;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: particleFloat 6s ease-in-out infinite;
        }

        .particle.gold {
          background: radial-gradient(circle, #F4B400 0%, #FFD95A 80%);
          box-shadow: 0 0 16px rgba(244, 180, 0, 0.8), 0 0 24px rgba(244, 180, 0, 0.4);
        }

        .particle.blue {
          background: radial-gradient(circle, #60A5FA 0%, #93C5FD 80%);
          box-shadow: 0 0 16px rgba(96, 165, 250, 0.7), 0 0 24px rgba(96, 165, 250, 0.3);
        }

        @keyframes particleFloat {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0px);
            opacity: 0.8;
          }
          50% {
            transform: translate(-50%, -50%) translateY(-12px);
            opacity: 1;
          }
        }

        .connection-lines {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .connection {
          stroke: rgba(244, 180, 0, 0.45);
          stroke-width: 1.5;
          animation: connectionPulse 4s ease-in-out infinite;
        }

        @keyframes connectionPulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.85;
          }
        }

        /* Rotating container effect */
        .particle-container {
          animation: slowRotate 60s linear infinite;
        }

        @keyframes slowRotate {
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
 * FreeConsultation - Limited-time offer section with animated network
 * 
 * Features 2-column layout with compelling CTA and premium particle animation.
 */
export default function FreeConsultation() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section 
      ref={sectionRef}
      className="py-20 md:py-[100px] relative overflow-hidden"
      data-testid="section-free-consultation"
    >
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{ 
          background: 'linear-gradient(to bottom, #FFFFFF, #F9FAFB)',
          y: parallaxY
        }}
      />
      
      <div className="container mx-auto px-4 max-w-[1200px] relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.22, 0.61, 0.36, 1]
            }}
            className="space-y-6"
          >
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.1
              }}
              className="text-sidebar-primary font-heading font-semibold text-sm uppercase tracking-wide"
            >
              Limited-Time Offer
            </motion.p>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.2
              }}
              className="font-heading font-bold text-4xl md:text-5xl text-card-foreground"
            >
              Free Consultation
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.3
              }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              For a short time, SmartKlix is offering free one-on-one consultations. 
              We'll review your website, automations, and digital systems — and show you how to scale faster.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ 
                duration: 0.6, 
                ease: [0.22, 0.61, 0.36, 1],
                delay: 0.4
              }}
            >
              <Link 
                href="/contact"
                data-testid="button-book-consultation"
                className="cta-button inline-flex items-center gap-2 bg-sidebar-primary text-card-foreground font-heading font-semibold px-8 py-4 rounded-lg transition-all duration-300 group"
              >
                <span>Book My Free Consultation</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column - Animated Network */}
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
            <ParticleNetwork />
          </motion.div>
        </div>
      </div>

      <style>{`
        .cta-button {
          box-shadow: 0 4px 12px rgba(244, 180, 0, 0.3);
        }

        .cta-button:hover {
          box-shadow: 0 6px 20px rgba(244, 180, 0, 0.5);
          transform: translateY(-2px);
          filter: brightness(1.05);
        }

        .cta-button:active {
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
