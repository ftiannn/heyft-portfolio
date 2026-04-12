"use client"

import {
  Download, FileText, Award,
  MapPin, Linkedin, Github, Trophy
} from "lucide-react"
import { useState } from "react"
import { Cta } from "../components"
import { motion } from "framer-motion"
import links from "@/constants/link"
import { quickStats, highlights, keyStrengths, technicalSkills } from "@/constants/resume"
import { awards } from "@/constants/about"
import { useAnalytics } from '@/hooks/use-analytics'

/* Color accent per highlight year - cycles through brand palette to make
   each achievement visually distinct without being garish */
const highlightAccents = [
  {
    border: "border-l-primary-pink",
    yearBg: "bg-primary-pink",
    techColor: "text-primary-pink",
  },
  {
    border: "border-l-secondary-teal",
    yearBg: "bg-secondary-teal",
    techColor: "text-secondary-teal",
  },
  {
    border: "border-l-accent-blue",
    yearBg: "bg-accent-blue",
    techColor: "text-accent-blue",
  },
  {
    border: "border-l-secondary-purple",
    yearBg: "bg-secondary-purple",
    techColor: "text-secondary-purple",
  },
];

/* Icon background per key strength cycles through brand accent tints */
const strengthIconColors = [
  { circle: "bg-primary-pink/15 dark:bg-primary-pink/25", icon: "text-primary-pink" },
  { circle: "bg-secondary-teal/15 dark:bg-secondary-teal/25", icon: "text-secondary-teal" },
  { circle: "bg-accent-blue/15 dark:bg-accent-blue/25", icon: "text-accent-blue" },
  { circle: "bg-secondary-purple/15 dark:bg-secondary-purple/25", icon: "text-secondary-purple" },
];

