import { useLocation } from "react-router-dom";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/react";
import type { BeforeSendMiddleware } from "@vercel/speed-insights";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { publicAnalyticsUrl, safeAnalyticsReferrer } from "@/lib/analyticsPrivacy";

function filterPageView(event: BeforeSendEvent): BeforeSendEvent | null {
  if (event.type !== "pageview") return null;

  const origin = window.location.origin;
  const url = publicAnalyticsUrl(event.url, origin);
  if (!url || !safeAnalyticsReferrer(document.referrer, origin)) return null;

  // The hosted script can append saved identity or group attribution to page views.
  try {
    if (window.localStorage.getItem("__va_attribution") !== null) return null;
  } catch {
    return null;
  }

  return { type: "pageview", url };
}

const filterVital: BeforeSendMiddleware = (event) => {
  if (event.type !== "vital") return null;
  const url = publicAnalyticsUrl(event.url, window.location.origin);
  return url ? { type: "vital", url } : null;
};

export function SafeAnalytics() {
  const { pathname } = useLocation();
  if (!import.meta.env.PROD || typeof window === "undefined" ||
      !publicAnalyticsUrl(pathname, window.location.origin)) return null;

  return (
    <>
      <Analytics beforeSend={filterPageView} />
      <SpeedInsights beforeSend={filterVital} />
    </>
  );
}
