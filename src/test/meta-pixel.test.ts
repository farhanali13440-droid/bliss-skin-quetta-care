import { afterEach, describe, expect, it, vi } from "vitest";

import {
  META_PIXEL_ID,
  contactMethodForHref,
  createMetaPixel,
  isConsentRegion,
  isValidMetaPixelId,
  trackMetaJoinClick,
  trackMetaPageView,
} from "@/lib/metaPixel";

type FbqWindow = Window & { fbq?: { queue: unknown[][] }; _fbq?: unknown };
const w = window as FbqWindow;
const pixelScripts = () => document.querySelectorAll('script[src*="connect.facebook.net"]');
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

function stubRegion(loc: string) {
  const fetchMock = vi.fn(async () => new Response(`h=${window.location.hostname}\nloc=${loc}\n`));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
  delete w.fbq;
  delete w._fbq;
  pixelScripts().forEach((script) => script.remove());
});

describe("Meta Pixel switch", () => {
  it("accepts only digit IDs of 10 or more characters", () => {
    expect(isValidMetaPixelId("")).toBe(false);
    expect(isValidMetaPixelId("123456789")).toBe(false);
    expect(isValidMetaPixelId("YOUR_PIXEL_ID")).toBe(false);
    expect(isValidMetaPixelId("12345678901234a")).toBe(false);
    expect(isValidMetaPixelId("1234567890")).toBe(true);
  });

  it("is inert with an empty or invalid ID: no script, no fbq, no requests", async () => {
    const fetchMock = stubRegion("PK");
    for (const id of ["", "123", "YOUR_PIXEL_ID"]) {
      const pixel = createMetaPixel(id);
      pixel.pageView("/");
      pixel.joinClick("hero");
      pixel.contact("call");
    }
    await flush();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(w.fbq).toBeUndefined();
    expect(pixelScripts()).toHaveLength(0);
  });

  it("ships disabled: the configured ID is empty and the page helpers do nothing", async () => {
    const fetchMock = stubRegion("PK");
    expect(META_PIXEL_ID).toBe("");
    trackMetaPageView("/whatsapp-community");
    trackMetaJoinClick("header");
    await flush();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(w.fbq).toBeUndefined();
    expect(pixelScripts()).toHaveLength(0);
  });
});

describe("Meta Pixel with a real ID", () => {
  it("loads once, inits once and sends one PageView per route view", async () => {
    stubRegion("PK");
    const pixel = createMetaPixel("123456789012345");
    pixel.pageView("/");
    pixel.pageView("/");
    pixel.pageView("/whatsapp-community");
    pixel.pageView("/");
    await flush();
    expect(pixelScripts()).toHaveLength(1);
    const calls = (w.fbq?.queue ?? []).map((args) => [...args]);
    expect(calls.filter((c) => c[0] === "init")).toEqual([
      ["init", "123456789012345", {}, { agent: "lovable" }],
    ]);
    expect(calls.filter((c) => c[1] === "PageView")).toHaveLength(3);
  });

  it("sends only the button name for join clicks and only the method for contacts", async () => {
    stubRegion("PK");
    const pixel = createMetaPixel("123456789012345");
    pixel.joinClick("sticky_mobile");
    pixel.contact("whatsapp");
    await flush();
    const calls = (w.fbq?.queue ?? []).map((args) => [...args]);
    expect(calls).toContainEqual(["trackCustom", "WhatsAppJoinClick", { button_name: "sticky_mobile" }]);
    expect(calls).toContainEqual(["track", "Contact", { contact_method: "whatsapp" }]);
  });

  it("stays off where consent is required or the location is unknown", async () => {
    for (const loc of ["DE", "GB", "CA", "XX"]) {
      stubRegion(loc);
      createMetaPixel("123456789012345").pageView("/");
      await flush();
      expect(w.fbq).toBeUndefined();
    }
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("offline"); }));
    createMetaPixel("123456789012345").pageView("/");
    await flush();
    expect(w.fbq).toBeUndefined();
    expect(pixelScripts()).toHaveLength(0);
  });

  it("never throws into a click handler", () => {
    vi.stubGlobal("fetch", () => { throw new Error("blocked"); });
    expect(() => createMetaPixel("123456789012345").joinClick("hero")).not.toThrow();
  });
});

describe("Meta Pixel helpers", () => {
  it("treats unknown or mismatched lookups as consent regions", () => {
    expect(isConsentRegion("h=site.app\nloc=PK\n", "site.app")).toBe(false);
    expect(isConsentRegion("h=site.app\nloc=FR\n", "site.app")).toBe(true);
    expect(isConsentRegion("h=other.app\nloc=PK\n", "site.app")).toBe(true);
    expect(isConsentRegion("", "site.app")).toBe(true);
  });

  it("maps tel: links to call and wa.me links to whatsapp, nothing else", () => {
    expect(contactMethodForHref("tel:+923218102351")).toBe("call");
    expect(contactMethodForHref("https://wa.me/923218102351?text=Hello")).toBe("whatsapp");
    expect(contactMethodForHref("https://chat.whatsapp.com/Dvx9iCe7XXEDKNHE5n9M2x")).toBeNull();
    expect(contactMethodForHref("#services")).toBeNull();
    expect(contactMethodForHref(null)).toBeNull();
  });
});