export default function Resume() {
  const [isDownloading, setIsDownloading] = useState(false)
  const { trackResumeDownload, trackSocialClick } = useAnalytics()

  const downloadResume = async () => {
    setIsDownloading(true)
    trackResumeDownload()

    setTimeout(() => {
      const link = document.createElement('a')
      link.href = '/cv.pdf'
      link.download = 'FT_Tan_Resume.pdf'
      link.click()
      setIsDownloading(false)
    }, 500)
  }

  const handleSocialClick = (platform: string, href: string) => {
    trackSocialClick(platform)
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen bg-gradient-light dark:bg-gradient-dark overflow-hidden">
      <div className="decorative-blob" aria-hidden="true" />

      <div className="container-custom section-padding relative">

        {/* ── Page header — left-aligned editorial style ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 max-w-3xl"
        >
          <p className="section-label mb-4">Credentials</p>
          <h1 className="text-4xl lg:text-6xl font-display font-bold text-dark-navy dark:text-white mb-4">
            Resume
          </h1>
          <p className="text-lg text-text-gray dark:text-gray-300 max-w-xl leading-relaxed">
            Technical Product Manager with 8+ years spanning engineering, AI product development,
            and national-scale delivery. The engineering didn&apos;t stop; the scope expanded.
          </p>

          {/* Location + social links */}
          <div className="flex items-center gap-6 mt-6 flex-wrap">
            <div className="flex items-center gap-2 text-text-gray dark:text-gray-300 text-sm">
              <MapPin className="h-4 w-4 text-primary-pink-accessible dark:text-primary-pink" />
              <span>Singapore</span>
            </div>
            <button
              onClick={() => handleSocialClick('linkedin', links.linkedin)}
              className="flex items-center gap-2 text-text-gray dark:text-gray-300 hover:text-primary-pink transition-colors text-sm"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </button>
            <button
              onClick={() => handleSocialClick('github', links.github)}
              className="flex items-center gap-2 text-text-gray dark:text-gray-300 hover:text-primary-pink transition-colors text-sm"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </button>
          </div>
        </motion.div>

        {/* ── Quick stats - glass-card for brand personality ─────────────── */}
        <div className="fade-in-up grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center"
            >
              <stat.icon className={`h-7 w-7 ${stat.color} mx-auto mb-3`} />
              <div className={`text-xl md:text-2xl font-display font-bold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-xs text-text-gray dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── PDF + Highlights ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">

          {/* PDF viewer - premium framing: dark header + clean iframe container */}
          <div className="fade-in-up lg:col-span-2">
            <div className="card overflow-hidden p-0">
              {/* Dark header strip makes download CTA prominent */}
              <div className="bg-gradient-to-r from-dark-navy to-navy-900 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white">FT Tan</h3>
                      <p className="text-sm text-white/70">Technical Product Manager</p>
                    </div>
                  </div>
                  <span className="text-xs bg-white/15 px-3 py-1 rounded-full text-white/80">
                    Updated Mar 2026
                  </span>
                </div>
              </div>

              {/* PDF iframe - clean border, no toolbar chrome */}
              <div className="h-[580px] bg-gray-50 dark:bg-gray-800 border-x-0">
                <iframe
                  src="/cv.pdf#view=FitH&toolbar=0&navpanes=0"
                  className="w-full h-full border-0"
                  title="FT Tan Resume Preview"
                  loading="lazy"
                />
              </div>

              {/* Download action - full-width, high contrast */}
              <div className="p-5 border-t border-gray-100 dark:border-white/5">
                <button
                  onClick={downloadResume}
                  disabled={isDownloading}
                  className={`w-full btn-primary flex items-center justify-center gap-2
                              ${isDownloading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <Download className="h-4 w-4" />
                  {isDownloading ? 'Preparing Download...' : 'Download Resume (PDF)'}
                </button>
                <div className="flex items-center justify-center gap-5 mt-4 text-xs text-text-gray dark:text-gray-500">
                  <span>PDF Format</span>
                  <span aria-hidden>·</span>
                  <span>ATS Friendly</span>
                  <span aria-hidden>·</span>
                  <span>Updated Yearly</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights sidebar - year badges more prominent, each entry colour-coded */}
          <div className="fade-in-up">
            <div className="card h-full">
              <h3 className="text-lg font-display font-bold mb-6 flex items-center gap-2 text-dark-navy dark:text-white">
                <Award className="h-5 w-5 text-primary-pink" />
                Highlights
              </h3>
              <div className="space-y-7">
                {highlights.map((item, index) => {
                  const accent = highlightAccents[index % highlightAccents.length];
                  return (
                    <div
                      key={index}
                      className={`border-l-2 ${accent.border} pl-4`}
                    >
                      {/* Year badge uses the matching accent colour */}
                      <span className={`inline-block text-xs text-white ${accent.yearBg} px-2.5 py-0.5 rounded-full font-semibold mb-2 tracking-wide`}>
                        {item.year}
                      </span>
                      <h4 className="font-semibold text-dark-navy dark:text-white text-sm mb-1 leading-snug">
                        {item.achievement}
                      </h4>
                      <p className={`text-xs ${accent.techColor} mb-1.5 font-medium`}>{item.tech}</p>
                      <p className="text-xs text-text-gray dark:text-gray-400 leading-relaxed">{item.impact}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── "What makes me different" callout ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-12"
        >
          <div className="glass-card p-6 md:p-8 relative overflow-hidden">
            {/* Decorative gradient blob for warmth */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-primary-pink/10 to-secondary-teal/10 rounded-full blur-2xl pointer-events-none" aria-hidden />
            <div className="relative">
              <p className="section-label mb-2">What makes me different</p>
              <p className="text-base md:text-lg text-dark-navy dark:text-white font-medium leading-relaxed w-full">
                I prototype ambiguous features before handing them over, write specs that account
                for the constraints engineering will actually face, and stay close enough to
                delivery to catch scope drift early. The technical background shortens the
                feedback loop between product decisions and what ships.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Awards ───────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-12"
        >
          <div className="mb-6">
            <h3 className="text-lg font-display font-bold flex items-center gap-2 text-dark-navy dark:text-white mb-2">
              <Trophy className="h-5 w-5 text-primary-pink" aria-hidden="true" />
              Awards
            </h3>
            <p className="text-sm text-text-gray dark:text-gray-400">
              Every team I&apos;ve been part of has received external recognition for their work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((award, i) => (
              <div key={i} className="bg-dark-navy dark:bg-navy-900 rounded-xl p-4 flex items-start gap-4">
                <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-primary-pink/20 rounded-lg">
                  <span className="text-lg" role="img" aria-label="Trophy">🏆</span>
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-display font-bold text-white mb-0.5">{award.title}</h4>
                  <p className="text-xs text-white/50 mb-1">{award.project}</p>
                  <p className="text-xs text-white/70 leading-relaxed">{award.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Key Strengths + Technical Skills ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">

          {/* Key Strengths - icon in a coloured circle, not just inline */}
          <div className="fade-in-up">
            <div className="card h-full">
              <h3 className="text-lg font-display font-bold mb-6 text-dark-navy dark:text-white">Key Strengths</h3>
              <div className="space-y-5">
                {keyStrengths.map((strength, index) => {
                  const colors = strengthIconColors[index % strengthIconColors.length];
                  return (
                    <div key={index} className="flex items-start gap-4">
                      {/* Icon lives inside a coloured circle - more visual weight than inline */}
                      <div className={`w-10 h-10 ${colors.circle} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <strength.icon className={`h-4 w-4 ${colors.icon}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark-navy dark:text-white text-sm mb-1">
                          {strength.title}
                        </h4>
                        <p className="text-sm text-text-gray dark:text-gray-400 leading-relaxed">
                          {strength.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Technical Skills - category headers with coloured underline rule */}
          <div className="fade-in-up">
            <div className="card h-full">
              <h3 className="text-lg font-display font-bold mb-6 text-dark-navy dark:text-white">Technical Skills</h3>
              <div className="space-y-5">
                {Object.entries(technicalSkills).map(([category, skills], index) => (
                  <div key={category}>
                    {/* Category header with a short coloured underline rule */}
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="font-display font-semibold text-dark-navy dark:text-white text-sm">
                        {category}
                      </h4>
                      {/* Coloured underline accent - each category gets a distinct brand colour */}
                      <div className={`flex-1 h-px ${[
                        'bg-primary-pink/40',
                        'bg-secondary-teal/40',
                        'bg-accent-blue/40',
                        'bg-secondary-purple/40',
                      ][index % 4]}`} aria-hidden />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(skills as string[]).map((skill) => (
                        <span key={skill} className="tech-pill">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Cta />
      </div>
    </main>
  )
}
