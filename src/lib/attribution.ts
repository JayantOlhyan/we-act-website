export interface AttributionData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  landing_page: string;
  referrer: string;
}

const STORAGE_KEY = "weact_first_touch_utm";

const EMPTY_ATTRIBUTION: AttributionData = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  landing_page: "",
  referrer: "",
};

/**
 * Captures first-touch UTM parameters, landing page, and referrer into sessionStorage.
 * If a prior visit in the same session had no UTMs (direct) and the user subsequently
 * arrives with UTM parameters (e.g. from LinkedIn), upgrades attribution to record those UTMs.
 * Wrapped in try/catch so restricted browsers never break page rendering.
 */
export function captureFirstTouchAttribution(): AttributionData {
  if (typeof window === "undefined") {
    return EMPTY_ATTRIBUTION;
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const incomingUtmSource = params.get("utm_source") ?? "";
    const incomingUtmMedium = params.get("utm_medium") ?? "";
    const incomingUtmCampaign = params.get("utm_campaign") ?? "";
    const incomingUtmContent = params.get("utm_content") ?? "";
    const hasIncomingUtms = Boolean(
      incomingUtmSource || incomingUtmMedium || incomingUtmCampaign || incomingUtmContent
    );

    const existingRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (existingRaw) {
      const parsed = JSON.parse(existingRaw) as Partial<AttributionData>;
      const existing: AttributionData = {
        utm_source: parsed.utm_source ?? "",
        utm_medium: parsed.utm_medium ?? "",
        utm_campaign: parsed.utm_campaign ?? "",
        utm_content: parsed.utm_content ?? "",
        landing_page: parsed.landing_page ?? "",
        referrer: parsed.referrer ?? "",
      };

      const existingHasUtms = Boolean(
        existing.utm_source ||
          existing.utm_medium ||
          existing.utm_campaign ||
          existing.utm_content
      );

      // Keep true first-touch UTMs once captured; upgrade only if existing had none and incoming has UTMs
      if (existingHasUtms || !hasIncomingUtms) {
        return existing;
      }
    }

    const firstTouch: AttributionData = {
      utm_source: incomingUtmSource,
      utm_medium: incomingUtmMedium,
      utm_campaign: incomingUtmCampaign,
      utm_content: incomingUtmContent,
      landing_page: `${window.location.pathname}${window.location.search}`,
      referrer: document.referrer || "",
    };

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(firstTouch));
    return firstTouch;
  } catch {
    return EMPTY_ATTRIBUTION;
  }
}

export function getFirstTouchAttribution(): AttributionData {
  return captureFirstTouchAttribution();
}
