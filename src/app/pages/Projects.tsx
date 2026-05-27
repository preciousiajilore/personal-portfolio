import { useState } from "react";
import { motion } from "motion/react";
import { Filter, ExternalLink, Github, FileText } from "lucide-react";
import { projects, zones, zoneColors } from "../data/portfolioData";
import { PixelPanel } from "../components/shared/PixelPanel";
import { PixelButton } from "../components/shared/PixelButton";
import { LevelBadge } from "../components/shared/LevelBadge";
import { VoxelDecorationsLayer } from "../components/decorative/VoxelDecorations";

export function Projects() {
  const [selectedZone, setSelectedZone] = useState<string>("all");

  const filteredProjects =
    selectedZone === "all"
      ? projects
      : projects.filter((p) => p.zone === selectedZone);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const regularProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 relative" style={{ backgroundColor: '#87CEEB' }}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/60"></div>

      {/* Subtle decorations */}
      <VoxelDecorationsLayer />

      <div className="max-w-7xl mx-auto relative z-10">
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
            Quest Board
          </h1>
          <p
            className="text-lg md:text-xl font-semibold"
            style={{
              color: '#2A2A2A',
              textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
            }}
          >
            All adventures, challenges, and accomplishments
          </p>
        </motion.div>

        {/* Filter bar */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <PixelPanel variant="dark" className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="w-5 h-5 text-white" />
              <h3 className="text-white font-bold" style={{ textShadow: '1px 1px 0 #000' }}>
                Filter by Zone
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                className={`px-4 py-2 font-bold text-sm transition-all ${
                  selectedZone === "all" ? "text-white" : "text-gray-400"
                }`}
                style={{
                  backgroundColor: selectedZone === "all" ? '#2A2A2A' : '#1A1A1A',
                  border: '2px solid #0A0A0A',
                  boxShadow: selectedZone === "all" ? 'inset 0 2px 4px rgba(0,0,0,0.5)' : 'none',
                }}
                onClick={() => setSelectedZone("all")}
              >
                All Zones ({projects.length})
              </button>

              {zones.map((zone) => {
                const count = projects.filter((p) => p.zone === zone.id).length;
                return (
                  <button
                    key={zone.id}
                    className={`px-4 py-2 font-bold text-sm transition-all ${
                      selectedZone === zone.id ? "text-white" : "text-gray-400"
                    }`}
                    style={{
                      backgroundColor: selectedZone === zone.id ? zoneColors[zone.id].color : '#1A1A1A',
                      border: '2px solid #0A0A0A',
                      boxShadow: selectedZone === zone.id ? 'inset 0 2px 4px rgba(0,0,0,0.5)' : 'none',
                      textShadow: selectedZone === zone.id ? '1px 1px 0 #000' : 'none',
                    }}
                    onClick={() => setSelectedZone(zone.id)}
                  >
                    {zone.title} ({count})
                  </button>
                );
              })}
            </div>
          </PixelPanel>
        </motion.div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div
                className="px-4 py-2 font-bold text-white"
                style={{
                  backgroundColor: '#FDD835',
                  border: '3px solid #F9A825',
                  boxShadow: '0 3px 0 #F57F17',
                  textShadow: '1px 1px 0 #000',
                }}
              >
                FEATURED QUESTS
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} delay={0.4} />
              ))}
            </div>
          </div>
        )}

        {/* Regular Projects */}
        {regularProjects.length > 0 && (
          <div>
            <motion.h3
              className="text-2xl font-bold text-white mb-6"
              style={{ textShadow: '2px 2px 0 #000' }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              All Quests
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} delay={0.4} />
              ))}
            </div>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <PixelPanel variant="dark" className="p-12 text-center">
            <p className="text-gray-400 text-lg">No quests found in this zone.</p>
          </PixelPanel>
        )}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: any;
  index: number;
  delay: number;
}

function ProjectCard({ project, index, delay }: ProjectCardProps) {
  const zoneColor = zoneColors[project.zone]?.color || "#9C7FD8";

  return (
    <motion.div
      className="relative cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + index * 0.1 }}
      whileHover={{ y: -6 }}
    >
      <PixelPanel variant="dark" className="p-4 h-full flex flex-col" hoverable>
        {/* Level badge */}
        <LevelBadge
          level={project.level}
          color={zoneColor}
          size="md"
          className="absolute -top-3 -right-3"
        />

        {/* Category badge */}
        <div
          className="inline-block px-3 py-1 mb-3 text-xs font-bold w-fit"
          style={{
            backgroundColor: zoneColor,
            border: '2px solid #1A1A1A',
            color: '#FFF',
            textShadow: '1px 1px 0 #000',
          }}
        >
          {project.category}
        </div>

        {/* Title */}
        <h3 className="font-bold text-white text-lg mb-2" style={{ textShadow: '2px 2px 0 #000' }}>
          {project.title}
        </h3>

        {/* Quest label */}
        <div
          className="inline-block px-3 py-1 mb-3 text-xs font-bold w-fit"
          style={{
            backgroundColor: '#2A2A2A',
            border: '2px solid #1A1A1A',
            color: '#FFF4BB',
          }}
        >
          LEVEL {project.level} QUEST
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3 flex-grow">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag: string, i: number) => (
            <span
              key={i}
              className="px-2 py-1 text-xs font-semibold"
              style={{
                backgroundColor: '#2A2A2A',
                border: '2px solid #1A1A1A',
                color: '#AACFF1',
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span
              className="px-2 py-1 text-xs font-semibold"
              style={{
                backgroundColor: '#2A2A2A',
                border: '2px solid #1A1A1A',
                color: '#FFF4BB',
              }}
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mt-auto">
          {project.github && (
            <button
              className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-white"
              style={{
                backgroundColor: '#2A2A2A',
                border: '2px solid #1A1A1A',
                textShadow: '1px 1px 0 #000',
              }}
              onClick={() => window.open(project.github, '_blank')}
            >
              <Github className="w-3 h-3" />
              GitHub
            </button>
          )}
          {project.demo && (
            <button
              className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-white"
              style={{
                backgroundColor: '#2A2A2A',
                border: '2px solid #1A1A1A',
                textShadow: '1px 1px 0 #000',
              }}
              onClick={() => window.open(project.demo, '_blank')}
            >
              <ExternalLink className="w-3 h-3" />
              Demo
            </button>
          )}
          <button
            className="flex items-center gap-1 px-3 py-2 text-xs font-bold flex-grow justify-center"
            style={{
              background: `linear-gradient(180deg, ${zoneColor} 0%, ${zoneColor}CC 100%)`,
              border: '2px solid #1A1A1A',
              color: '#FFF',
              textShadow: '1px 1px 0 #000',
            }}
          >
            <FileText className="w-3 h-3" />
            View Quest
          </button>
        </div>
      </PixelPanel>
    </motion.div>
  );
}
