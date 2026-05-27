import { motion } from "motion/react";

export function VoxelWorld() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: '#BED9F4' }}>
      {/* Dreamy sky gradient - soft blues and creams */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to bottom, #BED9F4 0%, #AACFF1 40%, #FFF4BB 100%)'
      }}></div>

      {/* Soft glow circles */}
      <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: '#FFDCE8', opacity: 0.4 }}></div>
      <div className="absolute top-32 left-1/3 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: '#C8C3FF', opacity: 0.3 }}></div>

      {/* Stars */}
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 40}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Reflective water base */}
      <div className="absolute bottom-0 left-0 right-0 h-[55%]">
        {/* Water surface - soft blues */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(190, 217, 244, 0.85), rgba(170, 207, 241, 0.9))'
        }}></div>

        {/* Water reflections shimmer */}
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={`water-${i}`}
              className="absolute w-16 h-1 bg-white/20 blur-sm"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: `${Math.random() * 50}%`,
              }}
              animate={{
                opacity: [0.1, 0.4, 0.1],
                scaleX: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Water depth gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{
          background: 'linear-gradient(to top, rgba(170, 207, 241, 0.5), transparent)'
        }}></div>
      </div>

      {/* Floating cherry blossom petals - peony pink */}
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          className="absolute w-2 h-2 rounded-full opacity-70"
          style={{ backgroundColor: '#FFDCE8' }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, 100, 200],
            x: [0, Math.random() * 50 - 25, Math.random() * 50 - 25],
            rotate: [0, 360],
            opacity: [0.6, 0.3, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        />
      ))}

      {/* Sparkles - soft yellow */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute text-sm"
          style={{ color: '#FFF4BB' }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          ✨
        </motion.div>
      ))}

      {/* Floating lanterns scattered in sky */}
      {[1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={`lantern-${i}`}
          className="absolute z-10"
          style={{
            left: `${15 + i * 15}%`,
            top: `${10 + (i % 3) * 15}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg width="40" height="60" viewBox="0 0 40 60">
            {/* Lantern string */}
            <line x1="20" y1="0" x2="20" y2="12" stroke="#8B7355" strokeWidth="2" />

            {/* Lantern body - butter and peony */}
            <rect x="12" y="12" width="16" height="24" rx="2" fill={i % 2 === 0 ? "#FEFDD0" : "#FFDCE8"} opacity="0.95" />
            <rect x="13" y="14" width="14" height="20" rx="1" fill="#FFF4BB" opacity="0.7" />

            {/* Glow effect */}
            <circle cx="20" cy="24" r="8" fill="#FFF" opacity="0.3" />

            {/* Bottom tassel */}
            <line x1="20" y1="36" x2="20" y2="42" stroke="#FFF4BB" strokeWidth="3" />
            <circle cx="20" cy="44" r="2" fill="#FEFDD0" />

            {/* Decorative dots */}
            <circle cx="16" cy="18" r="1.5" fill="#FFF" opacity="0.7" />
            <circle cx="24" cy="18" r="1.5" fill="#FFF" opacity="0.7" />
          </svg>

          {/* Pulsing glow */}
          <motion.div
            className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full blur-xl"
            style={{ backgroundColor: i % 2 === 0 ? "#FEFDD0" : "#FFDCE8" }}
            animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      ))}

      {/* Small mushrooms on water surface */}
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={`mushroom-${i}`}
          className="absolute bottom-[55%] z-10"
          style={{
            left: `${10 + i * 20}%`,
          }}
          animate={{
            y: [0, -5, 0],
          }}
          transition={{
            duration: 3 + i * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg width="20" height="24" viewBox="0 0 20 24">
            {/* Stem */}
            <rect x="7" y="12" width="6" height="12" fill="#F5E6D3" rx="2" />

            {/* Cap */}
            <ellipse cx="10" cy="10" rx="9" ry="8" fill={i % 2 === 0 ? "#EF4444" : "#F97316"} />
            <ellipse cx="10" cy="11" rx="7" ry="6" fill={i % 2 === 0 ? "#DC2626" : "#EA580C"} opacity="0.7" />

            {/* Spots */}
            <circle cx="6" cy="9" r="1.5" fill="#FFF" opacity="0.8" />
            <circle cx="14" cy="9" r="1.5" fill="#FFF" opacity="0.8" />
            <circle cx="10" cy="7" r="1.2" fill="#FFF" opacity="0.8" />
          </svg>
        </motion.div>
      ))}

      {/* Lily pads on water */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={`lily-${i}`}
          className="absolute bottom-[50%] z-10"
          style={{
            left: `${25 + i * 15}%`,
          }}
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32">
            {/* Lily pad */}
            <ellipse cx="16" cy="16" rx="14" ry="12" fill="#86BC42" opacity="0.8" />
            <ellipse cx="16" cy="16" rx="11" ry="9" fill="#9FD356" opacity="0.9" />

            {/* Notch */}
            <path d="M 16,4 L 18,16 L 14,16 Z" fill="#7FAA3D" opacity="0.6" />

            {/* Flower (optional on some) */}
            {i === 2 && (
              <>
                <circle cx="16" cy="16" r="3" fill="#FFDCE8" />
                <circle cx="16" cy="16" r="2" fill="#FFDCE8" opacity="0.8" />
                <circle cx="16" cy="16" r="1" fill="#FFF4BB" />
              </>
            )}
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
