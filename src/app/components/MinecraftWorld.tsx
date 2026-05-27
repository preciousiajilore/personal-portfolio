import { motion } from "motion/react";

export function MinecraftWorld() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sky - clearer gradient */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to bottom, #87CEEB 0%, #B0D9F1 50%, #E8F4F8 100%)'
      }}></div>

      {/* Clouds - more subtle and fewer */}
      {[1, 2].map((i) => (
        <motion.div
          key={`cloud-${i}`}
          className="absolute opacity-30"
          style={{
            left: `${i * 35}%`,
            top: `${12 + i * 12}%`,
          }}
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 30 + i * 5, repeat: Infinity, ease: "linear" }}
        >
          {/* Pixelated cloud shape - smaller */}
          <div className="relative" style={{ imageRendering: 'pixelated' }}>
            <div className="flex">
              <div className="w-6 h-6 bg-white opacity-80"></div>
              <div className="w-6 h-6 bg-white opacity-80"></div>
              <div className="w-6 h-6 bg-white opacity-80"></div>
            </div>
            <div className="flex -mt-3">
              <div className="w-6 h-6 bg-white opacity-70"></div>
              <div className="w-6 h-6 bg-white opacity-80"></div>
              <div className="w-6 h-6 bg-white opacity-80"></div>
              <div className="w-6 h-6 bg-white opacity-80"></div>
              <div className="w-6 h-6 bg-white opacity-70"></div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Water layer - distinct blue, cleaner */}
      <div className="absolute bottom-0 left-0 right-0 h-[50%]" style={{
        background: 'linear-gradient(to bottom, #4A90E2 0%, #357ABD 100%)',
        borderTop: '4px solid #3A7AAD',
      }}>
        {/* Water blocks texture - more subtle */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `
            linear-gradient(90deg, transparent 0%, transparent 49%, rgba(255,255,255,0.3) 50%, transparent 51%),
            linear-gradient(0deg, transparent 0%, transparent 49%, rgba(255,255,255,0.3) 50%, transparent 51%)
          `,
          backgroundSize: '32px 32px',
          imageRendering: 'pixelated',
        }}></div>

        {/* Water shine animation - fewer */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`water-${i}`}
            className="absolute w-12 h-1"
            style={{
              left: `${i * 30}%`,
              bottom: `${25 + Math.random() * 20}%`,
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scaleX: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}
