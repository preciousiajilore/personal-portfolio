import { motion } from "motion/react";
import { Map, User, Mail, FileText, Sparkles } from "lucide-react";

export function Navigation() {
  return (
    <motion.nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-40 bg-white/95 backdrop-blur-md rounded-full px-6 py-3 shadow-xl border-3 border-indigo-200/80"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="flex items-center gap-2">
        {/* Logo/Icon */}
        <div className="mr-2 px-3 py-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full">
          <Sparkles className="w-4 h-4 text-white" />
        </div>

        <button className="flex items-center gap-2 px-4 py-2 hover:bg-indigo-100 rounded-full transition-colors">
          <Map className="w-4 h-4 text-indigo-600" />
          <span className="text-sm font-semibold text-gray-700">Map</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 hover:bg-indigo-100 rounded-full transition-colors">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <span className="text-sm font-semibold text-gray-700">Projects</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 hover:bg-indigo-100 rounded-full transition-colors">
          <User className="w-4 h-4 text-indigo-600" />
          <span className="text-sm font-semibold text-gray-700">About</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 hover:bg-indigo-100 rounded-full transition-colors">
          <FileText className="w-4 h-4 text-purple-600" />
          <span className="text-sm font-semibold text-gray-700">Resume</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full transition-all shadow-lg ml-2">
          <Mail className="w-4 h-4" />
          <span className="text-sm font-semibold">Contact</span>
        </button>
      </div>
    </motion.nav>
  );
}
