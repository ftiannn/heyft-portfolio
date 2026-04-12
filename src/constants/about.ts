import { CapabilityTier, Credential, DrivingPrinciple, PersonalInterest, ProfessionalExperience } from "@/types/about.type";
import { Users, Lightbulb, Camera, Globe, Music, Book, Wrench } from "lucide-react";

const professionalJourney: ProfessionalExperience[] = [
    {
        period: "Aug 2025 – Present",
        title: "Technical Product Manager",
        company: "PrimusTech",
        type: "Product Leadership",
        description:
            "First product hire at an early-stage AI startup. Set up the product function from scratch and led AiBE, an AI building intelligence platform, from pitch deck to production in 5 months.",
        achievements: [
            "Shipped three product tiers in 5 months for enterprise facility management",
            "Product traction contributed to SGD 5M in strategic investment. Team finalist for DAITA Awards 2026",
            "Designed the AI workflows: document ingestion, RAG-powered Q&A with citations, generative reporting",
            "Set up the product operating model: PRD templates, sprint intake, delivery playbooks, governance",
            "Managed scope across enterprise clients with competing priorities",
            "Coordinated across engineering, AI, customer success, UX, sales and marketing teams"
        ],
        technologies: [
            "RAG Systems", "LLM APIs", "Vector Databases", "React", "Node.js",
            "PostgreSQL", "Google Cloud Platform", "Figma", "Notion"
        ],
        color: "from-primary-pink to-accent-blue",
        icon: "🚀",
        mood: "Product Leadership & AI"
    },
    {
        period: "2019 – 2024",
        title: "Software Engineer → Product Delivery",
        company: "GovTech Singapore",
        type: "National Platforms",
        description: [
            "Five years shaping two national platforms used by millions of Singaporeans. I took on requirement discovery, stakeholder alignment, and delivery ownership alongside the engineering - and built delivery frameworks that were adopted across 5+ teams.",
            "At MOM, I ran requirement discovery for Singapore's WorkPass system, used by 1.6M+ pass holders daily. I led the first pilot feature team. The delivery workflows we built were adopted by 5+ other teams.",
            "I also delivered AccessCode, a COVID-19 dormitory dashboard for 300K+ workers, in 4 months (GovTech Impact Award 2020). Launched the GovWallet pilot in 4 weeks - 2.8K users, ~60% redemption rate."
        ],
        achievements: [
            "Ran requirement discovery and delivery for WorkPass (1.6M+ daily users). Part of team that won Service Design Award 2024",
            "Led the first pilot feature team. Our delivery workflows became the standard across 5+ teams",
            "Shipped AccessCode COVID-19 dashboard in 4 months for 300K+ foreign workers. Team won GovTech Impact Award 2020",
            "Launched GovWallet pilot in 4 weeks. 2.8K+ users, ~70% engagement. Part of suite that won One Public Service Award 2025",
            "Translated policy and agency requirements into technical specs for engineering"
        ],
        technologies: [
            "Vue.js", "React", "Node.js", "NestJS", "PostgreSQL", "GraphQL",
            "Power BI", "Terraform", "AWS", "Microservices"
        ],
        color: "from-secondary-teal to-green-500",
        icon: "🏛️",
        mood: "National Impact"
    },
    {
        period: "2018 – 2019",
        title: "Programmer Analyst",
        company: "BNP Paribas Wealth Management (via Cognizant)",
        type: "Early Career",
        description:
            "Joined via Cognizant to work on BNP Paribas's Wealth Management platform. Regulated environment with strict compliance requirements. I led the frontend migration from legacy JSP to Angular.",
        achievements: [
            "Led the Angular 2.0 frontend migration from legacy JSP for the Wealth Management division",
            "Delivered the MVP on schedule in a regulated banking environment",
            "Learned to ship within compliance, legal review, and change management processes"
        ],
        technologies: ["Angular", "Java", "Spring", "JSP"],
        color: "from-amber-500 to-orange-500",
        icon: "🏦",
        mood: "Enterprise Foundations"
    },
    {
        period: "2017",
        title: "Software Engineering Intern",
        company: "Apple Singapore",
        type: "Early Career",
        description:
            "Joined Apple's supply chain tools team as an intern. Built automation scripts and KPI dashboards that saved the team 20+ hours a week.",
        achievements: [
            "Automated weekly reporting with AppleScript, JavaScript, and Excel macros",
            "Built supply-demand KPI dashboards for the supply chain team",
            "Saved 20+ hours per week in internal reporting effort"
        ],
        technologies: ["AppleScript", "JavaScript", "Excel VBA"],
        color: "from-gray-500 to-slate-500",
        icon: "🍎",
        mood: "First Tech Exposure"
    }
];

