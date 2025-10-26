interface GlobeIconProps {
  isVisible?: boolean;
  className?: string;
}

/**
 * GlobeIcon - Animated SVG icon for Bilingual USP
 * 
 * Features slow rotation animation (8s loop).
 * Animations trigger when scrolled into view.
 */
export default function GlobeIcon({ isVisible = false, className = "" }: GlobeIconProps) {
  return (
    <svg 
      width="54" 
      height="54" 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer circle (static) */}
      <circle
        cx="20"
        cy="20"
        r="14"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
      />
      
      <g className={isVisible ? "globe-rotate" : ""}>
        {/* Vertical meridian */}
        <ellipse
          cx="20"
          cy="20"
          rx="6"
          ry="14"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
        
        {/* Horizontal latitudes */}
        <ellipse
          cx="20"
          cy="20"
          rx="14"
          ry="4"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
        />
        
        <ellipse
          cx="20"
          cy="20"
          rx="14"
          ry="8"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          opacity="0.4"
        />
      </g>

      <style>{`
        @keyframes globeRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes globeGlow {
          0%, 100% {
            filter: drop-shadow(0 0 2px rgba(244, 180, 0, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 6px rgba(244, 180, 0, 0.5));
          }
        }
        
        .globe-rotate {
          transform-origin: 20px 20px;
          animation: 
            globeRotate 8s linear infinite,
            globeGlow 3s ease-in-out infinite;
        }
        
        svg:hover .globe-rotate {
          filter: drop-shadow(0 0 12px rgba(244, 180, 0, 0.5));
        }
      `}</style>
    </svg>
  );
}
