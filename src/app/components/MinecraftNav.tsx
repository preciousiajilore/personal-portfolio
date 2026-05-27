import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { Map, Sparkles, User, FileText, Mail } from "lucide-react";
import { PixelHeart } from "./brand/PixelHeart";

export function MinecraftNav() {
  const navigate = useNavigate();

  const navItems = [
    { icon: Map, label: 'Map', color: '#C8C3FF', path: '/' },
    { icon: Sparkles, label: 'Projects', color: '#FFDCE8', path: '/projects' },
    { icon: User, label: 'About', color: '#AACFF1', path: '/about' },
    { icon: FileText, label: 'Resume', color: '#FFF4BB', path: '/resume' },
  ];

  return (
    <motion.nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 p-2"
      style={{
        backgroundColor: '#3A3A3A',
        boxShadow: '0 4px 0 #1A1A1A, 0 8px 20px rgba(0,0,0,0.5)',
        border: '3px solid #2A2A2A',
        borderBottom: '4px solid #1A1A1A',
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
    >
      {/* Logo slot with Pixel Heart */}
      <Link to="/" className="px-4 py-2 flex items-center gap-3 border-r-2 group" style={{ borderColor: '#2A2A2A' }}>
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
        >
          <PixelHeart size={28} animate="pop" showSparkle />
        </motion.div>
        <span className="font-bold text-white text-sm group-hover:text-[#5FDBEB] transition-colors" style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.8)' }}>
          Precious' World
        </span>
      </Link>

      {/* Nav slots */}
      {navItems.map((item) => (
        <motion.button
          key={item.label}
          className="relative w-12 h-12 flex items-center justify-center group"
          style={{
            backgroundColor: '#4A4A4A',
            boxShadow: 'inset -2px -2px 0 #2A2A2A, inset 2px 2px 0 #6A6A6A',
            border: '2px solid #3A3A3A',
          }}
          whileHover={{
            backgroundColor: '#5A5A5A',
            boxShadow: 'inset -2px -2px 0 #3A3A3A, inset 2px 2px 0 #7A7A7A',
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(item.path)}
        >
          <item.icon className="w-5 h-5" style={{ color: item.color }} />

          {/* Tooltip */}
          <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none px-3 py-2 whitespace-nowrap text-xs font-bold text-white"
            style={{
              backgroundColor: '#2A2A2A',
              border: '2px solid #1A1A1A',
              boxShadow: '0 4px 0 #000000',
            }}
          >
            {item.label}
          </div>
        </motion.button>
      ))}

      {/* Contact button slot */}
      <motion.button
        className="ml-2 px-6 py-2 flex items-center gap-2 font-bold text-white"
        style={{
          background: 'linear-gradient(180deg, #C8C3FF 0%, #A99FE8 100%)',
          boxShadow: 'inset -2px -2px 0 #8A7FC8, inset 2px 2px 0 #E8E3FF, 0 4px 0 #8A7FC8',
          border: '2px solid #A99FE8',
          textShadow: '1px 1px 0 rgba(0,0,0,0.5)',
        }}
        whileHover={{
          boxShadow: 'inset -2px -2px 0 #7A6FB8, inset 2px 2px 0 #D8D3EF, 0 4px 0 #7A6FB8',
        }}
        whileTap={{
          boxShadow: 'inset 2px 2px 0 #7A6FB8, 0 2px 0 #8A7FC8',
          transform: 'translateY(2px)',
        }}
        onClick={() => navigate('/contact')}
      >
        <Mail className="w-4 h-4" />
        <span className="text-sm">Contact</span>
      </motion.button>
    </motion.nav>
  );
}
