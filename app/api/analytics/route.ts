import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ensureSchema, getSql } from "@/lib/analytics/db";
import { getReferrerHost, isBot, parseUserAgent } from "@/lib/analytics/ua";

const payloadSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("pageview"),
    path: z.string().max(500),
    referrer: z.string().max(1000).optional(),
    sessionId: z.string().max(100).optional(),
  }),
  z.object({
    type: z.literal("event"),
    name: z.string().min(1).max(100),
    path: z.string().max(500),
    sessionId: z.string().max(100).optional(),
    meta: z.record(z.string(), z.unknown()).optional(),
  }),
]);

// Daily-rotating salt so unique-visitor hashes cannot be reversed across days.
function dailySalt(date = new Date()): string {
  const secret = process.env.ANALYTICS_HASH_SALT || "portfolio-analytics";
  const day = date.toISOString().slice(0, 10);
  return createHash("sha256").update(`${secret}:${day}`).digest("hex");
}

function getIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function decodeRegion(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function visitorHash(request: Request): string {
  return createHash("sha256")
    .update(`${getIp(request)}:${request.headers.get("user-agent") || ""}:${dailySalt()}`)
    .digest("hex");
}

export async function POST(request: Request) {
  try {
    if (isBot(request.headers.get("user-agent") || "")) {
      return NextResponse.json({ ok: true, skipped: "bot" });
    }

    const parsed = payloadSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    await ensureSchema();
    const sql = getSql();
    const data = parsed.data;
    const headers = request.headers;
    const ua = headers.get("user-agent") || "";
    const { device, browser, os } = parseUserAgent(ua);
    const country = headers.get("x-vercel-ip-country") || null;
    const region = headers.get("x-vercel-ip-country-region") || null;
    const city = decodeRegion(headers.get("x-vercel-ip-city"));
    const hash = visitorHash(request);

    if (data.type === "pageview") {
      const referrer = data.referrer || null;
      await sql`
        INSERT INTO analytics_events
          (type, path, referrer, referrer_host, country, region, city, device, browser, os, visitor_hash, session_id)
        VALUES
          (${data.type}, ${data.path || "/"}, ${referrer},
           ${getReferrerHost(referrer || "") || null},
           ${country}, ${region}, ${city}, ${device}, ${browser}, ${os},
           ${hash}, ${data.sessionId || null})
      `;
    } else {
      await sql`
        INSERT INTO analytics_events
          (type, name, path, country, device, browser, os, visitor_hash, session_id, meta)
        VALUES
          (${data.type}, ${data.name}, ${data.path || "/"},
           ${country}, ${device}, ${browser}, ${os}, ${hash},
           ${data.sessionId || null}, ${JSON.stringify(data.meta || {})}::jsonb)
      `;
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Analytics track error:", error);
    return NextResponse.json({ error: "Tracking failed" }, { status: 500 });
  }
}
