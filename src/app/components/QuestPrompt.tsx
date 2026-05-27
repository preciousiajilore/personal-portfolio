import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function QuestPrompt() {
  return (
    <motion.div
      className="fixed bottom-8 right-8 z-40 w-64 p-4"
      style={{
        backgroundColor: '#3A3A3A',
        border: '4px solid #2A2A2A',
        boxShadow: '0 6px 0 #1A1A1A, 0 10px 25px rgba(0,0,0,0.6)',
      }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      whileHover={{ y: -4 }}
    >
      {/* Quest marker */}
      <div className="absolute -top-3 -left-3 w-8 h-8 flex items-center justify-center font-bold text-white" style={{
        backgroundColor: '#FDD835',
        border: '3px solid #F9A825',
        boxShadow: '0 3px 0 #F57F17, 0 0 12px rgba(253, 216, 53, 0.6)',
        textShadow: '1px 1px 0 #000',
      }}>
        !
      </div>

      {/* Header */}
      <div className="border-b-2 pb-2 mb-3" style={{ borderColor: '#2A2A2A' }}>
        <h4 className="font-bold text-white text-sm" style={{ textShadow: '1px 1px 0 #000' }}>
          NEW QUEST AVAILABLE
        </h4>
      </div>

      {/* Content */}
      <p className="text-white text-sm mb-1 font-semibold">New here? Take a tour</p>
      <p className="text-gray-300 text-xs mb-4">Learn how to explore this world and discover all the projects!</p>

      {/* Button */}
      <motion.button
        className="w-full py-2 px-4 flex items-center justify-center gap-2 font-bold text-white text-sm"
        style={{
          background: 'linear-gradient(180deg, #7CB342 0%, #689F38 100%)',
          border: '3px solid #558B2F',
          boxShadow: 'inset -2px -2px 0 #558B2F, inset 2px 2px 0 #9CCC65, 0 4px 0 #558B2F',
          textShadow: '1px 1px 0 rgba(0,0,0,0.5)',
        }}
        whileHover={{
          boxShadow: 'inset -2px -2px 0 #4A7C2F, inset 2px 2px 0 #8CBC55, 0 4px 0 #4A7C2F',
        }}
        whileTap={{
          boxShadow: 'inset 2px 2px 0 #4A7C2F, 0 2px 0 #558B2F',
          transform: 'translateY(2px)',
        }}
      >
        <span>START TOUR</span>
        <ArrowRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
}
