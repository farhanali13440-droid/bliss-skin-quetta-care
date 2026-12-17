// Anonymous join-button click counting for /whatsapp-community.
// Sends only the button name and UTM tags from the page URL. No personal data.

export const JOIN_BUTTON_NAMES = [
  "header",
  "hero",
  "cards_section_end",
  "doctor_section_end",
  "sticky_mobile",
] as const;

export type JoinButtonName = (typeof JOIN_BUTTON_NAMES)[number];

export const JOIN_BUTTON_LABELS: Record<JoinButtonName, string> = {
  header: "Header",
  hero: "Hero",
  cards_section_end: "Cards section end",
  doctor_section_end: "Doctor section end",
  sticky_mobile: "Sticky mobile",
};

const UTM_MAX_LENGTH = 150;

export type JoinClickPayload = {
  button_name: JoinButtonName;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
};

function utm(params: URLSearchParams, key: string): string | null {
  const value = params.get(key)?.trim();
  return value ? value.slice(0, UTM_MAX_LENGTH) : null;
}

/** Builds the row to store. The database marks it as a test click when utm_source is exactly "test". */
export function buildJoinClickPayload(buttonName: JoinButtonName, search: string): JoinClickPayload {
  const params = new URLSearchParams(search);
  return {
    button_name: buttonName,
    utm_source: utm(params, "utm_source"),
    utm_medium: utm(params, "utm_medium"),
    utm_campaign: utm(params, "utm_campaign"),
    utm_content: utm(params, "utm_content"),
  };
}

/** Fire-and-forget: never awaited, never blocks the link, every error is ignored. */
export function trackJoinClick(buttonName: JoinButtonName): void {
  try {
    const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
    const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;
    if (!url || !key || typeof window === "undefined") return;
    const payload = buildJoinClickPayload(buttonName, window.location.search);
    void fetch(
      `${url.replace(/\/+$/, "")}/rest/v1/join_button_clicks?columns=button_name,utm_source,utm_medium,utm_campaign,utm_content`,
      {
        method: "POST",
        keepalive: true,
        credentials: "omit",
        headers: {
          apikey: key,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      },
    ).catch(() => {});
  } catch {
    // Counting must never stop WhatsApp from opening.
  }
}
