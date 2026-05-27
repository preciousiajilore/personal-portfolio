import { motion } from "motion/react";
import { Lightbulb, Palette, Heart, BookOpen } from "lucide-react";

const badges = [
  { label: "Problem Solver", level: "Expert", icon: Lightbulb, gradient: "linear-gradient(to bottom right, #FFF4BB, #FEFDD0)" },
  { label: "Creative Thinker", level: "Advanced", icon: Palette, gradient: "linear-gradient(to bottom right, #FFDCE8, #FFF0E1)" },
  { label: "Impact Driven", level: "Legendary", icon: Heart, gradient: "linear-gradient(to bottom right, #C8C3FF, #FFDCE8)" },
  { label: "Lifelong Learner", level: "Infinite", icon: BookOpen, gradient: "linear-gradient(to bottom right, #AACFF1, #BED9F4)" },
];

export function BadgeBar() {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 hidden md:flex gap-3"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, type: "spring" }}
    >
      {badges.map((badge, index) => (
        <motion.div
          key={badge.label}
          className="backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border-2 min-w-[140px]"
          style={{
            backgroundColor: 'rgba(255, 240, 225, 0.95)',
            borderColor: '#C8C3FF'
          }}
          whileHover={{ y: -5, scale: 1.05 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + index * 0.1 }}
        >
          <div className="flex items-center gap-3">
            {/* Icon badge */}
            <div className="p-2 rounded-xl shadow-lg" style={{ background: badge.gradient }}>
              <badge.icon className="w-5 h-5 text-white" />
            </div>

            {/* Text */}
            <div className="flex-1">
              <div className="text-xs font-bold text-gray-800">{badge.label}</div>
              <div className="text-xs font-semibold" style={{ color: '#8B86C0' }}>{badge.level}</div>
            </div>
          </div>

          {/* Decorative pixel gem */}
          <div className="absolute -top-2 -right-2 w-4 h-4 rounded-sm border-2 border-white shadow-lg transform rotate-45" style={{ backgroundColor: '#FFF4BB' }}></div>
        </motion.div>
      ))}
    </motion.div>
  );
}
