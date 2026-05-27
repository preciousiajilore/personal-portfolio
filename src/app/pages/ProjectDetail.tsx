import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Github, ExternalLink, FileText, ChevronRight } from "lucide-react";
import { projects, zoneColors } from "../data/portfolioData";
import { PixelPanel } from "../components/shared/PixelPanel";
import { PixelButton } from "../components/shared/PixelButton";
import { LevelBadge } from "../components/shared/LevelBadge";
import { VoxelDecorationsLayer } from "../components/decorative/VoxelDecorations";

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#87CEEB' }}>
        <PixelPanel variant="dark" className="p-12 text-center">
          <h2 className="text-2xl font-bold text-white mb-4" style={{ textShadow: '2px 2px 0 #000' }}>
            Quest Not Found
          </h2>
          <p className="text-gray-400 mb-6">This quest does not exist in the archives.</p>
          <PixelButton onClick={() => navigate('/projects')}>
            Return to Quest Board
          </PixelButton>
        </PixelPanel>
      </div>
    );
  }

  const zoneColor = zoneColors[project.zone]?.color || "#9C7FD8";
  const otherProjects = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#87CEEB' }}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>

      {/* Subtle decorations */}
      <VoxelDecorationsLayer />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back button */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <button
            className="flex items-center gap-2 px-4 py-2 text-white font-bold"
            style={{
              backgroundColor: '#3A3A3A',
              border: '3px solid #2A2A2A',
              boxShadow: '0 4px 0 #1A1A1A',
              textShadow: '1px 1px 0 #000',
            }}
            onClick={() => navigate('/projects')}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Quest Board
          </button>
        </motion.div>

        <PixelPanel variant="dark" className="p-8 mb-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: zoneColor,
                    border: '2px solid #1A1A1A',
                    color: '#FFF',
                    textShadow: '1px 1px 0 #000',
                  }}
                >
                  {project.category}
                </div>
                <div
                  className="px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: '#2A2A2A',
                    border: '2px solid #1A1A1A',
                    color: '#FFF4BB',
                  }}
                >
                  LEVEL {project.level} QUEST
                </div>
              </div>

              <h1
                className="text-3xl md:text-4xl font-bold text-white mb-2"
                style={{ textShadow: '3px 3px 0 #000' }}
              >
                {project.title}
              </h1>
              <p className="text-gray-300 text-lg">{project.description}</p>
            </div>

            <LevelBadge level={project.level} color={zoneColor} size="lg" />
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 mb-8">
            {project.github && (
              <button
                className="flex items-center gap-2 px-4 py-2 font-bold text-white"
                style={{
                  backgroundColor: '#2A2A2A',
                  border: '3px solid #1A1A1A',
                  boxShadow: '0 3px 0 #0A0A0A',
                  textShadow: '1px 1px 0 #000',
                }}
                onClick={() => window.open(project.github, '_blank')}
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </button>
            )}
            {project.demo && (
              <button
                className="flex items-center gap-2 px-4 py-2 font-bold text-white"
                style={{
                  backgroundColor: '#2A2A2A',
                  border: '3px solid #1A1A1A',
                  boxShadow: '0 3px 0 #0A0A0A',
                  textShadow: '1px 1px 0 #000',
                }}
                onClick={() => window.open(project.demo, '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </button>
            )}
            {project.caseStudy && (
              <button
                className="flex items-center gap-2 px-4 py-2 font-bold text-white"
                style={{
                  backgroundColor: '#2A2A2A',
                  border: '3px solid #1A1A1A',
                  boxShadow: '0 3px 0 #0A0A0A',
                  textShadow: '1px 1px 0 #000',
                }}
                onClick={() => window.open(project.caseStudy, '_blank')}
              >
                <FileText className="w-4 h-4" />
                Case Study
              </button>
            )}
          </div>

          {/* Content sections */}
          <div className="space-y-8">
            {/* Problem/Challenge */}
            {project.problem && (
              <div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ textShadow: '2px 2px 0 #000' }}
                >
                  The Challenge
                </h3>
                <PixelPanel variant="medium" className="p-4">
                  <p className="text-gray-300 leading-relaxed">{project.problem}</p>
                </PixelPanel>
              </div>
            )}

            {/* Solution */}
            {project.solution && (
              <div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ textShadow: '2px 2px 0 #000' }}
                >
                  What I Built
                </h3>
                <PixelPanel variant="medium" className="p-4">
                  <p className="text-gray-300 leading-relaxed">{project.solution}</p>
                </PixelPanel>
              </div>
            )}

            {/* Role */}
            {project.role && (
              <div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ textShadow: '2px 2px 0 #000' }}
                >
                  My Role
                </h3>
                <PixelPanel variant="medium" className="p-4">
                  <p className="text-gray-300 leading-relaxed">{project.role}</p>
                </PixelPanel>
              </div>
            )}

            {/* Tech Stack */}
            <div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ textShadow: '2px 2px 0 #000' }}
              >
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag: string, i: number) => (
                  <span
                    key={i}
                    className="px-3 py-2 text-sm font-semibold"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '2px solid #1A1A1A',
                      color: '#AACFF1',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            {project.outcomes && project.outcomes.length > 0 && (
              <div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ textShadow: '2px 2px 0 #000' }}
                >
                  Outcomes & Impact
                </h3>
                <PixelPanel variant="medium" className="p-4">
                  <ul className="space-y-2">
                    {project.outcomes.map((outcome: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <div
                          className="w-2 h-2 mt-2 flex-shrink-0"
                          style={{
                            backgroundColor: zoneColor,
                            boxShadow: '0 0 4px currentColor',
                          }}
                        ></div>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </PixelPanel>
              </div>
            )}

            {/* Placeholder for screenshots */}
            <div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ textShadow: '2px 2px 0 #000' }}
              >
                Screenshots
              </h3>
              <PixelPanel variant="medium" className="p-8 text-center">
                <p className="text-gray-400">
                  {/* TODO: Add project screenshots here */}
                  Screenshots coming soon. Replace this placeholder with actual project images.
                </p>
              </PixelPanel>
            </div>
          </div>
        </PixelPanel>

        {/* Next Quest / Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <h3
              className="text-2xl font-bold text-white mb-6"
              style={{ textShadow: '2px 2px 0 #000' }}
            >
              Next Quest
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherProjects.map((nextProject) => {
                const nextZoneColor = zoneColors[nextProject.zone]?.color || "#9C7FD8";
                return (
                  <PixelPanel
                    key={nextProject.id}
                    variant="dark"
                    className="p-4 cursor-pointer"
                    hoverable
                    onClick={() => navigate(`/projects/${nextProject.id}`)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div
                        className="px-2 py-1 text-xs font-bold"
                        style={{
                          backgroundColor: nextZoneColor,
                          border: '2px solid #1A1A1A',
                          color: '#FFF',
                          textShadow: '1px 1px 0 #000',
                        }}
                      >
                        {nextProject.category}
                      </div>
                      <LevelBadge level={nextProject.level} color={nextZoneColor} size="sm" />
                    </div>
                    <h4 className="font-bold text-white mb-2" style={{ textShadow: '1px 1px 0 #000' }}>
                      {nextProject.title}
                    </h4>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-3">
                      {nextProject.description}
                    </p>
                    <div className="flex items-center gap-1 text-xs font-bold text-white">
                      <span>View Quest</span>
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </PixelPanel>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
