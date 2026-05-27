import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface VoxelIslandProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
  glowColor: string;
  position: string;
  onClick: () => void;
  size?: "small" | "medium" | "large";
}

export function VoxelIsland({
  title,
  subtitle,
  icon: Icon,
  color,
  glowColor,
  position,
  onClick,
  size = "medium"
}: VoxelIslandProps) {
  const sizes = {
    small: "w-32 h-40",
    medium: "w-40 h-48",
    large: "w-48 h-56",
  };

  return (
    <motion.button
      className={`absolute ${position} group cursor-pointer z-30`}
      onClick={onClick}
      whileHover={{ scale: 1.1, y: -12 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative">
        {/* Hover glow */}
        <motion.div
          className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-300"
          style={{ backgroundColor: glowColor }}
        />

        {/* Island structure */}
        <div className={`relative ${sizes[size]}`}>
          {/* Water reflection below */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-full h-8 bg-gradient-to-b from-blue-300/40 to-transparent blur-sm rounded-[60%]"></div>

          {/* Floating island base - voxel style */}
          <svg width="100%" height="100%" viewBox="0 0 160 200" className="drop-shadow-2xl">
            {/* Bottom island blocks (dark) */}
            <path d="M 50,140 L 70,150 L 90,150 L 110,140 L 90,130 L 70,130 Z" fill="#7C6A46" opacity="0.7" />
            <path d="M 40,145 L 60,155 L 100,155 L 120,145 L 100,135 L 60,135 Z" fill="#8B7355" opacity="0.8" />

            {/* Middle grass layers */}
            <ellipse cx="80" cy="135" rx="50" ry="12" fill="#86BC42" opacity="0.9" />
            <ellipse cx="80" cy="130" rx="55" ry="14" fill="#9FD356" />
            <ellipse cx="80" cy="125" rx="58" ry="15" fill="#B8E986" />

            {/* Grass texture blocks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x={30 + (i % 4) * 15 + Math.random() * 10}
                y={120 + Math.floor(i / 4) * 8}
                width="6"
                height="6"
                fill={i % 2 === 0 ? "#7FAA3D" : "#9FD356"}
                opacity="0.6"
                rx="1"
              />
            ))}

            {/* Flowers/details */}
            <circle cx="45" cy="125" r="3" fill="#FFDCE8" />
            <circle cx="115" cy="128" r="2.5" fill="#FFF4BB" />
            <circle cx="60" cy="123" r="2" fill="#C8C3FF" />
            <circle cx="100" cy="126" r="3" fill="#FFFFFF" opacity="0.8" />

            {/* Small mushrooms */}
            <rect x="50" y="125" width="4" height="6" fill="#F5E6D3" rx="1" />
            <ellipse cx="52" cy="124" rx="4" ry="3" fill="#EF4444" />
            <circle cx="52" cy="123" r="1" fill="#FFFFFF" opacity="0.7" />

            <rect x="95" y="127" width="3" height="5" fill="#F5E6D3" rx="1" />
            <ellipse cx="96.5" cy="126" rx="3.5" ry="2.5" fill="#F97316" />
          </svg>

          {/* Voxel building on island */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2">
            <motion.div
              className={`relative ${color} rounded-lg shadow-2xl border-2 border-white/40`}
              style={{
                width: "64px",
                height: "64px",
                transform: "perspective(500px) rotateX(15deg)",
              }}
              whileHover={{ rotateY: 5 }}
            >
              {/* Building front */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg"></div>

              {/* Window blocks */}
              <div className="absolute top-2 left-2 w-5 h-5 bg-yellow-200/80 rounded-sm border border-white/40"></div>
              <div className="absolute top-2 right-2 w-5 h-5 bg-yellow-200/80 rounded-sm border border-white/40"></div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-8 bg-amber-900/50 rounded-sm border border-white/30"></div>

              {/* Icon on building */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 bg-white/30 rounded-lg backdrop-blur-sm">
                <Icon className="w-6 h-6 text-white drop-shadow-lg" />
              </div>

              {/* Roof */}
              <div
                className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-gradient-to-b from-rose-400 to-pink-500 rounded-sm border-2 border-white/40"
                style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
              ></div>

              {/* Glowing gem on top */}
              <motion.div
                className="absolute -top-8 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-white shadow-lg"
                style={{ backgroundColor: '#FFF4BB' }}
                animate={{
                  boxShadow: [
                    `0 0 10px ${glowColor}`,
                    `0 0 20px ${glowColor}`,
                    `0 0 10px ${glowColor}`,
                  ],
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </div>

          {/* Path/bridge connection */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-2 h-12 bg-gradient-to-b from-amber-600/80 to-transparent rounded-full"></div>
        </div>

        {/* Floating label card - game UI style */}
        <motion.div
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border-3 min-w-[160px]"
          style={{
            backgroundColor: 'rgba(255, 240, 225, 0.95)',
            borderColor: '#C8C3FF'
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5 }}
        >
          <div className="text-center">
            <h3 className="font-bold text-gray-800 text-sm mb-0.5">{title}</h3>
            <p className="text-xs text-gray-600">{subtitle}</p>
          </div>
          {/* Card decoration */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: '#FFDCE8' }}></div>
        </motion.div>
      </div>
    </motion.button>
  );
}
