'use client'

import Script from 'next/script'
import { Suspense, useCallback, useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { useScrollDepth } from '@/hooks/use-scroll-depth'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

const sendGtag = (event: string, params: Record<string, unknown>) => {
  if (typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', event, params)
}

/**
 * Fires a GA4 page_view on every client-side route change AND tracks
 * scroll depth at 25/50/75/100% per page (resetting on route change).
 *
 * Next.js App Router does SPA navigation — gtag's automatic page_view
 * only fires on the initial load. Without this, every subsequent route
 * change is invisible to GA4 and pageviews are dramatically undercounted.
 */
function PageviewTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const query = searchParams?.toString()
    const url = pathname + (query ? `?${query}` : '')

    sendGtag('page_view', {
      page_path: url,
      page_location: window.location.href,
      page_title: document.title,
      send_to: GA_MEASUREMENT_ID,
    })
  }, [pathname, searchParams])

  const handleScrollThreshold = useCallback(
    (percent: number) => {
      sendGtag('scroll', { percent_scrolled: percent, page_path: pathname })
    },
    [pathname],
  )
  useScrollDepth(handleScrollThreshold, pathname)

  return null
}

export function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) {
    return null
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          // send_page_view: false — every pageview (including the first
          // load) is fired by PageviewTracker so SPA navigation and the
          // initial load follow the same code path.
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
        `}
      </Script>
      <Suspense fallback={null}>
        <PageviewTracker />
      </Suspense>
    </>
  )
}
