import { useState } from "react";
import { motion } from "motion/react";

interface PrimaryLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animate?: boolean;
  revolve?: boolean;
}

const sizeMap = {
  sm: { maxWidth: 180 },
  md: { maxWidth: 260 },
  lg: { maxWidth: 360 },
  xl: { maxWidth: 560 },
};

export function PrimaryLogo({
  size = "md",
  className = "",
  animate = true,
  revolve = false,
}: PrimaryLogoProps) {
  const dimensions = sizeMap[size];
  const [logoSrc, setLogoSrc] = useState("/logo-wordmark.svg");

  return (
    <motion.div
      className={`inline-flex ${className}`}
      style={{ width: "100%", maxWidth: dimensions.maxWidth }}
      initial={animate ? { opacity: 0, y: -20 } : {}}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={animate ? { y: -3 } : {}}
    >
      <motion.img
        src={logoSrc}
        alt="PRECIOUS ajilore - Portfolio Logo"
        className="block h-auto w-full object-contain"
        style={{
          filter: animate ? "drop-shadow(0 0 12px rgba(138, 227, 238, 0.22))" : undefined,
          transformOrigin: "50% 42%",
        }}
        animate={
          revolve
            ? {
                rotate: [-1.5, 1.5, -1.5],
                y: [0, -6, 0],
              }
            : undefined
        }
        transition={
          revolve
            ? {
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }
            : undefined
        }
        onError={() => {
          if (logoSrc !== "/logo-wordmark-orbit.png") {
            setLogoSrc("/logo-wordmark-orbit.png");
          }
        }}
      />
    </motion.div>
  );
}
