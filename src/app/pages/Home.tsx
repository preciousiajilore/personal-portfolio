import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Brain, Database, Code, Palette, Users } from "lucide-react";
import { VoxelTerrain } from "../components/VoxelTerrain";
import { ProjectModal } from "../components/ProjectModal";
import { BottomHUD } from "../components/BottomHUD";
import { HeroSceneDecor } from "../components/decorative/HeroSceneDecor";
import { PrimaryLogo } from "../components/brand/PrimaryLogo";
import { PixelHeart } from "../components/brand/PixelHeart";
import { projects } from "../data/portfolioData";

interface Project {
  title: string;
  description: string;
  tags: string[];
  level: number;
  link?: string;
  github?: string;
}

interface ZoneData {
  id: string;
  title: string;
  description: string;
  color: string;
  glowColor: string;
  icon: any;
  projects: Project[];
}

const zones: ZoneData[] = [
  {
    id: "ai-ml",
    title: "AI / ML",
    description: "Intelligent solutions & models",
    color: "#9C7FD8",
    glowColor: "#C8C3FF",
    icon: Brain,
    projects: projects.filter((p) => p.zone === "ai-ml").slice(0, 2) as any,
  },
  {
    id: "data",
    title: "Data",
    description: "Meaningful insights & analytics",
    color: "#6BA5D8",
    glowColor: "#AACFF1",
    icon: Database,
    projects: projects.filter((p) => p.zone === "data").slice(0, 2) as any,
  },
  {
    id: "software",
    title: "Software Dev",
    description: "Scalable & impactful apps",
    color: "#6BAF7D",
    glowColor: "#9FD356",
    icon: Code,
    projects: projects.filter((p) => p.zone === "software").slice(0, 2) as any,
  },
  {
    id: "design",
    title: "Design / UX",
    description: "Beautiful & intuitive experiences",
    color: "#E89FC4",
    glowColor: "#FFDCE8",
    icon: Palette,
    projects: projects.filter((p) => p.zone === "design").slice(0, 2) as any,
  },
  {
    id: "community",
    title: "Community",
    description: "Leading & building together",
    color: "#E8C77D",
    glowColor: "#FEFDD0",
    icon: Users,
    projects: projects.filter((p) => p.zone === "community").slice(0, 2) as any,
  },
];

