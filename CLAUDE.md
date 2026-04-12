# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Start production:** `npm start`

No test framework is configured.

## Architecture

This is a personal portfolio site for FT Tan (heyft.com), built with **Next.js 15** (App Router), **React 19**, **Tailwind CSS 3**, and **TypeScript**.

### Routing & Pages

Uses the Next.js App Router with route groups:

- `src/app/(root)/` - Home page (client-side, scroll/swipe navigates to `/about`)
- `src/app/about/` - About page with hero, beyond-code section, and photo modal
- `src/app/projects/` - Project portfolio
- `src/app/gallery/` - Photography gallery with lightbox modal
- `src/app/resume/` - Resume/CV page

Each route has its own `layout.tsx` that calls `generateMetadata()` and `getStructuredData()` from `src/constants/seo.ts` for per-page SEO.

### Key Patterns

- **Content as constants:** All page content (projects, about info, gallery photos, resume data, links) lives in `src/constants/`. Edit these files to update site content - not the components.
- **SEO centralized in `src/constants/seo.ts`:** All metadata, structured data (JSON-LD), and page configs are generated from this single file. `PERSON` object holds identity info used across all pages.
- **Shared components** are in `src/app/components/` with a barrel export via `index.ts`. Includes navigation, theme toggle, page transitions, CTA, and Google Analytics.
- **Animations:** Uses `framer-motion` for page transitions and scroll animations. The home page has custom wheel/touch event handling for scroll-to-navigate.
- **Theming:** Dark/light mode via `next-themes` with `ThemeProvider` in `src/providers/`. Tailwind `darkMode: 'class'`.
- **Analytics:** Custom `useAnalytics` hook (`src/hooks/use-analytics.ts`) wraps Google Analytics event tracking. Vercel Analytics also included.
- **Types** are in `src/types/` (about, projects, gallery).

### Tailwind

Custom design tokens are defined in `tailwind.config.js`: brand colors (pink, teal, purple, blue, navy), custom gradients, animations, and shadows. The `safelist` includes dynamically-used color classes that Tailwind can't detect at build time.

### Deployment

Hosted on Vercel. Domain: `heyft.com` → redirects to `www.heyft.com`. `next.config.ts` includes security headers (CSP, X-Frame-Options, etc.) and UTM tracking redirects (`/from-linkedin`, `/from-github`, `/from-resume`).
