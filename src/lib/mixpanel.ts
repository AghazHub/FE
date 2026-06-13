import mixpanel from "mixpanel-browser";

const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN ?? "";
const isProduction = process.env.NEXT_PUBLIC_APP_ENV === "production";

let initialized = false;

export function initMixpanel(): void {
  if (initialized || typeof window === "undefined" || !token) return;

  mixpanel.init(token, {
    debug: !isProduction,
    track_pageview: false, // handled manually for full control
    persistence: "localStorage",
    ignore_dnt: false, // respect Do Not Track headers
    // Session Replay — records user sessions linked to analytics events.
    // Set to a lower number (e.g. 20) to sample 20% of sessions if quota is limited.
    record_sessions_percent: 100,
  });

  initialized = true;
}

// ---------------------------------------------------------------------------
// Typed event properties
// ---------------------------------------------------------------------------
type Properties = Record<string, unknown>;

export const MixpanelClient = {
  /** Identify a known user — call after login */
  identify(userId: string): void {
    if (!initialized) return;
    mixpanel.identify(userId);
  },

  /** Set persistent user profile properties */
  setPeople(props: Properties): void {
    if (!initialized) return;
    mixpanel.people.set(props);
  },

  /** Increment a numeric people property (e.g. login count) */
  incrementPeople(prop: string, by = 1): void {
    if (!initialized) return;
    mixpanel.people.increment(prop, by);
  },

  /** Register super properties that attach to every subsequent event */
  registerSuperProperties(props: Properties): void {
    if (!initialized) return;
    mixpanel.register(props);
  },

  /** Track a named event with optional properties */
  track(event: string, props?: Properties): void {
    if (!initialized) return;
    mixpanel.track(event, props);
  },

  /** Track a page view — call on every route change */
  trackPageView(page: string): void {
    if (!initialized || typeof window === "undefined") return;
    mixpanel.track("Page Viewed", {
      page,
      url: window.location.href,
      referrer: document.referrer,
    });
  },

  /** Reset the identity — call on logout */
  reset(): void {
    if (!initialized) return;
    mixpanel.reset();
  },
};
