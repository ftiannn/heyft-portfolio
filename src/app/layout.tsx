import './globals.css'
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { ThemeProvider } from '@/providers/theme-provider'
import { Navigation, PageTransition, GoogleAnalytics } from '@/app/components'
import { Analytics } from "@vercel/analytics/next"
import { LAYOUT_CONFIG, createBaseMetadata } from '@/constants/seo'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  variable: '--font-inter',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700', '800'],
  variable: '--font-display',
})

export const viewport = LAYOUT_CONFIG.viewport

export const metadata: Metadata = createBaseMetadata()

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/avatar.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/avatar.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ec4899" />
        <meta name="msapplication-TileColor" content="#ec4899" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body className={`${inter.variable} ${jakarta.variable} font-sans bg-light-bg dark:bg-gradient-dark min-h-screen`}>
        <ThemeProvider
          attribute="class"
          defaultTheme={LAYOUT_CONFIG.theme.defaultTheme}
          enableSystem
          disableTransitionOnChange={false}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100]
                       focus:px-4 focus:py-2 focus:bg-primary-pink focus:text-white focus:rounded-lg
                       focus:text-sm focus:font-semibold focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navigation />
          <main id="main-content" className="pt-16">
            <PageTransition>
              {children}
            </PageTransition>
          </main>
        </ThemeProvider>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
