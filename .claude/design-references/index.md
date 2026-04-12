# Design References — heyft.com

This is the master design guide. The `design-inspiration` agent reads this file before creating or modifying any UI.

---

## How to Add References

1. Drop a screenshot or image into `screenshots/` (PNG, WebP, or JPG)
2. Add an entry below under the appropriate section with:
   - The file path
   - What it demonstrates (layout, color use, animation style, typography, etc.)
   - Any specific details to pay attention to

Claude can read image files directly — no special linking needed.

---

## Visual References

> Drop images into `screenshots/` and add entries here. For text-only references, add to `annotations/` and link below.

### Example format:

```
### [Section name] — screenshots/filename.png
What this reference shows: [describe the design principle, color use, spacing, etc.]
Pay attention to: [specific details — corner radius, gradient direction, font weight, hover state, etc.]
```

---

### caminunes.com — About page structure & interaction
**Full annotation:** `annotations/caminunes-about.md`
FT likes how the about page is organised. Key patterns:
- **Personality-first** — casual greeting before credentials ("Hi / I'm Cami")
- **Single-column linear scroll** — no tabs, no sidebars, content flows like a letter
- **Clean work experience lines** — Role → Company → Dates, no bullet soup
- **Core principles as 3-item scannable list** — surfaces values at a glance
- **Explicit personal section** with tonal shift ("Outside of work...") + personal photos
- **Ambient animated gradient background** — soft, cycling, adds life without distraction
- **Emoji used sparingly** in personal section for warmth, not decoration
Read the full annotation for implementation notes and what NOT to copy blindly.

---

## Design Principles (current site)

These are inferred from the existing codebase. Override or expand these with visual references above.

### Color Palette
- **Brand accent — pink**: `#FF3366` (Tailwind: `brand-pink`) — used for primary CTAs, active states, highlights
- **Brand accent — teal**: `#00D4AA` (Tailwind: `brand-teal`) — used for secondary accents, links, icons
- **Brand accent — purple**: `#8B5CF6` (Tailwind: `brand-purple`) — gradient partner to pink
- **Brand accent — blue**: `#3B82F6` (Tailwind: `brand-blue`) — tertiary accent
- **Navy dark**: `#0A0F1E` — dark mode background base
- Dark mode is primary; light mode exists but dark is the hero experience

### Typography
- Clean, modern sans-serif throughout
- Gradient text (pink-to-purple or teal-to-blue) on hero headings
- Letter-spacing tight on large headings (`tracking-tight`)
- Muted secondary text uses `text-muted-foreground` or `opacity-60`

### Motion & Animation
- Framer Motion throughout — page transitions and scroll reveals
- Subtle, purposeful — nothing bouncy or playful
- Reduced motion supported via `prefers-reduced-motion`
- Easing: smooth ease-out for reveals, ease-in-out for hovers

### Spacing & Layout
- Generous padding on sections (`py-20`, `py-32`)
- Max width containers, centered
- Cards use subtle borders + low-opacity background fills
- Consistent `gap-6` or `gap-8` in grids

### Surface Treatment
- Cards: dark translucent backgrounds (`bg-white/5` or similar), subtle border (`border-white/10`)
- Glassmorphism influences — blur, translucency
- Gradient accents on borders or backgrounds (not overused)
- Shadows used sparingly, soft

### Component Personality
- Sharp-ish corners (`rounded-lg`, `rounded-xl`) — not pill-shaped, not square
- Outlined tags/badges rather than filled
- Hover states: subtle brightness or border glow, not color swaps
- Buttons: gradient fills for primary, ghost/outline for secondary

---

## Technical PM Portfolio — Industry Research (2025)

Research-backed principles for what hiring managers and recruiters respond to in technical PM portfolios. Apply these when making design and content decisions.

### Aesthetic Direction
- **Minimalist with strong typography** — whitespace is a deliberate design element, not empty space to fill
- **Calm and evidence-backed** — the design should feel composed, not flashy; loud visuals undermine PM credibility
- **One primary + one accent color** used consistently throughout — no palette sprawl
- Design should *recede* so content leads; hiring managers are fatigued and need easy scanning

### What Differentiates a Technical PM Visually
- **Metrics-first callouts** — quantified outcomes ("reduced churn 12%", "cut load time 40%") should be visually elevated, not buried in prose
- **Process transparency** — show trade-offs, constraints, how you collaborated with engineers; this is content but it shapes layout needs (steps, before/after, decision artifacts)
- **Technical artifacts as proof** — PRDs, specs, roadmaps as scannable work samples signal depth
- **Platform/craft quality signals competence** — a custom-built portfolio (like this site) already differentiates; the visual polish must match that ambition

### Layout & Structure Consensus
- Hero → case studies (3–5) → skills/experience → contact
- Case study pattern: problem → research → solution → impact → lessons learned
- Keep total pages to 5–7 — conciseness is itself a PM skill
- Metrics and impact should be skimmable at a glance — consider callout cards, stat highlights, or bold inline numbers

### Typography Best Practices
- **Body**: readable sans-serif, generous line-height
- **Headlines**: can be more expressive but must stay professional
- Abundant whitespace around text blocks — avoid walls of copy
- Brief copy with breathing room beats dense paragraphs

### Color & Palette
- "Soothing" over stark or loud — one accent for CTAs and impact highlights
- Sufficient contrast for accessibility (W3C compliance especially on dark backgrounds)
- Accent color should tie together metrics callouts, active states, and links for visual coherence

### What Hiring Managers Respond To
- **Skimmable structure** — they spend ~2 minutes before deciding to dig deeper
- **Outcome-first** — lead with results, explain process second
- **Selective** — 3 strong case studies beats 8 weak ones; curation signals judgment
- **Easy contact** — CTA should be impossible to miss

### Applied to heyft.com
This site's dark aesthetic, pink/teal accents, and glassmorphism cards are already more distinctive than most PM portfolios. The visual system is strong. The main gap identified: **case study content needs to surface quantified impact harder** — metrics should be visually elevated, not sitting flat in body text.

---

## What to Add Next

Drop screenshots of:
- Sites or designs you admire for overall vibe
- Specific components (cards, navbars, hero sections, case study layouts) with the look you want
- Color palette swatches or mood boards
- Typography pairings you like

The more references you add, the more precisely the agent can match your vision.
