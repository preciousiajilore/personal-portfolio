import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export function GuideCharacter() {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
    >
      <motion.div
        className="relative"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full shadow-xl border-4 border-white flex items-center justify-center relative">
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
          <span className="text-3xl">✨</span>
        </div>

        <motion.div
          className="absolute -left-48 top-1/2 -translate-y-1/2 bg-white rounded-2xl px-4 py-3 shadow-lg border-2 border-purple-200 whitespace-nowrap"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-purple-600" />
            <p className="text-sm font-medium text-gray-700">Click a zone to explore!</p>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-white"></div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
