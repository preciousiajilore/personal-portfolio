import { motion } from "motion/react";

export function PixelWorld() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sky gradient - purple/lavender sunset */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-400 via-purple-300 to-violet-200"></div>

      {/* Distant mountains/hills for depth */}
      <div className="absolute bottom-[40%] left-0 right-0 h-64">
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1200 256" className="opacity-40">
          <path d="M0,128 Q200,80 400,100 T800,80 L1200,100 L1200,256 L0,256 Z" fill="#8B5CF6" />
          <path d="M0,160 Q300,140 600,150 T1200,140 L1200,256 L0,256 Z" fill="#A78BFA" opacity="0.8" />
        </svg>
      </div>

      {/* Stars */}
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-yellow-200 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 50}%`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Ocean/Water base */}
      <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-b from-blue-300/80 to-blue-400/90">
        {/* Water sparkles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-200/60 rounded-full blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 60}%`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Floating particles/fireflies */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1.5 h-1.5 bg-yellow-300/70 rounded-full blur-[1px]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Clouds */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-12 bg-purple-200/40 rounded-full blur-md"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-32 right-20 w-40 h-14 bg-purple-200/30 rounded-full blur-md"
        animate={{ x: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </div>
  );
}
