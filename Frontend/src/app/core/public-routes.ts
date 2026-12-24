/**
 * Public route segments used in more than one place.
 *
 * The consultation booking page is linked from the hero, the nav, the footer,
 * every service row and every page CTA, so its segment lives here: renaming the
 * page is a one-line change instead of a search across the app.
 */
export const CONSULTATION_ROUTE = 'consultation';

/** Router link for the consultation page in the given locale. */
export function consultationLink(locale: string): string[] {
  return ['/', locale, CONSULTATION_ROUTE];
}
