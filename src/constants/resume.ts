import {
  Clock, Users, Target, Award, Code, Briefcase
} from "lucide-react"

export const quickStats = [
  {
    icon: Clock,
    label: "Years of Experience",
    value: "8+",
    color: "text-primary-pink"
  },
  {
    icon: Users,
    label: "Users Impacted",
    value: "1.6M+",
    color: "text-secondary-teal"
  },
  {
    icon: Award,
    label: "Awards",
    value: "4",
    color: "text-accent-blue"
  },
  {
    icon: Target,
    label: "Specialization",
    value: "Technical PM",
    color: "text-purple-500"
  }
]

export const highlights = [
  {
    year: "2025",
    achievement: "Led AiBE from concept to production - AI building intelligence platform",
    tech: "RAG Systems, LLM APIs, React, Node.js, GCP",
    impact: "First production release in 5 months. Contributed to SGD 5M in strategic investment. Team finalist for DAITA Awards 2026."
  },
  {
    year: "2024",
    achievement: "Launched GovWallet pilot in 4 weeks - part of suite that won One Public Service Award 2025",
    tech: "NestJS, PostgreSQL, AWS",
    impact: "Translated government agency requirements into functional specs. 2.8K+ users, ~60% redemption rate."
  },
  {
    year: "2020",
    achievement: "Delivered AccessCode COVID-19 dashboard in 4 months",
    tech: "React, GraphQL",
    impact: "Real-time dormitory management for 300K+ foreign workers during the pandemic. Team won GovTech Impact Award 2020."
  },
  {
    year: "2019-2023",
    achievement: "Owned requirement discovery for national WorkPass system - part of team that won Service Design Award 2024",
    tech: "Vue.js, Node.js, Microservices, Power BI",
    impact: "1.6M+ daily pass holders. Led the first pilot feature team whose workflows were adopted across 5+ teams."
  }
]

export const keyStrengths = [
  {
    icon: Target,
    title: "Product Strategy",
    description: "Roadmap ownership from 0→1 AI products to national platforms. Deciding what to build and in what order."
  },
  {
    icon: Code,
    title: "Technical Depth",
    description: "I write specs that engineers can actually build from. I also review their PRs and prototype features myself."
  },
  {
    icon: Users,
    title: "Cross-functional Leadership",
    description: "Coordinating engineering, AI, UX, sales, and delivery teams across concurrent workstreams."
  },
  {
    icon: Briefcase,
    title: "0 to 1 Delivery",
    description: "I build the product, the processes, and the team structure when none of it exists yet."
  }
]

export const technicalSkills = {
  "Product & AI": [
    "Product Strategy", "Roadmapping", "PRDs", "RAG Systems", "LLM APIs", "Vector Databases", "Figma", "Notion"
  ],
  "Frontend": [
    "React", "Next.js", "Vue.js", "Angular", "TypeScript", "Tailwind CSS"
  ],
  "Backend": [
    "Node.js", "NestJS", "Java", "GraphQL", "PostgreSQL", "Redis", "Microservices"
  ],
  "Cloud & DevOps": [
    "AWS", "GCP", "Terraform", "Docker", "CI/CD", "GitHub Actions", "Serverless"
  ]
} 