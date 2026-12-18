// Builds the Calendly link used by every "Book a Consultation" CTA, with UTM params that
// survive into Calendly so bookings can be attributed back to the page and click location
// that produced them.
//
// location is a short, stable slug for where on the page the CTA sits (e.g. "hero",
// "final_cta", "mid_page", "faq"). It is also written to the link's data-ga-location
// attribute (see src/utils/analytics.ts), so the UTM content and the GA4 click_location
// param always agree.
import { CONTACT_INFO } from '../constants';
import { getFirstTouch } from './analytics';

function pagePathSlug(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, '');
  return trimmed ? trimmed.replace(/\//g, '-') : 'home';
}

export function buildCalendlyUrl(location: string): string {
  const url = new URL(CONTACT_INFO.calendlyUrl);

  if (typeof window !== 'undefined') {
    url.searchParams.set('utm_source', 'website');
    url.searchParams.set('utm_medium', 'cta');
    url.searchParams.set('utm_campaign', 'consultation');
    url.searchParams.set('utm_content', `${pagePathSlug(window.location.pathname)}__${location}`);

    const firstTouchSource = getFirstTouch().utm_source;
    if (firstTouchSource) url.searchParams.set('utm_term', firstTouchSource);

    // index.html persists the internal-traffic flag to localStorage as csa_internal (set by
    // ?internal=1, cleared by ?internal=0) and keys the GA4 traffic_type config off that
    // stored value, not the live query string. Read the same stored flag here so a booking
    // from an internal visitor still carries it even on a later pageview with no query param.
    try {
      if (window.localStorage.getItem('csa_internal') === '1') {
        url.searchParams.set('internal', '1');
      }
    } catch {
      // localStorage unavailable (private mode, blocked storage): skip silently.
    }
  }

  return url.toString();
}
