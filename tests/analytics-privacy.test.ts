import { describe, expect, it } from "vitest";
import { publicAnalyticsUrl, safeAnalyticsReferrer } from "../src/lib/analyticsPrivacy";

const origin = "https://www.stabileusa.com";

describe("public analytics privacy", () => {
  it("reports canonical public URLs without query strings or fragments", () => {
    expect(publicAnalyticsUrl("/?email=person%40example.test#submit-story", origin)).toBe(origin + "/");
    expect(publicAnalyticsUrl("/listen/?episode=private#token=secret", origin)).toBe(origin + "/listen");
    expect(publicAnalyticsUrl(origin + "/contact?name=private", origin)).toBe(origin + "/contact");
    expect(publicAnalyticsUrl("/voice", origin)).toBe(origin + "/voice");
  });

  it.each([
    "/join",
    "/members",
    "/auth/callback?code=secret",
    "/thanks?session_id=secret",
    "/contact-thanks",
    "/privacy",
    "/listen/private-episode",
    "/name@example.test",
    "https://example.test/contact",
    "http://[",
  ])("drops nonpublic and invalid URL %s", (value) => {
    expect(publicAnalyticsUrl(value, origin)).toBeNull();
  });

  it("drops page views whose provider-supplied referrers could contain private URLs", () => {
    expect(safeAnalyticsReferrer("", origin)).toBe(true);
    expect(safeAnalyticsReferrer(origin + "/voice", origin)).toBe(true);
    expect(safeAnalyticsReferrer(origin + "/voice?session_id=secret", origin)).toBe(false);
    expect(safeAnalyticsReferrer(origin + "/members", origin)).toBe(false);
    expect(safeAnalyticsReferrer("https://external.test/path?email=person", origin)).toBe(false);
  });
});
