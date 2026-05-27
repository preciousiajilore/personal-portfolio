import { motion } from "motion/react";
import { User, Sparkles, Star } from "lucide-react";

export function ProfileCard() {
  return (
    <div className="fixed bottom-8 left-8 z-40 hidden lg:block">
      <motion.div
        className="w-64 backdrop-blur-md rounded-3xl p-6 shadow-2xl border-3"
        style={{
          backgroundColor: 'rgba(255, 240, 225, 0.95)',
          borderColor: '#C8C3FF'
        }}
        initial={{ opacity: 0, x: -100, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        {/* Avatar with voxel style */}
        <div className="relative mb-4">
          <div className="w-24 h-24 mx-auto rounded-2xl flex items-center justify-center border-4 border-white shadow-xl relative overflow-hidden" style={{
            background: 'linear-gradient(to bottom right, #C8C3FF, #FFDCE8)'
          }}>
            {/* Pixel grid overlay */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-6 grid-rows-6 h-full">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border border-white/30"></div>
                ))}
              </div>
            </div>
            <User className="w-12 h-12 text-white relative z-10" />
          </div>
          {/* Online indicator */}
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full border-3 border-white shadow-lg animate-pulse" style={{ backgroundColor: '#B8E986' }}></div>
          {/* Level badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-white font-bold text-xs px-4 py-1 rounded-full border-2 border-white shadow-lg" style={{
            background: 'linear-gradient(to right, #FFF4BB, #FEFDD0)'
          }}>
            Lv. 12
          </div>
        </div>

        {/* Greeting */}
        <div className="text-center mb-4 mt-4">
          <h3 className="font-bold text-gray-800 text-lg mb-1">
            Hello, I'm Precious! ✨
          </h3>
          <div className="flex items-center justify-center gap-1 text-xs mb-2" style={{ color: '#8B86C0' }}>
            <Sparkles className="w-3 h-3" />
            <span className="font-semibold">AI Explorer • Builder • Dreamer</span>
          </div>
          <p className="text-xs text-gray-600">
            Let's build something meaningful together! 💜
          </p>
        </div>

        {/* XP Progress */}
        <div className="rounded-2xl p-3 border-2" style={{
          backgroundColor: '#C8C3FF20',
          borderColor: '#C8C3FF'
        }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-700">Explorer Level</span>
            <span className="text-xs font-semibold" style={{ color: '#8B86C0' }}>Lv. 12</span>
          </div>

          {/* Progress bar */}
          <div className="relative h-3 bg-white rounded-full overflow-hidden border-2 mb-1" style={{ borderColor: '#C8C3FF' }}>
            <motion.div
              className="absolute inset-y-0 left-0"
              style={{
                background: 'linear-gradient(to right, #C8C3FF, #FFDCE8)'
              }}
              initial={{ width: "0%" }}
              animate={{ width: "62.5%" }}
              transition={{ delay: 0.8, duration: 1.2 }}
            />
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">750 / 1200 XP</span>
            <div className="flex items-center gap-1" style={{ color: '#C9C393' }}>
              <Star className="w-3 h-3 fill-current" />
              <span className="font-semibold">Next: Lv. 13</span>
            </div>
          </div>
        </div>

        {/* Decorative gems */}
        <div className="absolute -top-3 -right-3">
          <motion.div
            className="w-8 h-8 rounded-lg border-2 border-white shadow-lg"
            style={{
              transform: "rotate(45deg)",
              backgroundColor: '#FFDCE8'
            }}
            animate={{ rotate: [45, 50, 45] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="absolute inset-1 rounded-sm" style={{ backgroundColor: 'rgba(255, 240, 225, 0.6)' }}></div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
