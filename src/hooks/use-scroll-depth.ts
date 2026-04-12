'use client'

import { useEffect, useRef } from 'react'

const THRESHOLDS = [25, 50, 75, 100] as const

const getScrollPercent = (): number => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const docHeight =
    (document.documentElement.scrollHeight || document.body.scrollHeight) -
    window.innerHeight
  if (docHeight <= 0) return 0
  return Math.min(100, Math.round((scrollTop / docHeight) * 100))
}

/**
 * Fires `onThreshold` once per page when the user crosses 25/50/75/100%
 * of the document height. Pass `resetKey` (typically the current pathname)
 * to reset thresholds on client-side route changes.
 */
export function useScrollDepth(
  onThreshold: (percent: number) => void,
  resetKey?: string,
) {
  const fired = useRef<Set<number>>(new Set())
  // Keep the latest callback in a ref so the effect doesn't need to
  // re-bind the scroll listener whenever the parent re-renders.
  const callbackRef = useRef(onThreshold)
  callbackRef.current = onThreshold

  useEffect(() => {
    if (typeof window === 'undefined') return

    fired.current = new Set()

    const handler = () => {
      const percent = getScrollPercent()
      for (const t of THRESHOLDS) {
        if (percent >= t && !fired.current.has(t)) {
          fired.current.add(t)
          callbackRef.current(t)
        }
      }
    }

    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [resetKey])
}
