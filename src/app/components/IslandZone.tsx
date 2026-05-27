import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface IslandZoneProps {
  title: string;
  icon: LucideIcon;
  description: string;
  color: string;
  glowColor: string;
  position: string;
  onClick: () => void;
  size?: "small" | "medium" | "large";
}

export function IslandZone({
  title,
  icon: Icon,
  description,
  color,
  glowColor,
  position,
  onClick,
  size = "medium"
}: IslandZoneProps) {
  const sizeClasses = {
    small: "w-28 h-28 sm:w-32 sm:h-32",
    medium: "w-32 h-32 sm:w-40 sm:h-40",
    large: "w-40 h-40 sm:w-48 sm:h-48",
  };

  return (
    <motion.button
      className={`absolute ${position} group cursor-pointer z-20`}
      onClick={onClick}
      whileHover={{ scale: 1.08, y: -10 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Island base */}
      <div className="relative">
        {/* Glow effect */}
        <motion.div
          className={`absolute inset-0 ${sizeClasses[size]} rounded-full blur-xl opacity-0 group-hover:opacity-60 transition-opacity`}
          style={{ backgroundColor: glowColor }}
        />

        {/* Island platform */}
        <div className={`relative ${sizeClasses[size]}`}>
          {/* Ground/base */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-3/4 bg-gradient-to-b from-emerald-300/90 to-emerald-400/90 rounded-[40%] border-4 border-emerald-500/40">
            {/* Grass texture spots */}
            <div className="absolute top-2 left-3 w-2 h-2 bg-green-400/50 rounded-full"></div>
            <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-green-500/50 rounded-full"></div>
            <div className="absolute bottom-4 left-1/2 w-2 h-2 bg-green-400/50 rounded-full"></div>
          </div>

          {/* Building/structure */}
          <div className={`absolute top-4 left-1/2 -translate-x-1/2 ${color} rounded-2xl p-4 shadow-2xl border-3 border-white/50`}>
            <motion.div
              className="p-3 bg-white/30 rounded-xl backdrop-blur-sm"
              whileHover={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white drop-shadow-lg" />
            </motion.div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-2 right-2 w-3 h-3 bg-yellow-300 rounded-full border-2 border-white shadow-lg animate-pulse"></div>

          {/* Path/bridge connector hint */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-8 bg-amber-200/60 rounded-full"></div>
        </div>

        {/* Zone label */}
        <motion.div
          className={`absolute -bottom-12 left-1/2 -translate-x-1/2 ${color} px-4 py-2 rounded-full text-white font-bold text-xs sm:text-sm shadow-lg border-2 border-white/40 backdrop-blur-sm whitespace-nowrap`}
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          {title}
        </motion.div>

        {/* Tooltip */}
        <motion.div
          className="absolute -top-14 left-1/2 -translate-x-1/2 bg-gray-900/95 text-white px-3 py-2 rounded-xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2 border-white/20 hidden sm:block"
          initial={{ opacity: 0, y: 10 }}
        >
          {description}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45 border-r-2 border-b-2 border-white/20"></div>
        </motion.div>
      </div>
    </motion.button>
  );
}
