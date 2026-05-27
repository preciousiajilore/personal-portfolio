import { ReactNode } from "react";
import { motion } from "motion/react";

interface PixelPanelProps {
  children: ReactNode;
  className?: string;
  variant?: "dark" | "medium" | "light";
  hoverable?: boolean;
}

export function PixelPanel({ children, className = "", variant = "dark", hoverable = false }: PixelPanelProps) {
  const variants = {
    dark: {
      backgroundColor: '#3A3A3A',
      border: '4px solid #2A2A2A',
      boxShadow: '0 6px 0 #1A1A1A, 0 8px 20px rgba(0,0,0,0.5)',
    },
    medium: {
      backgroundColor: '#2A2A2A',
      border: '3px solid #1A1A1A',
      boxShadow: '0 4px 0 #0A0A0A, 0 6px 15px rgba(0,0,0,0.5)',
    },
    light: {
      backgroundColor: '#4A4A4A',
      border: '3px solid #3A3A3A',
      boxShadow: '0 4px 0 #2A2A2A, 0 6px 15px rgba(0,0,0,0.4)',
    },
  };

  const hoverStyle = hoverable ? {
    y: -4,
    boxShadow: '0 8px 0 #1A1A1A, 0 12px 25px rgba(0,0,0,0.6)',
  } : {};

  return (
    <motion.div
      className={className}
      style={variants[variant]}
      whileHover={hoverable ? hoverStyle : undefined}
    >
      {children}
    </motion.div>
  );
}
