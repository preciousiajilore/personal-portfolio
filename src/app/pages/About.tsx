import { motion } from "motion/react";
import { User, Star, Target, Heart, Code, Brain, Palette, Users as UsersIcon, MapPin, GraduationCap, Sparkles } from "lucide-react";
import { personalInfo, education, skills } from "../data/portfolioData";
import { PixelPanel } from "../components/shared/PixelPanel";
import { VoxelDecorationsLayer } from "../components/decorative/VoxelDecorations";

export function About() {
  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#87CEEB' }}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>

      {/* Subtle decorations */}
      <VoxelDecorationsLayer />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{
              color: '#FFFFFF',
              textShadow: '4px 4px 0 #2A2A2A, 6px 6px 0 rgba(0,0,0,0.3)',
            }}
          >
            Character Profile
          </h1>
          <p
            className="text-lg md:text-xl font-semibold"
            style={{
              color: '#2A2A2A',
              textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
            }}
          >
            Level 12 Explorer • Builder • Dreamer
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Character Card */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <PixelPanel variant="dark" className="p-6">
              {/* Avatar placeholder - TODO: Replace with actual photo */}
              <div
                className="w-full aspect-square mb-4 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #C8C3FF 0%, #A99FE8 100%)',
                  border: '4px solid #2A2A2A',
                  boxShadow: 'inset -4px -4px 0 rgba(0,0,0,0.3)',
                  imageRendering: 'pixelated',
                }}
              >
                <User className="w-24 h-24 text-white" style={{ filter: 'drop-shadow(2px 2px 0 rgba(0,0,0,0.3))' }} />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-xs text-white/80 italic">
                    {/* TODO: Add your photo here later */}
                  </p>
                </div>
              </div>

              {/* Name and Title */}
              <h2 className="text-2xl font-bold text-white mb-2 text-center" style={{ textShadow: '2px 2px 0 #000' }}>
                {personalInfo.name}
              </h2>
              <p className="text-sm text-gray-300 mb-4 text-center">{personalInfo.title}</p>

              {/* Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-gray-300">Computing Science Student</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-gray-300">{education.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm text-gray-300">GPA: {education.gpa}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-gray-300">Graduating {education.graduationDate}</span>
                </div>
              </div>

              {/* Contact info */}
              <div
                className="p-3 space-y-2"
                style={{
                  backgroundColor: '#2A2A2A',
                  border: '2px solid #1A1A1A',
                }}
              >
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="block text-xs text-gray-300 hover:text-white transition-colors"
                >
                  📧 {personalInfo.email}
                </a>
                <a
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-gray-300 hover:text-white transition-colors"
                >
                  💼 LinkedIn
                </a>
                <a
                  href={`https://${personalInfo.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-gray-300 hover:text-white transition-colors"
                >
                  💻 GitHub
                </a>
              </div>
            </PixelPanel>
          </motion.div>

          {/* Right Column - Story and Skills */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* My Story */}
            <PixelPanel variant="dark" className="p-6">
              <h3 className="text-2xl font-bold text-white mb-4" style={{ textShadow: '2px 2px 0 #000' }}>
                My Story
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  I'm a Computing Science student at the University of Alberta with a passion for building intelligent
                  solutions that make a real-world impact. My journey in tech spans AI/ML research, full-stack
                  development, mobile apps, and UX design.
                </p>
                <p>
                  Currently, I'm working as an Undergraduate Researcher developing survival analysis models in PyTorch
                  for healthcare data, a Mobile App Developer translating Figma prototypes into production-ready code,
                  and a Software Developer building automation frameworks that process hundreds of applications.
                </p>
                <p>
                  Beyond code, I'm the President & Founder of ColorStack UofA, where I organize tech events, secure
                  sponsorships, and build supportive communities for underrepresented students in computing.
                </p>
              </div>
            </PixelPanel>

            {/* What I Care About */}
            <PixelPanel variant="dark" className="p-6">
              <h3 className="text-2xl font-bold text-white mb-4" style={{ textShadow: '2px 2px 0 #000' }}>
                What I Care About
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: '#C8C3FF',
                      border: '2px solid #2A2A2A',
                    }}
                  >
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">AI/ML Research</h4>
                    <p className="text-xs text-gray-400">
                      Building intelligent systems that solve real problems in healthcare and beyond
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: '#9FD356',
                      border: '2px solid #2A2A2A',
                    }}
                  >
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">Software Development</h4>
                    <p className="text-xs text-gray-400">
                      Creating scalable, impactful applications with clean architecture
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: '#FFDCE8',
                      border: '2px solid #2A2A2A',
                    }}
                  >
                    <Palette className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">Design & UX</h4>
                    <p className="text-xs text-gray-400">
                      Designing beautiful, intuitive experiences that users love
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: '#FEFDD0',
                      border: '2px solid #2A2A2A',
                    }}
                  >
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">Community Impact</h4>
                    <p className="text-xs text-gray-400">
                      Building inclusive communities and mentoring underrepresented students
                    </p>
                  </div>
                </div>
              </div>
            </PixelPanel>

            {/* Current Missions */}
            <PixelPanel variant="dark" className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white" style={{ textShadow: '2px 2px 0 #000' }}>
                  Current Missions
                </h3>
              </div>
              <div className="space-y-3">
                <div
                  className="p-3 border-l-4"
                  style={{
                    backgroundColor: '#2A2A2A',
                    borderColor: '#C8C3FF',
                  }}
                >
                  <h4 className="font-bold text-white text-sm mb-1">Undergraduate Researcher</h4>
                  <p className="text-xs text-gray-400">
                    Building MTLR survival models in PyTorch for clinical outcome prediction (May 2025 - Present)
                  </p>
                </div>

                <div
                  className="p-3 border-l-4"
                  style={{
                    backgroundColor: '#2A2A2A',
                    borderColor: '#9FD356',
                  }}
                >
                  <h4 className="font-bold text-white text-sm mb-1">Mobile App Developer</h4>
                  <p className="text-xs text-gray-400">
                    Translating Figma prototypes into production mobile apps at Smartertech (Jan 2026 - Present)
                  </p>
                </div>

                <div
                  className="p-3 border-l-4"
                  style={{
                    backgroundColor: '#2A2A2A',
                    borderColor: '#FEFDD0',
                  }}
                >
                  <h4 className="font-bold text-white text-sm mb-1">ColorStack President</h4>
                  <p className="text-xs text-gray-400">
                    Leading UofA chapter, organizing events, and building community for underrepresented students
                  </p>
                </div>
              </div>
            </PixelPanel>

            {/* Skills Overview */}
            <PixelPanel variant="dark" className="p-6">
              <h3 className="text-2xl font-bold text-white mb-4" style={{ textShadow: '2px 2px 0 #000' }}>
                Skills & Tools
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.slice(0, 4).map((skillGroup, index) => (
                  <div key={index}>
                    <h4 className="font-bold text-white text-sm mb-2">{skillGroup.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.slice(0, 6).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: '#2A2A2A',
                            border: '2px solid #1A1A1A',
                            color: '#AACFF1',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                      {skillGroup.items.length > 6 && (
                        <span
                          className="px-2 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: '#2A2A2A',
                            border: '2px solid #1A1A1A',
                            color: '#FFF4BB',
                          }}
                        >
                          +{skillGroup.items.length - 6}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-4 text-center">
                View full skills tree on the <a href="/resume" className="text-purple-400 hover:text-purple-300">Resume page</a>
              </p>
            </PixelPanel>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
