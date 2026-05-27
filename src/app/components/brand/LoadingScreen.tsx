import { motion } from "motion/react";
import { PixelHeart } from "./PixelHeart";

export function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: '#87CEEB' }}
    >
      <div className="text-center">
        {/* Pixel Heart with heartbeat pulse */}
        <div className="mb-6 flex justify-center">
          <PixelHeart size={64} animate="pulse" />
        </div>

        {/* Loading text */}
        <motion.p
          className="text-white text-xl font-bold"
          style={{ textShadow: '2px 2px 0 #2A2A2A' }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Loading...
        </motion.p>

        {/* Pixel loading bar */}
        <div
          className="mt-6 w-64 h-4 mx-auto"
          style={{
            backgroundColor: '#2A2A2A',
            border: '2px solid #1A1A1A',
            imageRendering: 'pixelated',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              background: 'repeating-linear-gradient(90deg, #5FDBEB 0px, #5FDBEB 8px, #4AC4D4 8px, #4AC4D4 16px)',
              imageRendering: 'pixelated',
            }}
            animate={{
              width: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      </div>
    </div>
  );
}
