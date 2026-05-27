import { motion } from "motion/react";
import { Lightbulb, Palette, Heart, BookOpen } from "lucide-react";

const badges = [
  { label: "Problem Solver", level: "Expert", icon: Lightbulb, color: '#FFF4BB' },
  { label: "Creative Thinker", level: "Advanced", icon: Palette, color: '#FFDCE8' },
  { label: "Impact Driven", level: "Legendary", icon: Heart, color: '#C8C3FF' },
  { label: "Lifelong Learner", level: "Infinite", icon: BookOpen, color: '#AACFF1' },
];

export function GameBadges() {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 hidden md:flex gap-3"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      {badges.map((badge, index) => (
        <motion.div
          key={badge.label}
          className="p-3 min-w-[140px]"
          style={{
            backgroundColor: '#3A3A3A',
            border: '3px solid #2A2A2A',
            boxShadow: '0 4px 0 #1A1A1A, 0 6px 15px rgba(0,0,0,0.5)',
          }}
          whileHover={{
            y: -4,
            boxShadow: '0 6px 0 #1A1A1A, 0 8px 20px rgba(0,0,0,0.6)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + index * 0.1 }}
        >
          <div className="flex items-center gap-2 mb-2">
            {/* Icon badge */}
            <div className="w-8 h-8 flex items-center justify-center" style={{
              backgroundColor: badge.color,
              border: '2px solid #2A2A2A',
              boxShadow: 'inset -1px -1px 0 rgba(0,0,0,0.3), inset 1px 1px 0 rgba(255,255,255,0.3)',
            }}>
              <badge.icon className="w-5 h-5 text-white" style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.5))' }} />
            </div>

            {/* Text */}
            <div className="flex-1">
              <div className="text-xs font-bold text-white leading-tight" style={{ textShadow: '1px 1px 0 #000' }}>
                {badge.label}
              </div>
              <div className="text-xs text-gray-300">{badge.level}</div>
            </div>
          </div>

          {/* Level stars */}
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3"
                style={{
                  backgroundColor: i < (badge.level === 'Infinite' ? 5 : badge.level === 'Legendary' ? 5 : badge.level === 'Expert' ? 4 : 3) ? '#FDD835' : '#2A2A2A',
                  border: '1px solid #1A1A1A',
                  imageRendering: 'pixelated',
                }}
              />
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
