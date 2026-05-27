import { motion } from "motion/react";

export function DecorativeElements() {
  return (
    <>
      {/* Left side decorative tree/plant */}
      <div className="fixed left-0 bottom-0 z-10 pointer-events-none hidden lg:block">
        <svg width="200" height="300" viewBox="0 0 200 300" className="opacity-60">
          {/* Tree trunk */}
          <rect x="85" y="180" width="30" height="120" fill="#8B4513" opacity="0.7" />

          {/* Foliage clusters - purple/lavender tones */}
          <circle cx="70" cy="160" r="35" fill="#C4B5FD" opacity="0.8" />
          <circle cx="100" cy="140" r="40" fill="#A78BFA" opacity="0.8" />
          <circle cx="130" cy="160" r="35" fill="#DDD6FE" opacity="0.8" />
          <circle cx="85" cy="180" r="30" fill="#C4B5FD" opacity="0.8" />
          <circle cx="115" cy="180" r="30" fill="#DDD6FE" opacity="0.8" />

          {/* Accent sparkles */}
          <circle cx="90" cy="150" r="3" fill="#FDE047" opacity="0.9" />
          <circle cx="110" cy="165" r="2" fill="#FDE047" opacity="0.9" />
          <circle cx="75" cy="175" r="2.5" fill="#FDE047" opacity="0.9" />
        </svg>
      </div>

      {/* Right side decorative tree/plant */}
      <div className="fixed right-0 bottom-0 z-10 pointer-events-none hidden lg:block">
        <svg width="200" height="300" viewBox="0 0 200 300" className="opacity-60">
          {/* Tree trunk */}
          <rect x="85" y="180" width="30" height="120" fill="#8B4513" opacity="0.7" />

          {/* Foliage clusters - purple/lavender tones */}
          <circle cx="70" cy="160" r="35" fill="#DDD6FE" opacity="0.8" />
          <circle cx="100" cy="140" r="40" fill="#C4B5FD" opacity="0.8" />
          <circle cx="130" cy="160" r="35" fill="#A78BFA" opacity="0.8" />
          <circle cx="85" cy="180" r="30" fill="#DDD6FE" opacity="0.8" />
          <circle cx="115" cy="180" r="30" fill="#C4B5FD" opacity="0.8" />

          {/* Accent sparkles */}
          <circle cx="90" cy="150" r="3" fill="#FDE047" opacity="0.9" />
          <circle cx="110" cy="165" r="2" fill="#FDE047" opacity="0.9" />
          <circle cx="75" cy="175" r="2.5" fill="#FDE047" opacity="0.9" />
        </svg>
      </div>

      {/* Floating lanterns */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={`lantern-${i}`}
          className="fixed z-10 pointer-events-none hidden md:block"
          style={{
            left: `${20 + i * 30}%`,
            top: `${10 + i * 5}%`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative">
            {/* Lantern glow */}
            <div className="absolute inset-0 bg-yellow-300/40 blur-lg rounded-lg w-8 h-10"></div>
            {/* Lantern body */}
            <div className="relative bg-gradient-to-b from-purple-300 to-purple-400 w-8 h-10 rounded-lg border-2 border-purple-500/50 shadow-lg">
              <div className="absolute inset-2 bg-yellow-200/60 rounded"></div>
            </div>
            {/* Lantern string */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-gray-600"></div>
          </div>
        </motion.div>
      ))}

      {/* Crystal formations */}
      <motion.div
        className="fixed bottom-20 left-1/4 z-10 pointer-events-none hidden xl:block"
        animate={{
          y: [0, -5, 0],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <svg width="60" height="80" viewBox="0 0 60 80">
          <polygon points="30,10 40,50 20,50" fill="#A78BFA" opacity="0.7" />
          <polygon points="30,10 40,50 35,55" fill="#8B5CF6" opacity="0.8" />
          <polygon points="30,10 20,50 25,55" fill="#C4B5FD" opacity="0.6" />
          <circle cx="30" cy="15" r="3" fill="#FDE047" opacity="0.9" />
        </svg>
      </motion.div>

      <motion.div
        className="fixed bottom-20 right-1/4 z-10 pointer-events-none hidden xl:block"
        animate={{
          y: [0, -5, 0],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
      >
        <svg width="60" height="80" viewBox="0 0 60 80">
          <polygon points="30,10 40,50 20,50" fill="#C4B5FD" opacity="0.7" />
          <polygon points="30,10 40,50 35,55" fill="#A78BFA" opacity="0.8" />
          <polygon points="30,10 20,50 25,55" fill="#DDD6FE" opacity="0.6" />
          <circle cx="30" cy="15" r="3" fill="#FDE047" opacity="0.9" />
        </svg>
      </motion.div>
    </>
  );
}
