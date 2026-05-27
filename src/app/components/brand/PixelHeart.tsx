import { motion } from "motion/react";

interface PixelHeartProps {
  size?: number;
  color?: string;
  className?: string;
  animate?: "pulse" | "pop" | "none";
  showSparkle?: boolean;
}

export function PixelHeart({
  size = 24,
  color = "#5FDBEB",
  className = "",
  animate = "none",
  showSparkle = false
}: PixelHeartProps) {

  const pulseAnimation = animate === "pulse" ? {
    scale: [1, 1.1, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    }
  } : {};

  const popAnimation = animate === "pop" ? {
    whileHover: {
      scale: 1.2,
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.3 }
    }
  } : {};

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
      animate={pulseAnimation}
      {...popAnimation}
    >
      {/* Pixel Heart SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        {/* Outer darker border */}
        <rect x="3" y="2" width="2" height="2" fill="#000" />
        <rect x="5" y="2" width="2" height="2" fill="#000" />
        <rect x="9" y="2" width="2" height="2" fill="#000" />
        <rect x="11" y="2" width="2" height="2" fill="#000" />
        <rect x="1" y="4" width="2" height="2" fill="#000" />
        <rect x="13" y="4" width="2" height="2" fill="#000" />
        <rect x="1" y="6" width="2" height="2" fill="#000" />
        <rect x="13" y="6" width="2" height="2" fill="#000" />
        <rect x="1" y="8" width="2" height="2" fill="#000" />
        <rect x="13" y="8" width="2" height="2" fill="#000" />
        <rect x="3" y="10" width="2" height="2" fill="#000" />
        <rect x="11" y="10" width="2" height="2" fill="#000" />
        <rect x="5" y="12" width="2" height="2" fill="#000" />
        <rect x="9" y="12" width="2" height="2" fill="#000" />
        <rect x="7" y="14" width="2" height="2" fill="#000" />

        {/* Main cyan heart fill */}
        <rect x="3" y="4" width="2" height="2" fill={color} />
        <rect x="5" y="4" width="2" height="2" fill={color} />
        <rect x="9" y="4" width="2" height="2" fill={color} />
        <rect x="11" y="4" width="2" height="2" fill={color} />
        <rect x="3" y="6" width="10" height="2" fill={color} />
        <rect x="3" y="8" width="10" height="2" fill={color} />
        <rect x="5" y="10" width="6" height="2" fill={color} />
        <rect x="7" y="12" width="2" height="2" fill={color} />

        {/* Highlight/shine */}
        <rect x="5" y="4" width="2" height="2" fill="rgba(255,255,255,0.5)" />
        <rect x="7" y="6" width="2" height="2" fill="rgba(255,255,255,0.3)" />
      </svg>

      {/* Sparkle effect on hover */}
      {showSparkle && (
        <motion.div
          className="absolute -top-1 -right-1 pointer-events-none"
          initial={{ opacity: 0, scale: 0 }}
          whileHover={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <svg width="8" height="8" viewBox="0 0 8 8">
            <rect x="3" y="0" width="2" height="8" fill="#FFF4BB" />
            <rect x="0" y="3" width="8" height="2" fill="#FFF4BB" />
          </svg>
        </motion.div>
      )}

      {/* Glow effect for pulse */}
      {animate === "pulse" && (
        <motion.div
          className="absolute inset-0 -z-10 blur-sm"
          style={{
            backgroundColor: color,
            opacity: 0.3,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </motion.div>
  );
}