export function Home() {
  const navigate = useNavigate();
  const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);

  const handleZoneClick = (zone: ZoneData) => {
    setSelectedZone(zone);
    if (zone.projects.length > 0) {
      setSelectedProject(zone.projects[0]);
      setShowProjectModal(true);
    }
  };

  return (
    <div className="relative">
      <section className="relative min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <HeroSceneDecor />
        <motion.div
          className="pointer-events-none absolute left-1/2 top-[10.5rem] z-10 w-[230px] -translate-x-1/2 sm:top-[11rem] sm:w-[280px] lg:left-auto lg:right-[4%] lg:top-[12rem] lg:w-[380px] lg:translate-x-0 xl:right-[7%] xl:w-[430px]"
          animate={{
            y: [0, -14, 0],
            rotate: [0, 1.2, 0, -1.2, 0],
          }}
          transition={{
            duration: 8.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className="absolute inset-[14%] -z-10 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,220,232,0.35) 0%, rgba(95,219,235,0.18) 48%, transparent 76%)",
            }}
          />
          <motion.img
            src="/minecraft-precious.svg"
            alt="Minecraft-inspired portrait of Precious Ajilore"
            className="h-auto w-full object-contain"
            animate={{
              filter: [
                "drop-shadow(0 16px 30px rgba(0,0,0,0.22)) drop-shadow(0 0 20px rgba(200,195,255,0.18))",
                "drop-shadow(0 20px 36px rgba(0,0,0,0.26)) drop-shadow(0 0 28px rgba(95,219,235,0.24))",
                "drop-shadow(0 16px 30px rgba(0,0,0,0.22)) drop-shadow(0 0 20px rgba(255,220,232,0.18))",
              ],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
        <motion.div
          className="relative z-20 text-center mb-16 mt-20 w-full lg:pr-[24rem] xl:pr-[28rem]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Primary Logo */}
          <div className="flex justify-center mb-3 sm:mb-4">
            <PrimaryLogo
              size="xl"
              revolve
              className="max-w-[min(92vw,820px)] sm:max-w-[min(88vw,900px)]"
            />
          </div>

          {/* Tagline */}
          <motion.p
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 px-4"
            style={{
              color: '#FFFFFF',
              textShadow: '3px 3px 0 #2A2A2A',
              letterSpacing: '0.05em',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Welcome to My World
          </motion.p>
          <p
            className="text-lg sm:text-xl md:text-2xl mb-10 max-w-5xl mx-auto px-4 sm:px-8 font-semibold leading-relaxed"
            style={{
              color: '#2A2A2A',
              textShadow: '1px 1px 0 rgba(255,255,255,0.5)',
            }}
          >
            Exploring AI/ML, data, software development, design, and community impact
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>
            one project at a time.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <motion.button
              className="px-10 py-4 text-white font-bold text-lg"
              style={{
                background: 'linear-gradient(180deg, #9C7FD8 0%, #7D5FB8 100%)',
                border: '4px solid #6A4FA0',
                boxShadow:
                  'inset -3px -3px 0 #6A4FA0, inset 3px 3px 0 #BCAFDD, 0 6px 0 #5A3F90, 0 8px 20px rgba(0,0,0,0.4)',
                textShadow: '2px 2px 0 rgba(0,0,0,0.5)',
              }}
              whileHover={{
                boxShadow:
                  'inset -3px -3px 0 #5A3F90, inset 3px 3px 0 #ACAFCD, 0 6px 0 #4A2F80, 0 8px 25px rgba(0,0,0,0.5)',
              }}
              whileTap={{
                boxShadow: 'inset 3px 3px 0 #5A3F90, 0 3px 0 #5A3F90',
                transform: 'translateY(3px)',
              }}
              onClick={() => navigate('/projects')}
            >
              Start Exploring
            </motion.button>
            <motion.button
              className="px-10 py-4 font-bold text-lg"
              style={{
                backgroundColor: '#E8E8E8',
                border: '4px solid #B8B8B8',
                color: '#2A2A2A',
                boxShadow:
                  'inset -3px -3px 0 #B8B8B8, inset 3px 3px 0 #FFFFFF, 0 6px 0 #A8A8A8, 0 8px 20px rgba(0,0,0,0.4)',
                textShadow: '1px 1px 0 rgba(255,255,255,0.8)',
              }}
              whileHover={{
                boxShadow:
                  'inset -3px -3px 0 #A8A8A8, inset 3px 3px 0 #F8F8F8, 0 6px 0 #989898, 0 8px 25px rgba(0,0,0,0.5)',
              }}
              whileTap={{
                boxShadow: 'inset 3px 3px 0 #A8A8A8, 0 3px 0 #A8A8A8',
                transform: 'translateY(3px)',
              }}
              onClick={() => navigate('/resume')}
            >
              View Resume
            </motion.button>
          </div>
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl h-[600px] sm:h-[700px] mx-auto px-4 mt-2">
          {/* Voxel terrain islands */}
          <VoxelTerrain
            title={zones[0].title}
            subtitle={zones[0].description}
            icon={zones[0].icon}
            color={zones[0].color}
            position="top-12 left-8 sm:left-16 md:left-24"
            onClick={() => handleZoneClick(zones[0])}
            size="medium"
          />

          <VoxelTerrain
            title={zones[1].title}
            subtitle={zones[1].description}
            icon={zones[1].icon}
            color={zones[1].color}
            position="top-12 right-8 sm:right-16 md:right-24"
            onClick={() => handleZoneClick(zones[1])}
            size="medium"
          />

          <VoxelTerrain
            title={zones[2].title}
            subtitle={zones[2].description}
            icon={zones[2].icon}
            color={zones[2].color}
            position="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            onClick={() => handleZoneClick(zones[2])}
            size="large"
          />

          <VoxelTerrain
            title={zones[3].title}
            subtitle={zones[3].description}
            icon={zones[3].icon}
            color={zones[3].color}
            position="bottom-12 left-12 sm:left-20 md:left-32"
            onClick={() => handleZoneClick(zones[3])}
            size="medium"
          />

          <VoxelTerrain
            title={zones[4].title}
            subtitle={zones[4].description}
            icon={zones[4].icon}
            color={zones[4].color}
            position="bottom-12 right-12 sm:right-20 md:right-32"
            onClick={() => handleZoneClick(zones[4])}
            size="medium"
          />
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/60 to-white/80 backdrop-blur-sm"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center gap-4 mb-3">
              <PixelHeart size={32} showSparkle />
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{
                  color: '#2A2A2A',
                  textShadow: '3px 3px 0 rgba(255,255,255,0.5)',
                }}
              >
                Featured Quests
              </h2>
              <PixelHeart size={32} showSparkle />
            </div>
            <p className="text-lg font-semibold" style={{ color: '#4A4A4A' }}>
              Recent adventures and accomplishments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zones.flatMap((zone) =>
              zone.projects.slice(0, 1).map((project, zoneIndex) => (
                <motion.div
                  key={`${zone.id}-${zoneIndex}`}
                  className="relative cursor-pointer p-4"
                  style={{
                    backgroundColor: '#3A3A3A',
                    border: '4px solid #2A2A2A',
                    boxShadow: '0 6px 0 #1A1A1A, 0 8px 20px rgba(0,0,0,0.5)',
                  }}
                  onClick={() => {
                    setSelectedProject(project);
                    setSelectedZone(zone);
                    setShowProjectModal(true);
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: '0 8px 0 #1A1A1A, 0 12px 25px rgba(0,0,0,0.6)',
                  }}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: zoneIndex * 0.1 }}
                >
                  {/* Level badge */}
                  <div
                    className="absolute -top-3 -right-3 w-12 h-12 flex items-center justify-center font-bold text-white text-lg"
                    style={{
                      backgroundColor: zone.color,
                      border: '3px solid #2A2A2A',
                      boxShadow: '0 3px 0 #1A1A1A, 0 0 12px rgba(0,0,0,0.5)',
                      textShadow: '1px 1px 0 #000',
                    }}
                  >
                    {project.level}
                  </div>

                  {/* Icon badge */}
                  <div
                    className="mb-3 inline-flex p-3 items-center justify-center"
                    style={{
                      backgroundColor: zone.color,
                      border: '3px solid #2A2A2A',
                      boxShadow: 'inset -2px -2px 0 rgba(0,0,0,0.3)',
                    }}
                  >
                    <zone.icon
                      className="w-7 h-7 text-white"
                      style={{ filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,0.5))' }}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-white text-lg mb-2" style={{ textShadow: '2px 2px 0 #000' }}>
                    {project.title}
                  </h3>

                  {/* Quest label */}
                  <div
                    className="inline-block px-3 py-1 mb-3 text-xs font-bold"
                    style={{
                      backgroundColor: '#2A2A2A',
                      border: '2px solid #1A1A1A',
                      color: '#FFF4BB',
                    }}
                  >
                    LEVEL {project.level} QUEST
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag, i) => (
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
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Achievement/Stats Section - Homepage Only */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 to-white/60 backdrop-blur-sm"></div>
        <div className="relative z-10">
          <BottomHUD />
        </div>
      </section>

      <ProjectModal
        isOpen={showProjectModal}
        onClose={() => setShowProjectModal(false)}
        project={selectedProject}
        zoneColor={selectedZone?.color || "bg-purple-500"}
      />
    </div>
  );
}
