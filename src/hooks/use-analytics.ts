'use client'

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}

/* ─── Internal helpers ──────────────────────────────────────────────── */

const ga = (event: string, params: Record<string, unknown> = {}) => {
  if (typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', event, params)
}

const getDomain = (url: string): string => {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

const getExtension = (fileName: string): string => {
  const idx = fileName.lastIndexOf('.')
  return idx >= 0 ? fileName.slice(idx + 1).toLowerCase() : ''
}

/* ─── Tracker functions ────────────────────────────────────────────────
 * Defined at module level (not inside the hook) so the hook can return a
 * stable reference. Consumers can safely destructure these and use them
 * in useEffect deps without identity churn on every render.
 *
 * All trackers map to GA4 recommended event names with semantic params:
 * https://developers.google.com/analytics/devguides/collection/ga4/reference/events
 */

const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number,
) =>
  ga(action, {
    event_category: category,
    event_label: label,
    value,
  })

const trackPageView = (url: string) =>
  ga('page_view', {
    page_path: url,
    page_location: typeof window !== 'undefined' ? window.location.href : url,
    page_title: typeof document !== 'undefined' ? document.title : undefined,
  })

const trackDownload = (fileName: string) =>
  ga('file_download', {
    file_name: fileName,
    file_extension: getExtension(fileName),
  })

const trackResumeDownload = () =>
  ga('file_download', {
    file_name: 'FT_Tan_Resume.pdf',
    file_extension: 'pdf',
    link_url: '/cv.pdf',
    content_type: 'resume',
  })

const trackSocialClick = (platform: string) =>
  ga('click', {
    link_domain: platform,
    outbound: true,
    content_type: 'social',
    item_id: platform,
  })

const trackProjectView = (projectName: string) =>
  ga('view_item', {
    item_id: projectName,
    item_name: projectName,
    item_category: 'project',
  })

const trackContactClick = (method: string) =>
  ga('click', { content_type: 'contact', item_id: method })

const trackModalOpen = (modalType: string, modalName?: string) =>
  ga('select_content', {
    content_type: modalType,
    item_id: modalName ?? modalType,
    action: 'open',
  })

const trackModalClose = (modalType: string, modalName?: string) =>
  ga('select_content', {
    content_type: modalType,
    item_id: modalName ?? modalType,
    action: 'close',
  })

const trackNavigation = (fromPage: string, toPage: string) =>
  ga('navigate', {
    from_page: fromPage,
    to_page: toPage,
    content_type: 'navigation',
  })

const trackExternalLink = (linkType: string, destination: string) =>
  ga('click', {
    link_url: destination,
    link_domain: getDomain(destination),
    outbound: true,
    content_type: linkType,
  })

const trackButtonClick = (buttonType: string, buttonName: string) =>
  ga('select_content', { content_type: buttonType, item_id: buttonName })

const trackFormInteraction = (formType: string, action: string) =>
  ga(`form_${action}`, { form_type: formType })

/* ─── Public API ──────────────────────────────────────────────────────── */

const ANALYTICS = Object.freeze({
  trackEvent,
  trackPageView,
  trackDownload,
  trackSocialClick,
  trackProjectView,
  trackContactClick,
  trackResumeDownload,
  trackModalOpen,
  trackModalClose,
  trackNavigation,
  trackExternalLink,
  trackButtonClick,
  trackFormInteraction,
})

/**
 * Returns a stable, frozen analytics object. Tracker functions are defined
 * at module level so the returned reference is identical across renders —
 * safe to destructure and pass to useEffect deps.
 */
export const useAnalytics = () => ANALYTICS
