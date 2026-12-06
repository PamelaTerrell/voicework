const publicAnalyticsPaths = new Set(["/", "/listen", "/voice", "/contact"]);

export function publicAnalyticsUrl(value: string, origin: string): string | null {
  try {
    const url = new URL(value, origin);
    const pathname = url.pathname.replace(/\/$/, "") || "/";
    if (url.origin === origin && publicAnalyticsPaths.has(pathname)) {
      return new URL(pathname, origin).href;
    }
  } catch {
    // Drop malformed event URLs.
  }
  return null;
}

export function safeAnalyticsReferrer(referrer: string, origin: string): boolean {
  return referrer === "" || publicAnalyticsUrl(referrer, origin) === referrer;
}
