import { Metadata } from 'next'
import links from './link'
import { projects } from './projects'
import { allPhotos } from './gallery'

export const BASE_URL = 'https://www.heyft.com'

export const PERSON = {
  name: 'Fang Tian Tan',
  alternateNames: ['FT Tan', 'Tan Fang Tian'],
  jobTitle: 'Technical Product Manager',
  description: 'Technical Product Manager with a full-stack engineering background, building AI-powered enterprise products',
  location: 'Singapore',
  experience: '8_ years',
  skills: ['Product Strategy', 'AI Product Development', 'Technical Product Management', 'Full-Stack Development', 'React', 'Next.js', 'Node.js', 'TypeScript', 'RAG Systems', 'Enterprise SaaS', 'Cross-functional Leadership', '0-to-1 Product Delivery'],
  languages: ['English', 'Chinese'],
  social: {
    linkedin: 'https://www.linkedin.com/in/tanfangtian',
    github: 'https://github.com/ftiannn',
    instagram: 'https://instagram.com/ftiannn'
  }
} as const

// Search Console / Bing Webmaster verification codes.
// Replace empty strings after verifying ownership in each console.
const VERIFICATION = {
  google: '',
  bing: '',
} as const

const BASE_KEYWORDS = [
  PERSON.name, ...PERSON.alternateNames, 'technical product manager', 'product manager', 'AI product manager',
  'enterprise SaaS', 'product strategy', '0-to-1 products', 'full-stack developer', 'react', 'next.js', 'typescript',
  'node.js', 'singapore', 'portfolio', 'RAG systems', 'AI products', 'cross-functional leadership',
  'product delivery', 'technical PM'
]

const IMAGES = {
  og: {
    url: '/profile.png', 
    width: 799,
    height: 1071,
    alt: `${PERSON.name} - ${PERSON.jobTitle}`,
  },
  avatar: {
    url: '/avatar.png',
    width: 512,
    height: 512,
    alt: `${PERSON.name} - ${PERSON.jobTitle}`,
  },
  photos: {
    main: '/profile.png',
    alt: '/profile-alt.png',
    square: '/profile-square.png'
  }
} as const

const createPersonSchema = () => ({
  "@type": "Person",
  "name": PERSON.name,
  "alternateName": PERSON.alternateNames,
  "jobTitle": PERSON.jobTitle,
  "description": PERSON.description,
  "url": BASE_URL,
  "sameAs": [links.github, links.linkedin, links.instagram],
  "knowsAbout": PERSON.skills,
  "knowsLanguage": PERSON.languages,
  "hasOccupation": {
    "@type": "Occupation",
    "name": PERSON.jobTitle,
    "occupationLocation": {
      "@type": "City",
      "name": PERSON.location
    },
    "skills": PERSON.skills.join(', '),
    "occupationalCategory": "15-1199.00"
  },
  "worksFor": {
    "@type": "Organization",
    "name": "PrimusTech"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": PERSON.location,
    "addressCountry": "SG"
  },
  "image": {
    "@type": "ImageObject",
    "url": `${BASE_URL}${IMAGES.avatar.url}`,
    "width": IMAGES.avatar.width,
    "height": IMAGES.avatar.height
  },
  "nationality": "Singaporean",
  "alumniOf": {
    "@type": "Organization",
    "name": "GovTech Singapore"
  }
})

// FAQ entries are emitted in JSON-LD only (not rendered in the page).
// Search engines and answer engines (Google, Bing, Perplexity, ChatGPT
// Search) can index and cite them; users see nothing.
type FaqEntry = { question: string; answer: string }

const createFaqSchema = (entries: FaqEntry[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": entries.map(({ question, answer }) => ({
    "@type": "Question",
    "name": question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": answer,
    },
  })),
})

const createSpeakableSchema = () => ({
  "@type": "SpeakableSpecification",
  "cssSelector": ["h1", "h2", ".section-label"],
})

type BreadcrumbItem = { name: string; url: string }

const createBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url,
  })),
})

// ISO date string (YYYY-MM-DD) for schema dateModified fields.
const getCurrentDate = (): string =>
  new Date().toISOString().split('T')[0]

// Standard breadcrumb trail prefix used by every non-home page.
const HOME_CRUMB: BreadcrumbItem = { name: 'Home', url: BASE_URL }

const createWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": `${PERSON.name} Portfolio`,
  "description": PERSON.description,
  "url": BASE_URL,
  "author": createPersonSchema(),
  "publisher": {
    "@type": "Organization",
    "name": PERSON.name,
    "logo": {
      "@type": "ImageObject",
      "url": `${BASE_URL}${IMAGES.avatar.url}`,
      "width": IMAGES.avatar.width,
      "height": IMAGES.avatar.height
    }
  }
})

export const createBaseMetadata = (): Partial<Metadata> => ({
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${PERSON.name} - ${PERSON.jobTitle}`,
    template: `%s | ${PERSON.alternateNames[0]}`
  },
  description: `${PERSON.name} is a ${PERSON.location}-based ${PERSON.jobTitle.toLowerCase()} with ${PERSON.experience} of experience building AI-powered enterprise products, with a full-stack software engineering background.`,
  keywords: BASE_KEYWORDS,
  authors: [{ name: PERSON.name, url: BASE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  },
  category: 'technology',
  classification: 'portfolio',
  referrer: 'origin-when-cross-origin',
  verification: {
    ...(VERIFICATION.google ? { google: VERIFICATION.google } : {}),
    ...(VERIFICATION.bing ? { other: { 'msvalidate.01': VERIFICATION.bing } } : {}),
  },
  applicationName: `${PERSON.name} Portfolio`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: PERSON.alternateNames[0],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': PERSON.alternateNames[0],
    'msapplication-TileColor': '#ec4899',
    'msapplication-config': '/browserconfig.xml',
  }
})

const PAGE_CONFIGS = {
  home: {
    title: `${PERSON.name} - Technical Product Manager`,
    description: `Technical Product Manager in Singapore with ${PERSON.experience} experience building AI-powered enterprise products. Full-stack engineering background with expertise in product strategy, RAG systems, and 0-to-1 delivery.`,
    keywords: [PERSON.name, ...PERSON.alternateNames, 'technical product manager', 'AI product manager', 'product strategy', 'enterprise SaaS', '0-to-1 products', 'full-stack engineering', 'RAG systems'],
    path: '',
    structuredData: () => [
      createWebsiteSchema(),
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `${PERSON.name} - Technical Product Manager`,
        "url": BASE_URL,
        "description": PERSON.description,
        "isPartOf": { "@type": "WebSite", "url": BASE_URL },
        "speakable": createSpeakableSchema(),
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": `${BASE_URL}${IMAGES.og.url}`,
        },
      },
      {
        "@context": "https://schema.org",
        ...createPersonSchema()
      },
      {
        "@context": "https://schema.org",
        ...createBreadcrumbSchema([HOME_CRUMB]),
      },
      createFaqSchema([
        {
          question: "Who is FT Tan?",
          answer: "FT Tan (Fang Tian Tan) is a Singapore-based Technical Product Manager with 8+ years of experience spanning software engineering, product delivery, and AI-powered enterprise products. She is currently the first product hire at an early-stage AI startup."
        },
        {
          question: "What does FT Tan do?",
          answer: "FT Tan leads product for AI-powered enterprise software. She combines a full-stack engineering background with product management, writing specs engineers can build from, prototyping ambiguous features herself, and staying close to delivery."
        },
        {
          question: "Where is FT Tan based?",
          answer: "FT Tan is based in Singapore and works as a Technical Product Manager focused on AI-powered enterprise products and 0-to-1 product delivery."
        },
        {
          question: "What is FT Tan's background?",
          answer: "FT Tan started as a software engineer and spent five years at GovTech Singapore working on national platforms used by millions, before moving fully into product management. She has hands-on experience with React, Node.js, TypeScript, and cloud infrastructure."
        },
        {
          question: "Is FT Tan available for product management roles?",
          answer: "Yes, FT Tan is open to Technical Product Manager and AI Product Manager roles, particularly those involving 0-to-1 delivery, enterprise products, and AI integration. The best way to reach her is via LinkedIn."
        }
      ])
    ]
  },
  about: {
    title: `About Me - My Story & What I Do`,
    description: `From software engineer to Technical Product Manager - ${PERSON.experience} building products across national platforms, enterprise AI, and 0-to-1 delivery. The engineering didn't stop, the scope expanded.`,
    keywords: [PERSON.name, ...PERSON.alternateNames, 'about', 'experience', 'skills', 'career', 'product manager background', 'engineer to PM', 'AI product leadership'],
    path: 'about',
    structuredData: () => [
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "name": `About ${PERSON.name}`,
        "description": `Learn about ${PERSON.name}'s professional journey from software engineering to product management, with ${PERSON.experience} building enterprise and AI-powered products.`,
        "url": `${BASE_URL}/about`,
        "dateModified": getCurrentDate(),
        "mainEntity": createPersonSchema(),
        "speakable": createSpeakableSchema(),
        "breadcrumb": createBreadcrumbSchema([
          HOME_CRUMB,
          { name: 'About', url: `${BASE_URL}/about` },
        ]),
      },
      createFaqSchema([
        {
          question: "How did FT Tan move from software engineering into product management?",
          answer: "FT Tan spent five years at GovTech Singapore as a software engineer, gradually taking on requirement discovery, stakeholder alignment, and delivery ownership alongside the engineering work. She led the first pilot feature team for Singapore's WorkPass system and built delivery frameworks that were adopted by 5+ other teams. The shift into product management was a continuation of work she was already doing."
        },
        {
          question: "What did FT Tan work on at GovTech Singapore?",
          answer: "Across five years at GovTech, FT Tan worked on three national platforms. WorkPass: Singapore's pass holder system used by 1.6M+ people daily. AccessCode: a COVID-19 dormitory dashboard for 300,000+ foreign workers, delivered in four months. GovWallet: a pilot launched in four weeks with about 60% redemption rate. Teams she was part of received the Service Design Award 2024, GovTech Impact Award 2020, and One Public Service Award 2025."
        },
        {
          question: "What is FT Tan currently working on?",
          answer: "FT Tan is the first product hire at an early-stage AI startup. She set up the product function from scratch and led an AI building intelligence platform from pitch deck to production in five months, including document ingestion, RAG-powered Q&A with citations, and generative reporting. Product traction contributed to SGD 5M in strategic investment, and the team is a finalist for the DAITA Awards 2026."
        },
        {
          question: "What technologies does FT Tan work with?",
          answer: "On the product side: PRDs, roadmapping, RAG systems, LLM APIs, vector databases, Figma, Notion. On the technical side: React, Next.js, Vue.js, Angular, TypeScript, Node.js, NestJS, PostgreSQL, GraphQL, AWS, GCP, Terraform, and Docker."
        },
        {
          question: "What drives FT Tan's product approach?",
          answer: "Four principles: if the product doesn't work nothing else matters; technical depth makes for better product calls; most hard problems are unclear problems before they are difficult ones; you can't work closely with people whose world you don't understand. Her technical background shortens the feedback loop between product decisions and what ships."
        }
      ])
    ]
  },
  projects: {
    title: `Projects - Products I've Built & Shipped`,
    description: `From AI enterprise platforms to solo-founded apps - explore products I've led, built, and shipped. Showcasing product strategy, full-stack engineering, and end-to-end delivery.`,
    keywords: [PERSON.name, ...PERSON.alternateNames, 'projects', 'portfolio', 'AI products', 'enterprise platforms', 'product delivery', 'full-stack projects', 'shipped products'],
    path: 'projects',
    structuredData: () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": `${PERSON.name} Projects`,
      "description": `Explore ${PERSON.name}'s portfolio of products spanning AI enterprise platforms, national-scale systems, and solo-founded applications.`,
      "url": `${BASE_URL}/projects`,
      "mainEntity": {
        "@type": "ItemList",
        "name": `${PERSON.name}'s Project Portfolio`,
        "description": "A collection of products showcasing product strategy, technical leadership, and full-stack delivery",
        "numberOfItems": projects.length,
        "itemListElement": projects.map((project, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "CreativeWork",
            "name": project.title,
            "description": project.description,
            "url": project.demo !== "#" ? project.demo : undefined,
            "author": createPersonSchema(),
            "dateCreated": project.year ? `${project.year}-01-01` : new Date().toISOString(),
            "genre": "Web Application",
            "keywords": project.stack?.join(', ') || ''
          }
        }))
      },
      "breadcrumb": createBreadcrumbSchema([
        HOME_CRUMB,
        { name: 'Projects', url: `${BASE_URL}/projects` },
      ]),
    })
  },
  gallery: {
    title: `PhotographyGallery - Photos From My Travels`,
    description: `Travel photography collection featuring authentic moments from around the world. Street portraits, candid scenes, and cultural photography from Singapore, Japan, Italy, China, and beyond.`,
    keywords: [PERSON.name, 'photography', 'travel', 'gallery', 'travel photography', 'street photography', 'cultural photography', 'authentic moments', 'world photography', 'travel photos'],
    path: 'gallery',
    structuredData: () => ({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": `${PERSON.name} Photography Gallery`,
      "description": `A collection of travel photography by ${PERSON.name} capturing authentic moments from around the world.`,
      "url": `${BASE_URL}/gallery`,
      "mainEntity": {
        "@type": "ImageGallery",
        "name": "Travel Photography Collection",
        "description": "Photography collection featuring travel photos from various countries",
        "numberOfItems": allPhotos.length,
        "author": createPersonSchema(),
        "itemListElement": allPhotos.map((photo, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "ImageObject",
            "name": photo.title,
            "description": photo.description,
            "url": `${BASE_URL}/${photo.src}`,
            "contentUrl": `${BASE_URL}/${photo.src}`,
            "thumbnailUrl": `${BASE_URL}/${photo.src}`,
            "author": createPersonSchema(),
            "license": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
            "acquireLicensePage": `${BASE_URL}/gallery`
          }
        }))
      },
      "breadcrumb": createBreadcrumbSchema([
        HOME_CRUMB,
        { name: 'Gallery', url: `${BASE_URL}/gallery` },
      ]),
    })
  },
  resume: {
    title: `Resume - My Work & Experience`,
    description: `Technical Product Manager with ${PERSON.experience} spanning software engineering, AI product development, and national-scale platform delivery. Full-stack background meets product leadership.`,
    keywords: [PERSON.name, ...PERSON.alternateNames, 'resume', 'cv', 'product manager resume', 'technical PM', 'AI product manager', 'enterprise experience', 'product leadership'],
    path: 'resume',
    structuredData: () => [
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "name": `${PERSON.name} Resume`,
        "description": `Professional resume of ${PERSON.name}, a ${PERSON.jobTitle.toLowerCase()} with ${PERSON.experience} spanning engineering, AI products, and enterprise delivery.`,
        "url": `${BASE_URL}/resume`,
        "dateModified": getCurrentDate(),
        "mainEntity": {
          ...createPersonSchema(),
          "alumniOf": {
            "@type": "Organization",
            "name": "GovTech Singapore"
          }
        },
        "breadcrumb": createBreadcrumbSchema([
          HOME_CRUMB,
          { name: 'Resume', url: `${BASE_URL}/resume` },
        ]),
      },
      createFaqSchema([
        {
          question: "What is FT Tan's current role?",
          answer: "FT Tan is a Technical Product Manager and the first product hire at an early-stage AI startup, where she set up the product function from scratch and leads an AI building intelligence platform for enterprise facility management."
        },
        {
          question: "How many years of experience does FT Tan have?",
          answer: "FT Tan has over 8 years of experience, starting in software engineering and progressing into product delivery and product management. Her experience spans Apple Singapore (intern, 2017), BNP Paribas Wealth Management via Cognizant (2018-2019), GovTech Singapore (2019-2024), and her current role at an early-stage AI startup (2025-present)."
        },
        {
          question: "What awards has FT Tan's work been recognised for?",
          answer: "Teams that FT Tan has been part of have received the DAITA Awards 2026 (finalist, AI building intelligence platform), One Public Service Award 2025 (GovWallet Suite), Service Design Award 2024 (MOM WorkPass Integrated Network System), and the GovTech Impact Award 2020 (AccessCode COVID-19 dashboard)."
        },
        {
          question: "What is FT Tan's technical stack?",
          answer: "Frontend: React, Next.js, Vue.js, Angular, TypeScript, Tailwind CSS. Backend: Node.js, NestJS, Java, GraphQL, PostgreSQL, Redis, Microservices. Cloud and DevOps: AWS, GCP, Terraform, Docker, GitHub Actions, Serverless. Product and AI: Roadmapping, PRDs, RAG Systems, LLM APIs, Vector Databases, Figma, Notion."
        },
        {
          question: "What kinds of products has FT Tan delivered?",
          answer: "AI-powered enterprise software (an AI building intelligence platform with RAG-powered Q&A and generative reporting), national government platforms (Singapore WorkPass for 1.6M+ daily users, AccessCode COVID-19 dashboard for 300,000+ workers, GovWallet pilot), and solo-founded products (Habitly, a habit tracking app)."
        }
      ])
    ]
  }
} as const

