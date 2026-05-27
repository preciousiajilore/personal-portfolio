import { motion } from "motion/react";
import { Lightbulb, Palette, Heart, BookOpen } from "lucide-react";
import { PixelHeart } from "./brand/PixelHeart";

const badges = [
  { label: "Problem Solver", level: "Expert", icon: Lightbulb, color: '#FFF4BB', stars: 4 },
  { label: "Creative Thinker", level: "Advanced", icon: Palette, color: '#FFDCE8', stars: 3 },
  { label: "Impact Driven", level: "Legendary", icon: Heart, color: '#C8C3FF', stars: 5 },
  { label: "Lifelong Learner", level: "Infinite", icon: BookOpen, color: '#AACFF1', stars: 5 },
];

export function BottomHUD() {
  return (
    <div className="w-full py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <PixelHeart size={28} />
              <h2
                className="text-3xl md:text-4xl font-bold text-white"
                style={{ textShadow: '3px 3px 0 #2A2A2A' }}
              >
                Player Stats
              </h2>
              <PixelHeart size={28} />
            </div>
            <p className="text-gray-300 font-semibold">Skills and achievements unlocked</p>
          </div>

          {/* Unified HUD Bar */}
          <div
            className="flex flex-col md:flex-row items-stretch gap-3 p-4"
            style={{
              backgroundColor: '#3A3A3A',
              border: '4px solid #2A2A2A',
              boxShadow: '0 6px 0 #1A1A1A, 0 10px 25px rgba(0,0,0,0.6)',
            }}
          >
            {badges.map((badge, index) => (
              <motion.div
                key={badge.label}
                className="flex items-center gap-3 px-4 py-3 flex-1"
                style={{
                  backgroundColor: '#2A2A2A',
                  border: '3px solid #1A1A1A',
                }}
                whileHover={{
                  y: -4,
                  boxShadow: '0 6px 0 #0A0A0A, 0 8px 20px rgba(0,0,0,0.6)',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                {/* Icon badge */}
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: badge.color,
                    border: '2px solid #2A2A2A',
                    boxShadow: 'inset -1px -1px 0 rgba(0,0,0,0.3), inset 1px 1px 0 rgba(255,255,255,0.3)',
                  }}
                >
                  <badge.icon className="w-6 h-6 text-white" style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.5))' }} />
                </div>

                {/* Text and stars */}
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white leading-tight mb-1 truncate" style={{ textShadow: '1px 1px 0 #000' }}>
                    {badge.label}
                  </div>
                  <div className="text-xs text-gray-400 mb-1">{badge.level}</div>

                  {/* Level stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-3 h-3"
                        style={{
                          backgroundColor: i < badge.stars ? '#FDD835' : '#2A2A2A',
                          border: '1px solid #1A1A1A',
                          imageRendering: 'pixelated',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
