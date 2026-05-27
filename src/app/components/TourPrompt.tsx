import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export function TourPrompt() {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40 backdrop-blur-md rounded-2xl p-4 shadow-2xl border-3 max-w-xs"
      style={{
        backgroundColor: 'rgba(255, 240, 225, 0.95)',
        borderColor: '#C8C3FF'
      }}
      initial={{ opacity: 0, x: 100, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ delay: 1.5, type: "spring" }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-start gap-3">
        {/* Gem icon */}
        <div className="p-2 rounded-xl shadow-lg flex-shrink-0" style={{
          background: 'linear-gradient(to bottom right, #C8C3FF, #FFDCE8)'
        }}>
          <Sparkles className="w-5 h-5 text-white" />
        </div>

        {/* Text content */}
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 text-sm mb-1">New here? Take a tour</h4>
          <p className="text-xs text-gray-600 mb-3">See how to explore!</p>

          <motion.button
            className="flex items-center gap-2 px-4 py-2 text-white text-xs font-bold rounded-full shadow-lg w-full justify-center"
            style={{
              background: 'linear-gradient(to right, #C8C3FF, #FFDCE8)'
            }}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Start Tour</span>
            <ArrowRight className="w-3 h-3" />
          </motion.button>
        </div>
      </div>

      {/* Decorative element */}
      <motion.div
        className="absolute -top-2 -left-2 w-6 h-6 rounded-full border-2 border-white shadow-lg"
        style={{ backgroundColor: '#FFF4BB' }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}
