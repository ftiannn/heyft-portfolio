"use client"

import { motion } from "framer-motion"
import { Github, ExternalLink, Clock, Sparkles, Calendar, Users, Play } from "lucide-react"
import { useState } from "react"
import dynamic from "next/dynamic"
import { projects, statusColors } from "@/constants/projects"
import { Project, ProjectComplexity, ProjectImpact } from "@/types/projects.type"
import { Cta } from "../components"

import { complexityConfig, impactConfig } from "@/constants/project-indicators"
import { useAnalytics } from '@/hooks/use-analytics'

const ProjectModal = dynamic(() => import("./project-modal"), { ssr: false })

const ComplexityIndicator = ({ complexity }: { complexity: ProjectComplexity }) => {
  const { icon: Icon, color, bg, label } = complexityConfig[complexity];
  return (
    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${bg}`}>
      <Icon className={`h-3 w-3 ${color}`} />
      <span className={color}>{label}</span>
    </div>
  );
};

const ImpactIndicator = ({ impact }: { impact: ProjectImpact }) => {
  const { icon: Icon, color, label } = impactConfig[impact];
  return (
    <div className="flex items-center gap-1 text-xs text-gray-600">
      <Icon className={`h-3 w-3 ${color}`} />
      <span>{label}</span>
    </div>
  );
};

/* ─── Featured project card - more space, accent colour, impact metrics ─── */
const FeaturedProjectCard = ({
  project,
  index,
  onClick,
  onLinkClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
  onLinkClick: (projectTitle: string, linkType: string, href: string) => void;
}) => (
  <motion.div
    role="button"
    tabIndex={0}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.08 * index, duration: 0.6 }}
    className="card cursor-pointer group border-l-4 border-l-primary-pink hover:border-l-secondary-teal flex flex-col h-full text-left"
    onClick={onClick}
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
    aria-label={`View details for ${project.title}`}
  >
    <div className="flex items-start justify-between mb-4">
      <div className="flex-1 min-w-0 pr-3">
        <div className="flex items-start gap-2 mb-2">
          <h3 className="text-lg md:text-xl font-display font-bold text-dark-navy dark:text-white
                         group-hover:text-primary-pink transition-colors leading-tight">
            {project.title}
          </h3>
          {project.featured && (
            <Sparkles className="h-4 w-4 text-amber-500 flex-shrink-0 mt-1" aria-label="Featured" />
          )}
        </div>
        <p className="text-sm font-medium text-secondary-teal mb-2 leading-snug">
          {project.tagline}
        </p>
        {project.year && (
          <div className="flex items-center gap-1.5 text-xs text-text-gray">
            <Calendar className="h-3 w-3" />
            {project.year}
          </div>
        )}
      </div>
      <span className={`status-badge ${statusColors[project.status]}`}>
        {project.status}
      </span>
    </div>

    <p className="text-text-gray dark:text-gray-300 leading-relaxed text-sm mb-4 flex-1">
      {project.description}
    </p>

    {/* Impact metrics - prominent on featured cards */}
    <div className="flex items-center gap-4 text-xs text-text-gray mb-4 py-3 border-t border-b border-gray-100 dark:border-gray-700/50">
      <div className="flex items-center gap-1">
        <Clock className="h-3 w-3" />
        {project.timeInvested}
      </div>
      <ImpactIndicator impact={project.impact} />
      {project.teamSize && (
        <div className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {project.teamSize}
        </div>
      )}
      <ComplexityIndicator complexity={project.complexity} />
    </div>

    {/* Stack */}
    <div className="flex flex-wrap gap-1.5 mb-4">
      {project.stack.slice(0, 5).map((tech) => (
        <span key={tech} className="tech-pill-pink">{tech}</span>
      ))}
      {project.stack.length > 5 && (
        <span className="px-2 py-1 bg-secondary-teal/10 text-secondary-teal text-xs rounded-full">
          +{project.stack.length - 5}
        </span>
      )}
    </div>

    {/* Action links */}
    <div className="flex gap-2 pt-1">
      {project.github !== "#" && project.github !== "" && (
        <button
          onClick={(e) => { e.stopPropagation(); onLinkClick(project.title, 'github', project.github) }}
          className="btn-primary flex items-center gap-1.5 px-4 py-2 text-xs rounded-full"
        >
          <Github className="h-3 w-3" />
          Code
        </button>
      )}
      {project.demo !== "#" && project.demo !== "" && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onLinkClick(project.title, 'demo', project.demo) }}
          className="btn-secondary flex items-center gap-1.5 px-4 py-2 text-xs rounded-full"
        >
          <ExternalLink className="h-3 w-3" />
          {project.isClientWork ? "View" : "Demo"}
        </a>
      )}
      {project.videoDemo && (
        <button
          onClick={(e) => { e.stopPropagation(); onLinkClick(project.title, 'video', project.videoDemo!) }}
          className="btn-secondary flex items-center gap-1.5 px-4 py-2 text-xs rounded-full"
        >
          <Play className="h-3 w-3" />
          Video
        </button>
      )}
    </div>
  </motion.div>
);

/* ─── Compact playground card - less visual weight, clearly an experiment ── */
const PlaygroundCard = ({
  project,
  index,
  onClick,
  onLinkClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
  onLinkClick: (projectTitle: string, linkType: string, href: string) => void;
}) => (
  <motion.div
    role="button"
    tabIndex={0}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.06 * index, duration: 0.5 }}
    className="card cursor-pointer group hover:border-secondary-teal/30 flex flex-col h-full text-left"
    onClick={onClick}
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
    aria-label={`View details for ${project.title}`}
  >
    <div className="flex items-start justify-between mb-2">
      <h3 className="text-sm font-display font-bold text-dark-navy dark:text-white
                     group-hover:text-secondary-teal transition-colors leading-snug flex-1 pr-2">
        {project.title}
      </h3>
      <span className={`status-badge py-0.5 ${statusColors[project.status]}`}>
        {project.status}
      </span>
    </div>

    <p className="text-xs text-text-gray dark:text-gray-400 leading-relaxed mb-3 flex-1">
      {project.description}
    </p>

    <div className="flex flex-wrap gap-1 mb-3">
      {project.stack.slice(0, 3).map((tech) => (
        <span key={tech} className="tech-pill-sm">{tech}</span>
      ))}
      {project.stack.length > 3 && (
        <span className="px-2 py-0.5 bg-secondary-teal/10 text-secondary-teal text-xs rounded-full">
          +{project.stack.length - 3}
        </span>
      )}
    </div>

    <div className="flex gap-2 pt-1 mt-auto">
      {project.github !== "#" && project.github !== "" && (
        <button
          onClick={(e) => { e.stopPropagation(); onLinkClick(project.title, 'github', project.github) }}
          className="flex items-center gap-1 text-xs text-text-gray hover:text-primary-pink transition-colors px-2 py-1 rounded-lg hover:bg-pink-50 dark:hover:bg-pink-500/10"
        >
          <Github className="h-3 w-3" />
          Code
        </button>
      )}
      {project.demo !== "#" && project.demo !== "" && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onLinkClick(project.title, 'demo', project.demo) }}
          className="flex items-center gap-1 text-xs text-text-gray hover:text-secondary-teal transition-colors px-2 py-1 rounded-lg hover:bg-teal-50 dark:hover:bg-teal-500/10"
        >
          <ExternalLink className="h-3 w-3" />
          {project.isClientWork ? "View" : "Demo"}
        </a>
      )}
      {project.videoDemo && (
        <button
          onClick={(e) => { e.stopPropagation(); onLinkClick(project.title, 'video', project.videoDemo!) }}
          className="flex items-center gap-1 text-xs text-text-gray hover:text-secondary-teal transition-colors px-2 py-1 rounded-lg hover:bg-teal-50 dark:hover:bg-teal-500/10"
        >
          <Play className="h-3 w-3" />
          Video
        </button>
      )}
    </div>
  </motion.div>
);

/* Partition projects into two narrative sections */
const shippedCategories = new Set(["Featured", "Professional"]);
const shippedProjects = projects.filter(p => shippedCategories.has(p.category));
const playgroundProjects = projects.filter(p => !shippedCategories.has(p.category));

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const { trackProjectView, trackModalOpen, trackModalClose, trackButtonClick, trackExternalLink } = useAnalytics()

  const handleProjectClick = (project: Project) => {
    trackProjectView(project.title)
    trackModalOpen('project', project.title)
    setSelectedProject(project)
  }

  const handleProjectLinkClick = (projectTitle: string, linkType: string, href: string) => {
    trackButtonClick('project_link', `${projectTitle}_${linkType}`)
    trackExternalLink(linkType, projectTitle)
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen bg-gradient-light dark:bg-gradient-dark overflow-hidden">
      <div className="decorative-blob" aria-hidden="true" />

      <div className="container-custom section-padding relative">

        {/* Page header — left-aligned editorial style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-3xl"
        >
          <p className="section-label mb-4">Work</p>
          <h1 className="text-4xl lg:text-6xl font-display font-bold text-dark-navy dark:text-white mb-4">
            Projects
          </h1>
          <p className="text-lg text-text-gray dark:text-gray-300 max-w-xl leading-relaxed">
            Things I&apos;ve shipped to real users, and experiments that sharpened the craft.
          </p>
        </motion.div>

        {/* ── Section 1: What I've Shipped ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-dark-navy dark:text-white">
              What I&apos;ve Shipped
            </h2>
            {/* Subtle dot-rule separator */}
            <div className="flex-1 h-px bg-gradient-to-r from-primary-pink/30 to-transparent hidden sm:block" aria-hidden />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-fr">
            {shippedProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => handleProjectClick(project)}
                onLinkClick={handleProjectLinkClick}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Section 2: Playground ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-20"
        >
          <div className="flex items-baseline gap-4 mb-3">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-dark-navy dark:text-white">
              Playground
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-secondary-teal/30 to-transparent hidden sm:block" aria-hidden />
          </div>
          <p className="text-sm text-text-gray dark:text-gray-400 mb-8">
            Learning exercises, experiments, and things I built because I was curious.
          </p>

          {/* Compact 3-column grid - lower visual weight than featured section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
            {playgroundProjects.map((project, index) => (
              <PlaygroundCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => handleProjectClick(project)}
                onLinkClick={handleProjectLinkClick}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Project detail modal ─────────────────────────────────────────── */}
        <ProjectModal
          project={selectedProject}
          onClose={() => {
            if (selectedProject) {
              trackModalClose('project', selectedProject.title)
            }
            setSelectedProject(null)
          }}
          onTrackFooterLink={(title, linkType) =>
            trackButtonClick('modal_footer', `${title}_${linkType}`)
          }
        />

        <Cta variant="projects" />
      </div>
    </main>
  )
}
