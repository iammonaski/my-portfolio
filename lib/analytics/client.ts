export type AnalyticsPayload =
  | {
      type: "pageview";
      path: string;
      referrer?: string;
      sessionId: string;
    }
  | {
      type: "event";
      name: string;
      path: string;
      sessionId?: string;
      meta?: Record<string, unknown>;
    };

const SESSION_KEY = "mp_analytics_session";

export function getSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
    sessionStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return "anonymous";
  }
}

export function sendAnalytics(payload: AnalyticsPayload): void {
  if (typeof window === "undefined") return;
  try {
    const body = JSON.stringify(payload);
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function"
    ) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/analytics", blob)) return;
    }
    void fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Analytics must never break the page.
  }
}

export function trackEvent(
  name: string,
  meta?: Record<string, unknown>,
): void {
  if (
    typeof window === "undefined" ||
    window.location.pathname.startsWith("/dashboard")
  ) {
    return;
  }
  sendAnalytics({
    type: "event",
    name,
    path: window.location.pathname,
    sessionId: getSessionId(),
    meta,
  });
}
