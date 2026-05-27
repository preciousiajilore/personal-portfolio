import { motion } from "motion/react";
import { User, Star } from "lucide-react";

export function GamePanel() {
  return (
    <div className="fixed bottom-8 left-8 z-40 hidden lg:block">
      <motion.div
        className="w-72 p-4"
        style={{
          backgroundColor: '#3A3A3A',
          border: '4px solid #2A2A2A',
          boxShadow: '0 6px 0 #1A1A1A, 0 10px 25px rgba(0,0,0,0.6)',
        }}
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        {/* Header with title */}
        <div className="border-b-2 pb-3 mb-4" style={{ borderColor: '#2A2A2A' }}>
          <h3 className="font-bold text-white text-sm" style={{ textShadow: '1px 1px 0 #000' }}>
            PLAYER STATUS
          </h3>
        </div>

        {/* Avatar section */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-16 h-16 relative" style={{
            background: 'linear-gradient(135deg, #C8C3FF 0%, #A99FE8 100%)',
            border: '3px solid #2A2A2A',
            boxShadow: 'inset -2px -2px 0 rgba(0,0,0,0.3)',
            imageRendering: 'pixelated',
          }}>
            <User className="w-full h-full p-2 text-white" />

            {/* Online indicator */}
            <div className="absolute -top-1 -right-1 w-4 h-4 border-2 border-white" style={{
              backgroundColor: '#7CB342',
              boxShadow: '0 0 8px #7CB342',
            }}></div>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-1" style={{ textShadow: '1px 1px 0 #000' }}>
              Precious
            </h4>
            <p className="text-xs text-gray-300">AI Explorer</p>
            <p className="text-xs text-gray-300">Builder • Dreamer</p>
          </div>
        </div>

        {/* Level section */}
        <div className="mb-4 p-3" style={{
          backgroundColor: '#2A2A2A',
          border: '2px solid #1A1A1A',
        }}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-gray-300">EXPLORER LEVEL</span>
            <span className="text-xs font-bold text-white">Lv. 12</span>
          </div>

          {/* XP Bar - Minecraft style */}
          <div className="relative h-6 border-2" style={{
            backgroundColor: '#1A1A1A',
            borderColor: '#0A0A0A',
          }}>
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{
                background: 'repeating-linear-gradient(90deg, #7CB342 0px, #7CB342 8px, #689F38 8px, #689F38 16px)',
                boxShadow: 'inset 0 -2px 0 rgba(0,0,0,0.3)',
              }}
              initial={{ width: '0%' }}
              animate={{ width: '62.5%' }}
              transition={{ delay: 0.5, duration: 1 }}
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold text-white" style={{ textShadow: '1px 1px 0 #000' }}>
                750 / 1200 XP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 mt-2 text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-semibold">Next: Lv. 13</span>
          </div>
        </div>

        {/* Message */}
        <div className="p-2 text-xs text-gray-300 italic border-l-2" style={{ borderColor: '#C8C3FF' }}>
          "Let's build something meaningful together!"
        </div>

        {/* Decorative pixel corner */}
        <div className="absolute -top-2 -right-2 w-6 h-6" style={{
          background: 'linear-gradient(135deg, #FFF4BB 0%, #FDD835 100%)',
          border: '2px solid #F9A825',
          boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
          transform: 'rotate(45deg)',
        }}></div>
      </motion.div>
    </div>
  );
}
