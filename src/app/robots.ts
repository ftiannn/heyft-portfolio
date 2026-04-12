import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const SITE_URL = 'https://www.heyft.com'

// Paths every bot should skip — admin, private, and API routes are not
// public-facing content.
const BASE_DISALLOW = ['/admin/', '/private/', '/api/']

// Extra paths only the wildcard rule blocks (build artifacts and the meta
// files themselves). Specific bots get a leaner ruleset so we don't accidentally
// block useful paths from named user agents.
const WILDCARD_EXTRA_DISALLOW = [
  '/_next/',
  '/static/',
  '/*.json$',
  '/manifest.json',
  '/robots.txt',
  '/sitemap.xml',
]

// AI / answer-engine crawlers we explicitly welcome. Sourcing this list
// here makes intent visible: portfolio content is meant to be discoverable,
// cited, and surfaced in AI search results.
const AI_CRAWLERS = [
  'GPTBot',             // OpenAI ChatGPT training and browsing
  'OAI-SearchBot',      // OpenAI search index
  'ChatGPT-User',       // ChatGPT live browse
  'ClaudeBot',          // Anthropic Claude
  'Claude-Web',         // Anthropic legacy
  'anthropic-ai',       // Anthropic legacy
  'PerplexityBot',      // Perplexity index
  'Perplexity-User',    // Perplexity live browse
  'Google-Extended',    // Google Bard / Gemini training (separate from Googlebot)
  'Applebot-Extended',  // Apple Intelligence training
  'CCBot',              // Common Crawl (used by many LLM datasets)
  'cohere-ai',          // Cohere
  'Bytespider',         // ByteDance
  'meta-externalagent', // Meta
]

const createBotRule = (
  userAgent: string,
  extraDisallow: string[] = [],
) => ({
  userAgent,
  allow: '/',
  disallow: [...BASE_DISALLOW, ...extraDisallow],
})

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      createBotRule('*', WILDCARD_EXTRA_DISALLOW),
      createBotRule('Googlebot'),
      createBotRule('Bingbot'),
      ...AI_CRAWLERS.map((ua) => createBotRule(ua)),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
