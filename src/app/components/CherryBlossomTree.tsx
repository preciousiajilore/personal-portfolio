import { motion } from "motion/react";

interface CherryBlossomTreeProps {
  position: "left" | "right";
}

export function CherryBlossomTree({ position }: CherryBlossomTreeProps) {
  const isLeft = position === "left";

  return (
    <div className={`fixed ${isLeft ? 'left-0' : 'right-0'} bottom-0 z-20 pointer-events-none`}>
      <svg
        width="300"
        height="600"
        viewBox="0 0 300 600"
        className="drop-shadow-2xl"
      >
        {/* Tree trunk - voxel/blocky style */}
        <rect x="120" y="300" width="60" height="300" fill="#8B4513" opacity="0.9" />
        <rect x="110" y="310" width="10" height="280" fill="#654321" opacity="0.6" />
        <rect x="170" y="310" width="10" height="280" fill="#A0522D" opacity="0.4" />

        {/* Branch blocks */}
        <rect x="60" y="320" width="70" height="15" fill="#8B4513" opacity="0.9" />
        <rect x="170" y="340" width="80" height="15" fill="#8B4513" opacity="0.9" />
        <rect x="50" y="380" width="80" height="15" fill="#8B4513" opacity="0.9" />
        <rect x="170" y="400" width="90" height="15" fill="#8B4513" opacity="0.9" />

        {/* Cherry blossom clusters - peony pink voxel style */}
        {/* Top cluster */}
        <rect x="90" y="200" width="40" height="40" fill="#FFDCE8" opacity="0.95" rx="4" />
        <rect x="110" y="180" width="50" height="50" fill="#FFDCE8" opacity="1" rx="4" />
        <rect x="140" y="200" width="45" height="45" fill="#FFDCE8" opacity="0.95" rx="4" />
        <rect x="100" y="220" width="35" height="35" fill="#FFF0E1" opacity="0.9" rx="4" />
        <rect x="145" y="225" width="35" height="35" fill="#FFF0E1" opacity="0.9" rx="4" />

        {/* Middle-left cluster */}
        <rect x="30" y="280" width="50" height="50" fill="#FFDCE8" opacity="0.95" rx="4" />
        <rect x="50" y="260" width="45" height="45" fill="#FFDCE8" opacity="1" rx="4" />
        <rect x="20" y="310" width="40" height="40" fill="#FFF0E1" opacity="0.9" rx="4" />
        <rect x="60" y="305" width="35" height="35" fill="#FFDCE8" opacity="0.95" rx="4" />

        {/* Middle-right cluster */}
        <rect x="180" y="300" width="55" height="55" fill="#FFDCE8" opacity="0.95" rx="4" />
        <rect x="200" y="280" width="50" height="50" fill="#FFDCE8" opacity="1" rx="4" />
        <rect x="220" y="310" width="40" height="40" fill="#FFF0E1" opacity="0.9" rx="4" />
        <rect x="175" y="335" width="45" height="45" fill="#FFDCE8" opacity="0.95" rx="4" />

        {/* Bottom cluster */}
        <rect x="100" y="260" width="100" height="80" fill="#FFDCE8" opacity="0.9" rx="4" />
        <rect x="110" y="250" width="85" height="70" fill="#FFDCE8" opacity="0.95" rx="4" />
        <rect x="130" y="270" width="55" height="55" fill="#FFF0E1" opacity="0.95" rx="4" />

        {/* Voxel flower details */}
        {Array.from({ length: 20 }).map((_, i) => (
          <rect
            key={i}
            x={60 + Math.random() * 180}
            y={200 + Math.random() * 180}
            width="8"
            height="8"
            fill={i % 3 === 0 ? "#FFFFFF" : i % 3 === 1 ? "#FFF0E1" : "#FFDCE8"}
            opacity="0.8"
            rx="2"
          />
        ))}

        {/* Hanging lanterns - butter and peony */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="70" y="360" width="2" height="30" fill="#8B7355" />
          <rect x="68" y="390" width="6" height="12" fill="#FEFDD0" rx="1" />
          <rect x="69" y="392" width="4" height="8" fill="#FFF4BB" opacity="0.9" />
          <circle cx="71" cy="396" r="2" fill="#FFFFFF" opacity="0.7" />
        </motion.g>

        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <rect x="200" y="380" width="2" height="25" fill="#8B7355" />
          <rect x="198" y="405" width="6" height="12" fill="#FFDCE8" rx="1" />
          <rect x="199" y="407" width="4" height="8" fill="#FFF0E1" opacity="0.9" />
          <circle cx="201" cy="411" r="2" fill="#FFFFFF" opacity="0.7" />
        </motion.g>
      </svg>
    </div>
  );
}
