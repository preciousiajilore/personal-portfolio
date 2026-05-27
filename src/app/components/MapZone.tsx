import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface MapZoneProps {
  title: string;
  icon: LucideIcon;
  description: string;
  color: string;
  glowColor: string;
  position: string;
  onClick: () => void;
}

export function MapZone({ title, icon: Icon, description, color, glowColor, position, onClick }: MapZoneProps) {
  return (
    <motion.button
      className={`absolute ${position} group cursor-pointer`}
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      <motion.div
        className={`relative ${color} rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg backdrop-blur-sm border-2 sm:border-4 border-white/40`}
        whileHover={{
          boxShadow: `0 0 30px ${glowColor}, 0 0 60px ${glowColor}40`,
        }}
      >
        <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-6 h-6 sm:w-8 sm:h-8 bg-yellow-300 rounded-full border-2 sm:border-4 border-white shadow-lg flex items-center justify-center">
          <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse"></div>
        </div>

        <div className="flex flex-col items-center gap-1 sm:gap-2">
          <div className={`p-2 sm:p-4 bg-white/30 rounded-xl sm:rounded-2xl border border-white/50 sm:border-2 shadow-inner`}>
            <Icon className="w-5 h-5 sm:w-8 sm:h-8 text-white drop-shadow-lg" />
          </div>
          <h3 className="font-bold text-white text-xs sm:text-sm drop-shadow-lg text-center">{title}</h3>
        </div>

        <motion.div
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-gray-900/90 text-white px-4 py-2 rounded-xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2 border-white/20 hidden sm:block"
          initial={{ opacity: 0, y: -10 }}
        >
          {description}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45 border-t-2 border-l-2 border-white/20"></div>
        </motion.div>
      </motion.div>
    </motion.button>
  );
}
