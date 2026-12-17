// Meta Pixel, switched off until a real ID is pasted below.
// Only three events are ever sent: PageView, WhatsAppJoinClick { button_name } and
// Contact { contact_method }. No names, phone numbers, form data or health details.

// TODO: Paste the real Meta Pixel ID here (digits only) to enable tracking. Leave empty to keep tracking disabled.
export const META_PIXEL_ID = "";

const FBEVENTS_URL = "https://connect.facebook.net/en_US/fbevents.js";
const REGION_LOOKUP_TIMEOUT_MS = 2000;

// Places where visitors must agree before ad tracking runs. This site shows no consent
// banner, so the Pixel stays off there: EU/EEA, UK, Switzerland and Canada.
const CONSENT_REGIONS = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH", "CA",
]);

export type MetaContactMethod = "call" | "whatsapp";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};
type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

/** A real Pixel ID is digits only and at least 10 long; anything else keeps tracking off. */
export function isValidMetaPixelId(id: string): boolean {
  return /^\d{10,}$/.test(id);
}

/** Reads the hosting location lookup. An unknown or unreadable location counts as a consent region. */
export function isConsentRegion(trace: string, hostname: string): boolean {
  const fields = new Map<string, string>();
  for (const line of trace.split("\n")) {
    const at = line.indexOf("=");
    if (at > 0) fields.set(line.slice(0, at), line.slice(at + 1).trim());
  }
  const loc = fields.get("loc")?.toUpperCase();
  if (!loc || loc === "XX" || loc === "T1") return true;
  if (fields.get("h") !== hostname) return true;
  return CONSENT_REGIONS.has(loc);
}

/** "call" for tel: links, "whatsapp" for wa.me links, otherwise null. The link itself is never sent. */
export function contactMethodForHref(href: string | null | undefined): MetaContactMethod | null {
  if (!href) return null;
  if (href.startsWith("tel:")) return "call";
  if (/^https:\/\/wa\.me\//.test(href)) return "whatsapp";
  return null;
}

async function trackingAllowedHere(): Promise<boolean> {
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return false;
  const response = await fetch("/cdn-cgi/trace", {
    cache: "no-store",
    credentials: "omit",
    signal: AbortSignal.timeout(REGION_LOOKUP_TIMEOUT_MS),
  });
  if (!response.ok) return false;
  return !isConsentRegion(await response.text(), window.location.hostname);
}

function installBaseCode(pixelId: string): Fbq {
  const w = window as PixelWindow;
  if (!w.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    // Page views are sent by trackMetaPageView; Meta's own history listener would double them.
    fbq.disablePushState = true;
    w.fbq = fbq;
    if (!w._fbq) w._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = FBEVENTS_URL;
    document.head.appendChild(script);
  }
  // Stops Meta's automatic button-click and page-metadata events, so only our three events go out.
  w.fbq("set", "autoConfig", false, pixelId);
  w.fbq("init", pixelId, {}, { agent: "lovable" });
  return w.fbq;
}

export function createMetaPixel(pixelId: string) {
  const enabled = isValidMetaPixelId(pixelId);
  let ready: Promise<Fbq | null> | null = null;
  let lastPath: string | null = null;

  // Fire-and-forget: nothing here is awaited by a click, and every error is ignored.
  function send(...args: unknown[]): void {
    if (!enabled || typeof window === "undefined") return;
    try {
      ready ??= trackingAllowedHere()
        .then((allowed) => (allowed ? installBaseCode(pixelId) : null))
        .catch(() => null);
      void ready.then((fbq) => fbq?.(...args)).catch(() => {});
    } catch {
      // Tracking must never break the page or stop a link from opening.
    }
  }

  return {
    enabled,
    /** One PageView per route view: repeat calls for the same path are ignored. */
    pageView(pathname: string): void {
      if (!enabled || pathname === lastPath) return;
      lastPath = pathname;
      send("track", "PageView");
    },
    joinClick(buttonName: string): void {
      send("trackCustom", "WhatsAppJoinClick", { button_name: buttonName });
    },
    contact(method: MetaContactMethod): void {
      send("track", "Contact", { contact_method: method });
    },
  };
}

const pixel = createMetaPixel(META_PIXEL_ID);

export const trackMetaPageView = pixel.pageView;
export const trackMetaJoinClick = pixel.joinClick;

/** Click handler for a page wrapper: reports Call and WhatsApp link clicks without touching the link. */
export function trackMetaContactClick(event: { target: EventTarget | null }): void {
  try {
    if (!pixel.enabled || !(event.target instanceof Element)) return;
    const method = contactMethodForHref(event.target.closest("a[href]")?.getAttribute("href"));
    if (method) pixel.contact(method);
  } catch {
    // Ignored on purpose.
  }
}