export function generateMetadata(page: keyof typeof PAGE_CONFIGS): Metadata {
  const pageConfig = PAGE_CONFIGS[page]
  const baseMetadata = createBaseMetadata()
  const url = pageConfig.path ? `${BASE_URL}/${pageConfig.path}` : BASE_URL
  
  return {
    ...baseMetadata,
    title: pageConfig.title,
    description: pageConfig.description,
    keywords: [...BASE_KEYWORDS, ...pageConfig.keywords],
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: url,
      siteName: `${PERSON.name} Portfolio`,
      title: pageConfig.title,
      description: pageConfig.description,
      images: [
        {
          url: IMAGES.og.url,
          width: IMAGES.og.width,
          height: IMAGES.og.height,
          alt: IMAGES.og.alt,
        },
        {
          url: IMAGES.avatar.url,
          width: IMAGES.avatar.width,
          height: IMAGES.avatar.height,
          alt: IMAGES.avatar.alt,
        }
      ],
      countryName: 'Singapore',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageConfig.title,
      description: pageConfig.description,
      images: [IMAGES.og.url],
    },
    alternates: {
      canonical: url,
      languages: {
        'en-US': url,
      },
    }
  }
}

export function getStructuredData(page: keyof typeof PAGE_CONFIGS) {
  const pageConfig = PAGE_CONFIGS[page]
  try {
    return pageConfig.structuredData()
  } catch (error) {
    console.error('Error generating structured data:', error)
    return {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": PERSON.name,
      "jobTitle": PERSON.jobTitle,
      "url": BASE_URL,
      "sameAs": [links.github, links.linkedin]
    }
  }
}

export const LAYOUT_CONFIG = {
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    colorScheme: 'light dark',
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: '#ec4899' },
      { media: '(prefers-color-scheme: dark)', color: '#ec4899' }
    ],
  },
  theme: {
    color: '#ec4899',
    defaultTheme: 'light',
  },
  app: {
    name: PERSON.alternateNames[0], 
    manifest: '/manifest.json',
    appleTouchIcon: '/avatar.png',
  }
} as const

export type PageType = keyof typeof PAGE_CONFIGS
export { PAGE_CONFIGS as pages } 