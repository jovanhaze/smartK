interface DollarIconProps {
  isVisible?: boolean;
  className?: string;
}

/**
 * DollarIcon - Animated SVG icon for Affordable USP
 * 
 * Features soft gold pulse animation every 3 seconds.
 * Animations trigger when scrolled into view.
 */
export default function DollarIcon({ isVisible = false, className = "" }: DollarIconProps) {
  return (
    <svg 
      width="54" 
      height="54" 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g className={isVisible ? "dollar-pulse" : ""}>
        {/* Dollar Sign */}
        <path
          d="M 20 8 L 20 32"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        
        {/* Top curve of S */}
        <path
          d="M 26 12 C 26 9.8 23.3 8 20 8 C 16.7 8 14 9.8 14 12 C 14 14.2 16.7 16 20 16"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Bottom curve of S */}
        <path
          d="M 14 28 C 14 30.2 16.7 32 20 32 C 23.3 32 26 30.2 26 28 C 26 25.8 23.3 24 20 24"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <style>{`
        @keyframes dollarPulse {
          0%, 100% {
            filter: drop-shadow(0 0 2px rgba(244, 180, 0, 0.3));
            transform: scale(1);
          }
          50% {
            filter: drop-shadow(0 0 8px rgba(244, 180, 0, 0.6));
            transform: scale(1.05);
          }
        }
        
        .dollar-pulse {
          animation: dollarPulse 3s ease-in-out infinite;
          transform-origin: center;
        }
        
        svg:hover .dollar-pulse {
          filter: drop-shadow(0 0 12px rgba(244, 180, 0, 0.5));
        }
      `}</style>
    </svg>
  );
}
