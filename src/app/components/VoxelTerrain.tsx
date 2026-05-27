import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface VoxelTerrainProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  position: string;
  onClick: () => void;
  size?: "small" | "medium" | "large";
}

export function VoxelTerrain({
  title,
  subtitle,
  icon: Icon,
  color,
  position,
  onClick,
  size = "medium"
}: VoxelTerrainProps) {
  const sizes = {
    small: { width: 140, height: 160 },
    medium: { width: 180, height: 200 },
    large: { width: 220, height: 240 },
  };

  const currentSize = sizes[size];

  return (
    <motion.button
      className={`absolute ${position} cursor-pointer z-30 group`}
      onClick={onClick}
      whileHover={{ scale: 1.08, y: -8 }}
      whileTap={{ scale: 0.98 }}
    >
      <svg
        width={currentSize.width}
        height={currentSize.height}
        viewBox={`0 0 ${currentSize.width} ${currentSize.height}`}
        style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.4))' }}
      >
        {/* Island base - layered voxel blocks */}
        {/* Bottom dark layer */}
        <rect x="30" y={currentSize.height - 60} width="80" height="20" fill="#5C4A3A" />
        <polygon points={`30,${currentSize.height - 60} 110,${currentSize.height - 60} 120,${currentSize.height - 50} 40,${currentSize.height - 50}`} fill="#4A3828" />
        <polygon points={`110,${currentSize.height - 60} 110,${currentSize.height - 40} 120,${currentSize.height - 30} 120,${currentSize.height - 50}`} fill="#3A2818" />

        {/* Middle dirt layer */}
        <rect x="25" y={currentSize.height - 80} width="90" height="20" fill="#8B6F47" />
        <polygon points={`25,${currentSize.height - 80} 115,${currentSize.height - 80} 125,${currentSize.height - 70} 35,${currentSize.height - 70}`} fill="#6F5A3A" />
        <polygon points={`115,${currentSize.height - 80} 115,${currentSize.height - 60} 125,${currentSize.height - 50} 125,${currentSize.height - 70}`} fill="#5A452A" />

        {/* Top grass layer - vibrant green */}
        <rect x="20" y={currentSize.height - 100} width="100" height="20" fill="#7CB342" />
        <polygon points={`20,${currentSize.height - 100} 120,${currentSize.height - 100} 130,${currentSize.height - 90} 30,${currentSize.height - 90}`} fill="#9CCC65" />
        <polygon points={`120,${currentSize.height - 100} 120,${currentSize.height - 80} 130,${currentSize.height - 70} 130,${currentSize.height - 90}`} fill="#689F38" />

        {/* Grass texture blocks */}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x={30 + (i % 4) * 20 + Math.random() * 10}
            y={currentSize.height - 95 + Math.floor(i / 4) * 8}
            width="6"
            height="6"
            fill="#558B2F"
            opacity="0.6"
          />
        ))}

        {/* Building structure - voxel style */}
        <g transform={`translate(${currentSize.width / 2 - 25}, ${currentSize.height - 140})`}>
          {/* Building base */}
          <rect x="0" y="0" width="50" height="40" fill={color} />
          <polygon points="0,0 50,0 55,5 5,5" fill={`${color}dd`} />
          <polygon points="50,0 50,40 55,45 55,5" fill={`${color}aa`} />

          {/* Window blocks */}
          <rect x="8" y="8" width="12" height="12" fill="#FFE082" stroke="#FFC107" strokeWidth="2" />
          <rect x="30" y="8" width="12" height="12" fill="#FFE082" stroke="#FFC107" strokeWidth="2" />
          <rect x="19" y="24" width="12" height="14" fill="#6D4C41" stroke="#5D4037" strokeWidth="2" />

          {/* Roof - pyramid */}
          <polygon
            points="25,−15 0,0 50,0"
            fill="#D32F2F"
            stroke="#B71C1C"
            strokeWidth="2"
          />
          <polygon
            points="25,-15 50,0 55,5 30,-10"
            fill="#C62828"
          />

          {/* Icon badge */}
          <rect x="15" y="45" width="20" height="20" fill="#2A2A2A" stroke="#1A1A1A" strokeWidth="2" />
          <rect x="16" y="46" width="18" height="18" fill="#3A3A3A" />
          <foreignObject x="18" y="48" width="14" height="14">
            <Icon className="w-full h-full text-white" />
          </foreignObject>

          {/* Glowing crystal on top */}
          <rect x="22" y="-20" width="6" height="6" fill="#FFF4BB" stroke="#FDD835" strokeWidth="1" transform="rotate(45 25 -17)" style={{ filter: 'drop-shadow(0 0 8px #FFF4BB)' }} />
        </g>

        {/* Decorative flowers */}
        <rect x="35" y={currentSize.height - 95} width="4" height="4" fill="#FFDCE8" />
        <rect x="85" y={currentSize.height - 92} width="4" height="4" fill="#C8C3FF" />
        <rect x="55" y={currentSize.height - 94} width="4" height="4" fill="#FFF4BB" />
      </svg>

      {/* Sign label - pixel style */}
      <motion.div
        className="absolute -bottom-16 left-1/2 -translate-x-1/2 px-4 py-2 min-w-[140px] text-center"
        style={{
          backgroundColor: '#3A3A3A',
          border: '3px solid #2A2A2A',
          boxShadow: '0 4px 0 #1A1A1A, 0 6px 12px rgba(0,0,0,0.5)',
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h3 className="font-bold text-white text-sm mb-1" style={{ textShadow: '1px 1px 0 #000' }}>
          {title}
        </h3>
        <p className="text-xs text-gray-300">{subtitle}</p>

        {/* Sign post */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: '#8B6F47' }}></div>
      </motion.div>
    </motion.button>
  );
}
