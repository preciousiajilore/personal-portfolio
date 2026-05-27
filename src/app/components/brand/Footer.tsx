import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { PrimaryLogo } from "./PrimaryLogo";
import { PixelHeart } from "./PixelHeart";
import { personalInfo } from "../../data/portfolioData";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "Home", path: "/" },
    { label: "Projects", path: "/projects" },
    { label: "About", path: "/about" },
    { label: "Resume", path: "/resume" },
    { label: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { label: "LinkedIn", url: `https://${personalInfo.linkedin}` },
    { label: "GitHub", url: `https://${personalInfo.github}` },
    { label: "Email", url: `mailto:${personalInfo.email}` },
  ];

  return (
    <footer
      className="relative py-16 px-4 sm:px-6 lg:px-8 mt-20"
      style={{
        background: 'linear-gradient(to bottom, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.95) 100%)',
        borderTop: '4px solid #2A2A2A',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo and tagline */}
          <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-4">
              <PrimaryLogo size="sm" animate={false} />
            </div>
            <p className="text-gray-700 text-sm font-semibold">
              Building meaningful solutions through code, design, and community
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-lg font-bold mb-4"
              style={{
                color: '#2A2A2A',
                textShadow: '1px 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-700 hover:text-[#5FDBEB] transition-colors font-semibold text-sm flex items-center gap-2"
                  >
                    <PixelHeart size={12} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3
              className="text-lg font-bold mb-4"
              style={{
                color: '#2A2A2A',
                textShadow: '1px 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              Connect
            </h3>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target={link.url.startsWith('http') ? '_blank' : undefined}
                    rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-700 hover:text-[#5FDBEB] transition-colors font-semibold text-sm flex items-center gap-2"
                  >
                    <PixelHeart size={12} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t-2 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: '#2A2A2A' }}
        >
          <div className="text-gray-600 text-sm font-semibold flex items-center gap-2">
            <span>© {currentYear} Precious Ajilore. Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <PixelHeart size={14} />
            </motion.div>
          </div>
          <div className="text-gray-600 text-sm font-semibold">
            Powered by React, TypeScript & Minecraft-inspired design
          </div>
        </div>
      </div>
    </footer>
  );
}
