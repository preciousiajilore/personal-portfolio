import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface SkillBadgeProps {
  icon: LucideIcon;
  name: string;
  level: number;
  color: string;
}

export function SkillBadge({ icon: Icon, name, level, color }: SkillBadgeProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={`relative ${color} rounded-2xl p-4 shadow-lg border-2 border-white/40`}>
        <Icon className="w-8 h-8 text-white" />

        <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-md">
          <span className="text-xs font-bold text-gray-900">{level}</span>
        </div>
      </div>

      <span className="text-xs font-semibold text-gray-700 text-center">{name}</span>

      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < level ? 'bg-yellow-400' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
