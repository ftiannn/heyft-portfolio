"use client"

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { Github, ExternalLink, X, Play, FileText } from "lucide-react"
import { Project } from "@/types/projects.type"
import { statusColors } from "@/constants/projects"

const renderContent = (text: string) => {
    if (!text.includes("http")) return text
    const urlRegex = /(https?:\/\/[^\s]+)/g
    const parts = text.split(urlRegex)
    return parts.map((part, index) => {
        if (part.match(urlRegex)) {
            return (
                <a
                    key={index}
                    href={part}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-secondary-teal hover:text-primary-pink transition-colors"
                >
                    {part}
                </a>
            )
        }
        return part
    })
}

interface ProjectModalProps {
    project: Project | null
    onClose: () => void
    onTrackFooterLink: (projectTitle: string, linkType: string) => void
}

export default function ProjectModal({ project, onClose, onTrackFooterLink }: ProjectModalProps) {
    return (
        <Dialog open={!!project} onClose={onClose} className="relative z-50">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />

            <div className="fixed inset-0 flex items-center justify-center p-4">
                <DialogPanel className="bg-white dark:bg-navy-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-gray-100 dark:border-white/5 shadow-large flex flex-col">
                    {project && (
                        <>
                            {/* ── Modal header - plain border, no gradient ── */}
                            <div className="px-6 pt-6 pb-5 border-b border-gray-100 dark:border-white/5 flex-shrink-0 relative">
                                {/* Close button - top-right, unobtrusive */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-1.5 rounded-lg
                                               text-text-gray hover:text-dark-navy dark:hover:text-white
                                               hover:bg-gray-100 dark:hover:bg-white/8
                                               transition-colors duration-200"
                                    aria-label="Close project details"
                                >
                                    <X className="h-4 w-4" />
                                </button>

                                <div className="pr-8">
                                    <DialogTitle className="text-xl font-display font-bold text-dark-navy dark:text-white mb-1">
                                        {project.title}
                                    </DialogTitle>
                                    <p className="text-sm text-text-gray dark:text-gray-400 mb-3">
                                        {project.tagline}
                                    </p>
                                    {/* Status badge - only meaningful metadata shown in header */}
                                    <span className={`status-badge inline-block px-2.5 ${statusColors[project.status]}`}>
                                        {project.status}
                                    </span>
                                </div>
                            </div>

                            {/* ── Scrollable body ─────────────────────────────────────── */}
                            <div className="overflow-y-auto flex-1 p-6">
                                {/* Project detail sections */}
                                <div className="space-y-5 mb-8">
                                    {project.details.map((section, index) => (
                                        <div key={index}>
                                            {section.heading && (
                                                <h4 className="text-sm font-semibold text-dark-navy dark:text-white mb-2">
                                                    {section.heading}
                                                </h4>
                                            )}
                                            {section.content.length === 1 ? (
                                                <p className="text-sm text-text-gray dark:text-gray-300 leading-relaxed">
                                                    {renderContent(section.content[0])}
                                                </p>
                                            ) : (
                                                <ul className="space-y-1.5">
                                                    {section.content.map((item, itemIndex) => (
                                                        <li key={itemIndex} className="flex items-start gap-2.5 text-sm text-text-gray dark:text-gray-300 leading-relaxed">
                                                            <div className="w-1 h-1 rounded-full bg-gray-400 mt-2.5 flex-shrink-0" aria-hidden />
                                                            {renderContent(item)}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* ── Footer area: lesson, stack, links ──────────────── */}
                                <div className="pt-5 border-t border-gray-100 dark:border-white/5 space-y-5">
                                    {/* Lesson learned - plain italic paragraph, no decoration */}
                                    {project.lessonsLearned && (
                                        <p className="text-sm italic text-text-gray dark:text-gray-400 leading-relaxed">
                                            {project.lessonsLearned}
                                        </p>
                                    )}

                                    {/* Tech stack - neutral gray pills */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.stack.map((tech) => (
                                            <span key={tech} className="tech-pill">{tech}</span>
                                        ))}
                                    </div>

                                    {/* Action links - small text links, not buttons */}
                                    {(
                                        (project.github !== "#" && project.github !== "") ||
                                        (project.demo !== "#" && project.demo !== "") ||
                                        project.videoDemo ||
                                        project.slidesLink
                                    ) && (
                                        <div className="flex flex-wrap gap-4">
                                            {project.github !== "#" && project.github !== "" && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={() => onTrackFooterLink(project.title, 'github')}
                                                    className="modal-link"
                                                >
                                                    <Github className="h-3 w-3" />
                                                    View Code
                                                </a>
                                            )}
                                            {project.demo !== "#" && project.demo !== "" && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={() => onTrackFooterLink(project.title, 'demo')}
                                                    className="modal-link"
                                                >
                                                    <ExternalLink className="h-3 w-3" />
                                                    {project.isClientWork ? "View Site" : "Live Demo"}
                                                </a>
                                            )}
                                            {project.videoDemo && (
                                                <a
                                                    href={project.videoDemo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={() => onTrackFooterLink(project.title, 'video')}
                                                    className="modal-link"
                                                >
                                                    <Play className="h-3 w-3" />
                                                    Video Demo
                                                </a>
                                            )}
                                            {project.slidesLink && (
                                                <a
                                                    href={project.slidesLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={() => onTrackFooterLink(project.title, 'slides')}
                                                    className="modal-link"
                                                >
                                                    <FileText className="h-3 w-3" />
                                                    View Slides
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </DialogPanel>
            </div>
        </Dialog>
    )
}
