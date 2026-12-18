"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getSessionId, sendAnalytics, trackEvent } from "@/lib/analytics/client";

function isTrackableExternal(href: string): boolean {
  if (!href) return false;
  if (href.startsWith("/") || href.startsWith("#") || href.startsWith("mailto:")) {
    return false;
  }
  try {
    const url = new URL(href, window.location.href);
    return url.origin !== window.location.origin;
  } catch {
    return false;
  }
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  // Page views: fire once per pathname after navigation.
  useEffect(() => {
    if (!pathname || pathname.startsWith("/dashboard")) return;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    // Attribute the referrer only to the first view of the session; client-side
    // navigations keep the original document.referrer forever.
    let referrer = "";
    try {
      if (!sessionStorage.getItem("mp_analytics_seen")) {
        sessionStorage.setItem("mp_analytics_seen", "1");
        if (
          document.referrer &&
          !document.referrer.startsWith(window.location.origin)
        ) {
          referrer = document.referrer;
        }
      }
    } catch {
      referrer = document.referrer || "";
    }

    sendAnalytics({
      type: "pageview",
      path: pathname,
      referrer,
      sessionId: getSessionId(),
    });
  }, [pathname]);

  // Outbound link clicks, delegated so new links are covered too.
  useEffect(() => {
    if (pathname?.startsWith("/dashboard")) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (!isTrackableExternal(href)) return;
      trackEvent("outbound_click", { href, label: anchor.textContent?.trim() || "" });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  return null;
}
