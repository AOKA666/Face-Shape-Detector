import { trackEvent, type EventProps } from "@/lib/site-events"

/**
 * Compatibility entrypoint for existing callers. All browser measurement is
 * delegated to the site's single event helper so it reaches Clarity and D1.
 */
export function track(event: string, params: EventProps = {}): void {
  trackEvent(event, params)
}