const capabilityTiers: CapabilityTier[] = [
    {
        title: "Product",
        icon: Users,
        color: "text-primary-pink",
        bgColor: "bg-pink-50 dark:bg-pink-900/20",
        capabilities: [
            "0→1 product development",
            "Product function setup",
            "Enterprise product design",
            "Roadmap and prioritisation",
        ]
    },
    {
        title: "Delivery",
        icon: Lightbulb,
        color: "text-accent-blue",
        bgColor: "bg-blue-50 dark:bg-blue-900/20",
        capabilities: [
            "Requirement discovery",
            "Stakeholder alignment",
            "Delivery frameworks",
            "User research and prototyping",
        ]
    },
    {
        title: "Technical",
        icon: Wrench,
        color: "text-secondary-teal",
        bgColor: "bg-teal-50 dark:bg-teal-900/20",
        capabilities: [
            "React, Node.js, TypeScript, Python",
            "AWS, GCP, PostgreSQL, Terraform",
            "Figma, Notion, Jira, Linear",
        ]
    }
];

const credentials: Credential[] = [
    { title: "Google Project Management Certificate", issuer: "Google / Coursera" },
    { title: "Google UX Design Certificate", issuer: "Google / Coursera" },
    { title: "Certified ScrumMaster (CSM)", issuer: "Scrum Alliance" },
    { title: "Advanced Certified Scrum Developer (CSD)", issuer: "Scrum Alliance" },
];

const education = {
    degree: "BEng Information Engineering and Media",
    school: "Nanyang Technological University (NTU), Singapore"
};

const awards = [
    {
        title: "DAITA Awards 2026 - Finalist",
        issuer: "Design AI and Tech Awards",
        description: "AiBE selected as finalist. Featured in Business Times.",
        project: "AiBE - AI Building Intelligence Platform (team)"
    },
    {
        title: "One Public Service Award 2025",
        issuer: "Public Service Division, Singapore",
        description: "GovWallet Suite recognised for cross-agency impact in government digital services.",
        project: "GovWallet, GovTech (team)"
    },
    {
        title: "Service Design Award 2024 - Winner",
        issuer: "Service Design Award",
        description: "MOM WorkPass Integrated Network System (WINS) recognised for service design excellence.",
        project: "MOM WINS, GovTech (team)"
    },
    {
        title: "GovTech Impact Award 2020",
        issuer: "Government Technology Agency of Singapore",
        description: "AccessCode COVID-19 dormitory dashboard for 300,000+ foreign workers, delivered in 4 months.",
        project: "AccessCode, GovTech (team)"
    },
];


