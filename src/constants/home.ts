export const typewriterStrings = [
  "I write the roadmap. I also read the PRs.",
  "From 1.6M-user platforms to enterprise AI",
  "Technical enough to build it. PM enough to know when not to.",
  "Shipped national platforms. Then an AI startup.",
]

export const typewriterOptions = {
  strings: typewriterStrings,
  autoStart: true,
  loop: true,
  delay: 50,
  deleteSpeed: 30,
}

export const navigationPaths = {
  about: '/about',
  projects: '/projects',
  resume: '/resume',
} as const

export const navigationSourceKey = 'navigationSource' 