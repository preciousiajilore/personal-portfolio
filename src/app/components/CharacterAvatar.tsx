import { motion } from "motion/react";
import { User, Sparkles } from "lucide-react";

export function CharacterAvatar() {
  return (
    <motion.div
      className="fixed bottom-8 left-8 z-30 hidden md:block"
      initial={{ opacity: 0, scale: 0, x: -100 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
    >
      <div className="relative">
        {/* Character card */}
        <motion.div
          className="bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-2xl border-3 border-purple-200"
          whileHover={{ scale: 1.05 }}
        >
          {/* Avatar circle */}
          <div className="relative w-20 h-20 mb-3">
            <div className="w-full h-full bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
              <User className="w-10 h-10 text-white" />
            </div>
            {/* Status indicator */}
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-3 border-white shadow-md animate-pulse"></div>
            {/* Level badge */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 font-bold text-xs px-3 py-1 rounded-full border-2 border-white shadow-lg">
              Lvl 99
            </div>
          </div>

          {/* Name */}
          <div className="text-center">
            <h3 className="font-bold text-gray-800 text-sm mb-1">Hi, I'm Precious!</h3>
            <div className="flex items-center justify-center gap-1 text-purple-600">
              <Sparkles className="w-3 h-3" />
              <span className="text-xs font-semibold">Explorer</span>
            </div>
          </div>
        </motion.div>

        {/* Floating sparkles around avatar */}
        <motion.div
          className="absolute -top-2 -right-2 text-yellow-300 text-xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨
        </motion.div>
      </div>
    </motion.div>
  );
}
