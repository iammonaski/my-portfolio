export type ClientInfo = {
  device: string;
  browser: string;
  os: string;
};

const BOT_PATTERN =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|vkshare|whatsapp|headlesschrome|lighthouse|vercel-screenshot/i;

export function isBot(userAgent: string): boolean {
  return !userAgent || BOT_PATTERN.test(userAgent);
}

export function parseUserAgent(userAgent: string): ClientInfo {
  const ua = userAgent || "";

  let device = "Desktop";
  if (/ipad|tablet|playbook|silk|android(?!.*mobile)/i.test(ua)) {
    device = "Tablet";
  } else if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(ua)) {
    device = "Mobile";
  }

  let browser = "Other";
  if (/samsungbrowser/i.test(ua)) {
    browser = "Samsung Internet";
  } else if (/edg\//i.test(ua)) {
    browser = "Edge";
  } else if (/opr\/|opera/i.test(ua)) {
    browser = "Opera";
  } else if (/firefox\/|fxios/i.test(ua)) {
    browser = "Firefox";
  } else if (/chrome\/|crios/i.test(ua)) {
    browser = "Chrome";
  } else if (/safari\//i.test(ua)) {
    browser = "Safari";
  }

  let os = "Other";
  if (/iphone|ipad|ipod/i.test(ua)) {
    os = "iOS";
  } else if (/android/i.test(ua)) {
    os = "Android";
  } else if (/windows/i.test(ua)) {
    os = "Windows";
  } else if (/mac os x|macintosh/i.test(ua)) {
    os = "macOS";
  } else if (/cros/i.test(ua)) {
    os = "ChromeOS";
  } else if (/linux/i.test(ua)) {
    os = "Linux";
  }

  return { device, browser, os };
}

export function getReferrerHost(referrer: string): string {
  if (!referrer) return "";
  try {
    return new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