const personalInterests: PersonalInterest[] = [
    {
        icon: Camera,
        title: "Photography",
        description: "Capturing moments that make me pause",
        color: "#ec4899",
        details: "I take photos of the places I visit, the people I meet, and the moments that make me stop and think. It's my way of slowing down and appreciating the world.",
        link: "/gallery",
        preview: [
            "assets/photography/china-14.webp",
            "assets/photography/italy-5.webp",
            "assets/photography/us-2.webp",
            "assets/photography/china-27.webp",
            "assets/photography/japan-12.webp",
            "assets/photography/italy-6.webp",
            "assets/photography/singapore-1.webp",
            "assets/photography/italy-14.webp",
            "assets/photography/japan-1.webp",
            "assets/photography/thai-2.webp",
            "assets/photography/us-3.webp",
        ]
    },
    {
        icon: Music,
        title: "Music",
        description: "A soundtrack for slowing down",
        color: "#f59e0b",
        details: "A collection of songs that help me unwind, reflect, and find calm in the chaos. It's a mix of genres that resonate with my mood.",
        link: "https://open.spotify.com/playlist/6YNQThiuPydf1827HTyZX3?si=1e9a29b6dc354c34",
        embed: "https://open.spotify.com/embed/playlist/6YNQThiuPydf1827HTyZX3?utm_source=generator"
    },
    {
        icon: Book,
        title: "My Bookshelf",
        description: "Books that moved me, slowed me down, or helped me see clearer",
        color: "#14b8a6",
        details: "I've started collecting the ones that stayed with me. Books that changed my perspective, made me think, or simply entertained me. It's a work in progress.",
        link: "https://www.notion.so/2227e8ab80ff81118d26db2c4cc74988?v=2227e8ab80ff8186849a000c2a55bef1&source=copy_link"
    },
    {
        icon: Globe,
        title: "Languages",
        description: "Just to show off my duolingo streak for Spanish and Korean",
        color: "#3b82f6",
        details:
            "Can order food in both. Working on the rest.",
        link: "https://invite.duolingo.com/BDHTZTB5CWWKTB5WTEFBHUJQOY"
    },

];


const drivingPrinciples: DrivingPrinciple[] = [
    {
        icon: "🎯",
        title: "If the product doesn't work, nothing else matters",
        description: "You see it in the numbers and you hear it from the users. A good pitch can't save a product that fails both."
    },
    {
        icon: "🔧",
        title: "Technical depth makes for better product calls",
        description: "Knowing how something is built changes what you choose to build."
    },
    {
        icon: "🧩",
        title: "Most hard problems are unclear problems",
        description: "Clarity is usually faster than effort. Once you can see how the pieces fit, the next move tends to become obvious."
    },
    {
        icon: "🤝",
        title: "You can't work closely with people whose world you don't understand",
        description: "Every function carries different pressures and incentives. Taking the time to learn them is what gets a team moving in the same direction."
    }
];

const storyBeats = [
    {
        year: "2014 – 17",
        text: "BEng Information Engineering & Media at NTU Singapore. Mixed engineering, design, and tech."
    },
    {
        year: "2017",
        text: "Apple Singapore. Built automation scripts and KPI dashboards for the supply chain tools team. Cut about 20 hours a week of manual reporting."
    },
    {
        year: "2018 – 19",
        text: "BNP Paribas Wealth Management (via Cognizant). Led the frontend migration from legacy JSP to Angular for the Wealth Management division. Shipped the MVP on schedule in a regulated banking environment."
    },
    {
        year: "2019 – 24",
        text: "GovTech Singapore. Five years across WorkPass (1.6M+ daily users), AccessCode (COVID-19 dashboard for 300K+ workers, shipped in 4 months), and GovWallet (pilot launched in 4 weeks). Moved from engineering into requirements, delivery, and stakeholder alignment. Teams won Service Design Award 2024, GovTech Impact Award 2020, and One Public Service Award 2025."
    },
    {
        year: "2025 –",
        text: "First product hire at an early-stage AI startup. Set up the product function from scratch, shipped three product tiers in 5 months. Team finalist for DAITA Awards 2026, featured in Business Times."
    },
];

export {
    professionalJourney,
    capabilityTiers,
    credentials,
    education,
    awards,
    personalInterests,
    drivingPrinciples,
    storyBeats,
}
