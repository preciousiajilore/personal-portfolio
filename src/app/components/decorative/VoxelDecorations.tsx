import { motion } from "motion/react";

// Floating pixel gems
export function PixelGem({ color, size = 12, delay = 0, top, left }: any) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left }}
      animate={{
        y: [0, -10, 0],
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          border: '2px solid rgba(0,0,0,0.3)',
          boxShadow: `0 0 8px ${color}`,
          imageRendering: 'pixelated',
        }}
      />
    </motion.div>
  );
}

// Small voxel flower
export function VoxelFlower({ top, left, delay = 0 }: any) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left }}
      animate={{
        rotate: [0, 2, 0, -2, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
      }}
    >
      <svg width="24" height="32" viewBox="0 0 24 32" style={{ imageRendering: 'pixelated' }}>
        {/* Stem */}
        <rect x="10" y="16" width="4" height="16" fill="#7CB342" />
        {/* Petals */}
        <rect x="8" y="8" width="4" height="4" fill="#FFDCE8" />
        <rect x="12" y="8" width="4" height="4" fill="#FFDCE8" />
        <rect x="8" y="12" width="4" height="4" fill="#FFDCE8" />
        <rect x="12" y="12" width="4" height="4" fill="#FFDCE8" />
        {/* Center */}
        <rect x="10" y="10" width="4" height="4" fill="#FDD835" />
      </svg>
    </motion.div>
  );
}

// Tiny mushroom
export function VoxelMushroom({ top, left }: any) {
  return (
    <div className="absolute pointer-events-none" style={{ top, left }}>
      <svg width="16" height="20" viewBox="0 0 16 20" style={{ imageRendering: 'pixelated' }}>
        {/* Cap */}
        <rect x="2" y="4" width="12" height="8" fill="#E57373" />
        <rect x="4" y="6" width="4" height="2" fill="#FFCDD2" />
        <rect x="8" y="8" width="4" height="2" fill="#FFCDD2" />
        {/* Stem */}
        <rect x="6" y="12" width="4" height="8" fill="#F5F5F5" />
      </svg>
    </div>
  );
}

// Pixel sparkle
export function PixelSparkle({ top, left, delay = 0 }: any) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0.8, 1.2, 0.8],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay,
      }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" style={{ imageRendering: 'pixelated' }}>
        <rect x="5" y="0" width="2" height="12" fill="#FFF4BB" />
        <rect x="0" y="5" width="12" height="2" fill="#FFF4BB" />
        <rect x="3" y="3" width="6" height="6" fill="#FDD835" opacity="0.6" />
      </svg>
    </motion.div>
  );
}

// Floating block
export function FloatingBlock({ color, size = 16, top, left, delay = 0 }: any) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top, left }}
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          border: '2px solid rgba(0,0,0,0.3)',
          boxShadow: 'inset -2px -2px 0 rgba(0,0,0,0.3), inset 2px 2px 0 rgba(255,255,255,0.3)',
          imageRendering: 'pixelated',
        }}
      />
    </motion.div>
  );
}

// Small signpost
export function VoxelSignpost({ text, top, left }: any) {
  return (
    <div className="absolute pointer-events-none" style={{ top, left }}>
      <svg width="48" height="64" viewBox="0 0 48 64" style={{ imageRendering: 'pixelated' }}>
        {/* Post */}
        <rect x="20" y="0" width="8" height="64" fill="#8B6F47" />
        <rect x="22" y="2" width="4" height="60" fill="#A0826D" />
        {/* Sign */}
        <rect x="4" y="12" width="40" height="16" fill="#6A4FA0" />
        <rect x="6" y="14" width="36" height="12" fill="#8B7FB8" />
        {/* Text placeholder */}
        <text x="24" y="24" textAnchor="middle" fill="#FFF" fontSize="8" fontWeight="bold" style={{ imageRendering: 'pixelated' }}>
          {text}
        </text>
      </svg>
    </div>
  );
}

// Container for all decorations
export function VoxelDecorationsLayer() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Top left area */}
      <PixelGem color="#C8C3FF" top="15%" left="5%" delay={0} />
      <PixelSparkle top="12%" left="8%" delay={0.5} />
      <VoxelFlower top="20%" left="3%" delay={0} />

      {/* Top right area */}
      <PixelGem color="#FFDCE8" top="18%" left="92%" delay={0.8} />
      <FloatingBlock color="#9FD356" size={12} top="10%" left="88%" delay={1} />
      <PixelSparkle top="22%" left="95%" delay={1.5} />

      {/* Middle left */}
      <VoxelMushroom top="45%" left="2%" />
      <PixelGem color="#FFF4BB" top="50%" left="6%" delay={1.2} />
      <PixelSparkle top="48%" left="4%" delay={2} />

      {/* Middle right */}
      <VoxelFlower top="55%" left="94%" delay={0.6} />
      <FloatingBlock color="#AACFF1" size={14} top="48%" left="90%" delay={0.4} />

      {/* Bottom scattered */}
      <PixelGem color="#9FD356" top="75%" left="10%" delay={1.5} />
      <PixelSparkle top="78%" left="15%" delay={0.3} />
      <VoxelMushroom top="82%" left="88%" />
      <FloatingBlock color="#FFDCE8" size={10} top="80%" left="92%" delay={1.8} />

      {/* Additional ambient sparkles */}
      <PixelSparkle top="35%" left="50%" delay={2.5} />
      <PixelSparkle top="65%" left="48%" delay={1.8} />
    </div>
  );
}
