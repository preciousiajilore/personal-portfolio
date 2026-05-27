import { ReactNode } from "react";
import { motion } from "motion/react";

interface PixelButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "success" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function PixelButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
}: PixelButtonProps) {
  const variants = {
    primary: {
      background: 'linear-gradient(180deg, #9C7FD8 0%, #7D5FB8 100%)',
      border: '4px solid #6A4FA0',
      boxShadow: 'inset -3px -3px 0 #6A4FA0, inset 3px 3px 0 #BCAFDD, 0 6px 0 #5A3F90, 0 8px 20px rgba(0,0,0,0.4)',
      hoverShadow: 'inset -3px -3px 0 #5A3F90, inset 3px 3px 0 #ACAFCD, 0 6px 0 #4A2F80, 0 8px 25px rgba(0,0,0,0.5)',
    },
    secondary: {
      background: '#E8E8E8',
      border: '4px solid #B8B8B8',
      boxShadow: 'inset -3px -3px 0 #B8B8B8, inset 3px 3px 0 #FFFFFF, 0 6px 0 #A8A8A8, 0 8px 20px rgba(0,0,0,0.4)',
      hoverShadow: 'inset -3px -3px 0 #A8A8A8, inset 3px 3px 0 #F8F8F8, 0 6px 0 #989898, 0 8px 25px rgba(0,0,0,0.5)',
    },
    success: {
      background: 'linear-gradient(180deg, #7CB342 0%, #689F38 100%)',
      border: '3px solid #558B2F',
      boxShadow: 'inset -2px -2px 0 #558B2F, inset 2px 2px 0 #9CCC65, 0 4px 0 #558B2F',
      hoverShadow: 'inset -2px -2px 0 #4A7C2F, inset 2px 2px 0 #8CBC55, 0 4px 0 #4A7C2F',
    },
    danger: {
      background: 'linear-gradient(180deg, #E57373 0%, #D32F2F 100%)',
      border: '3px solid #B71C1C',
      boxShadow: 'inset -2px -2px 0 #B71C1C, inset 2px 2px 0 #EF9A9A, 0 4px 0 #B71C1C',
      hoverShadow: 'inset -2px -2px 0 #A71010, inset 2px 2px 0 #DF8A8A, 0 4px 0 #A71010',
    },
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-10 py-4 text-lg",
  };

  const style = variants[variant];
  const textColor = variant === "secondary" ? "#2A2A2A" : "white";
  const textShadow = variant === "secondary" ? "1px 1px 0 rgba(255,255,255,0.8)" : "2px 2px 0 rgba(0,0,0,0.5)";

  return (
    <motion.button
      type={type}
      className={`${sizes[size]} font-bold ${className}`}
      style={{
        background: style.background,
        border: style.border,
        boxShadow: style.boxShadow,
        color: textColor,
        textShadow: textShadow,
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : {
        boxShadow: style.hoverShadow,
      }}
      whileTap={disabled ? {} : {
        boxShadow: 'inset 3px 3px 0 #5A3F90, 0 3px 0 #5A3F90',
        transform: 'translateY(3px)',
      }}
    >
      {children}
    </motion.button>
  );
}
