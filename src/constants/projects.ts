import { Project, ProjectCategory, ProjectStatus } from "@/types/projects.type";

export const projects: Project[] = [
    {
        id: 1,
        title: "🏆 Habitly",
        slug: "habitly",
        tagline: "Habit tracking app — problem identification through to production",
        description: "Most habit apps rely on guilt to drive retention. I identified this as a design problem, researched alternatives, and shipped a product that uses positive reinforcement instead. Solo project, full stack.",
        details: [
            {
                heading: "The Problem",
                content: [
                    "Existing habit trackers punish missed days. Users feel bad, stop opening the app, and churn. The core loop works against retention."
                ]
            },
            {
                heading: "Product Decisions",
                content: [
                    "Ran informal user interviews to validate the hypothesis that guilt-driven UX causes churn.",
                    "Decided on positive reinforcement: celebrate streaks, track mood, use encouraging microcopy.",
                    "Prioritised features based on user feedback, cut scope aggressively to hit a 2.5-month timeline.",
                    "Cross-platform via PWA (React + Capacitor) to reach both mobile and web without maintaining two codebases."
                ]
            },
            {
                heading: "What I Built",
                content: [
                    "Frontend: React with Vite, deployed as a native PWA via Capacitor.",
                    "Backend: Node.js and NestJS with PostgreSQL (Prisma ORM).",
                    "Infrastructure: AWS (Lambda, S3, CloudFront, API Gateway), provisioned with Terraform.",
                    "Auth: Google OAuth + JWT. CI/CD via GitHub Actions."
                ]
            },
            {
                heading: "Status",
                content: [
                    "Live on web and mobile. Early testers providing feedback for the next iteration.",
                    "Next: onboarding flow improvements and retention tracking."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: [
            "React", "Vite", "Capacitor", "Node.js", "NestJS",
            "PostgreSQL", "Prisma", "AWS",
            "Terraform", "GitHub Actions"
        ],
        github: "https://github.com/ftiannn/habitly",
        demo: "https://app.myhabitly.com",
        category: "Featured",
        status: "Live",
        featured: true,
        complexity: "Complex",
        impact: "Production",
        timeInvested: "2.5 months",
        lessonsLearned: "Early user involvement shaped both UX and feature priority. Investing in clean Terraform module structure from the start saved significant time during deployments.",
        wouldBuildAgain: "Yes. Next time I'd prioritise observability and structured onboarding from day one.",
        metrics: {
            "Launch": "June 2025",
            "Status": "Recently launched",
            "Users": "Early testers only"
        },
        year: "2025",
        teamSize: "Solo Project",
        role: "Solo — Product, Design, Engineering",
        tags: ["gamified", "mobile-first", "serverless"],
        designTools: ["Figma"],
        videoDemo: "https://docs.google.com/presentation/d/...",
    },
    {
        id: 5,
        title: "⚽ World Cup 2026 Simulator",
        slug: "world-cup-2026",
        tagline: "Interactive tournament tracker — pick your team, simulate every result",
        description: "A team-first FIFA World Cup 2026 dashboard. Instead of read-only tables, fans pick their team and answer the question they actually care about: what needs to happen for us to go through? Live data, qualification scenarios, and a knockout bracket predictor.",
        details: [
            {
                heading: "The Problem",
                content: [
                    "Every platform (ESPN, FIFA, Google) shows the same read-only World Cup tables. None of them let a fan explore what could still happen — 'if we win and they draw, do we qualify?'"
                ]
            },
            {
                heading: "Product Decisions",
                content: [
                    "Team-first: the app opens by asking you to pick your team, then becomes that team's home base — profile, next match, and an adaptive predictor.",
                    "The predictor changes by tournament stage: group-stage scenario simulator while the group is live, a best-third-place race tracker if they finish third, and a knockout bracket simulator once they qualify.",
                    "Encoded the new 2026 format: 48 teams, 12 groups, top 2 plus the 8 best third-placed teams advance to a Round of 32."
                ]
            },
            {
                heading: "What I Built",
                content: [
                    "Frontend: React 18 + Vite + TailwindCSS, no backend — all data fetching runs in the browser against the ESPN public API with a cached data layer.",
                    "Qualification engine: custom logic for group simulation, best-third-place ranking, and an Elo-based win-probability model for the bracket.",
                    "Full SEO/AEO: structured data (JSON-LD), Open Graph cards, sitemap, and a crawler-visible fallback so it can be cited by search and AI answer engines.",
                    "Deployed to Vercel."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["React", "Vite", "TailwindCSS", "ESPN API", "Vercel"],
        github: "https://github.com/ftiannn/worldcup",
        demo: "https://worldcup-wc26.vercel.app",
        category: "Featured",
        status: "Live",
        featured: true,
        complexity: "Moderate",
        impact: "Personal",
        timeInvested: "Side project",
        lessonsLearned: "Turning read-only data into an interactive tool is mostly a modelling problem — getting the qualification and tiebreaker rules exactly right mattered more than the UI.",
        wouldBuildAgain: "Yes. Next step: per-team shareable predictions and push alerts for live matches.",
        metrics: {
            "Teams": "48 across 12 groups",
            "Status": "Live for the tournament",
        },
        year: "2026",
        teamSize: "Solo",
        role: "Product, Design, Engineering",
        tags: ["football", "data-viz", "simulator", "real-time", "seo"],
    },
    {
        id: 2,
        title: "🏋️‍♂️ Fitness Coach Portfolio",
        tagline: "Client site — conversion-focused product strategy to launch",
        description: "A fitness coach needed more bookings. I mapped the user flow from landing to booking, identified friction points, and built a site optimised for conversion. Bookings up 30% since launch.",
        details: [
            {
                heading: "The Problem",
                content: [
                    "Client had no online presence and was relying on word-of-mouth. Needed a site that would convert visitors into booked sessions, not just look good."
                ]
            },
            {
                heading: "Product Decisions",
                content: [
                    "Mapped the full user flow from landing to booking confirmation. Identified three friction points: unclear pricing, too many steps to book, and no social proof.",
                    "Prioritised visible pricing, multiple booking touchpoints (Google Form, WhatsApp, email), and testimonials.",
                    "Built a Figma prototype for client sign-off before writing any code.",
                    "SEO-optimised for local search to drive organic traffic."
                ]
            },
            {
                heading: "What I Built",
                content: [
                    "Next.js with TailwindCSS and TypeScript.",
                    "Deployed to Vercel with continuous deployment.",
                    "Performance-optimised: responsive, semantic HTML, image best practices."
                ]
            },
            {
                heading: "Outcome",
                content: [
                    "Live since March 2025. Client bookings up 30% since launch.",
                    "Ongoing maintenance for content updates."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["Next.js", "React", "TailwindCSS", "TypeScript", "Vercel"],
        github: "#",
        demo: "https://www.ptperdipkumar.com/",
        category: "Professional",
        status: "Live",
        featured: true,
        complexity: "Simple",
        impact: "Professional",
        timeInvested: "2 weeks",
        lessonsLearned: "CTA clarity and booking flow simplicity drive conversion more than visual polish. Validated by client feedback and early user sessions.",
        wouldBuildAgain: "Yes. Next version would include analytics to track conversions and A/B test booking copy.",
        isClientWork: true,
        metrics: {
            "Page Load Time": "< 1s",
            "Client Satisfaction": "✅ Delivered"
        },
        teamSize: "Solo Project",
        role: "Product Owner, Designer, Developer",
        year: "2025",
        tags: ["corporate-site", "marketing", "client-work"],
        designTools: ["Figma"]
    },
    {
        id: 3,
        title: "💎 This Portfolio",
        tagline: "Treating a personal site as a product problem",
        description: "Built to communicate who I am to hiring managers quickly and clearly. Designed for two reading modes: quick scan and deep dive.",
        details: [
            {
                heading: "The Problem",
                content: [
                    "Hiring managers spend seconds on a portfolio. The site needs to communicate what I do, what I've done, and whether I'm worth talking to — fast."
                ]
            },
            {
                heading: "Product Decisions",
                content: [
                    "Designed for two reading modes: scan (headlines, stats, project cards) and deep dive (modals, detail sections).",
                    "Each project surfaces outcomes and decisions upfront, not buried in paragraphs.",
                    "Researched portfolio structures from PMs and engineers I respect."
                ]
            },
            {
                heading: "What I Built",
                content: [
                    "Next.js App Router with TailwindCSS and TypeScript.",
                    "Framer Motion for page transitions.",
                    "Deployed to Vercel. SEO and performance optimised."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["Next.js", "React", "TailwindCSS", "TypeScript", "Framer Motion"],
        github: "https://github.com/ftiannn/heyft-portfolio",
        demo: "https://www.heyft.com",
        category: "Featured",
        status: "Live",
        featured: true,
        complexity: "Moderate",
        impact: "Professional",
        timeInvested: "2.5 weeks",
        lessonsLearned: "Presenting yourself clearly is harder than presenting a product. Getting the tone right took more iterations than the code.",
        wouldBuildAgain: "Yes. Next steps: CMS or MDX for content updates.",
        metrics: {
            "Performance Score": "95+",
            "Dark Mode": "Enabled",
        },
        year: "2025",
        teamSize: "Solo",
        role: "Designer, Developer",
        tags: ["branding", "dark-mode", "developer-portfolio", "personal-site"],
    },
    {
        id: 4,
        title: "🚨 Dudoo",
        tagline: "Task manager — Angular refresher after years of React",
        description: "Built to revisit Angular after working with React and Vue for years. Simple task management app with categorisation and local persistence.",
        details: [
            {
                heading: "Why",
                content: [
                    "Wanted to see how Angular had evolved and compare it to React and Vue from first-hand experience, not just opinions."
                ]
            },
            {
                heading: "What It Does",
                content: [
                    "Add, delete, and complete tasks.",
                    "Task categorisation and category management.",
                    "Persistent local storage across sessions.",
                    "Responsive layout."
                ]
            },
            {
                heading: "Notes",
                content: [
                    "Originally built in 2023. Revamped the UI in 2025."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["Angular", "TypeScript", "GitHub Pages"],
        github: "https://github.com/ftiannn/dudoo",
        demo: "https://ftiannn.github.io/dudoo/",
        category: "Fun",
        status: "Complete",
        featured: false,
        complexity: "Simple",
        impact: "Personal",
        timeInvested: "Weekend project",
        lessonsLearned: "Angular shapes how you think about component structure differently than React. Revisiting it clarified what I actually prefer and why.",
        wouldBuildAgain: "Yes, with more complex task grouping and animations.",
        metrics: {
            "Version": "2.0 - complete visual refresh",
            "Time Invested": "1 week + design polish weekend",
        },
        year: "2023 (original) / 2025(revamp)",
        teamSize: "Solo",
        role: "Frontend Developer",
        tags: ["task-management", "animations", "revamp", "fun-project"],
        videoDemo: "",
    },
    {
        id: 10,
        title: "🔫 Game Project (FPS – Unreal Engine)",
        tagline: "Final-year project — Unreal Engine, physics, level design",
        description: "A first-person shooter built with Unreal Engine as my final-year project. Designed levels, implemented game mechanics, and iterated through playtesting.",
        details: [
            {
                heading: "What It Is",
                content: [
                    "Final-year school project. FPS game built in Unreal Engine with a team of three.",
                ]
            },
            {
                heading: "What I Did",
                content: [
                    "Game design and level design.",
                    "Health pickup, scoring, and HUD overlay implementation.",
                    "Environmental physics and collision detection.",
                    "Blueprints and Unreal C++ for core mechanics.",
                    "Iterative playtesting to balance difficulty."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["Unreal Engine", "Blueprints", "Unreal C++"],
        github: "",
        demo: "",
        category: "Learning",
        status: "Complete",
        featured: false,
        complexity: "Complex",
        impact: "Learning",
        timeInvested: "1 year",
        lessonsLearned: "Every mechanic affects every other mechanic. Game development builds systems thinking discipline.",
        wouldBuildAgain: "For fun, yes. Not for a deadline.",
        metrics: {
            "Bugs Squashed": "Countless",
            "Caffeine Consumed": "High"
        },
        year: "2016",
        teamSize: "Team of 3",
        role: "Game Designer and Developer",
        tags: ["unreal", "fps", "game-dev", "3d"],
        designTools: ["Unreal Engine"],
        videoDemo: "https://drive.google.com/file/d/1rKOD60BC3j9qaaBD5m8i_TthQs_w6mpe/view",
    },
    {
        id: 11,
        title: "🕹️ Game Project (VR – Unity)",
        tagline: "VR experience — spatial design, interaction, performance constraints",
        description: "A VR experience built with Unity and Google Cardboard SDK. Focused on environmental interaction and working within hardware constraints.",
        details: [
            {
                heading: "What It Is",
                content: [
                    "Team project exploring spatial design, motion input, and immersion in VR.",
                    "Built with a team of six."
                ]
            },
            {
                heading: "What I Did",
                content: [
                    "3D modelling and interaction development.",
                    "Unity with C# for interaction logic.",
                    "Google VR SDK integration.",
                    "Performance optimisation under hardware constraints — builds crashed regularly."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["Unity", "C#", "3D Blender", "Google VR SDK"],
        github: "",
        demo: "",
        category: "Learning",
        status: "Complete",
        featured: false,
        complexity: "Complex",
        impact: "Learning",
        timeInvested: "6 months",
        lessonsLearned: "In VR, latency and motion fidelity directly affect usability. Every design decision is consequential.",
        wouldBuildAgain: "Yes, with modern hardware and current tooling.",
        metrics: {
            "Motion Sickness Reports": "One (me)"
        },
        year: "2016",
        teamSize: "Team of 6",
        role: "3D Modeller, Developer",
        tags: ["vr", "unity", "game-dev", "final-year-project"],
        designTools: ["Blender", "Unity Editor"],
        videoDemo: "https://drive.google.com/file/d/0BwxJ8OfO6B2PNHhERWc1eko2OEU/view?resourcekey=0-6qWk6WFGIqArHAedvXxgdQ",
    },
    {
        id: 12,
        title: "💸 UX Prototype – Budgeting App",
        tagline: "End-to-end UX research — from user interviews to interactive prototype",
        description: "Researched why people abandon budgeting tools, identified emotional pain points, and designed a prototype that addresses them. Five user interviews, three personas, full Figma prototype.",
        details: [
            {
                heading: "The Problem",
                content: [
                    "Most budgeting tools feel punishing. Users who track spending often feel worse, not better, and stop using the tool."
                ]
            },
            {
                heading: "Research",
                content: [
                    "Qualitative interviews with 5 participants across different income levels and budgeting habits.",
                    "Identified 3 personas: the Budget Avoider, the Manual Tracker, and the Guilt-Ridden Spender.",
                    "Key finding: emotional pain points (guilt, information overload) drive abandonment more than usability issues."
                ]
            },
            {
                heading: "Design Decisions",
                content: [
                    "Progressive disclosure to reduce cognitive load — show less upfront, let users drill in.",
                    "Calm colour palette and encouraging tone to counter the anxiety most budgeting tools create.",
                    "Low-fidelity wireframes first, then high-fidelity Figma prototype for validation."
                ]
            }
        ],
        image: "/api/placeholder/600/400",
        stack: ["Figma", "UX Research", "Wireframing", "Prototyping"],
        github: "",
        demo: "https://www.figma.com/proto/vuvEJXjJ8NAtVivp1vvKLG/Budgeting-App?node-id=480-2688&starting-point-node-id=2138%3A8005&t=zuM76ezbWdu0V5K8-1",
        category: "Learning",
        status: 'Needs Revamp',
        featured: false,
        complexity: "Simple",
        impact: "Learning",
        timeInvested: "3 weeks",
        lessonsLearned: "Users leave tools that make them feel bad, regardless of functionality. Emotional design matters.",
        wouldBuildAgain: "Yes. Next step would be a working MVP with real users.",
        metrics: {
            "Research Interviews": "5 conducted",
            "Personas": "3 created",
            "Prototype": "High-fidelity, interactive in Figma"
        },
        year: "2024",
        teamSize: "Solo",
        role: "UX Researcher, Designer",
        tags: ["ux", "figma", "budgeting-app", "research"],
        designTools: ["Figma"],
        slidesLink: "https://drive.google.com/file/d/1QwGPHmlJq45uErax2G_CZ5NPwZSopLTJ/view?usp=sharing",
    }
];

export const categories: ProjectCategory[] = ["All", "Featured", "Professional", "Learning", "Fun"];

export const statusColors: Record<ProjectStatus, string> = {
    "Live": "bg-teal-100 text-teal-800 border-teal-200",
    "In Progress": "bg-blue-100 text-blue-800 border-blue-200",
    "Complete": "bg-purple-100 text-purple-800 border-purple-200",
    "Learning Project": "bg-blue-100 text-blue-800 border-blue-200",
    "Needs Revamp": "bg-pink-100 text-pink-800 border-pink-200",
    "Planning": "bg-gray-100 text-gray-800 border-gray-200"
};
