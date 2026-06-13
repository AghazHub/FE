import { MixpanelClient } from "@/lib/mixpanel";

/**
 * useMixpanel
 *
 * Thin hook so any component can call `track(...)` without importing
 * the client directly.
 *
 * @example
 * const { track } = useMixpanel();
 * track("Deal Created", { dealId: "abc", creatorsCount: 3 });
 */
export function useMixpanel() {
  return {
    track: MixpanelClient.track,
    identify: MixpanelClient.identify,
    setPeople: MixpanelClient.setPeople,
    incrementPeople: MixpanelClient.incrementPeople,
  };
}
