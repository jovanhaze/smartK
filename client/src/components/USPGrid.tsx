import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import DollarIcon from "./icons/DollarIcon";
import GrowthChartIcon from "./icons/GrowthChartIcon";
import GlobeIcon from "./icons/GlobeIcon";

/**
 * Animated icon component interface
 */
interface AnimatedIconComponent {
  (props: { isVisible?: boolean; className?: string }): JSX.Element;
}

interface USP {
  icon: AnimatedIconComponent;
  title: string;
  description: string;
}

/**
 * USPCard - Individual USP card with hover effects
 */
function USPCard({ 
  icon: Icon, 
  title, 
  description, 
  index,
  isVisible 
}: USP & { index: number; isVisible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        ease: [0.25, 0.1, 0.25, 1],
        delay: index * 0.15 
      }}
      data-testid={`usp-${title.toLowerCase()}`}
    >
      <motion.div 
        className="usp-card text-center cursor-pointer group"
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="flex justify-center mb-6 text-sidebar-primary">
          <Icon isVisible={isVisible} />
        </div>
        
        <h3 className="font-heading font-semibold text-xl text-card-foreground mb-3">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </motion.div>

      <style>{`
        .usp-card {
          transition: box-shadow 300ms cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        
        .usp-card:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
        }
      `}</style>
    </motion.div>
  );
}

/**
 * USPGrid - Showcases key unique selling points
 * 
 * Features Framer Motion scroll-triggered animations, subtle parallax background,
 * and staggered card reveals for premium UX.
 */
export default function USPGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const usps: USP[] = [
    {
      icon: DollarIcon,
      title: "Affordable",
      description: "Premium solutions at small business prices"
    },
    {
      icon: GrowthChartIcon,
      title: "Scalable",
      description: "Solutions that grow with your business"
    },
    {
      icon: GlobeIcon,
      title: "Bilingual",
      description: "English & Spanish support for diverse markets"
    }
  ];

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
      data-testid="section-usp-grid"
    >
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{ 
          background: 'linear-gradient(to bottom, #FFFFFF, #F9FAFB)',
          y: parallaxY
        }}
      />
      
      <div className="container mx-auto px-4 max-w-[1200px] relative">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          {usps.map((usp, index) => (
            <USPCard 
              key={usp.title} 
              {...usp}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
