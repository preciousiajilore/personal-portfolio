import { motion } from "motion/react";

interface LevelBadgeProps {
  level: number;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LevelBadge({ level, color, size = "md", className = "" }: LevelBadgeProps) {
  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-12 h-12 text-lg",
    lg: "w-16 h-16 text-xl",
  };

  return (
    <motion.div
      className={`${sizes[size]} flex items-center justify-center font-bold text-white ${className}`}
      style={{
        backgroundColor: color,
        border: '3px solid #2A2A2A',
        boxShadow: '0 3px 0 #1A1A1A, 0 0 12px rgba(0,0,0,0.5)',
        textShadow: '1px 1px 0 #000',
      }}
      whileHover={{
        scale: 1.1,
        boxShadow: '0 4px 0 #1A1A1A, 0 0 16px rgba(0,0,0,0.6)',
      }}
    >
      {level}
    </motion.div>
  );
}
