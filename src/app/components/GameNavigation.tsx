import { motion } from "motion/react";
import { Map, Sparkles, User, FileText, Mail, Gem } from "lucide-react";

export function GameNavigation() {
  return (
    <motion.nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 backdrop-blur-md rounded-full px-8 py-4 shadow-2xl border-4"
      style={{
        backgroundColor: 'rgba(255, 240, 225, 0.95)',
        borderColor: '#C8C3FF'
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="flex items-center gap-4">
        {/* Logo badge */}
        <div className="flex items-center gap-2 mr-4 pr-4 border-r-2" style={{ borderColor: '#C8C3FF' }}>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg border-2 border-white" style={{
              background: 'linear-gradient(to bottom right, #C8C3FF, #FFDCE8)'
            }}>
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: '#FFF4BB' }}></div>
          </div>
          <span className="font-bold text-gray-800 text-sm">Precious' World</span>
        </div>

        {/* Nav items - game style */}
        <button className="flex items-center gap-2 px-4 py-2 rounded-full transition-all group" style={{ ':hover': { backgroundColor: '#FFDCE8' } }}>
          <div className="p-1.5 rounded-lg transition-colors" style={{ backgroundColor: '#C8C3FF40' }}>
            <Map className="w-4 h-4" style={{ color: '#8B86C0' }} />
          </div>
          <span className="text-sm font-semibold text-gray-700">Map</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded-full transition-all group">
          <div className="p-1.5 rounded-lg transition-colors" style={{ backgroundColor: '#FFDCE840' }}>
            <Sparkles className="w-4 h-4" style={{ color: '#D8A9B8' }} />
          </div>
          <span className="text-sm font-semibold text-gray-700">Projects</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded-full transition-all group">
          <div className="p-1.5 rounded-lg transition-colors" style={{ backgroundColor: '#AACFF140' }}>
            <User className="w-4 h-4" style={{ color: '#7BA5C9' }} />
          </div>
          <span className="text-sm font-semibold text-gray-700">About</span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 rounded-full transition-all group">
          <div className="p-1.5 rounded-lg transition-colors" style={{ backgroundColor: '#FFF4BB40' }}>
            <FileText className="w-4 h-4" style={{ color: '#C9C393' }} />
          </div>
          <span className="text-sm font-semibold text-gray-700">Resume</span>
        </button>

        <button className="flex items-center gap-2 px-5 py-2.5 text-white rounded-full transition-all shadow-lg ml-2" style={{
          background: 'linear-gradient(to right, #C8C3FF, #FFDCE8)'
        }}>
          <Mail className="w-4 h-4" />
          <span className="text-sm font-bold">Contact</span>
        </button>

        {/* Decorative gem */}
        <motion.div
          className="ml-2 pl-4 border-l-2"
          style={{ borderColor: '#C8C3FF' }}
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="w-8 h-8 rounded-lg border-2 border-white shadow-lg flex items-center justify-center transform rotate-45" style={{
            background: 'linear-gradient(to bottom right, #FFDCE8, #FEFDD0)'
          }}>
            <Gem className="w-4 h-4 text-white transform -rotate-45" />
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
