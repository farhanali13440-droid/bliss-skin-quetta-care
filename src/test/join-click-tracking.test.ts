import { describe, expect, it } from "vitest";

import { buildJoinClickPayload, JOIN_BUTTON_NAMES } from "@/lib/join-click-tracking";

describe("join click payload", () => {
  it("has exactly the five button names", () => {
    expect([...JOIN_BUTTON_NAMES]).toEqual([
      "header",
      "hero",
      "cards_section_end",
      "doctor_section_end",
      "sticky_mobile",
    ]);
  });

  it("stores UTM tags only when present in the URL, otherwise null", () => {
    expect(buildJoinClickPayload("hero", "")).toEqual({
      button_name: "hero",
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_content: null,
    });
    expect(
      buildJoinClickPayload("header", "?utm_source=test&utm_medium=cpc&utm_campaign=acne&utm_content=a1"),
    ).toEqual({
      button_name: "header",
      utm_source: "test",
      utm_medium: "cpc",
      utm_campaign: "acne",
      utm_content: "a1",
    });
  });

  it("sends nothing besides the button name and UTM tags, and limits their length", () => {
    const payload = buildJoinClickPayload("sticky_mobile", `?utm_source=${"x".repeat(500)}&name=Ali&phone=0300`);
    expect(Object.keys(payload).sort()).toEqual(
      ["button_name", "utm_campaign", "utm_content", "utm_medium", "utm_source"].sort(),
    );
    expect(payload.utm_source).toHaveLength(150);
  });
});
