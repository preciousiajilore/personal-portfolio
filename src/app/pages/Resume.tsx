import { motion } from "motion/react";
import { Download, Briefcase, GraduationCap, Code2, Award, ExternalLink } from "lucide-react";
import { education, experiences, skills, personalInfo } from "../data/portfolioData";
import { PixelPanel } from "../components/shared/PixelPanel";
import { PixelButton } from "../components/shared/PixelButton";
import { VoxelDecorationsLayer } from "../components/decorative/VoxelDecorations";

export function Resume() {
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
            Experience Inventory
          </h1>
          <p
            className="text-lg md:text-xl font-semibold mb-6"
            style={{
              color: '#2A2A2A',
              textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
            }}
          >
            Skills, achievements, and journey through the tech world
          </p>

          {/* Download Resume Button */}
          <PixelButton
            onClick={() => {
              // TODO: Add actual resume PDF download link
              console.log("Download resume");
            }}
            variant="primary"
            size="lg"
          >
            <Download className="w-5 h-5 inline mr-2" />
            Download PDF Resume
          </PixelButton>
        </motion.div>

        {/* Contact Info Banner */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <PixelPanel variant="dark" className="p-6">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-300">
              <span>📧 {personalInfo.email}</span>
              <span>📱 {personalInfo.phone}</span>
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                💼 LinkedIn
              </a>
              <a
                href={`https://${personalInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                💻 GitHub
              </a>
              <a
                href={`https://${personalInfo.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                🌐 Portfolio
              </a>
            </div>
          </PixelPanel>
        </motion.div>

        {/* Education */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-6 h-6 text-white" />
            <h2 className="text-3xl font-bold text-white" style={{ textShadow: '2px 2px 0 #000' }}>
              Education
            </h2>
          </div>

          <PixelPanel variant="dark" className="p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-white mb-1" style={{ textShadow: '1px 1px 0 #000' }}>
                  {education.institution}
                </h3>
                <p className="text-gray-300">
                  {education.degree} in {education.field}
                </p>
                <p className="text-sm text-gray-400">{education.location}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">GPA: {education.gpa}</p>
                <p className="text-sm text-gray-400">Expected {education.graduationDate}</p>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-bold text-white text-sm mb-2">Coursework:</h4>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '2px solid #1A1A1A',
                      color: '#AACFF1',
                    }}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-2">Leadership:</h4>
              <ul className="space-y-1">
                {education.leadership.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-purple-400 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </PixelPanel>
        </motion.div>

        {/* Experience */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-6 h-6 text-white" />
            <h2 className="text-3xl font-bold text-white" style={{ textShadow: '2px 2px 0 #000' }}>
              Experience
            </h2>
          </div>

          <div className="space-y-4">
            {experiences.map((exp, index) => (
              <PixelPanel key={exp.id} variant="dark" className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1" style={{ textShadow: '1px 1px 0 #000' }}>
                      {exp.title}
                    </h3>
                    <p className="text-gray-300 font-semibold">{exp.company}</p>
                    <p className="text-sm text-gray-400">{exp.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-300 font-semibold">
                      {exp.startDate} - {exp.endDate}
                    </p>
                    {exp.current && (
                      <span
                        className="inline-block px-2 py-1 text-xs font-bold mt-1"
                        style={{
                          backgroundColor: '#7CB342',
                          border: '2px solid #558B2F',
                          color: '#FFF',
                          textShadow: '1px 1px 0 #000',
                        }}
                      >
                        CURRENT
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.description.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span className="text-green-400 mt-1 flex-shrink-0">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: '#2A2A2A',
                        border: '2px solid #1A1A1A',
                        color: '#9FD356',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </PixelPanel>
            ))}
          </div>
        </motion.div>

        {/* Skills Tree */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="w-6 h-6 text-white" />
            <h2 className="text-3xl font-bold text-white" style={{ textShadow: '2px 2px 0 #000' }}>
              Skills Tree
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skillGroup, index) => (
              <PixelPanel key={index} variant="dark" className="p-6">
                <h3 className="text-lg font-bold text-white mb-3" style={{ textShadow: '1px 1px 0 #000' }}>
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm font-semibold"
                      style={{
                        backgroundColor: '#2A2A2A',
                        border: '2px solid #1A1A1A',
                        color: index % 4 === 0 ? '#C8C3FF' : index % 4 === 1 ? '#AACFF1' : index % 4 === 2 ? '#9FD356' : '#FFDCE8',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </PixelPanel>
            ))}
          </div>
        </motion.div>

        {/* Achievements/Awards */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-white" />
            <h2 className="text-3xl font-bold text-white" style={{ textShadow: '2px 2px 0 #000' }}>
              Achievements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PixelPanel variant="dark" className="p-6">
              <div className="flex items-start gap-3">
                <div
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: '#FDD835',
                    border: '3px solid #F9A825',
                    boxShadow: '0 3px 0 #F57F17',
                  }}
                >
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">URI Stipend Recipient</h4>
                  <p className="text-sm text-gray-300">
                    Awarded prestigious Undergraduate Research Initiative Stipend for excellence in advancing clinical
                    outcomes through machine learning methodology
                  </p>
                </div>
              </div>
            </PixelPanel>

            <PixelPanel variant="dark" className="p-6">
              <div className="flex items-start gap-3">
                <div
                  className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: '#FEFDD0',
                    border: '3px solid #E8C77D',
                    boxShadow: '0 3px 0 #D4A747',
                  }}
                >
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">ColorStack President & Founder</h4>
                  <p className="text-sm text-gray-300">
                    Founded and led ColorStack UofA chapter, organizing tech events and building community for
                    underrepresented students
                  </p>
                </div>
              </div>
            </PixelPanel>
          </div>
        </motion.div>

        {/* Download CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <PixelPanel variant="dark" className="p-8">
            <h3 className="text-2xl font-bold text-white mb-3" style={{ textShadow: '2px 2px 0 #000' }}>
              Want a traditional PDF?
            </h3>
            <p className="text-gray-300 mb-6">
              Download a printable version for your records
            </p>
            <PixelButton
              onClick={() => {
                // TODO: Add actual resume PDF download link
                console.log("Download resume");
              }}
              variant="success"
              size="lg"
            >
              <Download className="w-5 h-5 inline mr-2" />
              Download PDF Resume
            </PixelButton>
          </PixelPanel>
        </motion.div>
      </div>
    </div>
  );
}
