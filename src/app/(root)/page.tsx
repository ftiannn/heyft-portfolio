"use client"

import { motion, type Transition } from "framer-motion"
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from '@/app/components'
import links from "@/constants/link"
import { navigationPaths, navigationSourceKey } from "@/constants/home"
import { useAnalytics } from '@/hooks/use-analytics'

/* Typed transition factory — framer-motion requires explicit Transition type */
/* to accept the full range of easing strings without TS errors.              */
const fadeUpTransition = (delay: number): Transition => ({
  duration: 0.55,
  ease: "easeOut",
  delay,
})

const INITIAL_HIDDEN = { opacity: 0, y: 22 } as const
const ANIMATE_VISIBLE = { opacity: 1, y: 0 } as const

/* Staggered entrance delays — each block fades up slightly after the previous */
const DELAYS = {
  label: 0,
  headline: 0.12,
  subtitle: 0.26,
  cta: 0.38,
  socials: 0.46,
}

export default function Home() {
  const router = useRouter()
  const isNavigating = useRef(false)
  const touchStartY = useRef<number | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const { trackSocialClick, trackNavigation, trackButtonClick } = useAnalytics()

  const navigateTo = (path: string) => {
    if (isNavigating.current) return
    setIsTransitioning(true)
    trackNavigation('home', path.replace('/', '') || 'home')
    setTimeout(() => { router.push(path) }, 100)
  }

  const smoothNavigateToAbout = () => {
    if (isNavigating.current) return
    isNavigating.current = true
    setIsTransitioning(true)
    sessionStorage.setItem(navigationSourceKey, 'home')
    setTimeout(() => { router.push(navigationPaths.about) }, 80)
  }

  const handleSocialClick = (platform: string, href: string) => {
    trackSocialClick(platform)
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  /* ─── Scroll / touch / keyboard navigation — preserved exactly ─── */
  useEffect(() => {
    let wheelAccumulator = 0
    const wheelThreshold = 100

    const navigateToAbout = () => {
      if (!isNavigating.current) {
        isNavigating.current = true
        setIsTransitioning(true)
        sessionStorage.setItem(navigationSourceKey, 'home')
        setTimeout(() => { router.push(navigationPaths.about) }, 50)
      }
    }

    const handleWheel = (event: WheelEvent) => {
      if (isNavigating.current) return
      if (event.deltaY > 0) {
        wheelAccumulator += event.deltaY
        if (wheelAccumulator > wheelThreshold) {
          event.preventDefault()
          navigateToAbout()
        }
      } else {
        wheelAccumulator = 0
      }
    }

    const handleTouchStart = (event: TouchEvent) => {
      if (isNavigating.current) return
      const touch = event.touches[0]
      if (touch) { touchStartY.current = touch.clientY }
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (isNavigating.current || touchStartY.current === null) return
      const touch = event.touches[0]
      if (touch) {
        const deltaY = touchStartY.current - touch.clientY
        if (deltaY > 60) {
          event.preventDefault()
          isNavigating.current = true
          setIsTransitioning(true)
          touchStartY.current = null
          sessionStorage.setItem(navigationSourceKey, 'home')
          setTimeout(() => { router.push(navigationPaths.about) }, 30)
        }
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isNavigating.current) return
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault()
        smoothNavigateToAbout()
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: false })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('keydown', handleKeyDown)
    }
    // smoothNavigateToAbout is ref-guarded and stable — safe to omit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router])

  return (
    <>
      {/* ── Page transition overlay — preserves existing fade behaviour ── */}
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 bg-gradient-to-br from-primary-pink/10 via-purple-500/10 to-accent-blue/10 backdrop-blur-sm pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* ── Theme toggle — fixed bottom-left, always accessible ── */}
      <div className="fixed bottom-6 left-6 z-50">
        <ThemeToggle />
      </div>

      {/* ── Availability status — quiet dot + label, top-right ── */}
      {/* role="status" + aria-live lets screen readers announce it   */}
      {/* without interrupting whatever the user is focused on.       */}
      <motion.div
        initial={INITIAL_HIDDEN}
        animate={ANIMATE_VISIBLE}
        transition={fadeUpTransition(0)}
        role="status"
        aria-live="polite"
        aria-label="Availability status: open to PM roles"
        className="fixed top-20 right-6 z-30 flex items-center gap-2"
      >
        {/* Pulsing dot signals active availability without demanding attention */}
        <span
          className="pulse-dot h-2 w-2 rounded-full bg-secondary-teal flex-shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs font-mono tracking-wide text-text-gray dark:text-gray-400 whitespace-nowrap">
          Open to PM roles
        </span>
      </motion.div>

      {/* ── Hero page — left-aligned editorial layout ── */}
      {/* min-h accounts for the 64px nav bar injected by layout.tsx */}
      <main
        className="relative min-h-screen bg-gradient-light dark:bg-gradient-dark overflow-hidden"
      >
        <div className="decorative-blob" aria-hidden="true" />

        <section
          className="min-h-[calc(100vh-4rem)] flex flex-col justify-center pb-10"
          aria-labelledby="hero-headline"
        >
          <div className="container-custom w-full">

            {/* Single content column — left-aligned for editorial confidence */}
            {/* Right side breathes empty: whitespace is the counterweight.   */}
            <div className="max-w-3xl">

              {/* ── Category label ── */}
              {/* Pink tracked monospace caps above the h1 — FT's brand voice  */}
              <motion.p
                initial={INITIAL_HIDDEN}
                animate={ANIMATE_VISIBLE}
                transition={fadeUpTransition(DELAYS.label)}
                className="section-label mb-6"
              >
                Product&nbsp;&nbsp;·&nbsp;&nbsp;Engineering&nbsp;&nbsp;·&nbsp;&nbsp;Systems
              </motion.p>

              {/* ── Primary headline — dominant visual element ── */}
              {/* font-display (Syne 800) provides the editorial weight.          */}
              {/* clamp() ensures it scales gracefully across all viewports.      */}
              {/* <em> is semantically correct (emphasis) and carries the brand   */}
              {/* accent color — the only saturated pink on the page.             */}
              <motion.h1
                id="hero-headline"
                initial={INITIAL_HIDDEN}
                animate={ANIMATE_VISIBLE}
                transition={fadeUpTransition(DELAYS.headline)}
                className="font-display font-extrabold leading-[1.05] tracking-tight
                           text-[clamp(2.75rem,8vw,6rem)]
                           text-dark-navy dark:text-white
                           mb-8"
              >
                Building systems<br />
                that{" "}
                <em className="italic text-primary-pink">
                  hold together.
                </em>
              </motion.h1>

              {/* ── Subtitle — single crafted line, no typewriter ── */}
              {/* Warm and specific: hints at her systems-thinking + curiosity   */}
              {/* without reading like a job description.                        */}
              <motion.p
                initial={INITIAL_HIDDEN}
                animate={ANIMATE_VISIBLE}
                transition={fadeUpTransition(DELAYS.subtitle)}
                className="font-sans text-lg lg:text-xl text-text-gray dark:text-gray-300
                           leading-relaxed mb-10 max-w-xl"
              >
                Technical PM who translates ambiguity into products people
                actually use — and quietly wonders why everything works the
                way it does.
              </motion.p>

              {/* ── CTA row ── */}
              {/* One filled primary button (maximum visual priority) +          */}
              {/* one ghost text link (secondary, non-competing).                */}
              {/* px-8 gives extra horizontal tap-target area on mobile.         */}
              <motion.div
                initial={INITIAL_HIDDEN}
                animate={ANIMATE_VISIBLE}
                transition={fadeUpTransition(DELAYS.cta)}
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12"
              >
                <button
                  onClick={() => {
                    trackButtonClick('navigation', 'projects')
                    navigateTo(navigationPaths.projects)
                  }}
                  className="btn-primary px-8 self-start sm:self-auto"
                  disabled={isTransitioning}
                  aria-label="View my work — go to Projects page"
                >
                  View My Work
                </button>

                <button
                  onClick={() => {
                    trackButtonClick('navigation', 'about')
                    smoothNavigateToAbout()
                  }}
                  className="font-sans text-sm font-medium
                             text-text-gray dark:text-gray-400
                             hover:text-primary-pink dark:hover:text-primary-pink
                             transition-colors duration-200
                             underline-offset-4 hover:underline
                             focus:outline-none focus:underline
                             self-start sm:self-auto"
                  disabled={isTransitioning}
                  aria-label="Learn more about FT Tan"
                >
                  About me
                </button>
              </motion.div>

              {/* ── Social links — text, not icon buttons ── */}
              {/* Text links match the editorial voice and remove icon-loading   */}
              {/* overhead. All onClick analytics handlers are preserved.         */}
              <motion.nav
                initial={INITIAL_HIDDEN}
                animate={ANIMATE_VISIBLE}
                transition={fadeUpTransition(DELAYS.socials)}
                aria-label="Social links"
              >
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {[
                    { label: "LinkedIn", href: links.linkedin, platform: "linkedin" },
                    { label: "GitHub",   href: links.github,   platform: "github"   },
                    { label: "Instagram",href: links.instagram, platform: "instagram"},
                    { label: "Email",    href: links.email,    platform: "email"    },
                  ].map(({ label, href, platform }) => (
                    <li key={platform}>
                      <button
                        onClick={() => handleSocialClick(platform, href)}
                        className="font-mono text-xs tracking-wider uppercase
                                   text-text-gray dark:text-gray-500
                                   hover:text-primary-pink dark:hover:text-primary-pink
                                   transition-colors duration-200
                                   focus:outline-none focus:ring-2 focus:ring-primary-pink
                                   focus:ring-offset-2 rounded-sm"
                        aria-label={`Visit FT Tan on ${label}`}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.nav>

            </div>
          </div>
        </section>

        {/* ── Bottom bar — spatial anchor + scroll affordance ── */}
        {/* Fixed at viewport bottom so it's always visible alongside       */}
        {/* the scroll/swipe navigation gesture — reinforces discoverability */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="fixed bottom-0 left-0 right-0 z-20"
          aria-label="Page footer"
        >
          <div className="container-custom">
            <div className="flex items-center justify-between h-10 mb-4">

              {/* Location — quiet contextual grounding */}
              <span className="section-label">Singapore</span>

              {/* Scroll cue — reinforces the swipe/wheel gesture affordance */}
              <button
                onClick={smoothNavigateToAbout}
                disabled={isTransitioning}
                className="flex items-center gap-2 group
                           focus:outline-none focus:ring-2 focus:ring-primary-pink
                           focus:ring-offset-2 rounded-sm"
                aria-label="Navigate to About page"
              >
                <span className="section-label group-hover:text-primary-pink transition-colors duration-200">
                  Scroll to explore
                </span>
                {/* Inline SVG chevron: no icon-library dependency, animates with CSS */}
                <svg
                  className="h-3 w-3 text-text-gray dark:text-gray-500
                             group-hover:text-primary-pink transition-colors duration-200
                             animate-bounce-gentle"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 4.5L6 8.5L10 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

            </div>
          </div>
        </motion.footer>

      </main>

      {/* Screen reader instruction for keyboard navigation */}
      <p className="sr-only">
        Press Arrow Down or Page Down to navigate to the About page.
      </p>
    </>
  )
}
