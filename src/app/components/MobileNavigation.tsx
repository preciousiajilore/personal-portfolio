import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Map, User, Mail, FileText, Sparkles } from "lucide-react";
import { useState } from "react";
import { PixelHeart } from "./brand/PixelHeart";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { icon: Map, label: "Map", color: "#C8C3FF", path: "/" },
    { icon: Sparkles, label: "Projects", color: "#FFDCE8", path: "/projects" },
    { icon: User, label: "About", color: "#AACFF1", path: "/about" },
    { icon: FileText, label: "Resume", color: "#FFF4BB", path: "/resume" },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      <motion.button
        className="fixed top-6 right-6 z-50 md:hidden p-3"
        style={{
          backgroundColor: '#3A3A3A',
          border: '4px solid #2A2A2A',
          boxShadow: '0 4px 0 #1A1A1A, 0 6px 15px rgba(0,0,0,0.5)',
        }}
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{
          boxShadow: 'inset 2px 2px 0 #1A1A1A, 0 2px 0 #1A1A1A',
          transform: 'translateY(2px)',
        }}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.5))' }} />
        ) : (
          <Menu className="w-6 h-6 text-white" style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.5))' }} />
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 z-40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              className="fixed top-24 right-6 z-40 p-4 md:hidden"
              style={{
                backgroundColor: '#3A3A3A',
                border: '4px solid #2A2A2A',
                boxShadow: '0 6px 0 #1A1A1A, 0 10px 25px rgba(0,0,0,0.6)',
              }}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
            >
              <div className="flex flex-col gap-2 min-w-[200px]">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center gap-3 px-3 py-3 text-left"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '2px solid #1A1A1A',
                    }}
                    onClick={() => handleNavigate(item.path)}
                  >
                    <div
                      className="w-8 h-8 flex items-center justify-center"
                      style={{
                        backgroundColor: item.color,
                        border: '2px solid #2A2A2A',
                      }}
                    >
                      <item.icon
                        className="w-5 h-5 text-white"
                        style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.5))' }}
                      />
                    </div>
                    <span className="font-bold text-white text-sm" style={{ textShadow: '1px 1px 0 #000' }}>
                      {item.label}
                    </span>
                  </button>
                ))}

                <button
                  className="flex items-center gap-3 px-3 py-3 text-white font-bold text-sm mt-2"
                  style={{
                    background: 'linear-gradient(180deg, #7CB342 0%, #689F38 100%)',
                    border: '3px solid #558B2F',
                    boxShadow: 'inset -2px -2px 0 #558B2F, inset 2px 2px 0 #9CCC65, 0 4px 0 #558B2F',
                    textShadow: '1px 1px 0 rgba(0,0,0,0.5)',
                  }}
                  onClick={() => handleNavigate('/contact')}
                >
                  <Mail className="w-5 h-5" />
                  <span>Contact</span>
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
